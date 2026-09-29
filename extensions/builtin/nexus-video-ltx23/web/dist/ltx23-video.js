function l1(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var Wr = { exports: {} }, Ri = {};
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
function a1() {
  if (lg) return Ri;
  lg = 1;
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
var ag;
function i1() {
  return ag || (ag = 1, Wr.exports = a1()), Wr.exports;
}
var r = i1(), Pr = { exports: {} }, ue = {};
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
function s1() {
  if (ig) return ue;
  ig = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), h = Symbol.for("react.consumer"), g = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), N = Symbol.iterator;
  function w(_) {
    return _ === null || typeof _ != "object" ? null : (_ = N && _[N] || _["@@iterator"], typeof _ == "function" ? _ : null);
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
  }, O = Object.assign, $ = {};
  function K(_, H, G) {
    this.props = _, this.context = H, this.refs = $, this.updater = G || B;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(_, H) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, _, H, "setState");
  }, K.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = K.prototype;
  function F(_, H, G) {
    this.props = _, this.context = H, this.refs = $, this.updater = G || B;
  }
  var q = F.prototype = new Y();
  q.constructor = F, O(q, K.prototype), q.isPureReactComponent = !0;
  var P = Array.isArray;
  function ae() {
  }
  var k = { H: null, A: null, T: null, S: null }, te = Object.prototype.hasOwnProperty;
  function I(_, H, G) {
    var Q = G.ref;
    return {
      $$typeof: a,
      type: _,
      key: H,
      ref: Q !== void 0 ? Q : null,
      props: G
    };
  }
  function fe(_, H) {
    return I(_.type, H, _.props);
  }
  function V(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === a;
  }
  function me(_) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(G) {
      return H[G];
    });
  }
  var Ke = /\/+/g;
  function ne(_, H) {
    return typeof _ == "object" && _ !== null && _.key != null ? me("" + _.key) : H.toString(36);
  }
  function Ne(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (typeof _.status == "string" ? _.then(ae, ae) : (_.status = "pending", _.then(
          function(H) {
            _.status === "pending" && (_.status = "fulfilled", _.value = H);
          },
          function(H) {
            _.status === "pending" && (_.status = "rejected", _.reason = H);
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
  function D(_, H, G, Q, ie) {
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
            case S:
              return de = _._init, D(
                de(_._payload),
                H,
                G,
                Q,
                ie
              );
          }
      }
    if (de)
      return ie = ie(_), de = Q === "" ? "." + ne(_, 0) : Q, P(ie) ? (G = "", de != null && (G = de.replace(Ke, "$&/") + "/"), D(ie, H, G, "", function(Hn) {
        return Hn;
      })) : ie != null && (V(ie) && (ie = fe(
        ie,
        G + (ie.key == null || _ && _.key === ie.key ? "" : ("" + ie.key).replace(
          Ke,
          "$&/"
        ) + "/") + de
      )), H.push(ie)), 1;
    de = 0;
    var Fe = Q === "" ? "." : Q + ":";
    if (P(_))
      for (var Ve = 0; Ve < _.length; Ve++)
        Q = _[Ve], ce = Fe + ne(Q, Ve), de += D(
          Q,
          H,
          G,
          ce,
          ie
        );
    else if (Ve = w(_), typeof Ve == "function")
      for (_ = Ve.call(_), Ve = 0; !(Q = _.next()).done; )
        Q = Q.value, ce = Fe + ne(Q, Ve++), de += D(
          Q,
          H,
          G,
          ce,
          ie
        );
    else if (ce === "object") {
      if (typeof _.then == "function")
        return D(
          Ne(_),
          H,
          G,
          Q,
          ie
        );
      throw H = String(_), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return de;
  }
  function X(_, H, G) {
    if (_ == null) return _;
    var Q = [], ie = 0;
    return D(_, Q, "", "", function(ce) {
      return H.call(G, ce, ie++);
    }), Q;
  }
  function ee(_) {
    if (_._status === -1) {
      var H = _._result;
      H = H(), H.then(
        function(G) {
          (_._status === 0 || _._status === -1) && (_._status = 1, _._result = G);
        },
        function(G) {
          (_._status === 0 || _._status === -1) && (_._status = 2, _._result = G);
        }
      ), _._status === -1 && (_._status = 0, _._result = H);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var Te = typeof reportError == "function" ? reportError : function(_) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var H = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof _ == "object" && _ !== null && typeof _.message == "string" ? String(_.message) : String(_),
        error: _
      });
      if (!window.dispatchEvent(H)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", _);
      return;
    }
    console.error(_);
  }, xe = {
    map: X,
    forEach: function(_, H, G) {
      X(
        _,
        function() {
          H.apply(this, arguments);
        },
        G
      );
    },
    count: function(_) {
      var H = 0;
      return X(_, function() {
        H++;
      }), H;
    },
    toArray: function(_) {
      return X(_, function(H) {
        return H;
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
  return ue.Activity = T, ue.Children = xe, ue.Component = K, ue.Fragment = c, ue.Profiler = d, ue.PureComponent = F, ue.StrictMode = o, ue.Suspense = p, ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k, ue.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(_) {
      return k.H.useMemoCache(_);
    }
  }, ue.cache = function(_) {
    return function() {
      return _.apply(null, arguments);
    };
  }, ue.cacheSignal = function() {
    return null;
  }, ue.cloneElement = function(_, H, G) {
    if (_ == null)
      throw Error(
        "The argument must be a React element, but you passed " + _ + "."
      );
    var Q = O({}, _.props), ie = _.key;
    if (H != null)
      for (ce in H.key !== void 0 && (ie = "" + H.key), H)
        !te.call(H, ce) || ce === "key" || ce === "__self" || ce === "__source" || ce === "ref" && H.ref === void 0 || (Q[ce] = H[ce]);
    var ce = arguments.length - 2;
    if (ce === 1) Q.children = G;
    else if (1 < ce) {
      for (var de = Array(ce), Fe = 0; Fe < ce; Fe++)
        de[Fe] = arguments[Fe + 2];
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
  }, ue.createElement = function(_, H, G) {
    var Q, ie = {}, ce = null;
    if (H != null)
      for (Q in H.key !== void 0 && (ce = "" + H.key), H)
        te.call(H, Q) && Q !== "key" && Q !== "__self" && Q !== "__source" && (ie[Q] = H[Q]);
    var de = arguments.length - 2;
    if (de === 1) ie.children = G;
    else if (1 < de) {
      for (var Fe = Array(de), Ve = 0; Ve < de; Ve++)
        Fe[Ve] = arguments[Ve + 2];
      ie.children = Fe;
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
      $$typeof: S,
      _payload: { _status: -1, _result: _ },
      _init: ee
    };
  }, ue.memo = function(_, H) {
    return {
      $$typeof: y,
      type: _,
      compare: H === void 0 ? null : H
    };
  }, ue.startTransition = function(_) {
    var H = k.T, G = {};
    k.T = G;
    try {
      var Q = _(), ie = k.S;
      ie !== null && ie(G, Q), typeof Q == "object" && Q !== null && typeof Q.then == "function" && Q.then(ae, Te);
    } catch (ce) {
      Te(ce);
    } finally {
      H !== null && G.types !== null && (H.types = G.types), k.T = H;
    }
  }, ue.unstable_useCacheRefresh = function() {
    return k.H.useCacheRefresh();
  }, ue.use = function(_) {
    return k.H.use(_);
  }, ue.useActionState = function(_, H, G) {
    return k.H.useActionState(_, H, G);
  }, ue.useCallback = function(_, H) {
    return k.H.useCallback(_, H);
  }, ue.useContext = function(_) {
    return k.H.useContext(_);
  }, ue.useDebugValue = function() {
  }, ue.useDeferredValue = function(_, H) {
    return k.H.useDeferredValue(_, H);
  }, ue.useEffect = function(_, H) {
    return k.H.useEffect(_, H);
  }, ue.useEffectEvent = function(_) {
    return k.H.useEffectEvent(_);
  }, ue.useId = function() {
    return k.H.useId();
  }, ue.useImperativeHandle = function(_, H, G) {
    return k.H.useImperativeHandle(_, H, G);
  }, ue.useInsertionEffect = function(_, H) {
    return k.H.useInsertionEffect(_, H);
  }, ue.useLayoutEffect = function(_, H) {
    return k.H.useLayoutEffect(_, H);
  }, ue.useMemo = function(_, H) {
    return k.H.useMemo(_, H);
  }, ue.useOptimistic = function(_, H) {
    return k.H.useOptimistic(_, H);
  }, ue.useReducer = function(_, H, G) {
    return k.H.useReducer(_, H, G);
  }, ue.useRef = function(_) {
    return k.H.useRef(_);
  }, ue.useState = function(_) {
    return k.H.useState(_);
  }, ue.useSyncExternalStore = function(_, H, G) {
    return k.H.useSyncExternalStore(
      _,
      H,
      G
    );
  }, ue.useTransition = function() {
    return k.H.useTransition();
  }, ue.version = "19.2.6", ue;
}
var sg;
function Tu() {
  return sg || (sg = 1, Pr.exports = s1()), Pr.exports;
}
var j = Tu();
const Go = /* @__PURE__ */ l1(j);
var eo = { exports: {} }, Mi = {}, to = { exports: {} }, no = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ug;
function u1() {
  return ug || (ug = 1, (function(a) {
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
          var H = 2 * (Te + 1) - 1, G = D[H], Q = H + 1, ie = D[Q];
          if (0 > d(G, ee))
            Q < xe && 0 > d(ie, G) ? (D[Te] = ie, D[Q] = ee, Te = Q) : (D[Te] = G, D[H] = ee, Te = H);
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
    var p = [], y = [], S = 1, T = null, N = 3, w = !1, B = !1, O = !1, $ = !1, K = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, F = typeof setImmediate < "u" ? setImmediate : null;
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
      if (O = !1, q(D), !B)
        if (c(p) !== null)
          B = !0, ae || (ae = !0, me());
        else {
          var X = c(y);
          X !== null && Ne(P, X.startTime - D);
        }
    }
    var ae = !1, k = -1, te = 5, I = -1;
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
            B = !1, O && (O = !1, Y(k), k = -1), w = !0;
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
      var Ke = new MessageChannel(), ne = Ke.port2;
      Ke.port1.onmessage = V, me = function() {
        ne.postMessage(null);
      };
    } else
      me = function() {
        K(V, 0);
      };
    function Ne(D, X) {
      k = K(function() {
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
        id: S++,
        callback: X,
        priorityLevel: D,
        startTime: ee,
        expirationTime: xe,
        sortIndex: -1
      }, ee > Te ? (D.sortIndex = ee, i(y, D), c(p) === null && D === c(y) && (O ? (Y(k), k = -1) : O = !0, Ne(P, ee - Te))) : (D.sortIndex = xe, i(p, D), B || w || (B = !0, ae || (ae = !0, me()))), D;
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
  })(no)), no;
}
var cg;
function c1() {
  return cg || (cg = 1, to.exports = u1()), to.exports;
}
var lo = { exports: {} }, ht = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rg;
function r1() {
  if (rg) return ht;
  rg = 1;
  var a = Tu();
  function i(p) {
    var y = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        y += "&args[]=" + encodeURIComponent(arguments[S]);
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
  function h(p, y, S) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: T == null ? null : "" + T,
      children: p,
      containerInfo: y,
      implementation: S
    };
  }
  var g = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(p, y) {
    if (p === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ht.createPortal = function(p, y) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return h(p, y, null, S);
  }, ht.flushSync = function(p) {
    var y = g.T, S = o.p;
    try {
      if (g.T = null, o.p = 2, p) return p();
    } finally {
      g.T = y, o.p = S, o.d.f();
    }
  }, ht.preconnect = function(p, y) {
    typeof p == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, o.d.C(p, y));
  }, ht.prefetchDNS = function(p) {
    typeof p == "string" && o.d.D(p);
  }, ht.preinit = function(p, y) {
    if (typeof p == "string" && y && typeof y.as == "string") {
      var S = y.as, T = v(S, y.crossOrigin), N = typeof y.integrity == "string" ? y.integrity : void 0, w = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      S === "style" ? o.d.S(
        p,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: T,
          integrity: N,
          fetchPriority: w
        }
      ) : S === "script" && o.d.X(p, {
        crossOrigin: T,
        integrity: N,
        fetchPriority: w,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, ht.preinitModule = function(p, y) {
    if (typeof p == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var S = v(
            y.as,
            y.crossOrigin
          );
          o.d.M(p, {
            crossOrigin: S,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0
          });
        }
      } else y == null && o.d.M(p);
  }, ht.preload = function(p, y) {
    if (typeof p == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var S = y.as, T = v(S, y.crossOrigin);
      o.d.L(p, S, {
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
  }, ht.preloadModule = function(p, y) {
    if (typeof p == "string")
      if (y) {
        var S = v(y.as, y.crossOrigin);
        o.d.m(p, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: S,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0
        });
      } else o.d.m(p);
  }, ht.requestFormReset = function(p) {
    o.d.r(p);
  }, ht.unstable_batchedUpdates = function(p, y) {
    return p(y);
  }, ht.useFormState = function(p, y, S) {
    return g.H.useFormState(p, y, S);
  }, ht.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, ht.version = "19.2.6", ht;
}
var og;
function o1() {
  if (og) return lo.exports;
  og = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), lo.exports = r1(), lo.exports;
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
function f1() {
  if (fg) return Mi;
  fg = 1;
  var a = c1(), i = Tu(), c = o1();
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
  function S(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = S(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var T = Object.assign, N = Symbol.for("react.element"), w = Symbol.for("react.transitional.element"), B = Symbol.for("react.portal"), O = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), K = Symbol.for("react.profiler"), Y = Symbol.for("react.consumer"), F = Symbol.for("react.context"), q = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), ae = Symbol.for("react.suspense_list"), k = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), I = Symbol.for("react.activity"), fe = Symbol.for("react.memo_cache_sentinel"), V = Symbol.iterator;
  function me(e) {
    return e === null || typeof e != "object" ? null : (e = V && e[V] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ke = Symbol.for("react.client.reference");
  function ne(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ke ? null : e.displayName || e.name || null;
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
        case B:
          return "Portal";
        case F:
          return e.displayName || "Context";
        case Y:
          return (e._context.displayName || "Context") + ".Consumer";
        case q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case k:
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
  function H(e) {
    0 > xe || (e.current = Te[xe], Te[xe] = null, xe--);
  }
  function G(e, t) {
    xe++, Te[xe] = e.current, e.current = t;
  }
  var Q = _(null), ie = _(null), ce = _(null), de = _(null);
  function Fe(e, t) {
    switch (G(ce, t), G(ie, e), G(Q, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Th(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Th(t), e = Rh(t, e);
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
    H(Q), G(Q, e);
  }
  function Ve() {
    H(Q), H(ie), H(ce);
  }
  function Hn(e) {
    e.memoizedState !== null && G(de, e);
    var t = Q.current, n = Rh(t, e.type);
    t !== n && (G(ie, e), G(Q, n));
  }
  function pl(e) {
    ie.current === e && (H(Q), H(ie)), de.current === e && (H(de), Ni._currentValue = ee);
  }
  var za, Ki;
  function At(e) {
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
              var L = function() {
                throw Error();
              };
              if (Object.defineProperty(L.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(L, []);
                } catch (C) {
                  var A = C;
                }
                Reflect.construct(e, [], L);
              } else {
                try {
                  L.call();
                } catch (C) {
                  A = C;
                }
                e.call(L.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (C) {
                A = C;
              }
              (L = e()) && typeof L.catch == "function" && L.catch(function() {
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
    return (n = e ? e.displayName || e.name : "") ? At(n) : "";
  }
  function Oe(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return At(e.type);
      case 16:
        return At("Lazy");
      case 13:
        return e.child !== t && t !== null ? At("Suspense Fallback") : At("Suspense");
      case 19:
        return At("SuspenseList");
      case 0:
      case 15:
        return Fi(e.type, !1);
      case 11:
        return Fi(e.type.render, !1);
      case 1:
        return Fi(e.type, !0);
      case 31:
        return At("Activity");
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
  var Be = Object.prototype.hasOwnProperty, qe = a.unstable_scheduleCallback, yt = a.unstable_cancelCallback, bt = a.unstable_shouldYield, Je = a.unstable_requestPaint, Ge = a.unstable_now, vl = a.unstable_getCurrentPriorityLevel, Ln = a.unstable_ImmediatePriority, wa = a.unstable_UserBlockingPriority, yl = a.unstable_NormalPriority, xt = a.unstable_LowPriority, qt = a.unstable_IdlePriority, Ua = a.log, qu = a.unstable_setDisableYieldValue, fn = null, Ct = null;
  function Bn(e) {
    if (typeof Ua == "function" && qu(e), Ct && typeof Ct.setStrictMode == "function")
      try {
        Ct.setStrictMode(fn, e);
      } catch {
      }
  }
  var Ot = Math.clz32 ? Math.clz32 : Xv, kv = Math.log, Yv = Math.LN2;
  function Xv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (kv(e) / Yv | 0) | 0;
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
  function Ha(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function $v(e, t) {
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
  function uf() {
    var e = Wi;
    return Wi <<= 1, (Wi & 62914560) === 0 && (Wi = 4194304), e;
  }
  function Gu(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function La(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Vv(e, t, n, l, s, u) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var m = e.entanglements, b = e.expirationTimes, M = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var z = 31 - Ot(n), L = 1 << z;
      m[z] = 0, b[z] = -1;
      var A = M[z];
      if (A !== null)
        for (M[z] = null, z = 0; z < A.length; z++) {
          var C = A[z];
          C !== null && (C.lane &= -536870913);
        }
      n &= ~L;
    }
    l !== 0 && cf(e, l, 0), u !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(f & ~t));
  }
  function cf(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Ot(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function rf(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - Ot(n), s = 1 << l;
      s & t | e[l] & t && (e[l] |= t), n &= ~s;
    }
  }
  function of(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : ku(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function ku(e) {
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
  function Yu(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ff() {
    var e = X.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Jh(e.type));
  }
  function df(e, t) {
    var n = X.p;
    try {
      return X.p = e, t();
    } finally {
      X.p = n;
    }
  }
  var qn = Math.random().toString(36).slice(2), ut = "__reactFiber$" + qn, St = "__reactProps$" + qn, Xl = "__reactContainer$" + qn, Xu = "__reactEvents$" + qn, Qv = "__reactListeners$" + qn, Zv = "__reactHandles$" + qn, mf = "__reactResources$" + qn, Ba = "__reactMarker$" + qn;
  function $u(e) {
    delete e[ut], delete e[St], delete e[Xu], delete e[Qv], delete e[Zv];
  }
  function $l(e) {
    var t = e[ut];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Xl] || n[ut]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = wh(e); e !== null; ) {
            if (n = e[ut]) return n;
            e = wh(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Vl(e) {
    if (e = e[ut] || e[Xl]) {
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
    var t = e[mf];
    return t || (t = e[mf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function at(e) {
    e[Ba] = !0;
  }
  var hf = /* @__PURE__ */ new Set(), gf = {};
  function xl(e, t) {
    Zl(e, t), Zl(e + "Capture", t);
  }
  function Zl(e, t) {
    for (gf[e] = t, e = 0; e < t.length; e++)
      hf.add(t[e]);
  }
  var Kv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), pf = {}, vf = {};
  function Fv(e) {
    return Be.call(vf, e) ? !0 : Be.call(pf, e) ? !1 : Kv.test(e) ? vf[e] = !0 : (pf[e] = !0, !1);
  }
  function es(e, t, n) {
    if (Fv(t))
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
  function dn(e, t, n, l) {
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
  function Gt(e) {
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
  function Jv(e, t, n) {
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
  function Vu(e) {
    if (!e._valueTracker) {
      var t = yf(e) ? "checked" : "value";
      e._valueTracker = Jv(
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
  function ns(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Iv = /[\n"\\]/g;
  function kt(e) {
    return e.replace(
      Iv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Qu(e, t, n, l, s, u, f, m) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? Zu(e, f, Gt(t)) : n != null ? Zu(e, f, Gt(n)) : l != null && e.removeAttribute("value"), s == null && u != null && (e.defaultChecked = !!u), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.name = "" + Gt(m) : e.removeAttribute("name");
  }
  function xf(e, t, n, l, s, u, f, m) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Vu(e);
        return;
      }
      n = n != null ? "" + Gt(n) : "", t = t != null ? "" + Gt(t) : n, m || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = m ? e.checked : !!l, e.defaultChecked = !!l, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Vu(e);
  }
  function Zu(e, t, n) {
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
      for (n = "" + Gt(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          e[s].selected = !0, l && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Sf(e, t, n) {
    if (t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Gt(n) : "";
  }
  function _f(e, t, n, l) {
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
    n = Gt(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), Vu(e);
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
  var Wv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Nf(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Wv.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function jf(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && n[s] !== l && Nf(e, s, l);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Nf(e, u, t[u]);
  }
  function Ku(e) {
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
  var Pv = /* @__PURE__ */ new Map([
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
  ]), e0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ls(e) {
    return e0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function mn() {
  }
  var Fu = null;
  function Ju(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Jl = null, Il = null;
  function Ef(e) {
    var t = Vl(e);
    if (t && (e = t.stateNode)) {
      var n = e[St] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Qu(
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
              'input[name="' + kt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var s = l[St] || null;
                if (!s) throw Error(o(90));
                Qu(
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
              l = n[t], l.form === e.form && bf(l);
          }
          break e;
        case "textarea":
          Sf(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Kl(e, !!n.multiple, t, !1);
      }
    }
  }
  var Iu = !1;
  function Tf(e, t, n) {
    if (Iu) return e(t, n);
    Iu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Iu = !1, (Jl !== null || Il !== null) && ($s(), Jl && (t = Jl, e = Il, Il = Jl = null, Ef(t), e)))
        for (t = 0; t < e.length; t++) Ef(e[t]);
    }
  }
  function Ga(e, t) {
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
  var hn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Wu = !1;
  if (hn)
    try {
      var ka = {};
      Object.defineProperty(ka, "passive", {
        get: function() {
          Wu = !0;
        }
      }), window.addEventListener("test", ka, ka), window.removeEventListener("test", ka, ka);
    } catch {
      Wu = !1;
    }
  var Gn = null, Pu = null, as = null;
  function Rf() {
    if (as) return as;
    var e, t = Pu, n = t.length, l, s = "value" in Gn ? Gn.value : Gn.textContent, u = s.length;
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
  function Mf() {
    return !1;
  }
  function _t(e) {
    function t(n, l, s, u, f) {
      this._reactName = n, this._targetInst = s, this.type = l, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var m in e)
        e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(u) : u[m]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ss : Mf, this.isPropagationStopped = Mf, this;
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
  }, us = _t(Sl), Ya = T({}, Sl, { view: 0, detail: 0 }), t0 = _t(Ya), ec, tc, Xa, cs = T({}, Ya, {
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
    getModifierState: lc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Xa && (Xa && e.type === "mousemove" ? (ec = e.screenX - Xa.screenX, tc = e.screenY - Xa.screenY) : tc = ec = 0, Xa = e), ec);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : tc;
    }
  }), Af = _t(cs), n0 = T({}, cs, { dataTransfer: 0 }), l0 = _t(n0), a0 = T({}, Ya, { relatedTarget: 0 }), nc = _t(a0), i0 = T({}, Sl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), s0 = _t(i0), u0 = T({}, Sl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), c0 = _t(u0), r0 = T({}, Sl, { data: 0 }), Cf = _t(r0), o0 = {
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
  }, f0 = {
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
  }, d0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function m0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = d0[e]) ? !!t[e] : !1;
  }
  function lc() {
    return m0;
  }
  var h0 = T({}, Ya, {
    key: function(e) {
      if (e.key) {
        var t = o0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = is(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? f0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: lc,
    charCode: function(e) {
      return e.type === "keypress" ? is(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? is(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), g0 = _t(h0), p0 = T({}, cs, {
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
  }), Of = _t(p0), v0 = T({}, Ya, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: lc
  }), y0 = _t(v0), b0 = T({}, Sl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), x0 = _t(b0), S0 = T({}, cs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), _0 = _t(S0), N0 = T({}, Sl, {
    newState: 0,
    oldState: 0
  }), j0 = _t(N0), E0 = [9, 13, 27, 32], ac = hn && "CompositionEvent" in window, $a = null;
  hn && "documentMode" in document && ($a = document.documentMode);
  var T0 = hn && "TextEvent" in window && !$a, Df = hn && (!ac || $a && 8 < $a && 11 >= $a), zf = " ", wf = !1;
  function Uf(e, t) {
    switch (e) {
      case "keyup":
        return E0.indexOf(t.keyCode) !== -1;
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
  function Hf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Wl = !1;
  function R0(e, t) {
    switch (e) {
      case "compositionend":
        return Hf(t);
      case "keypress":
        return t.which !== 32 ? null : (wf = !0, zf);
      case "textInput":
        return e = t.data, e === zf && wf ? null : e;
      default:
        return null;
    }
  }
  function M0(e, t) {
    if (Wl)
      return e === "compositionend" || !ac && Uf(e, t) ? (e = Rf(), as = Pu = Gn = null, Wl = !1, e) : null;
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
        return Df && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var A0 = {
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
  function Lf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!A0[e.type] : t === "textarea";
  }
  function Bf(e, t, n, l) {
    Jl ? Il ? Il.push(l) : Il = [l] : Jl = l, t = Is(t, "onChange"), 0 < t.length && (n = new us(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Va = null, Qa = null;
  function C0(e) {
    xh(e, 0);
  }
  function rs(e) {
    var t = qa(e);
    if (bf(t)) return e;
  }
  function qf(e, t) {
    if (e === "change") return t;
  }
  var Gf = !1;
  if (hn) {
    var ic;
    if (hn) {
      var sc = "oninput" in document;
      if (!sc) {
        var kf = document.createElement("div");
        kf.setAttribute("oninput", "return;"), sc = typeof kf.oninput == "function";
      }
      ic = sc;
    } else ic = !1;
    Gf = ic && (!document.documentMode || 9 < document.documentMode);
  }
  function Yf() {
    Va && (Va.detachEvent("onpropertychange", Xf), Qa = Va = null);
  }
  function Xf(e) {
    if (e.propertyName === "value" && rs(Qa)) {
      var t = [];
      Bf(
        t,
        Qa,
        e,
        Ju(e)
      ), Tf(C0, t);
    }
  }
  function O0(e, t, n) {
    e === "focusin" ? (Yf(), Va = t, Qa = n, Va.attachEvent("onpropertychange", Xf)) : e === "focusout" && Yf();
  }
  function D0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return rs(Qa);
  }
  function z0(e, t) {
    if (e === "click") return rs(t);
  }
  function w0(e, t) {
    if (e === "input" || e === "change")
      return rs(t);
  }
  function U0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Dt = typeof Object.is == "function" ? Object.is : U0;
  function Za(e, t) {
    if (Dt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var s = n[l];
      if (!Be.call(t, s) || !Dt(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function $f(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Vf(e, t) {
    var n = $f(e);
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
      n = $f(n);
    }
  }
  function Qf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Qf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Zf(e) {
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
  function uc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var H0 = hn && "documentMode" in document && 11 >= document.documentMode, Pl = null, cc = null, Ka = null, rc = !1;
  function Kf(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    rc || Pl == null || Pl !== ns(l) || (l = Pl, "selectionStart" in l && uc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Ka && Za(Ka, l) || (Ka = l, l = Is(cc, "onSelect"), 0 < l.length && (t = new us(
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
  }, oc = {}, Ff = {};
  hn && (Ff = document.createElement("div").style, "AnimationEvent" in window || (delete ea.animationend.animation, delete ea.animationiteration.animation, delete ea.animationstart.animation), "TransitionEvent" in window || delete ea.transitionend.transition);
  function Nl(e) {
    if (oc[e]) return oc[e];
    if (!ea[e]) return e;
    var t = ea[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Ff)
        return oc[e] = t[n];
    return e;
  }
  var Jf = Nl("animationend"), If = Nl("animationiteration"), Wf = Nl("animationstart"), L0 = Nl("transitionrun"), B0 = Nl("transitionstart"), q0 = Nl("transitioncancel"), Pf = Nl("transitionend"), ed = /* @__PURE__ */ new Map(), fc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  fc.push("scrollEnd");
  function It(e, t) {
    ed.set(e, t), xl(t, [e]);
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
  }, Yt = [], ta = 0, dc = 0;
  function fs() {
    for (var e = ta, t = dc = ta = 0; t < e; ) {
      var n = Yt[t];
      Yt[t++] = null;
      var l = Yt[t];
      Yt[t++] = null;
      var s = Yt[t];
      Yt[t++] = null;
      var u = Yt[t];
      if (Yt[t++] = null, l !== null && s !== null) {
        var f = l.pending;
        f === null ? s.next = s : (s.next = f.next, f.next = s), l.pending = s;
      }
      u !== 0 && td(n, s, u);
    }
  }
  function ds(e, t, n, l) {
    Yt[ta++] = e, Yt[ta++] = t, Yt[ta++] = n, Yt[ta++] = l, dc |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function mc(e, t, n, l) {
    return ds(e, t, n, l), ms(e);
  }
  function jl(e, t) {
    return ds(e, null, null, t), ms(e);
  }
  function td(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var s = !1, u = e.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (s = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, s && t !== null && (s = 31 - Ot(n), e = u.hiddenUpdates, l = e[s], l === null ? e[s] = [t] : l.push(t), t.lane = n | 536870912), u) : null;
  }
  function ms(e) {
    if (50 < pi)
      throw pi = 0, _r = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var na = {};
  function G0(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, n, l) {
    return new G0(e, t, n, l);
  }
  function hc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function gn(e, t) {
    var n = e.alternate;
    return n === null ? (n = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function nd(e, t) {
    e.flags &= 65011714;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function hs(e, t, n, l, s, u) {
    var f = 0;
    if (l = e, typeof e == "function") hc(e) && (f = 1);
    else if (typeof e == "string")
      f = Vy(
        e,
        n,
        Q.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case I:
          return e = zt(31, n, t, s), e.elementType = I, e.lanes = u, e;
        case O:
          return El(n.children, s, u, t);
        case $:
          f = 8, s |= 24;
          break;
        case K:
          return e = zt(12, n, t, s | 2), e.elementType = K, e.lanes = u, e;
        case P:
          return e = zt(13, n, t, s), e.elementType = P, e.lanes = u, e;
        case ae:
          return e = zt(19, n, t, s), e.elementType = ae, e.lanes = u, e;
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
              case k:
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
    return t = zt(f, n, t, s), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function El(e, t, n, l) {
    return e = zt(7, e, l, t), e.lanes = n, e;
  }
  function gc(e, t, n) {
    return e = zt(6, e, null, t), e.lanes = n, e;
  }
  function ld(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function pc(e, t, n) {
    return t = zt(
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
  var ad = /* @__PURE__ */ new WeakMap();
  function Xt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = ad.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Xe(t)
      }, ad.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Xe(t)
    };
  }
  var la = [], aa = 0, gs = null, Fa = 0, $t = [], Vt = 0, kn = null, an = 1, sn = "";
  function pn(e, t) {
    la[aa++] = Fa, la[aa++] = gs, gs = e, Fa = t;
  }
  function id(e, t, n) {
    $t[Vt++] = an, $t[Vt++] = sn, $t[Vt++] = kn, kn = e;
    var l = an;
    e = sn;
    var s = 32 - Ot(l) - 1;
    l &= ~(1 << s), n += 1;
    var u = 32 - Ot(t) + s;
    if (30 < u) {
      var f = s - s % 5;
      u = (l & (1 << f) - 1).toString(32), l >>= f, s -= f, an = 1 << 32 - Ot(t) + s | n << s | l, sn = u + e;
    } else
      an = 1 << u | n << s | l, sn = e;
  }
  function vc(e) {
    e.return !== null && (pn(e, 1), id(e, 1, 0));
  }
  function yc(e) {
    for (; e === gs; )
      gs = la[--aa], la[aa] = null, Fa = la[--aa], la[aa] = null;
    for (; e === kn; )
      kn = $t[--Vt], $t[Vt] = null, sn = $t[--Vt], $t[Vt] = null, an = $t[--Vt], $t[Vt] = null;
  }
  function sd(e, t) {
    $t[Vt++] = an, $t[Vt++] = sn, $t[Vt++] = kn, an = t.id, sn = t.overflow, kn = e;
  }
  var ct = null, ke = null, be = !1, Yn = null, Qt = !1, bc = Error(o(519));
  function Xn(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ja(Xt(t, e)), bc;
  }
  function ud(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[ut] = e, t[St] = l, n) {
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
        ge("invalid", t), xf(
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
        ge("invalid", t), _f(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || jh(t.textContent, n) ? (l.popover != null && (ge("beforetoggle", t), ge("toggle", t)), l.onScroll != null && ge("scroll", t), l.onScrollEnd != null && ge("scrollend", t), l.onClick != null && (t.onclick = mn), t = !0) : t = !1, t || Xn(e, !0);
  }
  function cd(e) {
    for (ct = e.return; ct; )
      switch (ct.tag) {
        case 5:
        case 31:
        case 13:
          Qt = !1;
          return;
        case 27:
        case 3:
          Qt = !0;
          return;
        default:
          ct = ct.return;
      }
  }
  function ia(e) {
    if (e !== ct) return !1;
    if (!be) return cd(e), be = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Lr(e.type, e.memoizedProps)), n = !n), n && ke && Xn(e), cd(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      ke = zh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      ke = zh(e);
    } else
      t === 27 ? (t = ke, ll(e.type) ? (e = Yr, Yr = null, ke = e) : ke = t) : ke = ct ? Kt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Tl() {
    ke = ct = null, be = !1;
  }
  function xc() {
    var e = Yn;
    return e !== null && (Tt === null ? Tt = e : Tt.push.apply(
      Tt,
      e
    ), Yn = null), e;
  }
  function Ja(e) {
    Yn === null ? Yn = [e] : Yn.push(e);
  }
  var Sc = _(null), Rl = null, vn = null;
  function $n(e, t, n) {
    G(Sc, t._currentValue), t._currentValue = n;
  }
  function yn(e) {
    e._currentValue = Sc.current, H(Sc);
  }
  function _c(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Nc(e, t, n, l) {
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
              u.lanes |= n, m = u.alternate, m !== null && (m.lanes |= n), _c(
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
        f.lanes |= n, u = f.alternate, u !== null && (u.lanes |= n), _c(f, n, e), f = null;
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
          Dt(s.pendingProps.value, f.value) || (e !== null ? e.push(m) : e = [m]);
        }
      } else if (s === de.current) {
        if (f = s.alternate, f === null) throw Error(o(387));
        f.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(Ni) : e = [Ni]);
      }
      s = s.return;
    }
    e !== null && Nc(
      t,
      e,
      n,
      l
    ), t.flags |= 262144;
  }
  function ps(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Dt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ml(e) {
    Rl = e, vn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function rt(e) {
    return rd(Rl, e);
  }
  function vs(e, t) {
    return Rl === null && Ml(e), rd(e, t);
  }
  function rd(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, vn === null) {
      if (e === null) throw Error(o(308));
      vn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else vn = vn.next = t;
    return n;
  }
  var k0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, Y0 = a.unstable_scheduleCallback, X0 = a.unstable_NormalPriority, Pe = {
    $$typeof: F,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function jc() {
    return {
      controller: new k0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ia(e) {
    e.refCount--, e.refCount === 0 && Y0(X0, function() {
      e.controller.abort();
    });
  }
  var Wa = null, Ec = 0, ua = 0, ca = null;
  function $0(e, t) {
    if (Wa === null) {
      var n = Wa = [];
      Ec = 0, ua = Mr(), ca = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Ec++, t.then(od, od), t;
  }
  function od() {
    if (--Ec === 0 && Wa !== null) {
      ca !== null && (ca.status = "fulfilled");
      var e = Wa;
      Wa = null, ua = 0, ca = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function V0(e, t) {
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
  var fd = D.S;
  D.S = function(e, t) {
    Km = Ge(), typeof t == "object" && t !== null && typeof t.then == "function" && $0(e, t), fd !== null && fd(e, t);
  };
  var Al = _(null);
  function Tc() {
    var e = Al.current;
    return e !== null ? e : Ue.pooledCache;
  }
  function ys(e, t) {
    t === null ? G(Al, Al.current) : G(Al, t.pool);
  }
  function dd() {
    var e = Tc();
    return e === null ? null : { parent: Pe._currentValue, pool: e };
  }
  var ra = Error(o(460)), Rc = Error(o(474)), bs = Error(o(542)), xs = { then: function() {
  } };
  function md(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function hd(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(mn, mn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, pd(e), e;
      default:
        if (typeof t.status == "string") t.then(mn, mn);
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
            throw e = t.reason, pd(e), e;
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
  function gd() {
    if (Ol === null) throw Error(o(459));
    var e = Ol;
    return Ol = null, e;
  }
  function pd(e) {
    if (e === ra || e === bs)
      throw Error(o(483));
  }
  var oa = null, Pa = 0;
  function Ss(e) {
    var t = Pa;
    return Pa += 1, oa === null && (oa = []), hd(oa, e, t);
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
  function vd(e) {
    function t(E, x) {
      if (e) {
        var R = E.deletions;
        R === null ? (E.deletions = [x], E.flags |= 16) : R.push(x);
      }
    }
    function n(E, x) {
      if (!e) return null;
      for (; x !== null; )
        t(E, x), x = x.sibling;
      return null;
    }
    function l(E) {
      for (var x = /* @__PURE__ */ new Map(); E !== null; )
        E.key !== null ? x.set(E.key, E) : x.set(E.index, E), E = E.sibling;
      return x;
    }
    function s(E, x) {
      return E = gn(E, x), E.index = 0, E.sibling = null, E;
    }
    function u(E, x, R) {
      return E.index = R, e ? (R = E.alternate, R !== null ? (R = R.index, R < x ? (E.flags |= 67108866, x) : R) : (E.flags |= 67108866, x)) : (E.flags |= 1048576, x);
    }
    function f(E) {
      return e && E.alternate === null && (E.flags |= 67108866), E;
    }
    function m(E, x, R, U) {
      return x === null || x.tag !== 6 ? (x = gc(R, E.mode, U), x.return = E, x) : (x = s(x, R), x.return = E, x);
    }
    function b(E, x, R, U) {
      var W = R.type;
      return W === O ? z(
        E,
        x,
        R.props.children,
        U,
        R.key
      ) : x !== null && (x.elementType === W || typeof W == "object" && W !== null && W.$$typeof === te && Cl(W) === x.type) ? (x = s(x, R.props), ei(x, R), x.return = E, x) : (x = hs(
        R.type,
        R.key,
        R.props,
        null,
        E.mode,
        U
      ), ei(x, R), x.return = E, x);
    }
    function M(E, x, R, U) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== R.containerInfo || x.stateNode.implementation !== R.implementation ? (x = pc(R, E.mode, U), x.return = E, x) : (x = s(x, R.children || []), x.return = E, x);
    }
    function z(E, x, R, U, W) {
      return x === null || x.tag !== 7 ? (x = El(
        R,
        E.mode,
        U,
        W
      ), x.return = E, x) : (x = s(x, R), x.return = E, x);
    }
    function L(E, x, R) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return x = gc(
          "" + x,
          E.mode,
          R
        ), x.return = E, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case w:
            return R = hs(
              x.type,
              x.key,
              x.props,
              null,
              E.mode,
              R
            ), ei(R, x), R.return = E, R;
          case B:
            return x = pc(
              x,
              E.mode,
              R
            ), x.return = E, x;
          case te:
            return x = Cl(x), L(E, x, R);
        }
        if (Ne(x) || me(x))
          return x = El(
            x,
            E.mode,
            R,
            null
          ), x.return = E, x;
        if (typeof x.then == "function")
          return L(E, Ss(x), R);
        if (x.$$typeof === F)
          return L(
            E,
            vs(E, x),
            R
          );
        _s(E, x);
      }
      return null;
    }
    function A(E, x, R, U) {
      var W = x !== null ? x.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return W !== null ? null : m(E, x, "" + R, U);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case w:
            return R.key === W ? b(E, x, R, U) : null;
          case B:
            return R.key === W ? M(E, x, R, U) : null;
          case te:
            return R = Cl(R), A(E, x, R, U);
        }
        if (Ne(R) || me(R))
          return W !== null ? null : z(E, x, R, U, null);
        if (typeof R.then == "function")
          return A(
            E,
            x,
            Ss(R),
            U
          );
        if (R.$$typeof === F)
          return A(
            E,
            x,
            vs(E, R),
            U
          );
        _s(E, R);
      }
      return null;
    }
    function C(E, x, R, U, W) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return E = E.get(R) || null, m(x, E, "" + U, W);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case w:
            return E = E.get(
              U.key === null ? R : U.key
            ) || null, b(x, E, U, W);
          case B:
            return E = E.get(
              U.key === null ? R : U.key
            ) || null, M(x, E, U, W);
          case te:
            return U = Cl(U), C(
              E,
              x,
              R,
              U,
              W
            );
        }
        if (Ne(U) || me(U))
          return E = E.get(R) || null, z(x, E, U, W, null);
        if (typeof U.then == "function")
          return C(
            E,
            x,
            R,
            Ss(U),
            W
          );
        if (U.$$typeof === F)
          return C(
            E,
            x,
            R,
            vs(x, U),
            W
          );
        _s(x, U);
      }
      return null;
    }
    function Z(E, x, R, U) {
      for (var W = null, je = null, J = x, oe = x = 0, ve = null; J !== null && oe < R.length; oe++) {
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
        e && J && Ee.alternate === null && t(E, J), x = u(Ee, x, oe), je === null ? W = Ee : je.sibling = Ee, je = Ee, J = ve;
      }
      if (oe === R.length)
        return n(E, J), be && pn(E, oe), W;
      if (J === null) {
        for (; oe < R.length; oe++)
          J = L(E, R[oe], U), J !== null && (x = u(
            J,
            x,
            oe
          ), je === null ? W = J : je.sibling = J, je = J);
        return be && pn(E, oe), W;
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
        ), x = u(
          ve,
          x,
          oe
        ), je === null ? W = ve : je.sibling = ve, je = ve);
      return e && J.forEach(function(cl) {
        return t(E, cl);
      }), be && pn(E, oe), W;
    }
    function le(E, x, R, U) {
      if (R == null) throw Error(o(151));
      for (var W = null, je = null, J = x, oe = x = 0, ve = null, Ee = R.next(); J !== null && !Ee.done; oe++, Ee = R.next()) {
        J.index > oe ? (ve = J, J = null) : ve = J.sibling;
        var cl = A(E, J, Ee.value, U);
        if (cl === null) {
          J === null && (J = ve);
          break;
        }
        e && J && cl.alternate === null && t(E, J), x = u(cl, x, oe), je === null ? W = cl : je.sibling = cl, je = cl, J = ve;
      }
      if (Ee.done)
        return n(E, J), be && pn(E, oe), W;
      if (J === null) {
        for (; !Ee.done; oe++, Ee = R.next())
          Ee = L(E, Ee.value, U), Ee !== null && (x = u(Ee, x, oe), je === null ? W = Ee : je.sibling = Ee, je = Ee);
        return be && pn(E, oe), W;
      }
      for (J = l(J); !Ee.done; oe++, Ee = R.next())
        Ee = C(J, E, oe, Ee.value, U), Ee !== null && (e && Ee.alternate !== null && J.delete(Ee.key === null ? oe : Ee.key), x = u(Ee, x, oe), je === null ? W = Ee : je.sibling = Ee, je = Ee);
      return e && J.forEach(function(n1) {
        return t(E, n1);
      }), be && pn(E, oe), W;
    }
    function we(E, x, R, U) {
      if (typeof R == "object" && R !== null && R.type === O && R.key === null && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case w:
            e: {
              for (var W = R.key; x !== null; ) {
                if (x.key === W) {
                  if (W = R.type, W === O) {
                    if (x.tag === 7) {
                      n(
                        E,
                        x.sibling
                      ), U = s(
                        x,
                        R.props.children
                      ), U.return = E, E = U;
                      break e;
                    }
                  } else if (x.elementType === W || typeof W == "object" && W !== null && W.$$typeof === te && Cl(W) === x.type) {
                    n(
                      E,
                      x.sibling
                    ), U = s(x, R.props), ei(U, R), U.return = E, E = U;
                    break e;
                  }
                  n(E, x);
                  break;
                } else t(E, x);
                x = x.sibling;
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
          case B:
            e: {
              for (W = R.key; x !== null; ) {
                if (x.key === W)
                  if (x.tag === 4 && x.stateNode.containerInfo === R.containerInfo && x.stateNode.implementation === R.implementation) {
                    n(
                      E,
                      x.sibling
                    ), U = s(x, R.children || []), U.return = E, E = U;
                    break e;
                  } else {
                    n(E, x);
                    break;
                  }
                else t(E, x);
                x = x.sibling;
              }
              U = pc(R, E.mode, U), U.return = E, E = U;
            }
            return f(E);
          case te:
            return R = Cl(R), we(
              E,
              x,
              R,
              U
            );
        }
        if (Ne(R))
          return Z(
            E,
            x,
            R,
            U
          );
        if (me(R)) {
          if (W = me(R), typeof W != "function") throw Error(o(150));
          return R = W.call(R), le(
            E,
            x,
            R,
            U
          );
        }
        if (typeof R.then == "function")
          return we(
            E,
            x,
            Ss(R),
            U
          );
        if (R.$$typeof === F)
          return we(
            E,
            x,
            vs(E, R),
            U
          );
        _s(E, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint" ? (R = "" + R, x !== null && x.tag === 6 ? (n(E, x.sibling), U = s(x, R), U.return = E, E = U) : (n(E, x), U = gc(R, E.mode, U), U.return = E, E = U), f(E)) : n(E, x);
    }
    return function(E, x, R, U) {
      try {
        Pa = 0;
        var W = we(
          E,
          x,
          R,
          U
        );
        return oa = null, W;
      } catch (J) {
        if (J === ra || J === bs) throw J;
        var je = zt(29, J, null, E.mode);
        return je.lanes = U, je.return = E, je;
      } finally {
      }
    };
  }
  var Dl = vd(!0), yd = vd(!1), Vn = !1;
  function Mc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ac(e, t) {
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
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = ms(e), td(e, null, n), t;
    }
    return ds(e, l, t, n), ms(e);
  }
  function ti(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, rf(e, n);
    }
  }
  function Cc(e, t) {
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
  var Oc = !1;
  function ni() {
    if (Oc) {
      var e = ca;
      if (e !== null) throw e;
    }
  }
  function li(e, t, n, l) {
    Oc = !1;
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
      var L = s.baseState;
      f = 0, z = M = b = null, m = u;
      do {
        var A = m.lane & -536870913, C = A !== m.lane;
        if (C ? (pe & A) === A : (l & A) === A) {
          A !== 0 && A === ua && (Oc = !0), z !== null && (z = z.next = {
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
                  L = Z.call(we, L, A);
                  break e;
                }
                L = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = le.payload, A = typeof Z == "function" ? Z.call(we, L, A) : Z, A == null) break e;
                L = T({}, L, A);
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
          }, z === null ? (M = z = C, b = L) : z = z.next = C, f |= A;
        if (m = m.next, m === null) {
          if (m = s.shared.pending, m === null)
            break;
          C = m, m = C.next, C.next = null, s.lastBaseUpdate = C, s.shared.pending = null;
        }
      } while (!0);
      z === null && (b = L), s.baseState = b, s.firstBaseUpdate = M, s.lastBaseUpdate = z, u === null && (s.shared.lanes = 0), Wn |= f, e.lanes = f, e.memoizedState = L;
    }
  }
  function bd(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function xd(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        bd(n[e], t);
  }
  var fa = _(null), Ns = _(0);
  function Sd(e, t) {
    e = Rn, G(Ns, e), G(fa, t), Rn = e | t.baseLanes;
  }
  function Dc() {
    G(Ns, Rn), G(fa, fa.current);
  }
  function zc() {
    Rn = Ns.current, H(fa), H(Ns);
  }
  var wt = _(null), Zt = null;
  function Kn(e) {
    var t = e.alternate;
    G(Ie, Ie.current & 1), G(wt, e), Zt === null && (t === null || fa.current !== null || t.memoizedState !== null) && (Zt = e);
  }
  function wc(e) {
    G(Ie, Ie.current), G(wt, e), Zt === null && (Zt = e);
  }
  function _d(e) {
    e.tag === 22 ? (G(Ie, Ie.current), G(wt, e), Zt === null && (Zt = e)) : Fn();
  }
  function Fn() {
    G(Ie, Ie.current), G(wt, wt.current);
  }
  function Ut(e) {
    H(wt), Zt === e && (Zt = null), H(Ie);
  }
  var Ie = _(0);
  function js(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Gr(n) || kr(n)))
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
  var bn = 0, re = null, De = null, et = null, Es = !1, da = !1, zl = !1, Ts = 0, ai = 0, ma = null, Q0 = 0;
  function Qe() {
    throw Error(o(321));
  }
  function Uc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Dt(e[n], t[n])) return !1;
    return !0;
  }
  function Hc(e, t, n, l, s, u) {
    return bn = u, re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? im : Ic, zl = !1, u = n(l, s), zl = !1, da && (u = jd(
      t,
      n,
      l,
      s
    )), Nd(e), u;
  }
  function Nd(e) {
    D.H = ui;
    var t = De !== null && De.next !== null;
    if (bn = 0, et = De = re = null, Es = !1, ai = 0, ma = null, t) throw Error(o(300));
    e === null || tt || (e = e.dependencies, e !== null && ps(e) && (tt = !0));
  }
  function jd(e, t, n, l) {
    re = e;
    var s = 0;
    do {
      if (da && (ma = null), ai = 0, da = !1, 25 <= s) throw Error(o(301));
      if (s += 1, et = De = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      D.H = sm, u = t(n, l);
    } while (da);
    return u;
  }
  function Z0() {
    var e = D.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? ii(t) : t, e = e.useState()[0], (De !== null ? De.memoizedState : null) !== e && (re.flags |= 1024), t;
  }
  function Lc() {
    var e = Ts !== 0;
    return Ts = 0, e;
  }
  function Bc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function qc(e) {
    if (Es) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Es = !1;
    }
    bn = 0, et = De = re = null, da = !1, ai = Ts = 0, ma = null;
  }
  function pt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return et === null ? re.memoizedState = et = e : et = et.next = e, et;
  }
  function We() {
    if (De === null) {
      var e = re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = De.next;
    var t = et === null ? re.memoizedState : et.next;
    if (t !== null)
      et = t, De = e;
    else {
      if (e === null)
        throw re.alternate === null ? Error(o(467)) : Error(o(310));
      De = e, e = {
        memoizedState: De.memoizedState,
        baseState: De.baseState,
        baseQueue: De.baseQueue,
        queue: De.queue,
        next: null
      }, et === null ? re.memoizedState = et = e : et = et.next = e;
    }
    return et;
  }
  function Rs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ii(e) {
    var t = ai;
    return ai += 1, ma === null && (ma = []), e = hd(ma, e, t), t = re, (et === null ? t.memoizedState : et.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? im : Ic), e;
  }
  function Ms(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return ii(e);
      if (e.$$typeof === F) return rt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Gc(e) {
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
  function xn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function As(e) {
    var t = We();
    return kc(t, De, e);
  }
  function kc(e, t, n) {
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
        var L = M.lane & -536870913;
        if (L !== M.lane ? (pe & L) === L : (bn & L) === L) {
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
            }), L === ua && (z = !0);
          else if ((bn & A) === A) {
            M = M.next, A === ua && (z = !0);
            continue;
          } else
            L = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, b === null ? (m = b = L, f = u) : b = b.next = L, re.lanes |= A, Wn |= A;
          L = M.action, zl && n(u, L), u = M.hasEagerState ? M.eagerState : n(u, L);
        } else
          A = {
            lane: L,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, b === null ? (m = b = A, f = u) : b = b.next = A, re.lanes |= L, Wn |= L;
        M = M.next;
      } while (M !== null && M !== t);
      if (b === null ? f = u : b.next = m, !Dt(u, e.memoizedState) && (tt = !0, z && (n = ca, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = f, e.baseQueue = b, l.lastRenderedState = u;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Yc(e) {
    var t = We(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, s = n.pending, u = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var f = s = s.next;
      do
        u = e(u, f.action), f = f.next;
      while (f !== s);
      Dt(u, t.memoizedState) || (tt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function Ed(e, t, n) {
    var l = re, s = We(), u = be;
    if (u) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = t();
    var f = !Dt(
      (De || s).memoizedState,
      n
    );
    if (f && (s.memoizedState = n, tt = !0), s = s.queue, Vc(Md.bind(null, l, s, e), [
      e
    ]), s.getSnapshot !== t || f || et !== null && et.memoizedState.tag & 1) {
      if (l.flags |= 2048, ha(
        9,
        { destroy: void 0 },
        Rd.bind(
          null,
          l,
          s,
          n,
          t
        ),
        null
      ), Ue === null) throw Error(o(349));
      u || (bn & 127) !== 0 || Td(l, t, n);
    }
    return n;
  }
  function Td(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = re.updateQueue, t === null ? (t = Rs(), re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Rd(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Ad(t) && Cd(e);
  }
  function Md(e, t, n) {
    return n(function() {
      Ad(t) && Cd(e);
    });
  }
  function Ad(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Dt(e, n);
    } catch {
      return !0;
    }
  }
  function Cd(e) {
    var t = jl(e, 2);
    t !== null && Rt(t, e, 2);
  }
  function Xc(e) {
    var t = pt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), zl) {
        Bn(!0);
        try {
          n();
        } finally {
          Bn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: xn,
      lastRenderedState: e
    }, t;
  }
  function Od(e, t, n, l) {
    return e.baseState = n, kc(
      e,
      De,
      typeof l == "function" ? l : xn
    );
  }
  function K0(e, t, n, l, s) {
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
      D.T !== null ? n(!0) : u.isTransition = !1, l(u), n = t.pending, n === null ? (u.next = t.pending = u, Dd(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function Dd(e, t) {
    var n = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var u = D.T, f = {};
      D.T = f;
      try {
        var m = n(s, l), b = D.S;
        b !== null && b(f, m), zd(e, t, m);
      } catch (M) {
        $c(e, t, M);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), D.T = u;
      }
    } else
      try {
        u = n(s, l), zd(e, t, u);
      } catch (M) {
        $c(e, t, M);
      }
  }
  function zd(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        wd(e, t, l);
      },
      function(l) {
        return $c(e, t, l);
      }
    ) : wd(e, t, n);
  }
  function wd(e, t, n) {
    t.status = "fulfilled", t.value = n, Ud(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Dd(e, n)));
  }
  function $c(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, Ud(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function Ud(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Hd(e, t) {
    return t;
  }
  function Ld(e, t) {
    if (be) {
      var n = Ue.formState;
      if (n !== null) {
        e: {
          var l = re;
          if (be) {
            if (ke) {
              t: {
                for (var s = ke, u = Qt; s.nodeType !== 8; ) {
                  if (!u) {
                    s = null;
                    break t;
                  }
                  if (s = Kt(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                u = s.data, s = u === "F!" || u === "F" ? s : null;
              }
              if (s) {
                ke = Kt(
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
    return n = pt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hd,
      lastRenderedState: t
    }, n.queue = l, n = nm.bind(
      null,
      re,
      l
    ), l.dispatch = n, l = Xc(!1), u = Jc.bind(
      null,
      re,
      !1,
      l.queue
    ), l = pt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, n = K0.bind(
      null,
      re,
      s,
      u,
      n
    ), s.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function Bd(e) {
    var t = We();
    return qd(t, De, e);
  }
  function qd(e, t, n) {
    if (t = kc(
      e,
      t,
      Hd
    )[0], e = As(xn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = ii(t);
      } catch (f) {
        throw f === ra ? bs : f;
      }
    else l = t;
    t = We();
    var s = t.queue, u = s.dispatch;
    return n !== t.memoizedState && (re.flags |= 2048, ha(
      9,
      { destroy: void 0 },
      F0.bind(null, s, n),
      null
    )), [l, u, e];
  }
  function F0(e, t) {
    e.action = t;
  }
  function Gd(e) {
    var t = We(), n = De;
    if (n !== null)
      return qd(t, n, e);
    We(), t = t.memoizedState, n = We();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function ha(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = re.updateQueue, t === null && (t = Rs(), re.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function kd() {
    return We().memoizedState;
  }
  function Cs(e, t, n, l) {
    var s = pt();
    re.flags |= e, s.memoizedState = ha(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function Os(e, t, n, l) {
    var s = We();
    l = l === void 0 ? null : l;
    var u = s.memoizedState.inst;
    De !== null && l !== null && Uc(l, De.memoizedState.deps) ? s.memoizedState = ha(t, u, n, l) : (re.flags |= e, s.memoizedState = ha(
      1 | t,
      u,
      n,
      l
    ));
  }
  function Yd(e, t) {
    Cs(8390656, 8, e, t);
  }
  function Vc(e, t) {
    Os(2048, 8, e, t);
  }
  function J0(e) {
    re.flags |= 4;
    var t = re.updateQueue;
    if (t === null)
      t = Rs(), re.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Xd(e) {
    var t = We().memoizedState;
    return J0({ ref: t, nextImpl: e }), function() {
      if ((Re & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function $d(e, t) {
    return Os(4, 2, e, t);
  }
  function Vd(e, t) {
    return Os(4, 4, e, t);
  }
  function Qd(e, t) {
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
  function Zd(e, t, n) {
    n = n != null ? n.concat([e]) : null, Os(4, 4, Qd.bind(null, t, e), n);
  }
  function Qc() {
  }
  function Kd(e, t) {
    var n = We();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && Uc(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function Fd(e, t) {
    var n = We();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && Uc(t, l[1]))
      return l[0];
    if (l = e(), zl) {
      Bn(!0);
      try {
        e();
      } finally {
        Bn(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function Zc(e, t, n) {
    return n === void 0 || (bn & 1073741824) !== 0 && (pe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Jm(), re.lanes |= e, Wn |= e, n);
  }
  function Jd(e, t, n, l) {
    return Dt(n, t) ? n : fa.current !== null ? (e = Zc(e, n, l), Dt(e, t) || (tt = !0), e) : (bn & 42) === 0 || (bn & 1073741824) !== 0 && (pe & 261930) === 0 ? (tt = !0, e.memoizedState = n) : (e = Jm(), re.lanes |= e, Wn |= e, t);
  }
  function Id(e, t, n, l, s) {
    var u = X.p;
    X.p = u !== 0 && 8 > u ? u : 8;
    var f = D.T, m = {};
    D.T = m, Jc(e, !1, t, n);
    try {
      var b = s(), M = D.S;
      if (M !== null && M(m, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var z = V0(
          b,
          l
        );
        si(
          e,
          t,
          z,
          Bt(e)
        );
      } else
        si(
          e,
          t,
          l,
          Bt(e)
        );
    } catch (L) {
      si(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: L },
        Bt()
      );
    } finally {
      X.p = u, f !== null && m.types !== null && (f.types = m.types), D.T = f;
    }
  }
  function I0() {
  }
  function Kc(e, t, n, l) {
    if (e.tag !== 5) throw Error(o(476));
    var s = Wd(e).queue;
    Id(
      e,
      s,
      t,
      ee,
      n === null ? I0 : function() {
        return Pd(e), n(l);
      }
    );
  }
  function Wd(e) {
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
        lastRenderedReducer: xn,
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
        lastRenderedReducer: xn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Pd(e) {
    var t = Wd(e);
    t.next === null && (t = e.alternate.memoizedState), si(
      e,
      t.next.queue,
      {},
      Bt()
    );
  }
  function Fc() {
    return rt(Ni);
  }
  function em() {
    return We().memoizedState;
  }
  function tm() {
    return We().memoizedState;
  }
  function W0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Bt();
          e = Qn(n);
          var l = Zn(t, e, n);
          l !== null && (Rt(l, t, n), ti(l, t, n)), t = { cache: jc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function P0(e, t, n) {
    var l = Bt();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ds(e) ? lm(t, n) : (n = mc(e, t, n, l), n !== null && (Rt(n, e, l), am(n, t, l)));
  }
  function nm(e, t, n) {
    var l = Bt();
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
    if (Ds(e)) lm(t, s);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var f = t.lastRenderedState, m = u(f, n);
          if (s.hasEagerState = !0, s.eagerState = m, Dt(m, f))
            return ds(e, t, s, 0), Ue === null && fs(), !1;
        } catch {
        } finally {
        }
      if (n = mc(e, t, s, l), n !== null)
        return Rt(n, e, l), am(n, t, l), !0;
    }
    return !1;
  }
  function Jc(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: Mr(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ds(e)) {
      if (t) throw Error(o(479));
    } else
      t = mc(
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
  function lm(e, t) {
    da = Es = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function am(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, rf(e, n);
    }
  }
  var ui = {
    readContext: rt,
    use: Ms,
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
  ui.useEffectEvent = Qe;
  var im = {
    readContext: rt,
    use: Ms,
    useCallback: function(e, t) {
      return pt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: rt,
    useEffect: Yd,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Cs(
        4194308,
        4,
        Qd.bind(null, t, e),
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
      var n = pt();
      t = t === void 0 ? null : t;
      var l = e();
      if (zl) {
        Bn(!0);
        try {
          e();
        } finally {
          Bn(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = pt();
      if (n !== void 0) {
        var s = n(t);
        if (zl) {
          Bn(!0);
          try {
            n(t);
          } finally {
            Bn(!1);
          }
        }
      } else s = t;
      return l.memoizedState = l.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, l.queue = e, e = e.dispatch = P0.bind(
        null,
        re,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = pt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Xc(e);
      var t = e.queue, n = nm.bind(null, re, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Qc,
    useDeferredValue: function(e, t) {
      var n = pt();
      return Zc(n, e, t);
    },
    useTransition: function() {
      var e = Xc(!1);
      return e = Id.bind(
        null,
        re,
        e.queue,
        !0,
        !1
      ), pt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = re, s = pt();
      if (be) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = t(), Ue === null)
          throw Error(o(349));
        (pe & 127) !== 0 || Td(l, t, n);
      }
      s.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return s.queue = u, Yd(Md.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, ha(
        9,
        { destroy: void 0 },
        Rd.bind(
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
      var e = pt(), t = Ue.identifierPrefix;
      if (be) {
        var n = sn, l = an;
        n = (l & ~(1 << 32 - Ot(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ts++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Q0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Fc,
    useFormState: Ld,
    useActionState: Ld,
    useOptimistic: function(e) {
      var t = pt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = Jc.bind(
        null,
        re,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Gc,
    useCacheRefresh: function() {
      return pt().memoizedState = W0.bind(
        null,
        re
      );
    },
    useEffectEvent: function(e) {
      var t = pt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Re & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Ic = {
    readContext: rt,
    use: Ms,
    useCallback: Kd,
    useContext: rt,
    useEffect: Vc,
    useImperativeHandle: Zd,
    useInsertionEffect: $d,
    useLayoutEffect: Vd,
    useMemo: Fd,
    useReducer: As,
    useRef: kd,
    useState: function() {
      return As(xn);
    },
    useDebugValue: Qc,
    useDeferredValue: function(e, t) {
      var n = We();
      return Jd(
        n,
        De.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = As(xn)[0], t = We().memoizedState;
      return [
        typeof e == "boolean" ? e : ii(e),
        t
      ];
    },
    useSyncExternalStore: Ed,
    useId: em,
    useHostTransitionStatus: Fc,
    useFormState: Bd,
    useActionState: Bd,
    useOptimistic: function(e, t) {
      var n = We();
      return Od(n, De, e, t);
    },
    useMemoCache: Gc,
    useCacheRefresh: tm
  };
  Ic.useEffectEvent = Xd;
  var sm = {
    readContext: rt,
    use: Ms,
    useCallback: Kd,
    useContext: rt,
    useEffect: Vc,
    useImperativeHandle: Zd,
    useInsertionEffect: $d,
    useLayoutEffect: Vd,
    useMemo: Fd,
    useReducer: Yc,
    useRef: kd,
    useState: function() {
      return Yc(xn);
    },
    useDebugValue: Qc,
    useDeferredValue: function(e, t) {
      var n = We();
      return De === null ? Zc(n, e, t) : Jd(
        n,
        De.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Yc(xn)[0], t = We().memoizedState;
      return [
        typeof e == "boolean" ? e : ii(e),
        t
      ];
    },
    useSyncExternalStore: Ed,
    useId: em,
    useHostTransitionStatus: Fc,
    useFormState: Gd,
    useActionState: Gd,
    useOptimistic: function(e, t) {
      var n = We();
      return De !== null ? Od(n, De, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Gc,
    useCacheRefresh: tm
  };
  sm.useEffectEvent = Xd;
  function Wc(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Pc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = Bt(), s = Qn(l);
      s.payload = t, n != null && (s.callback = n), t = Zn(e, s, l), t !== null && (Rt(t, e, l), ti(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = Bt(), s = Qn(l);
      s.tag = 1, s.payload = t, n != null && (s.callback = n), t = Zn(e, s, l), t !== null && (Rt(t, e, l), ti(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Bt(), l = Qn(n);
      l.tag = 2, t != null && (l.callback = t), t = Zn(e, l, n), t !== null && (Rt(t, e, n), ti(t, e, n));
    }
  };
  function um(e, t, n, l, s, u, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, f) : t.prototype && t.prototype.isPureReactComponent ? !Za(n, l) || !Za(s, u) : !0;
  }
  function cm(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && Pc.enqueueReplaceState(t, t.state, null);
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
  function rm(e) {
    os(e);
  }
  function om(e) {
    console.error(e);
  }
  function fm(e) {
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
  function dm(e, t, n) {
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
  function er(e, t, n) {
    return n = Qn(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      zs(e, t);
    }, n;
  }
  function mm(e) {
    return e = Qn(e), e.tag = 3, e;
  }
  function hm(e, t, n, l) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = l.value;
      e.payload = function() {
        return s(u);
      }, e.callback = function() {
        dm(t, n, l);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      dm(t, n, l), typeof s != "function" && (Pn === null ? Pn = /* @__PURE__ */ new Set([this]) : Pn.add(this));
      var m = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function ey(e, t, n, l, s) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && sa(
        t,
        n,
        s,
        !0
      ), n = wt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
            return Zt === null ? Vs() : n.alternate === null && Ze === 0 && (Ze = 3), n.flags &= -257, n.flags |= 65536, n.lanes = s, l === xs ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Er(e, l, s)), !1;
          case 22:
            return n.flags |= 65536, l === xs ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), Er(e, l, s)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return Er(e, l, s), Vs(), !1;
    }
    if (be)
      return t = wt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== bc && (e = Error(o(422), { cause: l }), Ja(Xt(e, n)))) : (l !== bc && (t = Error(o(423), {
        cause: l
      }), Ja(
        Xt(t, n)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = Xt(l, n), s = er(
        e.stateNode,
        l,
        s
      ), Cc(e, s), Ze !== 4 && (Ze = 2)), !1;
    var u = Error(o(520), { cause: l });
    if (u = Xt(u, n), gi === null ? gi = [u] : gi.push(u), Ze !== 4 && (Ze = 2), t === null) return !0;
    l = Xt(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = s & -s, n.lanes |= e, e = er(n.stateNode, l, e), Cc(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Pn === null || !Pn.has(u))))
            return n.flags |= 65536, s &= -s, n.lanes |= s, s = mm(s), hm(
              s,
              e,
              n,
              l
            ), Cc(n, s), !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var tr = Error(o(461)), tt = !1;
  function ot(e, t, n, l) {
    t.child = e === null ? yd(t, null, n, l) : Dl(
      t,
      e.child,
      n,
      l
    );
  }
  function gm(e, t, n, l, s) {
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
    ), m = Lc(), e !== null && !tt ? (Bc(e, t, s), Sn(e, t, s)) : (be && m && vc(t), t.flags |= 1, ot(e, t, l, s), t.child);
  }
  function pm(e, t, n, l, s) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !hc(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, vm(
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
    if (u = e.child, !rr(e, s)) {
      var f = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Za, n(f, l) && e.ref === t.ref)
        return Sn(e, t, s);
    }
    return t.flags |= 1, e = gn(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function vm(e, t, n, l, s) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Za(u, l) && e.ref === t.ref)
        if (tt = !1, t.pendingProps = l = u, rr(e, s))
          (e.flags & 131072) !== 0 && (tt = !0);
        else
          return t.lanes = e.lanes, Sn(e, t, s);
    }
    return nr(
      e,
      t,
      n,
      l,
      s
    );
  }
  function ym(e, t, n, l) {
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
        return bm(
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
        ), u !== null ? Sd(t, u) : Dc(), _d(t);
      else
        return l = t.lanes = 536870912, bm(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (ys(t, u.cachePool), Sd(t, u), Fn(), t.memoizedState = null) : (e !== null && ys(t, null), Dc(), Fn());
    return ot(e, t, s, n), t.child;
  }
  function ci(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function bm(e, t, n, l, s) {
    var u = Tc();
    return u = u === null ? null : { parent: Pe._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && ys(t, null), Dc(), _d(t), e !== null && sa(e, t, l, !0), t.childLanes = s, null;
  }
  function ws(e, t) {
    return t = Hs(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function xm(e, t, n) {
    return Dl(t, e.child, null, n), e = ws(t, t.pendingProps), e.flags |= 2, Ut(t), t.memoizedState = null, e;
  }
  function ty(e, t, n) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (be) {
        if (l.mode === "hidden")
          return e = ws(t, l), t.lanes = 536870912, ci(null, e);
        if (wc(t), (e = ke) ? (e = Dh(
          e,
          Qt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: kn !== null ? { id: an, overflow: sn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = ld(e), n.return = t, t.child = n, ct = t, ke = null)) : e = null, e === null) throw Xn(t);
        return t.lanes = 536870912, null;
      }
      return ws(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (wc(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = xm(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (tt || sa(e, t, n, !1), s = (n & e.childLanes) !== 0, tt || s) {
        if (l = Ue, l !== null && (f = of(l, n), f !== 0 && f !== u.retryLane))
          throw u.retryLane = f, jl(e, f), Rt(l, e, f), tr;
        Vs(), t = xm(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, ke = Kt(f.nextSibling), ct = t, be = !0, Yn = null, Qt = !1, e !== null && sd(t, e), t = ws(t, l), t.flags |= 4096;
      return t;
    }
    return e = gn(e.child, {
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
  function nr(e, t, n, l, s) {
    return Ml(t), n = Hc(
      e,
      t,
      n,
      l,
      void 0,
      s
    ), l = Lc(), e !== null && !tt ? (Bc(e, t, s), Sn(e, t, s)) : (be && l && vc(t), t.flags |= 1, ot(e, t, n, s), t.child);
  }
  function Sm(e, t, n, l, s, u) {
    return Ml(t), t.updateQueue = null, n = jd(
      t,
      l,
      n,
      s
    ), Nd(e), l = Lc(), e !== null && !tt ? (Bc(e, t, u), Sn(e, t, u)) : (be && l && vc(t), t.flags |= 1, ot(e, t, n, u), t.child);
  }
  function _m(e, t, n, l, s) {
    if (Ml(t), t.stateNode === null) {
      var u = na, f = n.contextType;
      typeof f == "object" && f !== null && (u = rt(f)), u = new n(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Pc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, Mc(t), f = n.contextType, u.context = typeof f == "object" && f !== null ? rt(f) : na, u.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (Wc(
        t,
        n,
        f,
        l
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && Pc.enqueueReplaceState(u, u.state, null), li(t, l, u, s), ni(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var m = t.memoizedProps, b = wl(n, m);
      u.props = b;
      var M = u.context, z = n.contextType;
      f = na, typeof z == "object" && z !== null && (f = rt(z));
      var L = n.getDerivedStateFromProps;
      z = typeof L == "function" || typeof u.getSnapshotBeforeUpdate == "function", m = t.pendingProps !== m, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (m || M !== f) && cm(
        t,
        u,
        l,
        f
      ), Vn = !1;
      var A = t.memoizedState;
      u.state = A, li(t, l, u, s), ni(), M = t.memoizedState, m || A !== M || Vn ? (typeof L == "function" && (Wc(
        t,
        n,
        L,
        l
      ), M = t.memoizedState), (b = Vn || um(
        t,
        n,
        b,
        l,
        A,
        M,
        f
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = M), u.props = l, u.state = M, u.context = f, l = b) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, Ac(e, t), f = t.memoizedProps, z = wl(n, f), u.props = z, L = t.pendingProps, A = u.context, M = n.contextType, b = na, typeof M == "object" && M !== null && (b = rt(M)), m = n.getDerivedStateFromProps, (M = typeof m == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== L || A !== b) && cm(
        t,
        u,
        l,
        b
      ), Vn = !1, A = t.memoizedState, u.state = A, li(t, l, u, s), ni();
      var C = t.memoizedState;
      f !== L || A !== C || Vn || e !== null && e.dependencies !== null && ps(e.dependencies) ? (typeof m == "function" && (Wc(
        t,
        n,
        m,
        l
      ), C = t.memoizedState), (z = Vn || um(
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
    )) : ot(e, t, n, s), t.memoizedState = u.state, e = t.child) : e = Sn(
      e,
      t,
      s
    ), e;
  }
  function Nm(e, t, n, l) {
    return Tl(), t.flags |= 256, ot(e, t, n, l), t.child;
  }
  var lr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ar(e) {
    return { baseLanes: e, cachePool: dd() };
  }
  function ir(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Lt), e;
  }
  function jm(e, t, n) {
    var l = t.pendingProps, s = !1, u = (t.flags & 128) !== 0, f;
    if ((f = u) || (f = e !== null && e.memoizedState === null ? !1 : (Ie.current & 2) !== 0), f && (s = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (be) {
        if (s ? Kn(t) : Fn(), (e = ke) ? (e = Dh(
          e,
          Qt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: kn !== null ? { id: an, overflow: sn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = ld(e), n.return = t, t.child = n, ct = t, ke = null)) : e = null, e === null) throw Xn(t);
        return kr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var m = l.children;
      return l = l.fallback, s ? (Fn(), s = t.mode, m = Hs(
        { mode: "hidden", children: m },
        s
      ), l = El(
        l,
        s,
        n,
        null
      ), m.return = t, l.return = t, m.sibling = l, t.child = m, l = t.child, l.memoizedState = ar(n), l.childLanes = ir(
        e,
        f,
        n
      ), t.memoizedState = lr, ci(null, l)) : (Kn(t), sr(t, m));
    }
    var b = e.memoizedState;
    if (b !== null && (m = b.dehydrated, m !== null)) {
      if (u)
        t.flags & 256 ? (Kn(t), t.flags &= -257, t = ur(
          e,
          t,
          n
        )) : t.memoizedState !== null ? (Fn(), t.child = e.child, t.flags |= 128, t = null) : (Fn(), m = l.fallback, s = t.mode, l = Hs(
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
        ), l = t.child, l.memoizedState = ar(n), l.childLanes = ir(
          e,
          f,
          n
        ), t.memoizedState = lr, t = ci(null, l));
      else if (Kn(t), kr(m)) {
        if (f = m.nextSibling && m.nextSibling.dataset, f) var M = f.dgst;
        f = M, l = Error(o(419)), l.stack = "", l.digest = f, Ja({ value: l, source: null, stack: null }), t = ur(
          e,
          t,
          n
        );
      } else if (tt || sa(e, t, n, !1), f = (n & e.childLanes) !== 0, tt || f) {
        if (f = Ue, f !== null && (l = of(f, n), l !== 0 && l !== b.retryLane))
          throw b.retryLane = l, jl(e, l), Rt(f, e, l), tr;
        Gr(m) || Vs(), t = ur(
          e,
          t,
          n
        );
      } else
        Gr(m) ? (t.flags |= 192, t.child = e.child, t = null) : (e = b.treeContext, ke = Kt(
          m.nextSibling
        ), ct = t, be = !0, Yn = null, Qt = !1, e !== null && sd(t, e), t = sr(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return s ? (Fn(), m = l.fallback, s = t.mode, b = e.child, M = b.sibling, l = gn(b, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = b.subtreeFlags & 65011712, M !== null ? m = gn(
      M,
      m
    ) : (m = El(
      m,
      s,
      n,
      null
    ), m.flags |= 2), m.return = t, l.return = t, l.sibling = m, t.child = l, ci(null, l), l = t.child, m = e.child.memoizedState, m === null ? m = ar(n) : (s = m.cachePool, s !== null ? (b = Pe._currentValue, s = s.parent !== b ? { parent: b, pool: b } : s) : s = dd(), m = {
      baseLanes: m.baseLanes | n,
      cachePool: s
    }), l.memoizedState = m, l.childLanes = ir(
      e,
      f,
      n
    ), t.memoizedState = lr, ci(e.child, l)) : (Kn(t), n = e.child, e = n.sibling, n = gn(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function sr(e, t) {
    return t = Hs(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Hs(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function ur(e, t, n) {
    return Dl(t, e.child, null, n), e = sr(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Em(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), _c(e.return, t, n);
  }
  function cr(e, t, n, l, s, u) {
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
  function Tm(e, t, n) {
    var l = t.pendingProps, s = l.revealOrder, u = l.tail;
    l = l.children;
    var f = Ie.current, m = (f & 2) !== 0;
    if (m ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, G(Ie, f), ot(e, t, l, n), l = be ? Fa : 0, !m && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Em(e, n, t);
        else if (e.tag === 19)
          Em(e, n, t);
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
        n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), cr(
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
        cr(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        cr(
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
  function Sn(e, t, n) {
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
      for (e = t.child, n = gn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = gn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function rr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ps(e)));
  }
  function ny(e, t, n) {
    switch (t.tag) {
      case 3:
        Fe(t, t.stateNode.containerInfo), $n(t, Pe, e.memoizedState.cache), Tl();
        break;
      case 27:
      case 5:
        Hn(t);
        break;
      case 4:
        Fe(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, wc(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (Kn(t), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? jm(e, t, n) : (Kn(t), e = Sn(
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
            return Tm(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), G(Ie, Ie.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, ym(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        $n(t, Pe, e.memoizedState.cache);
    }
    return Sn(e, t, n);
  }
  function Rm(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        tt = !0;
      else {
        if (!rr(e, n) && (t.flags & 128) === 0)
          return tt = !1, ny(
            e,
            t,
            n
          );
        tt = (e.flags & 131072) !== 0;
      }
    else
      tt = !1, be && (t.flags & 1048576) !== 0 && id(t, Fa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = Cl(t.elementType), t.type = e, typeof e == "function")
            hc(e) ? (l = wl(e, l), t.tag = 1, t = _m(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = nr(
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
                t.tag = 11, t = gm(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (s === k) {
                t.tag = 14, t = pm(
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
        return nr(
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
        ), _m(
          e,
          t,
          l,
          s,
          n
        );
      case 3:
        e: {
          if (Fe(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          s = u.element, Ac(e, t), li(t, l, null, n);
          var f = t.memoizedState;
          if (l = f.cache, $n(t, Pe, l), l !== u.cache && Nc(
            t,
            [Pe],
            n,
            !0
          ), ni(), l = f.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Nm(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== s) {
              s = Xt(
                Error(o(424)),
                t
              ), Ja(s), t = Nm(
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
              for (ke = Kt(e.firstChild), ct = t, be = !0, Yn = null, Qt = !0, n = yd(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 4096, n = n.sibling;
            }
          else {
            if (Tl(), l === s) {
              t = Sn(
                e,
                t,
                n
              );
              break e;
            }
            ot(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Us(e, t), e === null ? (n = Bh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : be || (n = t.type, e = t.pendingProps, l = Ws(
          ce.current
        ).createElement(n), l[ut] = t, l[St] = e, ft(l, n, e), at(l), t.stateNode = l) : t.memoizedState = Bh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Hn(t), e === null && be && (l = t.stateNode = Uh(
          t.type,
          t.pendingProps,
          ce.current
        ), ct = t, Qt = !0, s = ke, ll(t.type) ? (Yr = s, ke = Kt(l.firstChild)) : ke = s), ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), Us(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && be && ((s = l = ke) && (l = Dy(
          l,
          t.type,
          t.pendingProps,
          Qt
        ), l !== null ? (t.stateNode = l, ct = t, ke = Kt(l.firstChild), Qt = !1, s = !0) : s = !1), s || Xn(t)), Hn(t), s = t.type, u = t.pendingProps, f = e !== null ? e.memoizedProps : null, l = u.children, Lr(s, u) ? l = null : f !== null && Lr(s, f) && (t.flags |= 32), t.memoizedState !== null && (s = Hc(
          e,
          t,
          Z0,
          null,
          null,
          n
        ), Ni._currentValue = s), Us(e, t), ot(e, t, l, n), t.child;
      case 6:
        return e === null && be && ((e = n = ke) && (n = zy(
          n,
          t.pendingProps,
          Qt
        ), n !== null ? (t.stateNode = n, ct = t, ke = null, e = !0) : e = !1), e || Xn(t)), null;
      case 13:
        return jm(e, t, n);
      case 4:
        return Fe(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = Dl(
          t,
          null,
          l,
          n
        ) : ot(e, t, l, n), t.child;
      case 11:
        return gm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return ot(
          e,
          t,
          t.pendingProps,
          n
        ), t.child;
      case 8:
        return ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return l = t.pendingProps, $n(t, t.type, l.value), ot(e, t, l.children, n), t.child;
      case 9:
        return s = t.type._context, l = t.pendingProps.children, Ml(t), s = rt(s), l = l(s), t.flags |= 1, ot(e, t, l, n), t.child;
      case 14:
        return pm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return vm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Tm(e, t, n);
      case 31:
        return ty(e, t, n);
      case 22:
        return ym(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Ml(t), l = rt(Pe), e === null ? (s = Tc(), s === null && (s = Ue, u = jc(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= n), s = u), t.memoizedState = { parent: l, cache: s }, Mc(t), $n(t, Pe, s)) : ((e.lanes & n) !== 0 && (Ac(e, t), li(t, null, null, n), ni()), s = e.memoizedState, u = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), $n(t, Pe, l)) : (l = u.cache, $n(t, Pe, l), l !== s.cache && Nc(
          t,
          [Pe],
          n,
          !0
        ))), ot(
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
  function _n(e) {
    e.flags |= 4;
  }
  function or(e, t, n, l, s) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (eh()) e.flags |= 8192;
        else
          throw Ol = xs, Rc;
    } else e.flags &= -16777217;
  }
  function Mm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Xh(t))
      if (eh()) e.flags |= 8192;
      else
        throw Ol = xs, Rc;
  }
  function Ls(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? uf() : 536870912, e.lanes |= t, ya |= t);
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
  function ly(e, t, n) {
    var l = t.pendingProps;
    switch (yc(t), t.tag) {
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
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), yn(Pe), Ve(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ia(t) ? _n(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, xc())), Ye(t), null;
      case 26:
        var s = t.type, u = t.memoizedState;
        return e === null ? (_n(t), u !== null ? (Ye(t), Mm(t, u)) : (Ye(t), or(
          t,
          s,
          null,
          l,
          n
        ))) : u ? u !== e.memoizedState ? (_n(t), Ye(t), Mm(t, u)) : (Ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && _n(t), Ye(t), or(
          t,
          s,
          e,
          l,
          n
        )), null;
      case 27:
        if (pl(t), n = ce.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && _n(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), null;
          }
          e = Q.current, ia(t) ? ud(t) : (e = Uh(s, l, n), t.stateNode = e, _n(t));
        }
        return Ye(t), null;
      case 5:
        if (pl(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && _n(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), null;
          }
          if (u = Q.current, ia(t))
            ud(t);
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
            u[ut] = t, u[St] = l;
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
            e: switch (ft(u, s, l), s) {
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
            l && _n(t);
          }
        }
        return Ye(t), or(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && _n(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = ce.current, ia(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, s = ct, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            e[ut] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || jh(e.nodeValue, n)), e || Xn(t, !0);
          } else
            e = Ws(e).createTextNode(
              l
            ), e[ut] = t, t.stateNode = e;
        }
        return Ye(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = ia(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[ut] = t;
            } else
              Tl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), e = !1;
          } else
            n = xc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Ut(t), t) : (Ut(t), null);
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
              s[ut] = t;
            } else
              Tl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), s = !1;
          } else
            s = xc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (Ut(t), t) : (Ut(t), null);
        }
        return Ut(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== s && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ls(t, t.updateQueue), Ye(t), null);
      case 4:
        return Ve(), e === null && Dr(t.stateNode.containerInfo), Ye(t), null;
      case 10:
        return yn(t.type), Ye(t), null;
      case 19:
        if (H(Ie), l = t.memoizedState, l === null) return Ye(t), null;
        if (s = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (s) ri(l, !1);
          else {
            if (Ze !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = js(e), u !== null) {
                  for (t.flags |= 128, ri(l, !1), e = u.updateQueue, t.updateQueue = e, Ls(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    nd(n, e), n = n.sibling;
                  return G(
                    Ie,
                    Ie.current & 1 | 2
                  ), be && pn(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Ge() > Ys && (t.flags |= 128, s = !0, ri(l, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = js(u), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, Ls(t, e), ri(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !be)
                return Ye(t), null;
            } else
              2 * Ge() - l.renderingStartTime > Ys && n !== 536870912 && (t.flags |= 128, s = !0, ri(l, !1), t.lanes = 4194304);
          l.isBackwards ? (u.sibling = t.child, t.child = u) : (e = l.last, e !== null ? e.sibling = u : t.child = u, l.last = u);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Ge(), e.sibling = null, n = Ie.current, G(
          Ie,
          s ? n & 1 | 2 : n & 1
        ), be && pn(t, l.treeForkCount), e) : (Ye(t), null);
      case 22:
      case 23:
        return Ut(t), zc(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ye(t), n = t.updateQueue, n !== null && Ls(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && H(Al), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), yn(Pe), Ye(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function ay(e, t) {
    switch (yc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return yn(Pe), Ve(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return pl(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ut(t), t.alternate === null)
            throw Error(o(340));
          Tl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ut(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Tl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return H(Ie), null;
      case 4:
        return Ve(), null;
      case 10:
        return yn(t.type), null;
      case 22:
      case 23:
        return Ut(t), zc(), e !== null && H(Al), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return yn(Pe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Am(e, t) {
    switch (yc(t), t.tag) {
      case 3:
        yn(Pe), Ve();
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
        t.memoizedState !== null && Ut(t);
        break;
      case 13:
        Ut(t);
        break;
      case 19:
        H(Ie);
        break;
      case 10:
        yn(t.type);
        break;
      case 22:
      case 23:
        Ut(t), zc(), e !== null && H(Al);
        break;
      case 24:
        yn(Pe);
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
  function Cm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        xd(t, n);
      } catch (l) {
        Ae(e, e.return, l);
      }
    }
  }
  function Om(e, t, n) {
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
  function Dm(e) {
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
  function fr(e, t, n) {
    try {
      var l = e.stateNode;
      Ty(l, e.type, n, t), l[St] = t;
    } catch (s) {
      Ae(e, e.return, s);
    }
  }
  function zm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ll(e.type) || e.tag === 4;
  }
  function dr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || zm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ll(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function mr(e, t, n) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = mn));
    else if (l !== 4 && (l === 27 && ll(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null))
      for (mr(e, t, n), e = e.sibling; e !== null; )
        mr(e, t, n), e = e.sibling;
  }
  function Bs(e, t, n) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (l !== 4 && (l === 27 && ll(e.type) && (n = e.stateNode), e = e.child, e !== null))
      for (Bs(e, t, n), e = e.sibling; e !== null; )
        Bs(e, t, n), e = e.sibling;
  }
  function wm(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      ft(t, l, n), t[ut] = e, t[St] = n;
    } catch (u) {
      Ae(e, e.return, u);
    }
  }
  var Nn = !1, nt = !1, hr = !1, Um = typeof WeakSet == "function" ? WeakSet : Set, it = null;
  function iy(e, t) {
    if (e = e.containerInfo, Ur = iu, e = Zf(e), uc(e)) {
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
            var f = 0, m = -1, b = -1, M = 0, z = 0, L = e, A = null;
            t: for (; ; ) {
              for (var C; L !== n || s !== 0 && L.nodeType !== 3 || (m = f + s), L !== u || l !== 0 && L.nodeType !== 3 || (b = f + l), L.nodeType === 3 && (f += L.nodeValue.length), (C = L.firstChild) !== null; )
                A = L, L = C;
              for (; ; ) {
                if (L === e) break t;
                if (A === n && ++M === s && (m = f), A === u && ++z === l && (b = f), (C = L.nextSibling) !== null) break;
                L = A, A = L.parentNode;
              }
              L = C;
            }
            n = m === -1 || b === -1 ? null : { start: m, end: b };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Hr = { focusedElem: e, selectionRange: n }, iu = !1, it = t; it !== null; )
      if (t = it, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, it = e;
      else
        for (; it !== null; ) {
          switch (t = it, u = t.alternate, e = t.flags, t.tag) {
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
                  qr(e);
                else if (n === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      qr(e);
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
            e.return = t.return, it = e;
            break;
          }
          it = t.return;
        }
  }
  function Hm(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        En(e, n), l & 4 && oi(5, n);
        break;
      case 1:
        if (En(e, n), l & 4)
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
        l & 64 && Cm(n), l & 512 && fi(n, n.return);
        break;
      case 3:
        if (En(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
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
            xd(e, t);
          } catch (f) {
            Ae(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && l & 4 && wm(n);
      case 26:
      case 5:
        En(e, n), t === null && l & 4 && Dm(n), l & 512 && fi(n, n.return);
        break;
      case 12:
        En(e, n);
        break;
      case 31:
        En(e, n), l & 4 && qm(e, n);
        break;
      case 13:
        En(e, n), l & 4 && Gm(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = hy.bind(
          null,
          n
        ), wy(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || Nn, !l) {
          t = t !== null && t.memoizedState !== null || nt, s = Nn;
          var u = nt;
          Nn = l, (nt = t) && !u ? Tn(
            e,
            n,
            (n.subtreeFlags & 8772) !== 0
          ) : En(e, n), Nn = s, nt = u;
        }
        break;
      case 30:
        break;
      default:
        En(e, n);
    }
  }
  function Lm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Lm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && $u(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var $e = null, Nt = !1;
  function jn(e, t, n) {
    for (n = n.child; n !== null; )
      Bm(e, t, n), n = n.sibling;
  }
  function Bm(e, t, n) {
    if (Ct && typeof Ct.onCommitFiberUnmount == "function")
      try {
        Ct.onCommitFiberUnmount(fn, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        nt || un(n, t), jn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        nt || un(n, t);
        var l = $e, s = Nt;
        ll(n.type) && ($e = n.stateNode, Nt = !1), jn(
          e,
          t,
          n
        ), xi(n.stateNode), $e = l, Nt = s;
        break;
      case 5:
        nt || un(n, t);
      case 6:
        if (l = $e, s = Nt, $e = null, jn(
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
        $e !== null && (Nt ? (e = $e, Ch(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Ta(e)) : Ch($e, n.stateNode));
        break;
      case 4:
        l = $e, s = Nt, $e = n.stateNode.containerInfo, Nt = !0, jn(
          e,
          t,
          n
        ), $e = l, Nt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Jn(2, n, t), nt || Jn(4, n, t), jn(
          e,
          t,
          n
        );
        break;
      case 1:
        nt || (un(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && Om(
          n,
          t,
          l
        )), jn(
          e,
          t,
          n
        );
        break;
      case 21:
        jn(
          e,
          t,
          n
        );
        break;
      case 22:
        nt = (l = nt) || n.memoizedState !== null, jn(
          e,
          t,
          n
        ), nt = l;
        break;
      default:
        jn(
          e,
          t,
          n
        );
    }
  }
  function qm(e, t) {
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
  function sy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Um()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Um()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function qs(e, t) {
    var n = sy(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var s = gy.bind(null, e, l);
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
        Bm(u, f, s), $e = null, Nt = !1, u = s.alternate, u !== null && (u.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        km(t, e), t = t.sibling;
  }
  var Wt = null;
  function km(e, t) {
    var n = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        jt(t, e), Et(e), l & 4 && (Jn(3, e, e.return), oi(3, e), Jn(5, e, e.return));
        break;
      case 1:
        jt(t, e), Et(e), l & 512 && (nt || n === null || un(n, n.return)), l & 64 && Nn && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
        break;
      case 26:
        var s = Wt;
        if (jt(t, e), Et(e), l & 512 && (nt || n === null || un(n, n.return)), l & 4) {
          var u = n !== null ? n.memoizedState : null;
          if (l = e.memoizedState, n === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, n = e.memoizedProps, s = s.ownerDocument || s;
                  t: switch (l) {
                    case "title":
                      u = s.getElementsByTagName("title")[0], (!u || u[Ba] || u[ut] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = s.createElement(l), s.head.insertBefore(
                        u,
                        s.querySelector("head > title")
                      )), ft(u, l, n), u[ut] = e, at(u), l = u;
                      break e;
                    case "link":
                      var f = kh(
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
                      u = s.createElement(l), ft(u, l, n), s.head.appendChild(u);
                      break;
                    case "meta":
                      if (f = kh(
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
                      u = s.createElement(l), ft(u, l, n), s.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, l));
                  }
                  u[ut] = e, at(u), l = u;
                }
                e.stateNode = l;
              } else
                Yh(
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
            u !== l ? (u === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : u.count--, l === null ? Yh(
              s,
              e.type,
              e.stateNode
            ) : Gh(
              s,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && fr(
              e,
              e.memoizedProps,
              n.memoizedProps
            );
        }
        break;
      case 27:
        jt(t, e), Et(e), l & 512 && (nt || n === null || un(n, n.return)), n !== null && l & 4 && fr(
          e,
          e.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (jt(t, e), Et(e), l & 512 && (nt || n === null || un(n, n.return)), e.flags & 32) {
          s = e.stateNode;
          try {
            Fl(s, "");
          } catch (Z) {
            Ae(e, e.return, Z);
          }
        }
        l & 4 && e.stateNode != null && (s = e.memoizedProps, fr(
          e,
          s,
          n !== null ? n.memoizedProps : s
        )), l & 1024 && (hr = !0);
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
        if (tu = null, s = Wt, Wt = Ps(t.containerInfo), jt(t, e), Wt = s, Et(e), l & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            Ta(t.containerInfo);
          } catch (Z) {
            Ae(e, e.return, Z);
          }
        hr && (hr = !1, Ym(e));
        break;
      case 4:
        l = Wt, Wt = Ps(
          e.stateNode.containerInfo
        ), jt(t, e), Et(e), Wt = l;
        break;
      case 12:
        jt(t, e), Et(e);
        break;
      case 31:
        jt(t, e), Et(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, qs(e, l)));
        break;
      case 13:
        jt(t, e), Et(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (ks = Ge()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, qs(e, l)));
        break;
      case 22:
        s = e.memoizedState !== null;
        var b = n !== null && n.memoizedState !== null, M = Nn, z = nt;
        if (Nn = M || s, nt = z || b, jt(t, e), nt = z, Nn = M, Et(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, s && (n === null || b || Nn || nt || Ul(e)), n = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                b = n = t;
                try {
                  if (u = b.stateNode, s)
                    f = u.style, typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                  else {
                    m = b.stateNode;
                    var L = b.memoizedProps.style, A = L != null && L.hasOwnProperty("display") ? L.display : null;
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
                  s ? Oh(C, !0) : Oh(b.stateNode, !1);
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
          if (zm(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var s = n.stateNode, u = dr(e);
            Bs(e, u, s);
            break;
          case 5:
            var f = n.stateNode;
            n.flags & 32 && (Fl(f, ""), n.flags &= -33);
            var m = dr(e);
            Bs(e, m, f);
            break;
          case 3:
          case 4:
            var b = n.stateNode.containerInfo, M = dr(e);
            mr(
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
  function Ym(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Ym(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function En(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Hm(e, t.alternate, t), t = t.sibling;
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
          typeof n.componentWillUnmount == "function" && Om(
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
  function Tn(e, t, n) {
    for (n = n && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, s = e, u = t, f = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Tn(
            s,
            u,
            n
          ), oi(4, u);
          break;
        case 1:
          if (Tn(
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
                  bd(b[s], m);
            } catch (M) {
              Ae(l, l.return, M);
            }
          }
          n && f & 64 && Cm(u), fi(u, u.return);
          break;
        case 27:
          wm(u);
        case 26:
        case 5:
          Tn(
            s,
            u,
            n
          ), n && l === null && f & 4 && Dm(u), fi(u, u.return);
          break;
        case 12:
          Tn(
            s,
            u,
            n
          );
          break;
        case 31:
          Tn(
            s,
            u,
            n
          ), n && f & 4 && qm(s, u);
          break;
        case 13:
          Tn(
            s,
            u,
            n
          ), n && f & 4 && Gm(s, u);
          break;
        case 22:
          u.memoizedState === null && Tn(
            s,
            u,
            n
          ), fi(u, u.return);
          break;
        case 30:
          break;
        default:
          Tn(
            s,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function gr(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ia(n));
  }
  function pr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ia(e));
  }
  function Pt(e, t, n, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Xm(
          e,
          t,
          n,
          l
        ), t = t.sibling;
  }
  function Xm(e, t, n, l) {
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Pt(
          e,
          t,
          n,
          l
        ), s & 2048 && oi(9, t);
        break;
      case 1:
        Pt(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        Pt(
          e,
          t,
          n,
          l
        ), s & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ia(e)));
        break;
      case 12:
        if (s & 2048) {
          Pt(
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
          Pt(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        Pt(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        Pt(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, f = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? Pt(
          e,
          t,
          n,
          l
        ) : di(e, t) : u._visibility & 2 ? Pt(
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
        )), s & 2048 && gr(f, t);
        break;
      case 24:
        Pt(
          e,
          t,
          n,
          l
        ), s & 2048 && pr(t.alternate, t);
        break;
      default:
        Pt(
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
          )), s && M & 2048 && gr(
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
          ), s && M & 2048 && pr(f.alternate, f);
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
            di(n, l), s & 2048 && gr(
              l.alternate,
              l
            );
            break;
          case 24:
            di(n, l), s & 2048 && pr(l.alternate, l);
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
        $m(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function $m(e, t, n) {
    switch (e.tag) {
      case 26:
        pa(
          e,
          t,
          n
        ), e.flags & mi && e.memoizedState !== null && Qy(
          n,
          Wt,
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
        var l = Wt;
        Wt = Ps(e.stateNode.containerInfo), pa(
          e,
          t,
          n
        ), Wt = l;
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
  function Vm(e) {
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
          it = l, Zm(
            l,
            e
          );
        }
      Vm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Qm(e), e = e.sibling;
  }
  function Qm(e) {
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
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Gs(e)) : hi(e);
        break;
      default:
        hi(e);
    }
  }
  function Gs(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          it = l, Zm(
            l,
            e
          );
        }
      Vm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Jn(8, t, t.return), Gs(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Gs(t));
          break;
        default:
          Gs(t);
      }
      e = e.sibling;
    }
  }
  function Zm(e, t) {
    for (; it !== null; ) {
      var n = it;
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
      if (l = n.child, l !== null) l.return = n, it = l;
      else
        e: for (n = e; it !== null; ) {
          l = it;
          var s = l.sibling, u = l.return;
          if (Lm(l), l === n) {
            it = null;
            break e;
          }
          if (s !== null) {
            s.return = u, it = s;
            break e;
          }
          it = u;
        }
    }
  }
  var uy = {
    getCacheForType: function(e) {
      var t = rt(Pe), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return rt(Pe).controller.signal;
    }
  }, cy = typeof WeakMap == "function" ? WeakMap : Map, Re = 0, Ue = null, he = null, pe = 0, Me = 0, Ht = null, In = !1, va = !1, vr = !1, Rn = 0, Ze = 0, Wn = 0, Hl = 0, yr = 0, Lt = 0, ya = 0, gi = null, Tt = null, br = !1, ks = 0, Km = 0, Ys = 1 / 0, Xs = null, Pn = null, lt = 0, el = null, ba = null, Mn = 0, xr = 0, Sr = null, Fm = null, pi = 0, _r = null;
  function Bt() {
    return (Re & 2) !== 0 && pe !== 0 ? pe & -pe : D.T !== null ? Mr() : ff();
  }
  function Jm() {
    if (Lt === 0)
      if ((pe & 536870912) === 0 || be) {
        var e = Ii;
        Ii <<= 1, (Ii & 3932160) === 0 && (Ii = 262144), Lt = e;
      } else Lt = 536870912;
    return e = wt.current, e !== null && (e.flags |= 32), Lt;
  }
  function Rt(e, t, n) {
    (e === Ue && (Me === 2 || Me === 9) || e.cancelPendingCommit !== null) && (xa(e, 0), tl(
      e,
      pe,
      Lt,
      !1
    )), La(e, n), ((Re & 2) === 0 || e !== Ue) && (e === Ue && ((Re & 2) === 0 && (Hl |= n), Ze === 4 && tl(
      e,
      pe,
      Lt,
      !1
    )), cn(e));
  }
  function Im(e, t, n) {
    if ((Re & 6) !== 0) throw Error(o(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ha(e, t), s = l ? fy(e, t) : jr(e, t, !0), u = l;
    do {
      if (s === 0) {
        va && !l && tl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !ry(n)) {
          s = jr(e, t, !1), u = !1;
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
              if (b && (xa(m, f).flags |= 256), f = jr(
                m,
                f,
                !1
              ), f !== 2) {
                if (vr && !b) {
                  m.errorRecoveryDisabledLanes |= u, Hl |= u, s = 4;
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
                Lt,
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
          if ((t & 62914560) === t && (s = ks + 300 - Ge(), 10 < s)) {
            if (tl(
              l,
              t,
              Lt,
              !In
            ), Pi(l, 0, !0) !== 0) break e;
            Mn = t, l.timeoutHandle = Mh(
              Wm.bind(
                null,
                l,
                n,
                Tt,
                Xs,
                br,
                t,
                Lt,
                Hl,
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
          Wm(
            l,
            n,
            Tt,
            Xs,
            br,
            t,
            Lt,
            Hl,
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
  function Wm(e, t, n, l, s, u, f, m, b, M, z, L, A, C) {
    if (e.timeoutHandle = -1, L = t.subtreeFlags, L & 8192 || (L & 16785408) === 16785408) {
      L = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: mn
      }, $m(
        t,
        u,
        L
      );
      var Z = (u & 62914560) === u ? ks - Ge() : (u & 4194048) === u ? Km - Ge() : 0;
      if (Z = Zy(
        L,
        Z
      ), Z !== null) {
        Mn = u, e.cancelPendingCommit = Z(
          sh.bind(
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
            L,
            null,
            A,
            C
          )
        ), tl(e, u, f, !M);
        return;
      }
    }
    sh(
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
  function ry(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var s = n[l], u = s.getSnapshot;
          s = s.value;
          try {
            if (!Dt(u(), s)) return !1;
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
    t &= ~yr, t &= ~Hl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var u = 31 - Ot(s), f = 1 << u;
      l[u] = -1, s &= ~f;
    }
    n !== 0 && cf(e, n, t);
  }
  function $s() {
    return (Re & 6) === 0 ? (vi(0), !1) : !0;
  }
  function Nr() {
    if (he !== null) {
      if (Me === 0)
        var e = he.return;
      else
        e = he, vn = Rl = null, qc(e), oa = null, Pa = 0, e = he;
      for (; e !== null; )
        Am(e.alternate, e), e = e.return;
      he = null;
    }
  }
  function xa(e, t) {
    var n = e.timeoutHandle;
    n !== -1 && (e.timeoutHandle = -1, Ay(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Mn = 0, Nr(), Ue = e, he = n = gn(e.current, null), pe = t, Me = 0, Ht = null, In = !1, va = Ha(e, t), vr = !1, ya = Lt = yr = Hl = Wn = Ze = 0, Tt = gi = null, br = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var s = 31 - Ot(l), u = 1 << s;
        t |= e[s], l &= ~u;
      }
    return Rn = t, fs(), n;
  }
  function Pm(e, t) {
    re = null, D.H = ui, t === ra || t === bs ? (t = gd(), Me = 3) : t === Rc ? (t = gd(), Me = 4) : Me = t === tr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ht = t, he === null && (Ze = 1, zs(
      e,
      Xt(t, e.current)
    ));
  }
  function eh() {
    var e = wt.current;
    return e === null ? !0 : (pe & 4194048) === pe ? Zt === null : (pe & 62914560) === pe || (pe & 536870912) !== 0 ? e === Zt : !1;
  }
  function th() {
    var e = D.H;
    return D.H = ui, e === null ? ui : e;
  }
  function nh() {
    var e = D.A;
    return D.A = uy, e;
  }
  function Vs() {
    Ze = 4, In || (pe & 4194048) !== pe && wt.current !== null || (va = !0), (Wn & 134217727) === 0 && (Hl & 134217727) === 0 || Ue === null || tl(
      Ue,
      pe,
      Lt,
      !1
    );
  }
  function jr(e, t, n) {
    var l = Re;
    Re |= 2;
    var s = th(), u = nh();
    (Ue !== e || pe !== t) && (Xs = null, xa(e, t)), t = !1;
    var f = Ze;
    e: do
      try {
        if (Me !== 0 && he !== null) {
          var m = he, b = Ht;
          switch (Me) {
            case 8:
              Nr(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              wt.current === null && (t = !0);
              var M = Me;
              if (Me = 0, Ht = null, Sa(e, m, b, M), n && va) {
                f = 0;
                break e;
              }
              break;
            default:
              M = Me, Me = 0, Ht = null, Sa(e, m, b, M);
          }
        }
        oy(), f = Ze;
        break;
      } catch (z) {
        Pm(e, z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, vn = Rl = null, Re = l, D.H = s, D.A = u, he === null && (Ue = null, pe = 0, fs()), f;
  }
  function oy() {
    for (; he !== null; ) lh(he);
  }
  function fy(e, t) {
    var n = Re;
    Re |= 2;
    var l = th(), s = nh();
    Ue !== e || pe !== t ? (Xs = null, Ys = Ge() + 500, xa(e, t)) : va = Ha(
      e,
      t
    );
    e: do
      try {
        if (Me !== 0 && he !== null) {
          t = he;
          var u = Ht;
          t: switch (Me) {
            case 1:
              Me = 0, Ht = null, Sa(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (md(u)) {
                Me = 0, Ht = null, ah(t);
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
              md(u) ? (Me = 0, Ht = null, ah(t)) : (Me = 0, Ht = null, Sa(e, t, u, 7));
              break;
            case 5:
              var f = null;
              switch (he.tag) {
                case 26:
                  f = he.memoizedState;
                case 5:
                case 27:
                  var m = he;
                  if (f ? Xh(f) : m.stateNode.complete) {
                    Me = 0, Ht = null;
                    var b = m.sibling;
                    if (b !== null) he = b;
                    else {
                      var M = m.return;
                      M !== null ? (he = M, Qs(M)) : he = null;
                    }
                    break t;
                  }
              }
              Me = 0, Ht = null, Sa(e, t, u, 5);
              break;
            case 6:
              Me = 0, Ht = null, Sa(e, t, u, 6);
              break;
            case 8:
              Nr(), Ze = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        dy();
        break;
      } catch (z) {
        Pm(e, z);
      }
    while (!0);
    return vn = Rl = null, D.H = l, D.A = s, Re = n, he !== null ? 0 : (Ue = null, pe = 0, fs(), Ze);
  }
  function dy() {
    for (; he !== null && !bt(); )
      lh(he);
  }
  function lh(e) {
    var t = Rm(e.alternate, e, Rn);
    e.memoizedProps = e.pendingProps, t === null ? Qs(e) : he = t;
  }
  function ah(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Sm(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          pe
        );
        break;
      case 11:
        t = Sm(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          pe
        );
        break;
      case 5:
        qc(t);
      default:
        Am(n, t), t = he = nd(t, Rn), t = Rm(n, t, Rn);
    }
    e.memoizedProps = e.pendingProps, t === null ? Qs(e) : he = t;
  }
  function Sa(e, t, n, l) {
    vn = Rl = null, qc(t), oa = null, Pa = 0;
    var s = t.return;
    try {
      if (ey(
        e,
        s,
        t,
        n,
        pe
      )) {
        Ze = 1, zs(
          e,
          Xt(n, e.current)
        ), he = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw he = s, u;
      Ze = 1, zs(
        e,
        Xt(n, e.current)
      ), he = null;
      return;
    }
    t.flags & 32768 ? (be || l === 1 ? e = !0 : va || (pe & 536870912) !== 0 ? e = !1 : (In = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = wt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), ih(t, e)) : Qs(t);
  }
  function Qs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        ih(
          t,
          In
        );
        return;
      }
      e = t.return;
      var n = ly(
        t.alternate,
        t,
        Rn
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
    Ze === 0 && (Ze = 5);
  }
  function ih(e, t) {
    do {
      var n = ay(e.alternate, e);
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
    Ze = 6, he = null;
  }
  function sh(e, t, n, l, s, u, f, m, b) {
    e.cancelPendingCommit = null;
    do
      Zs();
    while (lt !== 0);
    if ((Re & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= dc, Vv(
        e,
        n,
        u,
        f,
        m,
        b
      ), e === Ue && (he = Ue = null, pe = 0), ba = t, el = e, Mn = n, xr = u, Sr = s, Fm = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, py(yl, function() {
        return fh(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = D.T, D.T = null, s = X.p, X.p = 2, f = Re, Re |= 4;
        try {
          iy(e, t, n);
        } finally {
          Re = f, X.p = s, D.T = l;
        }
      }
      lt = 1, uh(), ch(), rh();
    }
  }
  function uh() {
    if (lt === 1) {
      lt = 0;
      var e = el, t = ba, n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        n = D.T, D.T = null;
        var l = X.p;
        X.p = 2;
        var s = Re;
        Re |= 4;
        try {
          km(t, e);
          var u = Hr, f = Zf(e.containerInfo), m = u.focusedElem, b = u.selectionRange;
          if (f !== m && m && m.ownerDocument && Qf(
            m.ownerDocument.documentElement,
            m
          )) {
            if (b !== null && uc(m)) {
              var M = b.start, z = b.end;
              if (z === void 0 && (z = M), "selectionStart" in m)
                m.selectionStart = M, m.selectionEnd = Math.min(
                  z,
                  m.value.length
                );
              else {
                var L = m.ownerDocument || document, A = L && L.defaultView || window;
                if (A.getSelection) {
                  var C = A.getSelection(), Z = m.textContent.length, le = Math.min(b.start, Z), we = b.end === void 0 ? le : Math.min(b.end, Z);
                  !C.extend && le > we && (f = we, we = le, le = f);
                  var E = Vf(
                    m,
                    le
                  ), x = Vf(
                    m,
                    we
                  );
                  if (E && x && (C.rangeCount !== 1 || C.anchorNode !== E.node || C.anchorOffset !== E.offset || C.focusNode !== x.node || C.focusOffset !== x.offset)) {
                    var R = L.createRange();
                    R.setStart(E.node, E.offset), C.removeAllRanges(), le > we ? (C.addRange(R), C.extend(x.node, x.offset)) : (R.setEnd(x.node, x.offset), C.addRange(R));
                  }
                }
              }
            }
            for (L = [], C = m; C = C.parentNode; )
              C.nodeType === 1 && L.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < L.length; m++) {
              var U = L[m];
              U.element.scrollLeft = U.left, U.element.scrollTop = U.top;
            }
          }
          iu = !!Ur, Hr = Ur = null;
        } finally {
          Re = s, X.p = l, D.T = n;
        }
      }
      e.current = t, lt = 2;
    }
  }
  function ch() {
    if (lt === 2) {
      lt = 0;
      var e = el, t = ba, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = D.T, D.T = null;
        var l = X.p;
        X.p = 2;
        var s = Re;
        Re |= 4;
        try {
          Hm(e, t.alternate, t);
        } finally {
          Re = s, X.p = l, D.T = n;
        }
      }
      lt = 3;
    }
  }
  function rh() {
    if (lt === 4 || lt === 3) {
      lt = 0, Je();
      var e = el, t = ba, n = Mn, l = Fm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? lt = 5 : (lt = 0, ba = el = null, oh(e, e.pendingLanes));
      var s = e.pendingLanes;
      if (s === 0 && (Pn = null), Yu(n), t = t.stateNode, Ct && typeof Ct.onCommitFiberRoot == "function")
        try {
          Ct.onCommitFiberRoot(
            fn,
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
      (Mn & 3) !== 0 && Zs(), cn(e), s = e.pendingLanes, (n & 261930) !== 0 && (s & 42) !== 0 ? e === _r ? pi++ : (pi = 0, _r = e) : pi = 0, vi(0);
    }
  }
  function oh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ia(t)));
  }
  function Zs() {
    return uh(), ch(), rh(), fh();
  }
  function fh() {
    if (lt !== 5) return !1;
    var e = el, t = xr;
    xr = 0;
    var n = Yu(Mn), l = D.T, s = X.p;
    try {
      X.p = 32 > n ? 32 : n, D.T = null, n = Sr, Sr = null;
      var u = el, f = Mn;
      if (lt = 0, ba = el = null, Mn = 0, (Re & 6) !== 0) throw Error(o(331));
      var m = Re;
      if (Re |= 4, Qm(u.current), Xm(
        u,
        u.current,
        f,
        n
      ), Re = m, vi(0, !1), Ct && typeof Ct.onPostCommitFiberRoot == "function")
        try {
          Ct.onPostCommitFiberRoot(fn, u);
        } catch {
        }
      return !0;
    } finally {
      X.p = s, D.T = l, oh(e, t);
    }
  }
  function dh(e, t, n) {
    t = Xt(n, t), t = er(e.stateNode, t, 2), e = Zn(e, t, 2), e !== null && (La(e, 2), cn(e));
  }
  function Ae(e, t, n) {
    if (e.tag === 3)
      dh(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          dh(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Pn === null || !Pn.has(l))) {
            e = Xt(n, e), n = mm(2), l = Zn(t, n, 2), l !== null && (hm(
              n,
              l,
              t,
              e
            ), La(l, 2), cn(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Er(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new cy();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(n) || (vr = !0, s.add(n), e = my.bind(null, e, t, n), t.then(e, e));
  }
  function my(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Ue === e && (pe & n) === n && (Ze === 4 || Ze === 3 && (pe & 62914560) === pe && 300 > Ge() - ks ? (Re & 2) === 0 && xa(e, 0) : yr |= n, ya === pe && (ya = 0)), cn(e);
  }
  function mh(e, t) {
    t === 0 && (t = uf()), e = jl(e, t), e !== null && (La(e, t), cn(e));
  }
  function hy(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), mh(e, n);
  }
  function gy(e, t) {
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
    l !== null && l.delete(t), mh(e, n);
  }
  function py(e, t) {
    return qe(e, t);
  }
  var Ks = null, _a = null, Tr = !1, Fs = !1, Rr = !1, nl = 0;
  function cn(e) {
    e !== _a && e.next === null && (_a === null ? Ks = _a = e : _a = _a.next = e), Fs = !0, Tr || (Tr = !0, yy());
  }
  function vi(e, t) {
    if (!Rr && Fs) {
      Rr = !0;
      do
        for (var n = !1, l = Ks; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var f = l.suspendedLanes, m = l.pingedLanes;
              u = (1 << 31 - Ot(42 | e) + 1) - 1, u &= s & ~(f & ~m), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, vh(l, u));
          } else
            u = pe, u = Pi(
              l,
              l === Ue ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Ha(l, u) || (n = !0, vh(l, u));
          l = l.next;
        }
      while (n);
      Rr = !1;
    }
  }
  function vy() {
    hh();
  }
  function hh() {
    Fs = Tr = !1;
    var e = 0;
    nl !== 0 && My() && (e = nl);
    for (var t = Ge(), n = null, l = Ks; l !== null; ) {
      var s = l.next, u = gh(l, t);
      u === 0 ? (l.next = null, n === null ? Ks = s : n.next = s, s === null && (_a = n)) : (n = l, (e !== 0 || (u & 3) !== 0) && (Fs = !0)), l = s;
    }
    lt !== 0 && lt !== 5 || vi(e), nl !== 0 && (nl = 0);
  }
  function gh(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - Ot(u), m = 1 << f, b = s[f];
      b === -1 ? ((m & n) === 0 || (m & l) !== 0) && (s[f] = $v(m, t)) : b <= t && (e.expiredLanes |= m), u &= ~m;
    }
    if (t = Ue, n = pe, n = Pi(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (Me === 2 || Me === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && yt(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Ha(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && yt(l), Yu(n)) {
        case 2:
        case 8:
          n = wa;
          break;
        case 32:
          n = yl;
          break;
        case 268435456:
          n = qt;
          break;
        default:
          n = yl;
      }
      return l = ph.bind(null, e), n = qe(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && yt(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function ph(e, t) {
    if (lt !== 0 && lt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Zs() && e.callbackNode !== n)
      return null;
    var l = pe;
    return l = Pi(
      e,
      e === Ue ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Im(e, l, t), gh(e, Ge()), e.callbackNode != null && e.callbackNode === n ? ph.bind(null, e) : null);
  }
  function vh(e, t) {
    if (Zs()) return null;
    Im(e, t, !0);
  }
  function yy() {
    Cy(function() {
      (Re & 6) !== 0 ? qe(
        Ln,
        vy
      ) : hh();
    });
  }
  function Mr() {
    if (nl === 0) {
      var e = ua;
      e === 0 && (e = Ji, Ji <<= 1, (Ji & 261888) === 0 && (Ji = 256)), nl = e;
    }
    return nl;
  }
  function yh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ls("" + e);
  }
  function bh(e, t) {
    var n = t.ownerDocument.createElement("input");
    return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
  }
  function by(e, t, n, l, s) {
    if (t === "submit" && n && n.stateNode === s) {
      var u = yh(
        (s[St] || null).action
      ), f = l.submitter;
      f && (t = (t = f[St] || null) ? yh(t.formAction) : f.getAttribute("formAction"), t !== null && (u = t, f = null));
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
                  var b = f ? bh(s, f) : new FormData(s);
                  Kc(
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
                typeof u == "function" && (m.preventDefault(), b = f ? bh(s, f) : new FormData(s), Kc(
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
  for (var Ar = 0; Ar < fc.length; Ar++) {
    var Cr = fc[Ar], xy = Cr.toLowerCase(), Sy = Cr[0].toUpperCase() + Cr.slice(1);
    It(
      xy,
      "on" + Sy
    );
  }
  It(Jf, "onAnimationEnd"), It(If, "onAnimationIteration"), It(Wf, "onAnimationStart"), It("dblclick", "onDoubleClick"), It("focusin", "onFocus"), It("focusout", "onBlur"), It(L0, "onTransitionRun"), It(B0, "onTransitionStart"), It(q0, "onTransitionCancel"), It(Pf, "onTransitionEnd"), Zl("onMouseEnter", ["mouseout", "mouseover"]), Zl("onMouseLeave", ["mouseout", "mouseover"]), Zl("onPointerEnter", ["pointerout", "pointerover"]), Zl("onPointerLeave", ["pointerout", "pointerover"]), xl(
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
  ), _y = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yi)
  );
  function xh(e, t) {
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
    var n = t[Xu];
    n === void 0 && (n = t[Xu] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Sh(t, e, 2, !1), n.add(l));
  }
  function Or(e, t, n) {
    var l = 0;
    t && (l |= 4), Sh(
      n,
      e,
      l,
      t
    );
  }
  var Js = "_reactListening" + Math.random().toString(36).slice(2);
  function Dr(e) {
    if (!e[Js]) {
      e[Js] = !0, hf.forEach(function(n) {
        n !== "selectionchange" && (_y.has(n) || Or(n, !1, e), Or(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Js] || (t[Js] = !0, Or("selectionchange", !1, t));
    }
  }
  function Sh(e, t, n, l) {
    switch (Jh(t)) {
      case 2:
        var s = Jy;
        break;
      case 8:
        s = Iy;
        break;
      default:
        s = Zr;
    }
    n = s.bind(
      null,
      t,
      n,
      e
    ), s = void 0, !Wu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
      passive: s
    }) : e.addEventListener(t, n, !1);
  }
  function zr(e, t, n, l, s) {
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
    Tf(function() {
      var M = u, z = Ju(n), L = [];
      e: {
        var A = ed.get(e);
        if (A !== void 0) {
          var C = us, Z = e;
          switch (e) {
            case "keypress":
              if (is(n) === 0) break e;
            case "keydown":
            case "keyup":
              C = g0;
              break;
            case "focusin":
              Z = "focus", C = nc;
              break;
            case "focusout":
              Z = "blur", C = nc;
              break;
            case "beforeblur":
            case "afterblur":
              C = nc;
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
              C = Af;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = l0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = y0;
              break;
            case Jf:
            case If:
            case Wf:
              C = s0;
              break;
            case Pf:
              C = x0;
              break;
            case "scroll":
            case "scrollend":
              C = t0;
              break;
            case "wheel":
              C = _0;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = c0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = Of;
              break;
            case "toggle":
            case "beforetoggle":
              C = j0;
          }
          var le = (t & 4) !== 0, we = !le && (e === "scroll" || e === "scrollend"), E = le ? A !== null ? A + "Capture" : null : A;
          le = [];
          for (var x = M, R; x !== null; ) {
            var U = x;
            if (R = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || R === null || E === null || (U = Ga(x, E), U != null && le.push(
              bi(x, U, R)
            )), we) break;
            x = x.return;
          }
          0 < le.length && (A = new C(
            A,
            Z,
            null,
            n,
            z
          ), L.push({ event: A, listeners: le }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (A = e === "mouseover" || e === "pointerover", C = e === "mouseout" || e === "pointerout", A && n !== Fu && (Z = n.relatedTarget || n.fromElement) && ($l(Z) || Z[Xl]))
            break e;
          if ((C || A) && (A = z.window === z ? z : (A = z.ownerDocument) ? A.defaultView || A.parentWindow : window, C ? (Z = n.relatedTarget || n.toElement, C = M, Z = Z ? $l(Z) : null, Z !== null && (we = h(Z), le = Z.tag, Z !== we || le !== 5 && le !== 27 && le !== 6) && (Z = null)) : (C = null, Z = M), C !== Z)) {
            if (le = Af, U = "onMouseLeave", E = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (le = Of, U = "onPointerLeave", E = "onPointerEnter", x = "pointer"), we = C == null ? A : qa(C), R = Z == null ? A : qa(Z), A = new le(
              U,
              x + "leave",
              C,
              n,
              z
            ), A.target = we, A.relatedTarget = R, U = null, $l(z) === M && (le = new le(
              E,
              x + "enter",
              Z,
              n,
              z
            ), le.target = R, le.relatedTarget = we, U = le), we = U, C && Z)
              t: {
                for (le = Ny, E = C, x = Z, R = 0, U = E; U; U = le(U))
                  R++;
                U = 0;
                for (var W = x; W; W = le(W))
                  U++;
                for (; 0 < R - U; )
                  E = le(E), R--;
                for (; 0 < U - R; )
                  x = le(x), U--;
                for (; R--; ) {
                  if (E === x || x !== null && E === x.alternate) {
                    le = E;
                    break t;
                  }
                  E = le(E), x = le(x);
                }
                le = null;
              }
            else le = null;
            C !== null && _h(
              L,
              A,
              C,
              le,
              !1
            ), Z !== null && we !== null && _h(
              L,
              we,
              Z,
              le,
              !0
            );
          }
        }
        e: {
          if (A = M ? qa(M) : window, C = A.nodeName && A.nodeName.toLowerCase(), C === "select" || C === "input" && A.type === "file")
            var je = qf;
          else if (Lf(A))
            if (Gf)
              je = w0;
            else {
              je = D0;
              var J = O0;
            }
          else
            C = A.nodeName, !C || C.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? M && Ku(M.elementType) && (je = qf) : je = z0;
          if (je && (je = je(e, M))) {
            Bf(
              L,
              je,
              n,
              z
            );
            break e;
          }
          J && J(e, A, M), e === "focusout" && M && A.type === "number" && M.memoizedProps.value != null && Zu(A, "number", A.value);
        }
        switch (J = M ? qa(M) : window, e) {
          case "focusin":
            (Lf(J) || J.contentEditable === "true") && (Pl = J, cc = M, Ka = null);
            break;
          case "focusout":
            Ka = cc = Pl = null;
            break;
          case "mousedown":
            rc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            rc = !1, Kf(L, n, z);
            break;
          case "selectionchange":
            if (H0) break;
          case "keydown":
          case "keyup":
            Kf(L, n, z);
        }
        var oe;
        if (ac)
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
          Wl ? Uf(e, n) && (ve = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ve = "onCompositionStart");
        ve && (Df && n.locale !== "ko" && (Wl || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && Wl && (oe = Rf()) : (Gn = z, Pu = "value" in Gn ? Gn.value : Gn.textContent, Wl = !0)), J = Is(M, ve), 0 < J.length && (ve = new Cf(
          ve,
          e,
          null,
          n,
          z
        ), L.push({ event: ve, listeners: J }), oe ? ve.data = oe : (oe = Hf(n), oe !== null && (ve.data = oe)))), (oe = T0 ? R0(e, n) : M0(e, n)) && (ve = Is(M, "onBeforeInput"), 0 < ve.length && (J = new Cf(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          z
        ), L.push({
          event: J,
          listeners: ve
        }), J.data = oe)), by(
          L,
          e,
          M,
          n,
          z
        );
      }
      xh(L, t);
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
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = Ga(e, n), s != null && l.unshift(
        bi(e, s, u)
      ), s = Ga(e, t), s != null && l.push(
        bi(e, s, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Ny(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function _h(e, t, n, l, s) {
    for (var u = t._reactName, f = []; n !== null && n !== l; ) {
      var m = n, b = m.alternate, M = m.stateNode;
      if (m = m.tag, b !== null && b === l) break;
      m !== 5 && m !== 26 && m !== 27 || M === null || (b = M, s ? (M = Ga(n, u), M != null && f.unshift(
        bi(n, M, b)
      )) : s || (M = Ga(n, u), M != null && f.push(
        bi(n, M, b)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var jy = /\r\n?/g, Ey = /\u0000|\uFFFD/g;
  function Nh(e) {
    return (typeof e == "string" ? e : "" + e).replace(jy, `
`).replace(Ey, "");
  }
  function jh(e, t) {
    return t = Nh(t), Nh(e) === t;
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
        jf(e, l, u);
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
        l != null && (e.onclick = mn);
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
        dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        dn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        dn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        dn(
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
        (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Pv.get(n) || n, es(e, n, l));
    }
  }
  function wr(e, t, n, l, s, u) {
    switch (n) {
      case "style":
        jf(e, l, u);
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
        l != null && (e.onclick = mn);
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
            if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"), t = n.slice(2, s ? n.length - 7 : void 0), u = e[St] || null, u = u != null ? u[n] : null, typeof u == "function" && e.removeEventListener(t, u, s), typeof l == "function")) {
              typeof u != "function" && u !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, l, s);
              break e;
            }
            n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : es(e, n, l);
          }
    }
  }
  function ft(e, t, n) {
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
        xf(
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
        _f(e, l, s, u);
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
        if (Ku(t)) {
          for (z in n)
            n.hasOwnProperty(z) && (l = n[z], l !== void 0 && wr(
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
  function Ty(e, t, n, l) {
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
          var L = n[C];
          if (n.hasOwnProperty(C) && L != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = L;
              default:
                l.hasOwnProperty(C) || ze(e, t, C, null, l, L);
            }
        }
        for (var A in l) {
          var C = l[A];
          if (L = n[A], l.hasOwnProperty(A) && (C != null || L != null))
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
                C !== L && ze(
                  e,
                  t,
                  A,
                  C,
                  l,
                  L
                );
            }
        }
        Qu(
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
        Sf(e, A, C);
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
        if (Ku(t)) {
          for (var we in n)
            A = n[we], n.hasOwnProperty(we) && A !== void 0 && !l.hasOwnProperty(we) && wr(
              e,
              t,
              we,
              void 0,
              l,
              A
            );
          for (z in l)
            A = l[z], C = n[z], !l.hasOwnProperty(z) || A === C || A === void 0 && C === void 0 || wr(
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
    for (L in l)
      A = l[L], C = n[L], !l.hasOwnProperty(L) || A === C || A == null && C == null || ze(e, t, L, A, l, C);
  }
  function Eh(e) {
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
  function Ry() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var s = n[l], u = s.transferSize, f = s.initiatorType, m = s.duration;
        if (u && m && Eh(f)) {
          for (f = 0, m = s.responseEnd, l += 1; l < n.length; l++) {
            var b = n[l], M = b.startTime;
            if (M > m) break;
            var z = b.transferSize, L = b.initiatorType;
            z && Eh(L) && (b = b.responseEnd, f += z * (b < m ? 1 : (m - M) / (b - M)));
          }
          if (--l, t += 8 * (u + f) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ur = null, Hr = null;
  function Ws(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Th(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Rh(e, t) {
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
  function Lr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Br = null;
  function My() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Br ? !1 : (Br = e, !0) : (Br = null, !1);
  }
  var Mh = typeof setTimeout == "function" ? setTimeout : void 0, Ay = typeof clearTimeout == "function" ? clearTimeout : void 0, Ah = typeof Promise == "function" ? Promise : void 0, Cy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ah < "u" ? function(e) {
    return Ah.resolve(null).then(e).catch(Oy);
  } : Mh;
  function Oy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ll(e) {
    return e === "head";
  }
  function Ch(e, t) {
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
            u[Ba] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = f;
          }
        } else
          n === "body" && xi(e.ownerDocument.body);
      n = s;
    } while (n);
    Ta(t);
  }
  function Oh(e, t) {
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
  function qr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          qr(n), $u(n);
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
  function Dy(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var s = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ba])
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
      if (e = Kt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function zy(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Kt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Dh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Kt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Gr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function kr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function wy(e, t) {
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
  function Kt(e) {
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
  var Yr = null;
  function zh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Kt(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function wh(e) {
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
  function Uh(e, t, n) {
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
    $u(e);
  }
  var Ft = /* @__PURE__ */ new Map(), Hh = /* @__PURE__ */ new Set();
  function Ps(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var An = X.d;
  X.d = {
    f: Uy,
    r: Hy,
    D: Ly,
    C: By,
    L: qy,
    m: Gy,
    X: Yy,
    S: ky,
    M: Xy
  };
  function Uy() {
    var e = An.f(), t = $s();
    return e || t;
  }
  function Hy(e) {
    var t = Vl(e);
    t !== null && t.tag === 5 && t.type === "form" ? Pd(t) : An.r(e);
  }
  var Na = typeof document > "u" ? null : document;
  function Lh(e, t, n) {
    var l = Na;
    if (l && typeof t == "string" && t) {
      var s = kt(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), Hh.has(s) || (Hh.add(s), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), ft(t, "link", e), at(t), l.head.appendChild(t)));
    }
  }
  function Ly(e) {
    An.D(e), Lh("dns-prefetch", e, null);
  }
  function By(e, t) {
    An.C(e, t), Lh("preconnect", e, t);
  }
  function qy(e, t, n) {
    An.L(e, t, n);
    var l = Na;
    if (l && e && t) {
      var s = 'link[rel="preload"][as="' + kt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + kt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (s += '[imagesizes="' + kt(
        n.imageSizes
      ) + '"]')) : s += '[href="' + kt(e) + '"]';
      var u = s;
      switch (t) {
        case "style":
          u = ja(e);
          break;
        case "script":
          u = Ea(e);
      }
      Ft.has(u) || (e = T(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Ft.set(u, e), l.querySelector(s) !== null || t === "style" && l.querySelector(Si(u)) || t === "script" && l.querySelector(_i(u)) || (t = l.createElement("link"), ft(t, "link", e), at(t), l.head.appendChild(t)));
    }
  }
  function Gy(e, t) {
    An.m(e, t);
    var n = Na;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + kt(l) + '"][href="' + kt(e) + '"]', u = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ea(e);
      }
      if (!Ft.has(u) && (e = T({ rel: "modulepreload", href: e }, t), Ft.set(u, e), n.querySelector(s) === null)) {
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
        l = n.createElement("link"), ft(l, "link", e), at(l), n.head.appendChild(l);
      }
    }
  }
  function ky(e, t, n) {
    An.S(e, t, n);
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
          ), (n = Ft.get(u)) && Xr(e, n);
          var b = f = l.createElement("link");
          at(b), ft(b, "link", e), b._p = new Promise(function(M, z) {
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
  function Yy(e, t) {
    An.X(e, t);
    var n = Na;
    if (n && e) {
      var l = Ql(n).hoistableScripts, s = Ea(e), u = l.get(s);
      u || (u = n.querySelector(_i(s)), u || (e = T({ src: e, async: !0 }, t), (t = Ft.get(s)) && $r(e, t), u = n.createElement("script"), at(u), ft(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function Xy(e, t) {
    An.M(e, t);
    var n = Na;
    if (n && e) {
      var l = Ql(n).hoistableScripts, s = Ea(e), u = l.get(s);
      u || (u = n.querySelector(_i(s)), u || (e = T({ src: e, async: !0, type: "module" }, t), (t = Ft.get(s)) && $r(e, t), u = n.createElement("script"), at(u), ft(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function Bh(e, t, n, l) {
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
          )) && !u._p && (f.instance = u, f.state.loading = 5), Ft.has(e) || (n = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Ft.set(e, n), u || $y(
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
    return 'href="' + kt(e) + '"';
  }
  function Si(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function qh(e) {
    return T({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function $y(e, t, n, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), ft(t, "link", n), at(t), e.head.appendChild(t));
  }
  function Ea(e) {
    return '[src="' + kt(e) + '"]';
  }
  function _i(e) {
    return "script[async]" + e;
  }
  function Gh(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + kt(n.href) + '"]'
          );
          if (l)
            return t.instance = l, at(l), l;
          var s = T({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), at(l), ft(l, "style", s), eu(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          s = ja(n.href);
          var u = e.querySelector(
            Si(s)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, at(u), u;
          l = qh(n), (s = Ft.get(s)) && Xr(l, s), u = (e.ownerDocument || e).createElement("link"), at(u);
          var f = u;
          return f._p = new Promise(function(m, b) {
            f.onload = m, f.onerror = b;
          }), ft(u, "link", l), t.state.loading |= 4, eu(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Ea(n.src), (s = e.querySelector(
            _i(u)
          )) ? (t.instance = s, at(s), s) : (l = n, (s = Ft.get(u)) && (l = T({}, n), $r(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), at(s), ft(s, "link", l), e.head.appendChild(s), t.instance = s);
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
  function Xr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function $r(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var tu = null;
  function kh(e, t, n) {
    if (tu === null) {
      var l = /* @__PURE__ */ new Map(), s = tu = /* @__PURE__ */ new Map();
      s.set(n, l);
    } else
      s = tu, l = s.get(n), l || (l = /* @__PURE__ */ new Map(), s.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), s = 0; s < n.length; s++) {
      var u = n[s];
      if (!(u[Ba] || u[ut] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = u.getAttribute(t) || "";
        f = e + f;
        var m = l.get(f);
        m ? m.push(u) : l.set(f, [u]);
      }
    }
    return l;
  }
  function Yh(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Vy(e, t, n) {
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
  function Xh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Qy(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = ja(l.href), u = t.querySelector(
          Si(s)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = nu.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, at(u);
          return;
        }
        u = t.ownerDocument || t, l = qh(l), (s = Ft.get(s)) && Xr(l, s), u = u.createElement("link"), at(u);
        var f = u;
        f._p = new Promise(function(m, b) {
          f.onload = m, f.onerror = b;
        }), ft(u, "link", l), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = nu.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Vr = 0;
  function Zy(e, t) {
    return e.stylesheets && e.count === 0 && au(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && au(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Vr === 0 && (Vr = 62500 * Ry());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && au(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Vr ? 50 : 800) + t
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
    e.stylesheets = null, e.unsuspend !== null && (e.count++, lu = /* @__PURE__ */ new Map(), t.forEach(Ky, e), lu = null, nu.call(e));
  }
  function Ky(e, t) {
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
  function Fy(e, t, n, l, s, u, f, m, b) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Gu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gu(0), this.hiddenUpdates = Gu(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function $h(e, t, n, l, s, u, f, m, b, M, z, L) {
    return e = new Fy(
      e,
      t,
      n,
      f,
      b,
      M,
      z,
      L,
      m
    ), t = 1, u === !0 && (t |= 24), u = zt(3, null, null, t), e.current = u, u.stateNode = e, t = jc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, Mc(u), e;
  }
  function Vh(e) {
    return e ? (e = na, e) : na;
  }
  function Qh(e, t, n, l, s, u) {
    s = Vh(s), l.context === null ? l.context = s : l.pendingContext = s, l = Qn(t), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = Zn(e, l, t), n !== null && (Rt(n, e, t), ti(n, e, t));
  }
  function Zh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Qr(e, t) {
    Zh(e, t), (e = e.alternate) && Zh(e, t);
  }
  function Kh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = jl(e, 67108864);
      t !== null && Rt(t, e, 67108864), Qr(e, 67108864);
    }
  }
  function Fh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Bt();
      t = ku(t);
      var n = jl(e, t);
      n !== null && Rt(n, e, t), Qr(e, t);
    }
  }
  var iu = !0;
  function Jy(e, t, n, l) {
    var s = D.T;
    D.T = null;
    var u = X.p;
    try {
      X.p = 2, Zr(e, t, n, l);
    } finally {
      X.p = u, D.T = s;
    }
  }
  function Iy(e, t, n, l) {
    var s = D.T;
    D.T = null;
    var u = X.p;
    try {
      X.p = 8, Zr(e, t, n, l);
    } finally {
      X.p = u, D.T = s;
    }
  }
  function Zr(e, t, n, l) {
    if (iu) {
      var s = Kr(l);
      if (s === null)
        zr(
          e,
          t,
          l,
          su,
          n
        ), Ih(e, l);
      else if (Py(
        s,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (Ih(e, l), t & 4 && -1 < Wy.indexOf(e)) {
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
                      var b = 1 << 31 - Ot(f);
                      m.entanglements[1] |= b, f &= ~b;
                    }
                    cn(u), (Re & 6) === 0 && (Ys = Ge() + 500, vi(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = jl(u, 2), m !== null && Rt(m, u, 2), $s(), Qr(u, 2);
            }
          if (u = Kr(l), u === null && zr(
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
        zr(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function Kr(e) {
    return e = Ju(e), Fr(e);
  }
  var su = null;
  function Fr(e) {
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
  function Jh(e) {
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
          case Ln:
            return 2;
          case wa:
            return 8;
          case yl:
          case xt:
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
  var Jr = !1, al = null, il = null, sl = null, ji = /* @__PURE__ */ new Map(), Ei = /* @__PURE__ */ new Map(), ul = [], Wy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ih(e, t) {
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
    }, t !== null && (t = Vl(t), t !== null && Kh(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Py(e, t, n, l, s) {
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
  function Wh(e) {
    var t = $l(e.target);
    if (t !== null) {
      var n = h(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = g(n), t !== null) {
            e.blockedOn = t, df(e.priority, function() {
              Fh(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, df(e.priority, function() {
              Fh(n);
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
      var n = Kr(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        Fu = l, n.target.dispatchEvent(l), Fu = null;
      } else
        return t = Vl(n), t !== null && Kh(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Ph(e, t, n) {
    uu(e) && n.delete(t);
  }
  function e1() {
    Jr = !1, al !== null && uu(al) && (al = null), il !== null && uu(il) && (il = null), sl !== null && uu(sl) && (sl = null), ji.forEach(Ph), Ei.forEach(Ph);
  }
  function cu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Jr || (Jr = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      e1
    )));
  }
  var ru = null;
  function eg(e) {
    ru !== e && (ru = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        ru === e && (ru = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (Fr(l || n) === null)
              continue;
            break;
          }
          var u = Vl(n);
          u !== null && (e.splice(t, 3), t -= 3, Kc(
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
      Wh(n), n.blockedOn === null && ul.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var s = n[l], u = n[l + 1], f = s[St] || null;
        if (typeof u == "function")
          f || eg(n);
        else if (f) {
          var m = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, f = u[St] || null)
              m = f.formAction;
            else if (Fr(s) !== null) continue;
          } else m = f.action;
          typeof m == "function" ? n[l + 1] = m : (n.splice(l, 3), l -= 3), eg(n);
        }
      }
  }
  function tg() {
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
  function Ir(e) {
    this._internalRoot = e;
  }
  ou.prototype.render = Ir.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var n = t.current, l = Bt();
    Qh(n, l, e, t, null, null);
  }, ou.prototype.unmount = Ir.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Qh(e.current, 2, null, e, null, null), $s(), t[Xl] = null;
    }
  };
  function ou(e) {
    this._internalRoot = e;
  }
  ou.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ff();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < ul.length && t !== 0 && t < ul[n].priority; n++) ;
      ul.splice(n, 0, e), n === 0 && Wh(e);
    }
  };
  var ng = i.version;
  if (ng !== "19.2.6")
    throw Error(
      o(
        527,
        ng,
        "19.2.6"
      )
    );
  X.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = y(t), e = e !== null ? S(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var t1 = {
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
        fn = fu.inject(
          t1
        ), Ct = fu;
      } catch {
      }
  }
  return Mi.createRoot = function(e, t) {
    if (!d(e)) throw Error(o(299));
    var n = !1, l = "", s = rm, u = om, f = fm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = $h(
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
      tg
    ), e[Xl] = t.current, Dr(e), new Ir(t);
  }, Mi.hydrateRoot = function(e, t, n) {
    if (!d(e)) throw Error(o(299));
    var l = !1, s = "", u = rm, f = om, m = fm, b = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (m = n.onRecoverableError), n.formState !== void 0 && (b = n.formState)), t = $h(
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
      tg
    ), t.context = Vh(null), n = t.current, l = Bt(), l = ku(l), s = Qn(l), s.callback = null, Zn(n, s, l), n = l, t.current.lanes = n, La(t, n), cn(t), e[Xl] = t.current, Dr(e), new ou(t);
  }, Mi.version = "19.2.6", Mi;
}
var dg;
function d1() {
  if (dg) return eo.exports;
  dg = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), eo.exports = f1(), eo.exports;
}
var m1 = d1(), ao = { exports: {} }, io = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mg;
function h1() {
  if (mg) return io;
  mg = 1;
  var a = Tu();
  function i(T, N) {
    return T === N && (T !== 0 || 1 / T === 1 / N) || T !== T && N !== N;
  }
  var c = typeof Object.is == "function" ? Object.is : i, o = a.useState, d = a.useEffect, h = a.useLayoutEffect, g = a.useDebugValue;
  function v(T, N) {
    var w = N(), B = o({ inst: { value: w, getSnapshot: N } }), O = B[0].inst, $ = B[1];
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
  var S = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? y : v;
  return io.useSyncExternalStore = a.useSyncExternalStore !== void 0 ? a.useSyncExternalStore : S, io;
}
var hg;
function g1() {
  return hg || (hg = 1, ao.exports = h1()), ao.exports;
}
var gg = g1();
const rp = 0, op = 1, fp = 2, pg = 3;
var vg = Object.prototype.hasOwnProperty;
function bo(a, i) {
  var c, o;
  if (a === i) return !0;
  if (a && i && (c = a.constructor) === i.constructor) {
    if (c === Date) return a.getTime() === i.getTime();
    if (c === RegExp) return a.toString() === i.toString();
    if (c === Array) {
      if ((o = a.length) === i.length)
        for (; o-- && bo(a[o], i[o]); ) ;
      return o === -1;
    }
    if (!c || typeof a == "object") {
      o = 0;
      for (c in a)
        if (vg.call(a, c) && ++o && !vg.call(i, c) || !(c in i) || !bo(a[c], i[c])) return !1;
      return Object.keys(i).length === o;
    }
  }
  return a !== a && i !== i;
}
const On = /* @__PURE__ */ new WeakMap(), Dn = () => {
}, gt = (
  /*#__NOINLINE__*/
  Dn()
), xo = Object, ye = (a) => a === gt, on = (a) => typeof a == "function", ml = (a, i) => ({
  ...a,
  ...i
}), dp = (a) => on(a.then), so = {}, du = {}, ko = "undefined", Xi = typeof window != ko, So = typeof document != ko, p1 = Xi && "Deno" in window, v1 = () => Xi && typeof window.requestAnimationFrame != ko, mp = (a, i) => {
  const c = On.get(a);
  return [
    // Getter
    () => !ye(i) && a.get(i) || so,
    // Setter
    (o) => {
      if (!ye(i)) {
        const d = a.get(i);
        i in du || (du[i] = d), c[5](i, ml(d, o), d || so);
      }
    },
    // Subscriber
    c[6],
    // Get server cache snapshot
    () => !ye(i) && i in du ? du[i] : !ye(i) && a.get(i) || so
  ];
};
let _o = !0;
const y1 = () => _o, [No, jo] = Xi && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  Dn,
  Dn
], b1 = () => {
  const a = So && document.visibilityState;
  return ye(a) || a !== "hidden";
}, x1 = (a) => (So && document.addEventListener("visibilitychange", a), No("focus", a), () => {
  So && document.removeEventListener("visibilitychange", a), jo("focus", a);
}), S1 = (a) => {
  const i = () => {
    _o = !0, a();
  }, c = () => {
    _o = !1;
  };
  return No("online", i), No("offline", c), () => {
    jo("online", i), jo("offline", c);
  };
}, _1 = {
  isOnline: y1,
  isVisible: b1
}, N1 = {
  initFocus: x1,
  initReconnect: S1
}, yg = !Go.useId, Ma = !Xi || p1, j1 = (a) => v1() ? window.requestAnimationFrame(a) : setTimeout(a, 1), uo = Ma ? j.useEffect : j.useLayoutEffect, co = typeof navigator < "u" && navigator.connection, bg = !Ma && co && ([
  "slow-2g",
  "2g"
].includes(co.effectiveType) || co.saveData), mu = /* @__PURE__ */ new WeakMap(), E1 = (a) => xo.prototype.toString.call(a), ro = (a, i) => a === `[object ${i}]`;
let T1 = 0;
const Eo = (a) => {
  const i = typeof a, c = E1(a), o = ro(c, "Date"), d = ro(c, "RegExp"), h = ro(c, "Object");
  let g, v;
  if (xo(a) === a && !o && !d) {
    if (g = mu.get(a), g) return g;
    if (g = ++T1 + "~", mu.set(a, g), Array.isArray(a)) {
      for (g = "@", v = 0; v < a.length; v++)
        g += Eo(a[v]) + ",";
      mu.set(a, g);
    }
    if (h) {
      g = "#";
      const p = xo.keys(a).sort();
      for (; !ye(v = p.pop()); )
        ye(a[v]) || (g += v + ":" + Eo(a[v]) + ",");
      mu.set(a, g);
    }
  } else
    g = o ? a.toJSON() : i == "symbol" ? a.toString() : i == "string" ? JSON.stringify(a) : "" + a;
  return g;
}, Yo = (a) => {
  if (on(a))
    try {
      a = a();
    } catch {
      a = "";
    }
  const i = a;
  return a = typeof a == "string" ? a : (Array.isArray(a) ? a.length : a) ? Eo(a) : "", [
    a,
    i
  ];
};
let R1 = 0;
const To = () => ++R1;
async function hp(...a) {
  const [i, c, o, d] = a, h = ml({
    populateCache: !0,
    throwOnError: !0
  }, typeof d == "boolean" ? {
    revalidate: d
  } : d || {});
  let g = h.populateCache;
  const v = h.rollbackOnError;
  let p = h.optimisticData;
  const y = (N) => typeof v == "function" ? v(N) : v !== !1, S = h.throwOnError;
  if (on(c)) {
    const N = c, w = [], B = i.keys();
    for (const O of B)
      // Skip the special useSWRInfinite and useSWRSubscription keys.
      !/^\$(inf|sub)\$/.test(O) && N(i.get(O)._k) && w.push(O);
    return Promise.all(w.map(T));
  }
  return T(c);
  async function T(N) {
    const [w] = Yo(N);
    if (!w) return;
    const [B, O] = mp(i, w), [$, K, Y, F] = On.get(i), q = () => {
      const ne = $[w];
      return (on(h.revalidate) ? h.revalidate(B().data, N) : h.revalidate !== !1) && (delete Y[w], delete F[w], ne && ne[0]) ? ne[0](fp).then(() => B().data) : B().data;
    };
    if (a.length < 3)
      return q();
    let P = o, ae, k = !1;
    const te = To();
    K[w] = [
      te,
      0
    ];
    const I = !ye(p), fe = B(), V = fe.data, me = fe._c, Ke = ye(me) ? V : me;
    if (I && (p = on(p) ? p(Ke, V) : p, O({
      data: p,
      _c: Ke
    })), on(P))
      try {
        P = P(Ke);
      } catch (ne) {
        ae = ne, k = !0;
      }
    if (P && dp(P))
      if (P = await P.catch((ne) => {
        ae = ne, k = !0;
      }), te !== K[w][0]) {
        if (k) throw ae;
        return P;
      } else k && I && y(ae) && (g = !0, O({
        data: Ke,
        _c: gt
      }));
    if (g && !k)
      if (on(g)) {
        const ne = g(P, Ke);
        O({
          data: ne,
          error: gt,
          _c: gt
        });
      } else
        O({
          data: P,
          error: gt,
          _c: gt
        });
    if (K[w][1] = To(), Promise.resolve(q()).then(() => {
      O({
        _c: gt
      });
    }), k) {
      if (S) throw ae;
      return;
    }
    return P;
  }
}
const xg = (a, i) => {
  for (const c in a)
    a[c][0] && a[c][0](i);
}, M1 = (a, i) => {
  if (!On.has(a)) {
    const c = ml(N1, i), o = /* @__PURE__ */ Object.create(null), d = hp.bind(gt, a);
    let h = Dn;
    const g = /* @__PURE__ */ Object.create(null), v = (S, T) => {
      const N = g[S] || [];
      return g[S] = N, N.push(T), () => N.splice(N.indexOf(T), 1);
    }, p = (S, T, N) => {
      a.set(S, T);
      const w = g[S];
      if (w)
        for (const B of w)
          B(T, N);
    }, y = () => {
      if (!On.has(a) && (On.set(a, [
        o,
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        d,
        p,
        v
      ]), !Ma)) {
        const S = c.initFocus(setTimeout.bind(gt, xg.bind(gt, o, rp))), T = c.initReconnect(setTimeout.bind(gt, xg.bind(gt, o, op)));
        h = () => {
          S && S(), T && T(), On.delete(a);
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
    On.get(a)[4]
  ];
}, A1 = (a, i, c, o, d) => {
  const h = c.errorRetryCount, g = d.retryCount, v = ~~((Math.random() + 0.5) * (1 << (g < 8 ? g : 8))) * c.errorRetryInterval;
  !ye(h) && g > h || setTimeout(o, v, d);
}, C1 = bo, [gp, O1] = M1(/* @__PURE__ */ new Map()), D1 = ml(
  {
    // events
    onLoadingSlow: Dn,
    onSuccess: Dn,
    onError: Dn,
    onErrorRetry: A1,
    onDiscarded: Dn,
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
    compare: C1,
    isPaused: () => !1,
    cache: gp,
    mutate: O1,
    fallback: {}
  },
  // use web preset by default
  _1
), z1 = (a, i) => {
  const c = ml(a, i);
  if (i) {
    const { use: o, fallback: d } = a, { use: h, fallback: g } = i;
    o && h && (c.use = o.concat(h)), d && g && (c.fallback = ml(d, g));
  }
  return c;
}, w1 = j.createContext({}), U1 = "$inf$", pp = Xi && window.__SWR_DEVTOOLS_USE__, H1 = pp ? window.__SWR_DEVTOOLS_USE__ : [], L1 = () => {
  pp && (window.__SWR_DEVTOOLS_REACT__ = Go);
}, B1 = (a) => on(a[1]) ? [
  a[0],
  a[1],
  a[2] || {}
] : [
  a[0],
  null,
  (a[1] === null ? a[2] : a[1]) || {}
], q1 = () => {
  const a = j.useContext(w1);
  return j.useMemo(() => ml(D1, a), [
    a
  ]);
}, G1 = (a) => (i, c, o) => a(i, c && ((...h) => {
  const [g] = Yo(i), [, , , v] = On.get(gp);
  if (g.startsWith(U1))
    return c(...h);
  const p = v[g];
  return ye(p) ? c(...h) : (delete v[g], p);
}), o), k1 = H1.concat(G1), Y1 = (a) => function(...c) {
  const o = q1(), [d, h, g] = B1(c), v = z1(o, g);
  let p = a;
  const { use: y } = v, S = (y || []).concat(k1);
  for (let T = S.length; T--; )
    p = S[T](p);
  return p(d, h || v.fetcher || null, v);
}, X1 = (a, i, c) => {
  const o = i[a] || (i[a] = []);
  return o.push(c), () => {
    const d = o.indexOf(c);
    d >= 0 && (o[d] = o[o.length - 1], o.pop());
  };
};
L1();
const oo = Go.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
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
}), fo = {
  dedupe: !0
}, Sg = Promise.resolve(gt), $1 = () => Dn, V1 = (a, i, c) => {
  const { cache: o, compare: d, suspense: h, fallbackData: g, revalidateOnMount: v, revalidateIfStale: p, refreshInterval: y, refreshWhenHidden: S, refreshWhenOffline: T, keepPreviousData: N, strictServerPrefetchWarning: w } = c, [B, O, $, K] = On.get(o), [Y, F] = Yo(a), q = j.useRef(!1), P = j.useRef(!1), ae = j.useRef(Y), k = j.useRef(i), te = j.useRef(c), I = () => te.current, fe = () => I().isVisible() && I().isOnline(), [V, me, Ke, ne] = mp(o, Y), Ne = j.useRef({}).current, D = ye(g) ? ye(c.fallback) ? gt : c.fallback[Y] : g, X = (Oe, Xe) => {
    for (const Be in Ne) {
      const qe = Be;
      if (qe === "data") {
        if (!d(Oe[qe], Xe[qe]) && (!ye(Oe[qe]) || !d(ce, Xe[qe])))
          return !1;
      } else if (Xe[qe] !== Oe[qe])
        return !1;
    }
    return !0;
  }, ee = !q.current, Te = j.useMemo(() => {
    const Oe = V(), Xe = ne(), Be = (Je) => {
      const Ge = ml(Je);
      return delete Ge._k, (() => {
        if (!Y || !i || I().isPaused()) return !1;
        if (ee && !ye(v)) return v;
        const Ln = ye(D) ? Ge.data : D;
        return ye(Ln) || p;
      })() ? {
        isValidating: !0,
        isLoading: !0,
        ...Ge
      } : Ge;
    }, qe = Be(Oe), yt = Oe === Xe ? qe : Be(Xe);
    let bt = qe;
    return [
      () => {
        const Je = Be(V());
        return X(Je, bt) ? (bt.data = Je.data, bt.isLoading = Je.isLoading, bt.isValidating = Je.isValidating, bt.error = Je.error, bt) : (bt = Je, Je);
      },
      () => yt
    ];
  }, [
    o,
    Y
  ]), xe = gg.useSyncExternalStore(j.useCallback(
    (Oe) => Ke(Y, (Xe, Be) => {
      X(Be, Xe) || Oe();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      o,
      Y
    ]
  ), Te[0], Te[1]), _ = B[Y] && B[Y].length > 0, H = xe.data, G = ye(H) ? D && dp(D) ? oo(D) : D : H, Q = xe.error, ie = j.useRef(G), ce = N ? ye(H) ? ye(ie.current) ? G : ie.current : H : G, de = Y && ye(G), Fe = j.useRef(null);
  !Ma && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  gg.useSyncExternalStore($1, () => (Fe.current = !1, Fe), () => (Fe.current = !0, Fe));
  const Ve = Fe.current;
  w && Ve && !h && de && console.warn(`Missing pre-initiated data for serialized key "${Y}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  const Hn = !Y || !i || I().isPaused() || _ && !ye(Q) ? !1 : ee && !ye(v) ? v : h ? ye(G) ? !1 : p : ye(G) || p, pl = ee && Hn, za = ye(xe.isValidating) ? pl : xe.isValidating, Ki = ye(xe.isLoading) ? pl : xe.isLoading, At = j.useCallback(
    async (Oe) => {
      const Xe = k.current;
      if (!Y || !Xe || P.current || I().isPaused())
        return !1;
      let Be, qe, yt = !0;
      const bt = Oe || {}, Je = !$[Y] || !bt.dedupe, Ge = () => yg ? !P.current && Y === ae.current && q.current : Y === ae.current, vl = {
        isValidating: !1,
        isLoading: !1
      }, Ln = () => {
        me(vl);
      }, wa = () => {
        const xt = $[Y];
        xt && xt[1] === qe && delete $[Y];
      }, yl = {
        isValidating: !0
      };
      ye(V().data) && (yl.isLoading = !0);
      try {
        if (Je && (me(yl), c.loadingTimeout && ye(V().data) && setTimeout(() => {
          yt && Ge() && I().onLoadingSlow(Y, c);
        }, c.loadingTimeout), $[Y] = [
          Xe(F),
          To()
        ]), [Be, qe] = $[Y], Be = await Be, Je && setTimeout(wa, c.dedupingInterval), !$[Y] || $[Y][1] !== qe)
          return Je && Ge() && I().onDiscarded(Y), !1;
        vl.error = gt;
        const xt = O[Y];
        if (!ye(xt) && // case 1
        (qe <= xt[0] || // case 2
        qe <= xt[1] || // case 3
        xt[1] === 0))
          return Ln(), Je && Ge() && I().onDiscarded(Y), !1;
        const qt = V().data;
        vl.data = d(qt, Be) ? qt : Be, Je && Ge() && I().onSuccess(Be, Y, c);
      } catch (xt) {
        wa();
        const qt = I(), { shouldRetryOnError: Ua } = qt;
        qt.isPaused() || (vl.error = xt, Je && Ge() && (qt.onError(xt, Y, qt), (Ua === !0 || on(Ua) && Ua(xt)) && (!I().revalidateOnFocus || !I().revalidateOnReconnect || fe()) && qt.onErrorRetry(xt, Y, qt, (qu) => {
          const fn = B[Y];
          fn && fn[0] && fn[0](pg, qu);
        }, {
          retryCount: (bt.retryCount || 0) + 1,
          dedupe: !0
        })));
      }
      return yt = !1, Ln(), !0;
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
  if (uo(() => {
    k.current = i, te.current = c, ye(H) || (ie.current = H);
  }), uo(() => {
    if (!Y) return;
    const Oe = At.bind(gt, fo);
    let Xe = 0;
    I().revalidateOnFocus && (Xe = Date.now() + I().focusThrottleInterval);
    const qe = X1(Y, B, (yt, bt = {}) => {
      if (yt == rp) {
        const Je = Date.now();
        I().revalidateOnFocus && Je > Xe && fe() && (Xe = Je + I().focusThrottleInterval, Oe());
      } else if (yt == op)
        I().revalidateOnReconnect && fe() && Oe();
      else {
        if (yt == fp)
          return At();
        if (yt == pg)
          return At(bt);
      }
    });
    return P.current = !1, ae.current = Y, q.current = !0, me({
      _k: F
    }), Hn && ($[Y] || (ye(G) || Ma ? Oe() : j1(Oe))), () => {
      P.current = !0, qe();
    };
  }, [
    Y
  ]), uo(() => {
    let Oe;
    function Xe() {
      const qe = on(y) ? y(V().data) : y;
      qe && Oe !== -1 && (Oe = setTimeout(Be, qe));
    }
    function Be() {
      !V().error && (S || I().isVisible()) && (T || I().isOnline()) ? At(fo).then(Xe) : Xe();
    }
    return Xe(), () => {
      Oe && (clearTimeout(Oe), Oe = -1);
    };
  }, [
    y,
    S,
    T,
    Y
  ]), j.useDebugValue(ce), h) {
    if (!yg && Ma && de)
      throw new Error("Fallback data is required when using Suspense in SSR.");
    de && (k.current = i, te.current = c, P.current = !1);
    const Oe = K[Y], Xe = !ye(Oe) && de ? Yl(Oe) : Sg;
    if (oo(Xe), !ye(Q) && de)
      throw Q;
    const Be = de ? At(fo) : Sg;
    !ye(ce) && de && (Be.status = "fulfilled", Be.value = !0), oo(Be);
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
}, Un = Y1(V1), Ru = "/api/v1/extensions/nexus.video.ltx23", zi = 8 * 1024 * 1024, Mu = [
  "image/png",
  "image/jpeg",
  "image/webp"
], Q1 = "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF", Z1 = "/models", K1 = [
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
  const c = await fetch(`${Ru}${a}`, {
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
const dt = {
  health: () => rn("/health"),
  listProfiles: () => rn("/runtime-profiles"),
  listModels: async () => {
    const { installs: a } = await J1(
      `/host-models?repo=${encodeURIComponent(Q1)}`
    );
    return a.length > 0 ? [...K1] : [];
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
    const c = await fetch(`${Ru}/input-images`, {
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
  return `${Ru}/artifacts/${a}`;
}
function Xo(a) {
  return `${Ru}/input-images/${encodeURIComponent(a)}`;
}
const F1 = "/api/v1";
async function J1(a, i) {
  const c = await fetch(`${F1}${a}`, {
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
var I1 = "_1vmg9ib0", wi = "_1vmg9ib1", Su = "_1vmg9ib2", W1 = "_1vmg9ib3", Se = "_1vmg9ib4", _e = "_1vmg9ib5", He = "_1vmg9ib6", yp = "_1vmg9ib7 _1vmg9ib6", _g = "_1vmg9ib8 _1vmg9ib6", Ui = "_1vmg9ib9", bp = "_1vmg9iba", xp = "_1vmg9ibb _1vmg9iba", P1 = "_1vmg9ibc _1vmg9iba", yu = "_1vmg9ibd _1vmg9iba", Au = "_1vmg9ibe", rl = "_1vmg9ibf", ol = "_1vmg9ibg", Ll = "_1vmg9ibh", eb = "_1vmg9ibj _1vmg9ibi", tb = "_1vmg9ibk _1vmg9ibi", nb = "_1vmg9ibl _1vmg9ibi", lb = "_1vmg9ibm _1vmg9ibi", Hi = "_1vmg9ibn", Li = "_1vmg9ibo", ab = "_1vmg9ibp", ib = "_1vmg9ibq", Ng = "_1vmg9ibs _1vmg9ibr", sb = "_1vmg9ibt _1vmg9ibr", ub = "_1vmg9ibu _1vmg9ibr", cb = "_1vmg9ibv _1vmg9ibr", rb = "_1vmg9ibw", ob = "_1vmg9ibx", fb = "_1vmg9iby", db = "_1vmg9ibz", mb = "_1vmg9ib10 _1vmg9iba", se = "_1vmg9ib11", hb = "_1vmg9ib12", gb = "_1vmg9ib13", Cu = "_1vmg9ib14", Ou = "_1vmg9ib15", jg = "_1vmg9ib16", pb = "_1vmg9ib17", vb = "_1vmg9ib18", yb = "_1vmg9ib19", bb = "_1vmg9ib1a _1vmg9ibd _1vmg9iba", xb = "_1vmg9ib1b";
function _u(a) {
  return a < 1024 ? `${a} B` : a < 1024 * 1024 ? `${(a / 1024).toFixed(1)} KB` : `${(a / (1024 * 1024)).toFixed(2)} MB`;
}
function Sb(a) {
  return Mu.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > zi ? `Image is ${_u(a.size)} — limit is ${_u(
    zi
  )}.` : null : `Unsupported type ${a.type || "unknown"}. Use PNG, JPEG, or WEBP.`;
}
function _b({
  artifactId: a,
  onChange: i
}) {
  const c = j.useId(), o = j.useRef(null), [d, h] = j.useState(null), [g, v] = j.useState(!1), [p, y] = j.useState(null), [S, T] = j.useState(!1);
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
      const P = Sb(q);
      if (P !== null) {
        y(P);
        return;
      }
      const ae = URL.createObjectURL(q), k = d;
      h({
        url: ae,
        fileName: q.name,
        byteLength: q.size,
        mime: q.type
      }), v(!0), y(null);
      let te;
      try {
        te = await dt.uploadInputImage(q);
      } catch (I) {
        URL.revokeObjectURL(ae), h(k), y(I instanceof Error ? I.message : String(I)), v(!1);
        return;
      }
      k !== null && URL.revokeObjectURL(k.url), i(te.artifact_id), v(!1);
    },
    [i, d]
  ), w = j.useCallback(
    (q) => {
      const P = q.target.files?.[0];
      q.target.value = "", P !== void 0 && N(P);
    },
    [N]
  ), B = j.useCallback(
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
        for (const k of ae)
          if (k.kind === "file" && k.type.startsWith("image/")) {
            const te = k.getAsFile();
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
      /* @__PURE__ */ r.jsxs("div", { className: vb, children: [
        /* @__PURE__ */ r.jsx(
          "img",
          {
            className: yb,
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
            className: bb,
            onClick: Y,
            "aria-label": "Remove reference image",
            title: "Remove reference image",
            children: "✕"
          }
        )
      ] })
    ] });
  const F = S ? `${jg} ${pb}` : jg;
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: c, children: "Reference image (optional)" }),
    /* @__PURE__ */ r.jsxs(
      "label",
      {
        className: F,
        htmlFor: c,
        onDrop: B,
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
              accept: Mu.join(","),
              style: { display: "none" },
              onChange: w,
              disabled: g
            }
          ),
          /* @__PURE__ */ r.jsx("strong", { style: { color: "inherit" }, children: g ? "Uploading…" : S ? "Drop to upload" : "Drag, paste, or click" }),
          /* @__PURE__ */ r.jsxs("span", { className: se, children: [
            "PNG · JPEG · WEBP, up to ",
            _u(zi),
            ". Anchors the first segment's identity; later segments still chain off the prior segment's last frame."
          ] })
        ]
      }
    ),
    p !== null ? /* @__PURE__ */ r.jsx("div", { className: Li, role: "alert", children: p }) : null
  ] });
}
const $i = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], Nb = ["standard", "draft"], Sp = 1536 * 896, Ro = "16:9", jb = 1216 * 512, Eg = 64, hu = 256, Tg = 2048, mo = 999, Rg = 8, _p = { w: 4, h: 5 }, Bi = {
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
}, Mo = {
  "16:9": { w: 16, h: 9 },
  "9:16": { w: 9, h: 16 },
  "1:1": { w: 1, h: 1 },
  "4:3": { w: 4, h: 3 },
  "3:4": { w: 3, h: 4 },
  "21:9": { w: 21, h: 9 }
}, Eb = 0.01, Mg = 1e-12;
function Ao(a) {
  if (!a) return null;
  const { width: i, height: c } = a;
  return Number.isFinite(i) && Number.isFinite(c) && i > 0 && c > 0 ? i / c : null;
}
function Du(a) {
  const i = Ao(a);
  if (i === null) return Ro;
  const c = (o) => Math.abs(Math.log(i / Np[o]));
  return $i.reduce((o, d) => c(d) < c(o) ? d : o, Ro);
}
function Tb(a) {
  return Mo[a];
}
function jp(a) {
  return Np[a];
}
function Ep(a, i) {
  return i === 0 ? a : Ep(i, a % i);
}
function $o({ w: a, h: i }) {
  const c = Ep(a, i) || 1;
  return { w: a / c, h: i / c };
}
function Tp(a) {
  return $i.find((i) => Mo[i].w * a.h === Mo[i].h * a.w) ?? null;
}
function qi(a, i) {
  return Number.isInteger(a) && Number.isInteger(i) && a >= 1 && i >= 1 ? a > mo || i > mo ? `Ratio terms go up to ${mo}.` : Math.max(a, i) / Math.min(a, i) > Rg ? `Ratio can be at most ${Rg}:1 either way.` : null : "Ratio needs whole numbers of at least 1.";
}
function Rp(a, i) {
  const c = Tp(a);
  if (c) return Bi[c][i];
  const o = i === "draft" ? jb : Sp, d = Math.log(a.w / a.h);
  let h = { width: hu, height: hu, err: Number.POSITIVE_INFINITY };
  for (let g = hu; g <= Tg; g += Eg)
    for (let v = hu; v <= Tg; v += Eg) {
      if (g * v > o) continue;
      const p = Math.abs(Math.log(g / v) - d), y = Math.abs(p - h.err) < Mg && g * v > h.width * h.height;
      (p < h.err - Mg || y) && (h = { width: g, height: v, err: p });
    }
  return { width: h.width, height: h.height };
}
function Vo(a, i, c, o = _p) {
  if (a === "custom") return { aspect: a, tier: i, auto: !1, ...Rp($o(o), i) };
  const d = a === "auto", h = d ? Du(c) : a;
  return { aspect: h, tier: i, auto: d, ...Bi[h][i] };
}
function Rb(a, i) {
  const c = Ao(i), o = Ao(a);
  if (c === null || o === null) return { axis: null, percent: 0 };
  const d = c > o ? 1 - o / c : 1 - c / o;
  return d < Eb ? { axis: null, percent: 0 } : { axis: c > o ? "sides" : "top-bottom", percent: Math.round(d * 100) };
}
const Co = 256, Ci = 2560, Oo = 1440, Mb = ["1080p", "1440p"], Ab = { "1080p": 1080 }, Cb = 2e-3;
function Do(a) {
  return Math.floor(a / 2 + 0.5) * 2;
}
function Mp(a) {
  return Math.floor(a / 2) * 2;
}
function Qo(a, i) {
  const c = Math.max(a, 1 / a), o = Do(i * c) > Ci ? Mp(Ci / c) : i, d = Math.min(Ci, Do(o * c));
  return a >= 1 ? { width: d, height: o } : { width: o, height: d };
}
function Ob(a) {
  return Math.min(a.width, a.height) > Ab["1080p"] ? "1440p" : "1080p";
}
function Nu(a, i) {
  if (!Number.isInteger(a) || !Number.isInteger(i)) return "Width and height must be whole numbers.";
  if (a % 2 !== 0) return "Width must be an even number.";
  if (i % 2 !== 0) return "Height must be an even number.";
  const [c, o] = a <= i ? ["Width", a] : ["Height", i];
  return o > Oo ? `Largest delivered size is ${Oo} on the short side (${c}).` : Math.min(a, i) < Co ? `Smallest delivered side is ${Co}.` : Math.max(a, i) > Ci ? `Largest delivered side is ${Ci}.` : null;
}
function Db(a) {
  return a.upscale ? a.deliveredExact ? "exact" : a.upscaleTarget : "native";
}
function zb(a, i) {
  return a.aspect === "custom" ? a.customRatio.w / a.customRatio.h : i.aspect && i.aspect !== "custom" ? jp(i.aspect) : null;
}
function wb(a, i) {
  const c = a.width / a.height, o = i.width / i.height, d = c > o ? 1 - o / c : 1 - c / o;
  return d >= Cb ? { axis: c > o ? "sides" : "top-bottom", fraction: d } : null;
}
function Ub(a, i) {
  return Math.min(i.width, i.height) > Math.min(a.width, a.height);
}
function Ap(a) {
  return `${(Math.round(a * 1e3) / 10).toFixed(1)}%`;
}
function ho(a, i) {
  return i === "trim" ? a.axis : a.axis === "sides" ? "top-bottom" : "sides";
}
const Zo = [
  { id: "shorts", label: "Shorts / Reels / TikTok", aspect: "9:16", size: { width: 1080, height: 1920 } },
  { id: "youtube", label: "YouTube 1080p", aspect: "16:9", size: { width: 1920, height: 1080 } }
];
function Hb(a) {
  return { aspect: a.aspect, tier: "standard", upscale: !0, upscaleTarget: "1080p", deliveredExact: !1 };
}
function Lb(a) {
  return a.tier === "standard" && a.upscale && !a.deliveredExact && a.upscaleTarget === "1080p" ? Zo.find((c) => c.aspect === a.aspect)?.id ?? null : null;
}
function Cp(a, i) {
  const c = Math.min(i, Oo);
  return Qo(a, Math.max(Co, Mp(c)));
}
function Bb(a, i, c, o) {
  const d = i === "auto" ? Du(o) : i === "custom" ? qb(c) : i, h = d === null ? null : Tb(d), g = { aspect: i };
  if (i === "custom" && a.aspect !== "custom" && h && (g.customRatio = h), a.deliveredExact && h) {
    const v = Cp(h.w / h.h, Math.min(a.exactWidth, a.exactHeight));
    g.exactWidth = v.width, g.exactHeight = v.height;
  }
  return g;
}
function qb(a) {
  return a.aspect === "custom" ? null : a.aspect;
}
function Ag(a, i) {
  const c = { aspect: "custom", customRatio: i };
  if (a.deliveredExact && qi(i.w, i.h) === null) {
    const o = Cp(i.w / i.h, Math.min(a.exactWidth, a.exactHeight));
    c.exactWidth = o.width, c.exactHeight = o.height;
  }
  return c;
}
function Cg(a, i) {
  const c = $o({ w: a, h: i }), o = Tp(c), d = { upscale: !0, deliveredExact: !0, exactWidth: a, exactHeight: i };
  return o ? d.aspect = o : qi(c.w, c.h) === null && Object.assign(d, { aspect: "custom", customRatio: c }), d;
}
function Gb(a, i) {
  return a === "native" ? { upscale: !1, deliveredExact: !1 } : a === "exact" ? { upscale: !0, deliveredExact: !0, exactWidth: i.width, exactHeight: i.height } : { upscale: !0, deliveredExact: !1, upscaleTarget: a };
}
const zn = 5, kb = 121, wn = 24, Og = [5, 10, 20, 30, 60], Gl = 5, Ra = 300, Dg = { low: 1.7, high: 2.5 }, gu = { low: 0.15, high: 0.65 }, Yb = { low: 1.17, high: 1.68 }, zg = { low: 0.14, high: 0.2 }, wg = { low: 3.6, high: 4.3 }, Xb = 1.1, Ug = { low: 0.25, high: 0.5 }, $b = "2160p";
function Ko(a) {
  const i = Number.isFinite(a) ? a : Gl;
  return Math.min(Ra, Math.max(Gl, i));
}
const Hg = 60;
function Gi(a) {
  const i = Math.max(0, Math.round(a));
  return `${Math.floor(i / Hg)}:${String(i % Hg).padStart(2, "0")}`;
}
function Vb(a, i) {
  return `${Gi(a)}–${Gi(i)}`;
}
function Qb(a) {
  const i = Math.max(1, Math.round(a * wn));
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
      frames: Qb(c),
      label: Vb(i, i + c),
      startLabel: Gi(i),
      ariaLabel: `${Math.round(i)} to ${Math.round(i + c)} seconds`
    };
    return i += c, d;
  });
}
function hl(a) {
  return Op([...a].sort((i, c) => i.index - c.index).map((i) => i.duration_seconds));
}
function Dp(a) {
  return a.reduce((i, c) => i + c.frames, 0) / kb;
}
function zp(a, i, c = 0) {
  const o = a >= i && c > 0 ? c : a * zn;
  return Gi(o);
}
function Fo(a, i) {
  return Gi(a.slice(0, Math.max(0, i)).reduce((c, o) => c + o, 0));
}
function zu(a) {
  return Number.isInteger(a) ? `${a} s` : `${a.toFixed(1)} s`;
}
const wp = 4;
function Zb(a, i = wp) {
  if (a.length <= i) return { visible: [...a], hidden: 0 };
  const c = a[0], o = a[a.length - 1];
  return { visible: c && o ? [c, o] : [], hidden: a.length - 2 };
}
function Kb(a, i) {
  const c = a.trim(), o = Number(c);
  if (c === "" || !Number.isFinite(o))
    return { value: i, note: `Enter whole seconds, ${Gl}–${Ra}.` };
  const d = Math.round(o);
  return d < Gl ? { value: Gl, note: `Shortest length is ${Gl} s.` } : d > Ra ? { value: Ra, note: `Longest length is ${Ra} s.` } : { value: d, note: null };
}
function Vi(a) {
  const i = Math.round(Ko(a)), c = Math.floor(i / zn), o = i - c * zn, d = [...Array.from({ length: c }, () => zn), ...o > 0 ? [o] : []], h = Op(d);
  return {
    segmentCount: h.length,
    totalFrames: i * wn,
    actualSeconds: i,
    ranges: h,
    weightedSegments: Dp(h)
  };
}
function Jo(a) {
  return !a || !(a.width > 0) || !(a.height > 0) ? 1 : a.width * a.height / Sp;
}
function Up(a) {
  return {
    low: gu.low + (Dg.low - gu.low) * a,
    high: gu.high + (Dg.high - gu.high) * a
  };
}
function zo(a, i) {
  const c = a.outputFps ?? 2 * wn, o = a.rife ? Math.max(0, c / wn - 1) : 0, d = a.rife ? c / wn : 1, h = a.upscaleTarget === $b ? Xb : 1, g = a.upscale ? d * h : 0;
  return {
    low: (zg.low * o + wg.low * g) * i,
    high: (zg.high * o + wg.high * g) * i
  };
}
function Hp(a, i, c) {
  const o = c === "extend" ? Math.max(0, i - 1) : 0;
  return { low: a.low * Ug.low * o, high: a.high * Ug.high * o };
}
function Lg(a, i) {
  return { low: a.low + i.low, high: a.high + i.high };
}
function Oi(a, i, c = { low: 0, high: 0 }) {
  const o = i > 0 ? c : { low: 0, high: 0 };
  return {
    low: Math.max(0, Math.floor(a.low * i + o.low + 1e-9)),
    high: Math.max(0, Math.ceil(a.high * i + o.high - 1e-9))
  };
}
function Lp(a, i) {
  const c = Math.max(0, a), o = c > 0 ? Math.max(0, i.weightedSegments ?? c) : 0, d = Jo(i.frame), h = Up(d), g = zo(i, d), v = Lg(Yb, Hp(h, c, i.joinMode));
  return {
    segments: Oi(h, o, v),
    finishing: Oi(g, o),
    total: Oi(Lg(h, g), o, v)
  };
}
function Fb(a, i) {
  const c = Math.max(0, a);
  return Oi(Hp(Up(Jo(i)), c, "extend"), 1);
}
function Bp(a, i, c = {}) {
  const o = Math.max(0, a), d = o > 0 ? Math.max(0, c.weightedSegments ?? o) : 0, h = Jo(c.frame), g = { ...c, rife: c.rife ?? !1, upscale: c.upscale ?? !1 }, v = zo({ ...g, [i]: !0 }, h), p = zo({ ...g, [i]: !1 }, h);
  return Oi({ low: v.low - p.low, high: v.high - p.high }, d);
}
const Jb = ["extend", "handoff"], wo = "extend", Io = "handoff", Ib = ["temporal", "width"], Uo = "temporal", qp = "width", Gp = {
  x1t: { joinMode: wo, extendContextTiling: Uo },
  x1: { joinMode: wo, extendContextTiling: qp },
  handoff: { joinMode: Io, extendContextTiling: Uo }
};
function Wb(a) {
  return a.joinMode === "handoff" ? "handoff" : a.extendContextTiling === Gp.x1.extendContextTiling ? "x1" : "x1t";
}
const Pb = {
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
function ex(a) {
  const { joinMode: i, extendContextTiling: c } = Gp[a];
  return { joinMode: i, extendContextTiling: c };
}
const kp = 9, Yp = 97, Ho = 8, Xp = 73;
function $p(a, i = Xp) {
  if (typeof a != "number" || !Number.isFinite(a)) return i;
  const c = Math.min(Yp, Math.max(kp, a));
  return Math.round((c - 1) / Ho) * Ho + 1;
}
function Vp(a, i) {
  if (a === "handoff") return "starting from the last frame of the previous range";
  const c = i / wn;
  return `continuing from the last ~${c >= 1 ? String(Math.round(c)) : c.toFixed(1)} s of the previous range`;
}
function Qp(a) {
  return a.joinMode === "extend" ? "cut" : a.seamMode;
}
const tx = 24, Zp = { "1080p": 1080, "1440p": 1440, "2160p": 2160 }, nx = 0.1, lx = Bi["16:9"].standard;
function ax(a, i) {
  const c = Zp[i], o = a.width >= a.height, [d, h] = o ? [a.height, a.width] : [a.width, a.height];
  if (d >= c) return { width: a.width, height: a.height };
  const g = Do(c * h / d);
  return o ? { width: g, height: c } : { width: c, height: g };
}
const ix = { w: 1, h: 1 };
function sx(a, i) {
  if (!a.upscale) return { width: i.width, height: i.height };
  if (a.deliveredExact && a.exactWidth !== void 0 && a.exactHeight !== void 0)
    return { width: a.exactWidth, height: a.exactHeight };
  const c = zb({ aspect: a.aspect ?? "auto", customRatio: a.customRatio ?? ix }, i);
  return c === null ? ax(i, a.upscaleTarget) : Qo(c, Zp[a.upscaleTarget]);
}
function Kp(a, i = lx) {
  const { width: c, height: o } = sx(a, i), d = a.rife ? a.outputFps : tx, h = { width: i.width, height: i.height };
  return {
    width: c,
    height: o,
    fps: d,
    label: `${c}x${o} @ ${d} fps`,
    render: h,
    upscaled: Ub(h, { width: c, height: o }),
    fit: wb(h, { width: c, height: o })
  };
}
function ux(a, i) {
  if (i <= 0) return 0;
  const c = a.width * a.height * a.fps * nx * i;
  return Math.round(c / 8 / 1e6 * 10) / 10;
}
const ki = "ltx25-i2v-official", tn = {
  keyframeStrength: 1,
  referenceStrength: 0,
  stillSpanFrames: 0,
  sampler: "euler_ancestral",
  stage2Sampler: "euler",
  eta: 1,
  sNoise: 1,
  keepResidentBlocks: 32,
  keepResidentBlocksStage2: -1
}, mt = {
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
  joinMode: wo,
  extendContextFrames: Xp,
  extendContextTiling: Uo,
  colorLock: !1,
  presetId: ki,
  knobs: tn
}, wu = 2 ** 31 - 1, cx = ["keep", "new"];
function Fp(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 && a <= wu;
}
function Jp(a = Math.random) {
  const i = a(), c = Number.isFinite(i) ? Math.min(Math.max(i, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(c * (wu + 1));
}
function rx(a) {
  const i = a.trim();
  if (!/^\d+$/.test(i)) return null;
  const c = Number(i);
  return Fp(c) ? c : null;
}
function ox(a, i = Math.random) {
  return a.seedMode === "new" ? Jp(i) : Fp(a.seed) ? a.seed : 0;
}
const Bg = ["euler", "euler_ancestral"], fx = ["1080p", "1440p"], dx = ["trim", "pad"], mx = "2160p", hx = ["cut", "rife_bridge"], gx = [48, 60], px = ["auto", ...$i, "custom"];
function Ip(a, i, c, o = !1) {
  return typeof a == "number" && Number.isFinite(a) && a >= i && a <= c && (!o || Number.isInteger(a));
}
function en(a, i, c) {
  return i.includes(a) ? a : c;
}
function Cn(a, i, c, o, d = !1) {
  return Ip(a, i, c, d) ? a : o;
}
function vx(a, i) {
  const c = typeof a == "object" && a !== null ? a : {};
  return typeof c.w == "number" && typeof c.h == "number" && qi(c.w, c.h) === null ? { w: c.w, h: c.h } : i;
}
function yx(a, i) {
  return a === mx ? "1440p" : en(a, fx, i);
}
function Wp(a) {
  return Array.isArray(a) ? a.flatMap((i) => {
    const c = i;
    return typeof c == "object" && c !== null && Ip(c.index, 0, Number.MAX_SAFE_INTEGER, !0) && typeof c.action == "string" ? [{ index: c.index, action: c.action }] : [];
  }) : [];
}
function Pp(a) {
  const i = mt.knobs;
  return {
    keyframeStrength: Cn(a.keyframeStrength, 0, 1, i.keyframeStrength),
    referenceStrength: Cn(a.referenceStrength, 0, 1, i.referenceStrength),
    stillSpanFrames: Cn(a.stillSpanFrames, 0, 16, i.stillSpanFrames, !0),
    sampler: en(a.sampler, Bg, i.sampler),
    stage2Sampler: en(a.stage2Sampler, Bg, i.stage2Sampler),
    eta: Cn(a.eta, 0, 2, i.eta),
    sNoise: Cn(a.sNoise, 0, 2, i.sNoise),
    keepResidentBlocks: Cn(a.keepResidentBlocks, -1, 48, i.keepResidentBlocks, !0),
    keepResidentBlocksStage2: Cn(a.keepResidentBlocksStage2, -1, 48, i.keepResidentBlocksStage2, !0)
  };
}
function ev(a) {
  const i = mt, c = (g, v) => typeof g == "string" ? g : v, o = (g, v) => typeof g == "boolean" ? g : v, d = typeof a.exactWidth == "number" && typeof a.exactHeight == "number" && Nu(a.exactWidth, a.exactHeight) === null, h = typeof a.knobs == "object" && a.knobs !== null ? a.knobs : {};
  return {
    imageArtifactId: typeof a.imageArtifactId == "string" ? a.imageArtifactId : null,
    prompt: c(a.prompt, i.prompt),
    negativePrompt: c(a.negativePrompt, i.negativePrompt),
    durationSeconds: Cn(a.durationSeconds, Gl, Ra, i.durationSeconds),
    aspect: en(a.aspect, px, i.aspect),
    customRatio: vx(a.customRatio, i.customRatio),
    tier: en(a.tier, Nb, i.tier),
    seed: Cn(a.seed, 0, wu, i.seed, !0),
    seedMode: en(a.seedMode, cx, i.seedMode),
    overrides: Wp(a.overrides),
    rife: o(a.rife, i.rife),
    outputFps: en(a.outputFps, gx, i.outputFps),
    upscale: o(a.upscale, i.upscale),
    upscaleTarget: yx(a.upscaleTarget, i.upscaleTarget),
    deliveredExact: d && o(a.deliveredExact, i.deliveredExact),
    exactWidth: d ? a.exactWidth : i.exactWidth,
    exactHeight: d ? a.exactHeight : i.exactHeight,
    fitMode: en(a.fitMode, dx, i.fitMode),
    seamMode: en(a.seamMode, hx, i.seamMode),
    joinMode: en(a.joinMode, Jb, i.joinMode),
    extendContextFrames: $p(a.extendContextFrames, i.extendContextFrames),
    extendContextTiling: en(a.extendContextTiling, Ib, i.extendContextTiling),
    colorLock: o(a.colorLock, i.colorLock),
    presetId: c(a.presetId, i.presetId),
    knobs: Pp(h)
  };
}
function Bl(a, i, c, o, d = !1) {
  if (typeof a != "number" || !Number.isFinite(a)) return o;
  const h = Math.min(c, Math.max(i, a));
  return d ? Math.round(h) : h;
}
function bx(a) {
  const i = Pp(a);
  return {
    ...i,
    keyframeStrength: Bl(a.keyframeStrength, 0, 1, i.keyframeStrength),
    referenceStrength: Bl(a.referenceStrength, 0, 1, i.referenceStrength),
    stillSpanFrames: Bl(a.stillSpanFrames, 0, 16, i.stillSpanFrames, !0),
    eta: Bl(a.eta, 0, 2, i.eta),
    sNoise: Bl(a.sNoise, 0, 2, i.sNoise),
    keepResidentBlocks: Bl(a.keepResidentBlocks, -1, 48, i.keepResidentBlocks, !0),
    keepResidentBlocksStage2: Bl(a.keepResidentBlocksStage2, -1, 48, i.keepResidentBlocksStage2, !0)
  };
}
function xx(a, i, c) {
  const o = /* @__PURE__ */ new Map();
  for (const d of a) {
    const h = d.action.trim();
    d.index >= 0 && d.index < i && h && o.set(d.index, h);
  }
  return o.size === 0 ? [] : Array.from({ length: i }, (d, h) => ({
    prompt: o.get(h) ?? "",
    duration_seconds: c !== void 0 && h === i - 1 ? Math.min(zn, Math.max(1, c - zn * (i - 1))) : zn
  }));
}
const Sx = "rtx50-ltx25-nvfp4";
function Wo(a) {
  return typeof a == "string" && a.includes("ltx25");
}
function _x(a, i) {
  return a.upscale ? { output_width: i.width, output_height: i.height, fit_mode: a.fitMode } : {};
}
function Nx(a, i) {
  const c = bx(a.knobs);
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
    upscale_target: a.deliveredExact ? Ob(i) : a.upscaleTarget,
    ..._x(a, i),
    seam_mode: Qp(a),
    join_mode: a.joinMode,
    extend_context_frames: $p(a.extendContextFrames),
    ...a.joinMode === "extend" ? { extend_context_tiling: a.extendContextTiling } : {},
    color_lock: a.colorLock
  };
}
function jx(a) {
  return a.upscaleTarget === "2160p" ? { ...a, upscaleTarget: "1440p" } : a;
}
function Ex(a, i) {
  const c = jx(a), o = Vo(c.aspect, c.tier, i, c.customRatio), { width: d, height: h } = o, g = Kp(c, o), { segmentCount: v, actualSeconds: p } = Vi(c.durationSeconds), y = xx(Wp(c.overrides), v, p), S = {
    prompt: c.prompt,
    duration_seconds: Ko(c.durationSeconds),
    runtime_profile: Sx,
    quality_preset: "high",
    width: d,
    height: h,
    seed: Number.isInteger(c.seed) && c.seed >= 0 ? c.seed : 0,
    advanced: Nx(c, g)
  };
  return y.length > 0 && (S.scenes = y), c.imageArtifactId && (S.input_image_artifact_id = c.imageArtifactId), S;
}
const Po = "ltx25.studio.v1";
function Tx(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Rx(a) {
  return ev(a);
}
function tv() {
  return typeof localStorage > "u" ? void 0 : localStorage;
}
function Mx(a = tv()) {
  try {
    const i = a?.getItem(Po);
    if (!i) return mt;
    const c = JSON.parse(i);
    return Tx(c) ? Rx(c) : mt;
  } catch {
    return mt;
  }
}
function Ax(a, i = tv()) {
  try {
    i?.setItem(Po, JSON.stringify(a));
  } catch {
    return;
  }
}
const Cx = {
  presetId: ki,
  negativePrompt: mt.negativePrompt,
  seamMode: mt.seamMode,
  colorLock: mt.colorLock,
  extendContextFrames: mt.extendContextFrames,
  joinMode: mt.joinMode,
  extendContextTiling: mt.extendContextTiling,
  knobs: tn
};
function Ox(a) {
  const i = Object.keys(tn);
  return a.presetId === ki && a.seamMode === mt.seamMode && a.colorLock === mt.colorLock && a.extendContextFrames === mt.extendContextFrames && a.extendContextTiling === mt.extendContextTiling && a.joinMode === mt.joinMode && i.every((c) => a.knobs[c] === tn[c]);
}
const Dx = ["standard", "draft"];
function zx(a) {
  const i = $o({ w: a.width, h: a.height });
  for (const c of Dx) {
    const o = Rp(i, c);
    if (o.width === a.width && o.height === a.height) return { aspect: "custom", tier: c, customRatio: i };
  }
  return null;
}
function wx(a) {
  for (const h of $i)
    for (const g of ["standard", "draft"]) {
      const v = Bi[h][g];
      if (v.width === a.width && v.height === a.height) return { aspect: h, tier: g };
    }
  const i = zx(a);
  if (i) return i;
  const c = Du(a), o = a.width * a.height, d = (h) => {
    const g = Bi[c][h];
    return Math.abs(g.width * g.height - o);
  };
  return { aspect: c, tier: d("draft") < d("standard") ? "draft" : "standard" };
}
function Ux(a) {
  return (a.scenes ?? []).flatMap((i, c) => {
    const o = typeof i?.prompt == "string" ? i.prompt.trim() : "";
    return o ? [{ index: c, action: o }] : [];
  });
}
function Hx(a, i) {
  const { width: c, height: o } = a;
  return typeof c != "number" || typeof o != "number" || !(c > 0) || !(o > 0) ? { aspect: i.aspect, tier: i.tier } : wx({ width: c, height: o });
}
function Lx(a, i) {
  if (a.aspect === "custom") {
    const { w: c, h: o } = a.customRatio ?? i.customRatio;
    return c / o;
  }
  return jp(a.aspect === "auto" ? Ro : a.aspect);
}
function Bx(a, i, c) {
  const o = a.fit_mode === "pad" || a.fit_mode === "trim" ? a.fit_mode : c.fitMode, d = a.output_width, h = a.output_height;
  if (typeof d != "number" || typeof h != "number" || Nu(d, h) !== null)
    return { upscale: a.upscale_engine === "realesrgan", deliveredExact: !1, fitMode: o };
  const g = Lx(i, c), v = Mb.find((p) => {
    const y = Qo(g, p === "1440p" ? 1440 : 1080);
    return y.width === d && y.height === h;
  });
  return v ? { upscale: !0, upscaleTarget: v, deliveredExact: !1, fitMode: o } : { upscale: !0, deliveredExact: !0, exactWidth: d, exactHeight: h, fitMode: o };
}
function qx(a, i) {
  const c = a.advanced ?? {}, o = typeof c.output_fps == "number" ? c.output_fps : wn, d = o > wn, h = Hx(a, i);
  return ev({
    ...i,
    imageArtifactId: a.input_image_artifact_id ?? null,
    prompt: a.prompt,
    durationSeconds: Ko(a.duration_seconds),
    ...h,
    seed: a.seed ?? i.seed,
    seedMode: "keep",
    overrides: Ux(a),
    rife: d,
    outputFps: d ? o : i.outputFps,
    upscaleTarget: c.upscale_target ?? i.upscaleTarget,
    ...Bx(c, h, i),
    seamMode: c.seam_mode ?? i.seamMode,
    joinMode: c.join_mode ?? Io,
    extendContextFrames: c.extend_context_frames ?? i.extendContextFrames,
    extendContextTiling: c.extend_context_tiling ?? (c.join_mode === "extend" ? qp : i.extendContextTiling),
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
var nv = "_18tn8m30", Gx = "_18tn8m31", kx = "_18tn8m32", Yx = "_18tn8m33", Xx = "_18tn8m34", $x = "_18tn8m35", Vx = "_18tn8m36", Qx = "_18tn8m37", Zx = "_18tn8m38", Ca = "_18tn8m39", vt = "_18tn8m3a", Jt = "_18tn8m3b", st = "_18tn8m3c", dl = "_18tn8m3d", Kx = "_18tn8m3e", lv = "_18tn8m3f", Fx = "_18tn8m3g _18tn8m3f", av = "_18tn8m3h _18tn8m3f", Le = { ghost: "_18tn8m3j _18tn8m3i", quiet: "_18tn8m3k _18tn8m3i", accent: "_18tn8m3l _18tn8m3i", icon: "_18tn8m3m _18tn8m3i", write: "_18tn8m3n _18tn8m3i", danger: "_18tn8m3o _18tn8m3i" }, Jx = "_18tn8m3p", Ix = "_18tn8m3q", Yi = "_18tn8m3r", gl = { idle: "_18tn8m3t _18tn8m3s", running: "_18tn8m3u _18tn8m3s", ok: "_18tn8m3v _18tn8m3s", warn: "_18tn8m3w _18tn8m3s", failed: "_18tn8m3x _18tn8m3s" }, Wx = "_18tn8m3y", Px = { warn: "_18tn8m3z", error: "_18tn8m310", info: "_18tn8m311" }, iv = "_18tn8m312", Oa = "_18tn8m313", eS = "mdhfsr0", tS = "mdhfsr1", nS = "mdhfsr2", lS = "mdhfsr3", qg = "mdhfsr7", aS = "mdhfsr8", iS = "mdhfsr9", sS = "mdhfsra", uS = "mdhfsrb", cS = "mdhfsrc", rS = "mdhfsrd", oS = "mdhfsre", fS = "mdhfsrf", dS = "mdhfsrg";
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
  const y = j.useId(), S = j.useId(), T = c !== g, N = `${(c - o) / (d - o) * 100}%`;
  return /* @__PURE__ */ r.jsxs("div", { className: iS, children: [
    /* @__PURE__ */ r.jsxs("div", { className: sS, children: [
      /* @__PURE__ */ r.jsx("label", { className: vt, htmlFor: y, children: a }),
      /* @__PURE__ */ r.jsx("output", { htmlFor: y, className: `${st} ${T ? cS : uS}`, children: v(c) })
    ] }),
    /* @__PURE__ */ r.jsx(
      "input",
      {
        id: y,
        className: fS,
        style: { "--fill": N },
        type: "range",
        min: o,
        max: d,
        step: h,
        value: c,
        "aria-valuetext": v(c),
        "aria-describedby": S,
        onChange: (w) => p(Number(w.target.value))
      }
    ),
    /* @__PURE__ */ r.jsx("span", { className: oS, id: S, children: i }),
    /* @__PURE__ */ r.jsxs("span", { className: `${st} ${rS}`, children: [
      "recommended ",
      v(g)
    ] })
  ] });
}
var mS = "_1qvk5k60", hS = "_1qvk5k61", gS = "_1qvk5k62", pS = "_1qvk5k63", vS = "_1qvk5k64", yS = "_1qvk5k65", bS = "_1qvk5k66", xS = "_1qvk5k67", SS = "_1qvk5k68", _S = "_1qvk5k69", NS = { ready: "_1qvk5k6a", pending: "_1qvk5k6b", running: "_1qvk5k6c", done: "_1qvk5k6d" }, jS = "_1qvk5k6e", ES = { ready: "_1qvk5k6f", pending: "_1qvk5k6g", running: "_1qvk5k6h", done: "_1qvk5k6i" };
function Ce({ name: a }) {
  return /* @__PURE__ */ r.jsx("span", { className: `material-symbols-outlined ${Gx}`, "aria-hidden": "true", children: a });
}
function Qi({ index: a, title: i, aside: c, children: o }) {
  const d = j.useId();
  return /* @__PURE__ */ r.jsxs("section", { className: $x, "aria-labelledby": d, children: [
    /* @__PURE__ */ r.jsxs("header", { className: Vx, children: [
      /* @__PURE__ */ r.jsxs("h2", { className: Qx, id: d, children: [
        /* @__PURE__ */ r.jsx("span", { className: Zx, "aria-hidden": "true", children: a }),
        i
      ] }),
      c
    ] }),
    o
  ] });
}
function nn({
  label: a,
  options: i,
  value: c,
  onChange: o,
  disabled: d = !1
}) {
  const h = (v, p, y) => {
    const S = (v + p + i.length) % i.length, T = i[S];
    T !== void 0 && (o(T.value), y?.children[S]?.focus());
  }, g = Math.max(
    0,
    i.findIndex((v) => v.value === c)
  );
  return /* @__PURE__ */ r.jsx("div", { className: Jx, role: "radiogroup", "aria-label": a, "aria-disabled": d, children: i.map((v, p) => /* @__PURE__ */ r.jsx(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": v.value === c,
      tabIndex: p === g ? 0 : -1,
      className: Ix,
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
function sv({ label: a, description: i, checked: c, onChange: o }) {
  const d = j.useId();
  return /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": c,
      "aria-describedby": i ? d : void 0,
      className: mS,
      onClick: () => o(!c),
      children: [
        /* @__PURE__ */ r.jsx("span", { className: hS, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("span", { className: gS }) }),
        /* @__PURE__ */ r.jsxs("span", { className: pS, children: [
          /* @__PURE__ */ r.jsx("span", { className: vS, children: a }),
          i ? /* @__PURE__ */ r.jsx("span", { className: yS, id: d, children: i }) : null
        ] })
      ]
    }
  );
}
const TS = { warn: "warning", error: "error", info: "info" };
function kl({ tone: a, icon: i, children: c }) {
  return /* @__PURE__ */ r.jsxs("div", { className: `${Wx} ${Px[a]}`, role: a === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ r.jsx(Ce, { name: i ?? TS[a] }),
    /* @__PURE__ */ r.jsx("div", { children: c })
  ] });
}
function uv({ ranges: a, states: i }) {
  const c = a.length <= wp;
  return /* @__PURE__ */ r.jsx("ol", { className: bS, "aria-hidden": c ? void 0 : !0, "aria-label": "Timeline", children: a.map((o, d) => {
    const h = i?.[d] ?? "ready";
    return /* @__PURE__ */ r.jsxs("li", { className: `${xS} ${c ? SS : ""}`, style: { flexGrow: o.seconds }, "data-state": h, children: [
      /* @__PURE__ */ r.jsx("span", { className: `${_S} ${NS[h]}` }),
      c ? /* @__PURE__ */ r.jsx("span", { className: `${jS} ${ES[h]}`, "aria-label": o.ariaLabel, children: o.label }) : null
    ] }, o.index);
  }) });
}
const Gg = [
  { value: "euler", label: "euler" },
  { value: "euler_ancestral", label: "euler_a" }
], RS = [
  { value: "cut", label: "Cut" },
  { value: "rife_bridge", label: "RIFE bridge" }
], pu = (a) => a.toFixed(2), kg = (a) => a < 0 ? "all" : String(a);
function MS({ value: a, onChange: i }) {
  const c = j.useId(), o = j.useId(), d = j.useId(), [h, g] = j.useState(!1), v = Ox(a), p = a.joinMode === "extend", y = (S, T) => i({ knobs: { ...a.knobs, [S]: T } });
  return /* @__PURE__ */ r.jsxs("section", { className: eS, "aria-labelledby": `${c}-h`, children: [
    /* @__PURE__ */ r.jsx("h2", { className: iv, id: `${c}-h`, children: /* @__PURE__ */ r.jsxs("button", { type: "button", className: tS, "aria-expanded": h, "aria-controls": c, onClick: () => g((S) => !S), children: [
      /* @__PURE__ */ r.jsx("span", { className: nS, children: "Advanced" }),
      /* @__PURE__ */ r.jsxs("span", { className: Yi, title: `Preset ${ki}`, children: [
        /* @__PURE__ */ r.jsx("span", { className: gl[v ? "ok" : "idle"], "aria-hidden": "true" }),
        v ? "Recommended recipe" : "Custom"
      ] }),
      /* @__PURE__ */ r.jsx(Ce, { name: h ? "expand_less" : "expand_more" })
    ] }) }),
    /* @__PURE__ */ r.jsxs("div", { id: c, className: lS, hidden: !h, children: [
      /* @__PURE__ */ r.jsxs("p", { className: Jt, children: [
        "The recommended recipe (preset ",
        /* @__PURE__ */ r.jsx("span", { className: st, children: ki }),
        ") is validated for smooth long shots on RTX 50. Changing these knobs can cause drift or visible seams."
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: dl, children: [
        /* @__PURE__ */ r.jsx("label", { className: vt, htmlFor: o, children: "Negative prompt" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: o,
            className: lv,
            value: "",
            disabled: !0,
            placeholder: "Off for this recipe",
            "aria-describedby": d,
            readOnly: !0
          }
        ),
        /* @__PURE__ */ r.jsx("p", { className: Jt, id: d, children: "Not used: the recipe renders at guidance 1.0, where a negative prompt has no effect." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: qg, children: [
        /* @__PURE__ */ r.jsxs("div", { className: dl, children: [
          /* @__PURE__ */ r.jsx("span", { className: vt, children: "Range seam" }),
          /* @__PURE__ */ r.jsx(
            nn,
            {
              label: "Range seam",
              options: RS,
              value: Qp(a),
              disabled: p,
              onChange: (S) => i({ seamMode: S })
            }
          ),
          p ? /* @__PURE__ */ r.jsx("p", { className: Jt, children: "Best and Balanced joins always cut: the next range already continues the motion. RIFE bridge applies to Fast joins." }) : null
        ] }),
        /* @__PURE__ */ r.jsx(
          sv,
          {
            label: "Color lock",
            description: "Match each range's color to the first frame.",
            checked: a.colorLock,
            onChange: (S) => i({ colorLock: S })
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: qg, children: [
        /* @__PURE__ */ r.jsxs("div", { className: dl, children: [
          /* @__PURE__ */ r.jsx("span", { className: vt, children: "Stage 1 sampler" }),
          /* @__PURE__ */ r.jsx(nn, { label: "Stage 1 sampler", options: Gg, value: a.knobs.sampler, onChange: (S) => y("sampler", S) })
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: dl, children: [
          /* @__PURE__ */ r.jsx("span", { className: vt, children: "Stage 2 sampler" }),
          /* @__PURE__ */ r.jsx(nn, { label: "Stage 2 sampler", options: Gg, value: a.knobs.stage2Sampler, onChange: (S) => y("stage2Sampler", S) })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: aS, children: [
        p ? /* @__PURE__ */ r.jsx(fl, { label: "Context frames", hint: "Frames of the previous range each join continues from. More context = steadier look, slower.", value: a.extendContextFrames, min: kp, max: Yp, step: Ho, profileValue: mt.extendContextFrames, onChange: (S) => i({ extendContextFrames: S }) }) : null,
        /* @__PURE__ */ r.jsx(fl, { label: "Keyframe strength", hint: "How firmly frame 0 holds the seed image. Lower lets the start drift.", value: a.knobs.keyframeStrength, min: 0, max: 1, step: 0.05, profileValue: tn.keyframeStrength, format: pu, onChange: (S) => y("keyframeStrength", S) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Reference strength", hint: "Extra pull toward the seed image across the video. Higher = steadier look, less motion.", value: a.knobs.referenceStrength, min: 0, max: 1, step: 0.05, profileValue: tn.referenceStrength, format: pu, onChange: (S) => y("referenceStrength", S) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Still span frames", hint: "Leading frames conditioned toward a still. Higher = slower take-off.", value: a.knobs.stillSpanFrames, min: 0, max: 16, step: 1, profileValue: tn.stillSpanFrames, onChange: (S) => y("stillSpanFrames", S) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Eta", hint: "Fresh noise per ancestral step. Higher = livelier motion, more drift.", value: a.knobs.eta, min: 0, max: 2, step: 0.05, profileValue: tn.eta, format: pu, onChange: (S) => y("eta", S) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Noise scale", hint: "Size of that injected noise. Above 1 adds grain and drift.", value: a.knobs.sNoise, min: 0, max: 2, step: 0.05, profileValue: tn.sNoise, format: pu, onChange: (S) => y("sNoise", S) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Resident blocks", hint: "VRAM placement only; the output stays byte-identical.", value: a.knobs.keepResidentBlocks, min: -1, max: 48, step: 1, profileValue: tn.keepResidentBlocks, format: kg, onChange: (S) => y("keepResidentBlocks", S) }),
        /* @__PURE__ */ r.jsx(fl, { label: "GPU blocks · refine pass", hint: "Fewer = less VRAM in the 1536×896 pass, slightly slower. -1 = same as above.", value: a.knobs.keepResidentBlocksStage2, min: -1, max: 48, step: 1, profileValue: tn.keepResidentBlocksStage2, format: kg, onChange: (S) => y("keepResidentBlocksStage2", S) })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: dS, children: [
        /* @__PURE__ */ r.jsx("p", { className: Jt, children: "Reset restores every setting in this panel, and the Best recipe. Seed lives under Length and seed." }),
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.ghost, "aria-disabled": v, onClick: v ? void 0 : () => i(Cx), children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "restart_alt" }),
          "Reset to recommended"
        ] })
      ] })
    ] })
  ] });
}
const Yg = 5, cv = 6e4, AS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function ln(a) {
  const i = Math.max(1, Math.round(a));
  if (i < 60) return `${i} min`;
  const c = Math.round(i / Yg) * Yg, o = Math.floor(c / 60), d = c % 60;
  return d === 0 ? `${o} h` : `${o} h ${d} min`;
}
function Aa(a) {
  return (a.low + a.high) / 2;
}
function Lo(a, i) {
  return a.getFullYear() === i.getFullYear() && a.getMonth() === i.getMonth() && a.getDate() === i.getDate();
}
function Uu(a, i) {
  const c = new Date(a), o = new Date(a + Math.max(0, i) * cv), d = `${String(o.getHours()).padStart(2, "0")}:${String(o.getMinutes()).padStart(2, "0")}`;
  if (Lo(c, o)) return d;
  const h = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1);
  return Lo(h, o) ? `tomorrow ${d}` : `${AS[o.getDay()]} ${d}`;
}
function rv(a, i) {
  const c = i && i.high > 0 ? ` incl. ≈ ${ln(Aa(i))} finishing` : "";
  return `≈ ${ln(Aa(a))}${c}`;
}
function ov(a, i, c) {
  return `${rv(a, c)} · done ≈ ${Uu(i, Aa(a))}`;
}
function fv(a, i) {
  const c = a / cv;
  return `~${ln(c)} left · done ≈ ${Uu(i, c)}`;
}
function ef(a) {
  return a.high <= 0 ? "+0 min" : a.low <= 0 ? `+≤${ln(a.high)}` : a.low === a.high ? `+${ln(a.high)}` : a.high < 60 ? `+${a.low}–${a.high} min` : `+${ln(a.low)}–${ln(a.high)}`;
}
const CS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function OS(a, i) {
  const c = Date.parse(a);
  if (!Number.isFinite(c)) return "";
  const o = Uu(c, 0), d = new Date(c);
  return Lo(d, new Date(i)) ? o : `${CS[d.getMonth()]} ${d.getDate()} ${o}`;
}
var DS = "var(--ts352b0)", zS = "ts352b1", go = "ts352b3", dv = "ts352b4", wS = "ts352b5", Xg = "ts352b6", $g = "ts352b7", US = "ts352b8", HS = "ts352b9", LS = "ts352ba _18tn8m3h _18tn8m3f", BS = "ts352bb", qS = "ts352bc", GS = "ts352be", kS = "ts352bf", YS = "ts352bg", XS = "ts352bh", $S = "ts352bi", VS = "ts352bj", QS = "ts352bl", ZS = "ts352bm", KS = "ts352bn", FS = "ts352bo", JS = "ts352bp", IS = "ts352bq", WS = "ts352br", PS = "ts352bs", e_ = "ts352bt", t_ = "ts352bu", n_ = "ts352bv", l_ = "ts352bw", mv = "ts352bx", hv = "ts352by", gv = "ts352bz", pv = "ts352b10", a_ = "ts352b11", i_ = "ts352b12", s_ = "ts352b14", u_ = "ts352b16", c_ = "ts352b17";
function r_(a) {
  return a === "sides" ? "the sides" : "the top and bottom";
}
function o_(a, i) {
  return i === "pad" ? "Adds bars, nothing is cut." : `Trims ${Ap(a.fraction)} from ${r_(a.axis)}.`;
}
function f_(a, i) {
  const c = [];
  return a.upscaled && c.push({ label: "upscaled", dot: null }), a.fit && c.push(
    i === "pad" ? { label: "padded", dot: "idle" } : { label: `trims ~${Ap(a.fit.fraction)}`, dot: "warn" }
  ), c;
}
function ju(a) {
  return `${a.width}×${a.height}`;
}
function d_(a) {
  return `Renders at ${ju(a.render)} · delivered at ${ju(a)}`;
}
function m_(a) {
  const { render: i } = a;
  return a.upscaled ? null : a.width === i.width && a.height === i.height ? "Renders at this size, no upscale." : "Scaled down from the render, no upscale.";
}
function h_(a, i) {
  const c = (o, d) => ({
    value: o,
    label: `${d} · ${ju(Vo(a.aspect, o, i, a.customRatio))}`
  });
  return [c("standard", "Standard"), c("draft", "Draft")];
}
function g_(a) {
  return [
    { value: "auto", label: a ? `Match source · ${Du(a)}` : "Match source" },
    ...$i.map((c) => ({ value: c, label: c })),
    { value: "custom", label: "Custom" }
  ];
}
function vu({ label: a, value: i, validate: c, onCommit: o, onError: d }) {
  const h = j.useId(), g = j.useId(), [v, p] = j.useState(String(i)), [y, S] = j.useState(null);
  j.useEffect(() => {
    p(String(i)), S(null);
  }, [i]), j.useEffect(() => d(y), [y, d]), j.useEffect(() => () => d(null), [d]);
  const T = () => {
    p(String(i)), S(null);
  }, N = () => {
    const B = v.trim(), O = /^\d+$/.test(B) ? Number(B) : Number.NaN, $ = Number.isNaN(O) ? `${a} needs a whole number.` : c(O);
    S($), $ === null && O !== i && o(O);
  }, w = v !== String(i) || y !== null;
  return /* @__PURE__ */ r.jsxs("div", { className: US, children: [
    /* @__PURE__ */ r.jsx("label", { className: vt, htmlFor: h, children: a }),
    /* @__PURE__ */ r.jsxs("div", { className: HS, children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: h,
          className: LS,
          type: "text",
          inputMode: "numeric",
          pattern: "[0-9]*",
          enterKeyHint: "done",
          autoComplete: "off",
          value: v,
          "aria-invalid": y !== null,
          "aria-describedby": y ? g : void 0,
          onChange: (B) => p(B.target.value),
          onFocus: (B) => B.currentTarget.select(),
          onBlur: N,
          onKeyDown: (B) => {
            B.key === "Enter" ? B.currentTarget.blur() : B.key === "Escape" && T();
          }
        }
      ),
      w ? /* @__PURE__ */ r.jsx("button", { type: "button", className: `${Le.quiet} ${BS}`, onMouseDown: (B) => B.preventDefault(), onClick: T, children: "Revert" }) : null
    ] }),
    y ? /* @__PURE__ */ r.jsx("p", { className: qS, id: g, children: y }) : null
  ] });
}
function p_(a) {
  return Mu.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > zi ? `Image exceeds the ${zi / (1024 * 1024)} MB upload limit.` : null : "Use a PNG, JPEG or WEBP image.";
}
function v_(a) {
  const i = a.composedPath()[0];
  return i instanceof HTMLElement ? i.isContentEditable || i.tagName === "INPUT" || i.tagName === "TEXTAREA" : !1;
}
function y_(a, i) {
  const c = a.axis === "sides" ? "the sides" : "the top and bottom", o = i.aspect === "custom" ? "the custom shape" : i.aspect;
  return i.auto ? `Trims ${a.percent}% from ${c}. The viewfinder shows exactly what is kept.` : `Crops ${a.percent}% from ${c} to fill ${o}. Choose Match source to keep more of the image.`;
}
function b_(a, i, c) {
  return a ? "Uploading…" : i ? "Drop to use as the first frame" : c ? "Image attached · click to replace" : "Add a source image";
}
const x_ = 5, vv = 100;
function S_(a, i) {
  return { aspectRatio: `${a} / ${i}`, width: `min(100%, calc(${DS} * ${a / i}))` };
}
function Vg(a, i) {
  const c = `${i / 2 * vv}%`;
  return a === "sides" ? { top: 0, bottom: 0, left: c, right: c } : { left: 0, right: 0, top: c, bottom: c };
}
function yv({ axis: a, fraction: i, className: c, extra: o }) {
  const d = `${i / 2 * vv}%`, h = a === "sides";
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("span", { className: `${c} ${o[0]}`, style: h ? { width: d } : { height: d } }),
    /* @__PURE__ */ r.jsx("span", { className: `${c} ${o[1]}`, style: h ? { width: d } : { height: d } })
  ] });
}
function Qg({ axis: a, fraction: i }) {
  const o = a === "sides" ? [gv, pv] : [mv, hv];
  return /* @__PURE__ */ r.jsx(yv, { axis: a, fraction: i, className: l_, extra: o });
}
function __({ axis: a, fraction: i }) {
  const c = a === "sides" ? [gv, pv] : [mv, hv];
  return /* @__PURE__ */ r.jsx(yv, { axis: a, fraction: i, className: u_, extra: c });
}
function Zg(a, i, c) {
  const o = i.width / i.height, d = a.width / a.height;
  return c === "sides" ? 1 - d / o : 1 - o / d;
}
function N_({ frame: a, spec: i, fitMode: c, imageUrl: o, crop: d, source: h }) {
  const [g, v] = j.useState(null), p = o !== null && o !== g ? o : null, y = p !== null && h !== null && d?.axis ? { axis: d.axis, source: h } : null, S = i.fit !== null && c === "pad", T = y ? y.source : S ? i : a, N = `Viewfinder ${a.width}×${a.height}${i.fit ? S ? ", bars added" : ", trimmed edges shaded" : ""}`, w = i.fit, B = w ? S ? /* @__PURE__ */ r.jsx(__, { axis: ho(w, "pad"), fraction: w.fraction }) : /* @__PURE__ */ r.jsx(Qg, { axis: ho(w, "trim"), fraction: w.fraction }) : null;
  return /* @__PURE__ */ r.jsxs("div", { className: KS, children: [
    /* @__PURE__ */ r.jsxs(
      "div",
      {
        className: `${FS} ${p ? "" : JS} ${S && !y ? IS : ""}`,
        style: S_(T.width, T.height),
        role: "img",
        "aria-label": N,
        children: [
          /* @__PURE__ */ r.jsx(
            "div",
            {
              className: `${WS} ${S && !y ? PS : ""}`,
              style: S && !y && w ? Vg(ho(w, "pad"), w.fraction) : void 0,
              children: p ? /* @__PURE__ */ r.jsx("img", { className: y ? c_ : e_, src: p, alt: "", onError: () => v(p) }) : /* @__PURE__ */ r.jsxs("span", { className: t_, children: [
                /* @__PURE__ */ r.jsx("strong", { children: "Add a source image in 01" }),
                /* @__PURE__ */ r.jsx("span", { className: n_, children: "the frame shows here" })
              ] })
            }
          ),
          y ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
            /* @__PURE__ */ r.jsx(Qg, { axis: y.axis, fraction: Zg(a, y.source, y.axis) }),
            /* @__PURE__ */ r.jsx("div", { className: s_, style: Vg(y.axis, Zg(a, y.source, y.axis)), children: B })
          ] }) : B && !S && B,
          /* @__PURE__ */ r.jsx("span", { className: a_, "aria-hidden": "true" })
        ]
      }
    ),
    d?.axis ? /* @__PURE__ */ r.jsxs("div", { className: i_, children: [
      /* @__PURE__ */ r.jsxs("span", { className: Yi, children: [
        /* @__PURE__ */ r.jsx("span", { className: gl[d.percent > x_ ? "warn" : "ok"], "aria-hidden": "true" }),
        `crops ${d.percent}%`
      ] }),
      /* @__PURE__ */ r.jsx("p", { className: Jt, children: y_(d, a) })
    ] }) : null
  ] });
}
const j_ = [
  { value: "native", label: "Native" },
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "exact", label: "Exact" }
], E_ = [
  { value: "trim", label: "Trim edges" },
  { value: "pad", label: "Pad" }
], T_ = Zo.map((a) => ({ value: a.id, label: `${a.label} · ${ju(a.size)}` }));
function R_(a) {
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
function M_(a) {
  const { value: i, frame: c, spec: o, source: d, imageUrl: h, segmentCount: g, onChange: v, onInvalid: p } = a, y = R_(p), S = Db(i), T = Lb(i), N = d ? Rb(c, d) : null, w = o.upscaled ? ef(Bp(g, "upscale", { frame: c, outputFps: i.outputFps, rife: i.rife })) : null, B = i.upscale ? m_(o) : null;
  return /* @__PURE__ */ r.jsx(Qi, { index: "03", title: "Frame & size", children: /* @__PURE__ */ r.jsxs("div", { className: zS, children: [
    /* @__PURE__ */ r.jsx(N_, { frame: c, spec: o, fitMode: i.fitMode, imageUrl: h, crop: N, source: d }),
    /* @__PURE__ */ r.jsxs("div", { className: go, children: [
      /* @__PURE__ */ r.jsx("span", { className: vt, children: "Named targets" }),
      /* @__PURE__ */ r.jsx(
        nn,
        {
          label: "Named targets",
          options: T_,
          value: T,
          onChange: (O) => {
            const $ = Zo.find((K) => K.id === O);
            $ && v(Hb($));
          }
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: go, children: [
      /* @__PURE__ */ r.jsx("span", { className: vt, children: "Aspect" }),
      /* @__PURE__ */ r.jsx(
        nn,
        {
          label: "Aspect",
          options: g_(d),
          value: i.aspect,
          onChange: (O) => v(Bb(i, O, c, d))
        }
      ),
      i.aspect === "auto" && !d ? /* @__PURE__ */ r.jsx("p", { className: Jt, children: "Match source uses 16:9 until you add an image." }) : null,
      i.aspect === "custom" ? /* @__PURE__ */ r.jsx("div", { className: wS, children: /* @__PURE__ */ r.jsxs("div", { className: Xg, children: [
        /* @__PURE__ */ r.jsx(
          vu,
          {
            label: "Ratio width",
            value: i.customRatio.w,
            validate: (O) => qi(O, i.customRatio.h),
            onCommit: (O) => v(Ag(i, { w: O, h: i.customRatio.h })),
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
            onCommit: (O) => v(Ag(i, { w: i.customRatio.w, h: O })),
            onError: y.ratioH
          }
        )
      ] }) }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: go, children: [
      /* @__PURE__ */ r.jsx("span", { className: vt, children: "Render size" }),
      /* @__PURE__ */ r.jsx(
        nn,
        {
          label: "Render size",
          options: h_(i, d),
          value: i.tier,
          onChange: (O) => v({ tier: O })
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: dv, children: [
      /* @__PURE__ */ r.jsx("span", { className: vt, children: "Delivered size" }),
      /* @__PURE__ */ r.jsxs("div", { className: kS, children: [
        /* @__PURE__ */ r.jsx(
          nn,
          {
            label: "Delivered size",
            options: j_,
            value: S,
            onChange: (O) => v(Gb(O, o))
          }
        ),
        w ? /* @__PURE__ */ r.jsxs("span", { className: GS, children: [
          w,
          /* @__PURE__ */ r.jsx("span", { className: Oa, children: " of render time" })
        ] }) : null
      ] }),
      S === "exact" ? /* @__PURE__ */ r.jsxs("div", { className: Xg, children: [
        /* @__PURE__ */ r.jsx(
          vu,
          {
            label: "Width",
            value: i.exactWidth,
            validate: (O) => Nu(O, i.exactHeight),
            onCommit: (O) => v(Cg(O, i.exactHeight)),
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
            onCommit: (O) => v(Cg(i.exactWidth, O)),
            onError: y.height
          }
        )
      ] }) : null,
      B ? /* @__PURE__ */ r.jsx("p", { className: Jt, children: B }) : null
    ] }),
    o.fit ? /* @__PURE__ */ r.jsx(A_, { spec: o, mode: i.fitMode, informational: T !== null, onChange: v }) : null,
    /* @__PURE__ */ r.jsx(C_, { spec: o, mode: i.fitMode })
  ] }) });
}
function A_({ spec: a, mode: i, informational: c, onChange: o }) {
  if (!a.fit) return null;
  const d = i === "trim" && !c;
  return /* @__PURE__ */ r.jsxs("div", { className: YS, children: [
    /* @__PURE__ */ r.jsxs("p", { className: `${XS} ${d ? $S : VS}`, children: [
      d ? /* @__PURE__ */ r.jsx("span", { className: gl.warn, "aria-hidden": "true" }) : null,
      o_(a.fit, i)
    ] }),
    /* @__PURE__ */ r.jsx(nn, { label: "Fit", options: E_, value: i, onChange: (h) => o({ fitMode: h }) })
  ] });
}
function C_({ spec: a, mode: i }) {
  const c = f_(a, i);
  return /* @__PURE__ */ r.jsxs("div", { className: dv, "aria-live": "polite", children: [
    /* @__PURE__ */ r.jsx("p", { className: QS, children: d_(a) }),
    c.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: ZS, children: c.map((o) => /* @__PURE__ */ r.jsxs("span", { className: Yi, children: [
      o.dot ? /* @__PURE__ */ r.jsx("span", { className: gl[o.dot], "aria-hidden": "true" }) : null,
      o.label
    ] }, o.label)) }) : null
  ] });
}
var O_ = "_1qj8d100", D_ = "_1qj8d101", z_ = "_1qj8d102", w_ = "_1qj8d103", U_ = "_1qj8d104", H_ = "_1qj8d105", L_ = "_1qj8d106", Kg = "_1qj8d107", Fg = "_1qj8d108";
const B_ = /* @__PURE__ */ new Set(["completed", "failed", "cancelled"]), q_ = /* @__PURE__ */ new Set(["failed", "cancelled"]), G_ = 1e3, k_ = 2e3, tf = /* @__PURE__ */ new Set(["rendering", "running", "in_progress", "post_processing"]), Bo = "nexus.ltx23.studio.activeRun";
function Mt(a) {
  return B_.has(a);
}
function Y_(a) {
  return a ? Mt(a.status) ? 0 : k_ : G_;
}
function X_(a, i) {
  return a ? `ltx:studio:renders:${a}#${i}` : null;
}
function Da(a) {
  if (!q_.has(a.status)) return null;
  const i = [...a.segments].sort((c, o) => c.index - o.index).find((c) => c.status !== "completed");
  return i ? i.index : a.segments.length > 0 ? a.segment_count : null;
}
function Hu(a, i) {
  return a >= i;
}
const bv = "Finish video (re-stitch)";
function $_(a, i, c) {
  return Hu(a, i) ? bv : `Resume from ${c}`;
}
const V_ = "Saved ranges expired; start a new render.";
function nf(a) {
  return a === "completed" ? "ok" : a === "failed" ? "failed" : tf.has(a) ? "running" : "idle";
}
function Zi(a) {
  return a.segments.find((i) => tf.has(i.status)) ?? a.segments.find((i) => i.status !== "completed");
}
function Q_(a) {
  const i = a.started_at ? Date.parse(a.started_at) : Number.NaN, c = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(i) && Number.isFinite(c) && c > i ? c - i : null;
}
function Z_(a) {
  const i = a.segments.map((c) => c.completed_at ? Date.parse(c.completed_at) : Number.NaN);
  return Math.max(Number.NEGATIVE_INFINITY, ...i.filter(Number.isFinite));
}
function xv(a, i, c, o = 0) {
  if (Mt(a.status)) return null;
  const d = a.segment_count - a.completed_segments;
  if (d <= 0) {
    const S = Z_(a), T = Number.isFinite(S) ? Math.max(0, i - S) : 0;
    return o > 0 ? Math.max(0, o - T) : null;
  }
  const h = a.segments.map(Q_).filter((S) => S !== null), g = h.length > 0 ? h.reduce((S, T) => S + T, 0) / h.length : c, v = Zi(a), p = v?.started_at ? Date.parse(v.started_at) : Number.NaN, y = Number.isFinite(p) ? Math.min(g, Math.max(0, i - p)) : 0;
  return d * g - y + o;
}
function K_(a, i) {
  if (!a?.started_at || !tf.has(a.status)) return null;
  const c = Date.parse(a.started_at);
  return Number.isFinite(c) ? Math.max(0, i - c) : null;
}
function Sv(a) {
  const i = a.post_fallbacks;
  return Array.isArray(i) ? i.filter((c) => typeof c == "string") : [];
}
function _v(a) {
  const i = a.current_step, c = a.total_steps;
  return typeof i == "number" && typeof c == "number" && c > 0 ? { step: i, total: c } : null;
}
function F_(a, i) {
  return a === "rife:unavailable" ? `RIFE unavailable — delivered at ${i.base_fps} fps` : a === "esrgan:unavailable" ? "Real-ESRGAN unavailable — upscaled with Lanczos instead" : a === "lanczos:failed" ? "Upscale unavailable — delivered at the native render resolution" : a.replace(/[:_]/g, " ");
}
function J_(a) {
  const i = a.tail_frame_url;
  return typeof i != "string" || i === "" ? null : a.completed_at ? `${i}${i.includes("?") ? "&" : "?"}v=${encodeURIComponent(a.completed_at)}` : i;
}
function I_(a) {
  const i = a ? Da(a) : null;
  return i === null ? { kind: "generate" } : { kind: "resume", index: i };
}
function W_(a, i) {
  const c = Sv(a), o = c.includes("rife:unavailable") ? a.base_fps : i?.fps ?? a.output_fps;
  return !i || c.includes("lanczos:failed") ? { width: a.width, height: a.height, fps: o } : { width: i.width, height: i.height, fps: o };
}
const P_ = {
  completed: "Done",
  failed: "Failed",
  cancelled: "Cancelled"
};
function Nv(a, i) {
  const c = P_[a.status];
  if (c) return `${c} · ${i}`;
  const o = hl(a.segments ?? [])[Zi(a)?.index ?? a.completed_segments]?.label;
  return o ? `[${o}] ${i}` : `Rendering · ${i}`;
}
function eN(a, i) {
  return a !== void 0 && i !== void 0 && !Mt(a) && Mt(i);
}
function tN(a) {
  const i = Date.parse(a.started_at ?? a.created_at), c = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(i) && Number.isFinite(c) && c > i ? c - i : null;
}
function nN() {
  try {
    return globalThis.localStorage?.getItem(Bo) ?? null;
  } catch {
    return null;
  }
}
function lN(a) {
  try {
    a === null ? globalThis.localStorage?.removeItem(Bo) : globalThis.localStorage?.setItem(Bo, a);
  } catch {
  }
}
function aN(a) {
  if (a.finalize) return "Every range finished; the final video did not complete. A new render starts over.";
  const i = a.finished > 0 ? `0:00–${a.from} kept` : "nothing finished yet";
  return `Stopped at ${a.range} · ${i}. A new render starts over; this one stays in Recent renders.`;
}
const Jg = "--generate-bar-h", iN = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]), sN = /* @__PURE__ */ new Set(["range", "checkbox", "radio", "file", "button", "submit", "reset", "color", "image"]);
function uN(a) {
  return !(a instanceof HTMLElement) || a instanceof HTMLInputElement && sN.has(a.type) ? !1 : iN.has(a.tagName) || a.isContentEditable;
}
function cN(a) {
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
    const o = (h) => c(uN(h.target) && !a.current?.contains(h.target)), d = (h) => {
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
function rN(a, i) {
  return i ? i.blocked ?? aN(i) : a.length > 0 ? a.join(" · ") : "Ready to render";
}
function oN(a) {
  const { summary: i, eta: c, blockers: o, warning: d, submitting: h, resume: g, onGenerate: v, onResume: p } = a, y = j.useId(), S = j.useRef(null), T = cN(S), N = o.length > 0 || h, w = (g ? g.blocked : o.length > 0) ? Kg : H_;
  return /* @__PURE__ */ r.jsxs("div", { ref: S, className: `${O_} ${T ? D_ : ""}`, "data-unstuck": T || void 0, children: [
    /* @__PURE__ */ r.jsxs("div", { className: z_, children: [
      /* @__PURE__ */ r.jsx("span", { className: `${st} ${w_}`, children: i }),
      /* @__PURE__ */ r.jsx("span", { className: `${st} ${U_}`, children: c }),
      /* @__PURE__ */ r.jsx("span", { id: y, className: w, "aria-live": "polite", children: rN(o, g) }),
      d ? /* @__PURE__ */ r.jsx("span", { className: Kg, children: d }) : null
    ] }),
    /* @__PURE__ */ r.jsx("div", { className: L_, children: g ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: Le.ghost,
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
            g.pending ? "Resuming…" : g.finalize ? bv : `Resume from ${g.from}`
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
var fN = "i0a4ui0", dN = "i0a4ui1", mN = "i0a4ui2", hN = "i0a4ui3", gN = "i0a4ui4", pN = "i0a4ui5", vN = "i0a4ui6", yN = "i0a4ui7", bN = "i0a4ui8", xN = "i0a4ui9", SN = "i0a4uia", _N = "i0a4uib i0a4uia", NN = "i0a4uid i0a4uia", jN = "i0a4uie", EN = "i0a4uif", TN = "i0a4uig", RN = "i0a4uih", MN = "i0a4uii", AN = "i0a4uij", CN = "i0a4uik", Ig = "i0a4uil", ON = "i0a4uim";
function DN(a, i, c) {
  return a === "handoff" ? "fastest" : c ? "+0 min" : `${ef(i)} vs Fast`;
}
function zN({ recipe: a, segmentCount: i, extendCost: c, onChange: o }) {
  const d = j.useId(), h = i <= 1, g = Math.max(0, Ai.indexOf(a)), v = (p, y, S) => {
    const T = (p + y + Ai.length) % Ai.length, N = Ai[T];
    N !== void 0 && (o(N), S?.children[T]?.focus());
  };
  return /* @__PURE__ */ r.jsxs("div", { className: dl, children: [
    /* @__PURE__ */ r.jsx("span", { className: vt, id: d, children: "Recipe" }),
    /* @__PURE__ */ r.jsx("div", { className: MN, role: "radiogroup", "aria-labelledby": d, children: Ai.map((p, y) => {
      const S = Pb[p];
      return /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": p === a,
          tabIndex: y === g ? 0 : -1,
          className: AN,
          onClick: () => o(p),
          onKeyDown: (T) => {
            T.key === "ArrowRight" || T.key === "ArrowDown" ? (T.preventDefault(), v(y, 1, T.currentTarget.parentElement)) : (T.key === "ArrowLeft" || T.key === "ArrowUp") && (T.preventDefault(), v(y, -1, T.currentTarget.parentElement));
          },
          children: [
            /* @__PURE__ */ r.jsx("span", { className: CN, children: S.label }),
            /* @__PURE__ */ r.jsx("span", { className: Ig, children: S.gloss }),
            /* @__PURE__ */ r.jsx("span", { className: ON, children: DN(p, c, h) }),
            S.hint ? /* @__PURE__ */ r.jsx("span", { className: Ig, children: S.hint }) : null
          ]
        },
        p
      );
    }) }),
    h ? /* @__PURE__ */ r.jsx("p", { className: NN, children: `One range, nothing to join yet. Applies once the length passes ${zn} s.` }) : null
  ] });
}
const wN = 45, Wg = 60;
function UN({ durationSeconds: a, phases: i, now: c, onDuration: o, children: d }) {
  const h = i.total, g = j.useId(), v = j.useId(), p = j.useRef(null), [y, S] = j.useState(String(a)), [T, N] = j.useState(null);
  j.useEffect(() => S(String(a)), [a]);
  const w = Vi(a), B = Og.includes(a) ? a : null, O = w.weightedSegments > 0 ? Aa(i.segments) / w.weightedSegments : 0, $ = y !== String(a), K = () => {
    const F = Kb(y, a);
    S(String(F.value)), N(F.note), F.value !== a && o(F.value);
  }, Y = () => {
    S(String(a)), N(null), p.current?.focus();
  };
  return /* @__PURE__ */ r.jsxs(Qi, { index: "04", title: "Length & recipe", children: [
    /* @__PURE__ */ r.jsxs("div", { className: fN, children: [
      /* @__PURE__ */ r.jsx(
        nn,
        {
          label: "Length preset",
          options: Og.map((F) => ({ value: F, label: `${F} s` })),
          value: B,
          onChange: (F) => {
            N(null), o(F);
          }
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: dN, children: [
        /* @__PURE__ */ r.jsx("label", { className: vt, htmlFor: g, children: "Custom" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: g,
            ref: p,
            className: `${av} ${mN}`,
            type: "text",
            inputMode: "numeric",
            pattern: "[0-9]*",
            enterKeyHint: "done",
            autoComplete: "off",
            "aria-describedby": T ? v : void 0,
            "aria-invalid": T ? !0 : void 0,
            value: y,
            onChange: (F) => {
              S(F.target.value), N(null);
            },
            onFocus: (F) => F.currentTarget.select(),
            onBlur: K,
            onKeyDown: (F) => {
              F.key === "Enter" ? K() : F.key === "Escape" && Y();
            }
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: hN, children: "s" }),
        $ ? /* @__PURE__ */ r.jsx("button", { type: "button", className: Le.quiet, onMouseDown: (F) => F.preventDefault(), onClick: Y, children: "Revert" }) : null
      ] })
    ] }),
    T ? /* @__PURE__ */ r.jsx("p", { className: jN, id: v, "aria-live": "polite", children: T }) : null,
    /* @__PURE__ */ r.jsx(uv, { ranges: w.ranges }),
    /* @__PURE__ */ r.jsx(HN, { ranges: w.ranges }),
    /* @__PURE__ */ r.jsxs("dl", { className: gN, children: [
      /* @__PURE__ */ r.jsx(po, { term: "length", value: zu(w.actualSeconds) }),
      /* @__PURE__ */ r.jsx(po, { term: "est. render", value: `≈ ${ln(Aa(h))}`, strong: !0 }),
      i.finishing.high > 0 ? /* @__PURE__ */ r.jsx(po, { term: "of which finishing", value: `≈ ${ln(Aa(i.finishing))}` }) : null
    ] }),
    h.high >= wN || a > Wg ? /* @__PURE__ */ r.jsxs(kl, { tone: "warn", icon: "schedule", children: [
      /* @__PURE__ */ r.jsxs("strong", { children: [
        a > Wg ? "Beyond the validated 60 s: " : "Long render: ",
        ov(h, c, i.finishing),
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
function HN({ ranges: a }) {
  const i = j.useId(), [c, o] = j.useState(!1), { visible: d, hidden: h } = Zb(a);
  if (h === 0) return null;
  const g = c ? a : d;
  return /* @__PURE__ */ r.jsxs("ul", { id: i, className: EN, "aria-label": "Time ranges", children: [
    g.map((v, p) => /* @__PURE__ */ r.jsxs("li", { children: [
      /* @__PURE__ */ r.jsx("span", { "aria-label": v.ariaLabel, children: v.label }),
      !c && p === 0 ? /* @__PURE__ */ r.jsx("span", { className: TN, children: " …" }) : null
    ] }, v.index)),
    /* @__PURE__ */ r.jsx("li", { children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: RN,
        "aria-expanded": c,
        "aria-controls": i,
        onClick: () => o((v) => !v),
        children: c ? "show fewer" : `${h} more`
      }
    ) })
  ] });
}
function po({ term: a, value: i, strong: c = !1 }) {
  return /* @__PURE__ */ r.jsxs("div", { className: pN, children: [
    /* @__PURE__ */ r.jsx("dt", { className: Ca, children: a }),
    /* @__PURE__ */ r.jsx("dd", { className: `${st} ${c ? yN : vN}`, children: i })
  ] });
}
var LN = "_1l01k6r0", BN = "_1l01k6r1", Pg = "_1l01k6r2", qN = "_1l01k6r3", GN = "_1l01k6r4", kN = "_1l01k6r5", ep = "_1l01k6r6", lf = "_1l01k6r7", YN = "_1l01k6r8", vo = "_1l01k6r9", jv = "_1l01k6ra", XN = "_1l01k6rb";
const Ev = "nexus.ltx23.studio.recentRuns", Tv = 8, $N = 140, VN = 40;
function af(a, i = $N) {
  const c = a.trim().replace(/\s+/g, " ");
  return c.length <= i ? c : `${c.slice(0, i - 1).trimEnd()}…`;
}
function tp(a) {
  const i = a;
  return typeof i == "object" && i !== null && Number(i.width) > 0 && Number(i.height) > 0 ? { width: Number(i.width), height: Number(i.height) } : null;
}
function QN(a) {
  const i = a;
  if (typeof i != "object" || i === null || typeof i.id != "string" || i.id === "") return null;
  const c = tp(i.frame), o = tp(i.output), d = Number(i.output?.fps);
  return !c || !o || !(d > 0) ? null : {
    id: i.id,
    createdAt: typeof i.createdAt == "string" ? i.createdAt : "",
    prompt: typeof i.prompt == "string" ? af(i.prompt) : "",
    seconds: Number(i.seconds) > 0 ? Number(i.seconds) : 0,
    frame: c,
    output: { ...o, fps: d },
    seed: Number.isInteger(i.seed) && Number(i.seed) >= 0 ? Number(i.seed) : null,
    thumb: typeof i.thumb == "string" && i.thumb.startsWith("data:image/") ? i.thumb : null
  };
}
function ZN(a) {
  if (!Array.isArray(a)) return [];
  const i = /* @__PURE__ */ new Set();
  return a.flatMap((c) => {
    const o = QN(c);
    return !o || i.has(o.id) ? [] : (i.add(o.id), [o]);
  }).slice(0, Tv);
}
function KN(a, i, c = Tv) {
  return [i, ...a.filter((d) => d.id !== i.id)].sort((d, h) => h.createdAt.localeCompare(d.createdAt)).slice(0, c);
}
function FN(a) {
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
function JN(a, i, c) {
  return a.map((o) => o.id === i ? { ...o, ...c } : o);
}
function IN(a, i) {
  return a.filter((c) => c.id !== i);
}
function Rv() {
  try {
    return globalThis.localStorage ?? void 0;
  } catch {
    return;
  }
}
function WN(a = Rv()) {
  try {
    const i = a?.getItem(Ev);
    return i ? ZN(JSON.parse(i)) : [];
  } catch {
    return [];
  }
}
function PN(a, i = Rv()) {
  try {
    i?.setItem(Ev, JSON.stringify(a));
  } catch {
    return;
  }
}
function Mv(a) {
  return a instanceof Error && /^404\b/.test(a.message);
}
function ej(a, i) {
  const c = (a?.prompt ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, VN).replace(/^-+|-+$/g, ""), o = a?.createdAt.slice(0, 10).replace(/-/g, "") ?? "", d = a && a.seconds > 0 ? `${Math.round(a.seconds)}s` : "", h = [c || "ltx25", /^\d{8}$/.test(o) ? o : "", d].filter(Boolean);
  return h.length > 1 ? `${h.join("-")}.mp4` : `ltx25-${i}.mp4`;
}
function tj({ notice: a, onUndo: i, onDismiss: c }) {
  const o = a.prompt ? `“${af(a.prompt, 60)}”` : a.runId;
  return /* @__PURE__ */ r.jsx(kl, { tone: a.failure ? "warn" : "info", icon: a.failure ? "info" : "history", children: /* @__PURE__ */ r.jsxs("div", { className: XN, children: [
    /* @__PURE__ */ r.jsx("span", { children: a.failure ?? `Loaded the settings of ${o}. Your previous form is kept until you dismiss this.` }),
    /* @__PURE__ */ r.jsxs("span", { className: lf, children: [
      a.previous ? /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.ghost, onClick: i, children: [
        /* @__PURE__ */ r.jsx(Ce, { name: "undo" }),
        "Undo"
      ] }) : null,
      /* @__PURE__ */ r.jsx("button", { type: "button", className: Le.icon, "aria-label": "Dismiss", onClick: c, children: /* @__PURE__ */ r.jsx(Ce, { name: "close" }) })
    ] })
  ] }) });
}
function nj(a) {
  const i = Math.max(0, Math.round(a / 1e3)), c = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), d = i % 60;
  return c > 0 ? `${c}h ${String(o).padStart(2, "0")}m` : o > 0 ? `${o}m ${String(d).padStart(2, "0")}s` : `${d}s`;
}
function lj(a) {
  return a >= 1024 ? `${(a / 1024).toFixed(1)} GB` : `${Math.max(1, Math.round(a))} MB`;
}
function ql(a) {
  return a instanceof Error ? a.message : String(a);
}
var aj = "kgbiw30", ij = "kgbiw31", sj = "kgbiw32", uj = "kgbiw33", cj = "kgbiw34", rj = "kgbiw35", oj = "kgbiw36";
const fj = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" }
];
function dj({ value: a, frame: i, spec: c, segmentCount: o, eta: d, onChange: h }) {
  const g = Vi(a.durationSeconds), v = ef(
    Bp(o, "rife", {
      frame: i,
      outputFps: a.outputFps,
      upscale: c.upscaled,
      weightedSegments: g.weightedSegments
    })
  );
  return /* @__PURE__ */ r.jsxs(Qi, { index: "05", title: "Output", children: [
    /* @__PURE__ */ r.jsxs("div", { className: aj, children: [
      /* @__PURE__ */ r.jsx(
        sv,
        {
          label: "Frame interpolation",
          description: "RIFE lifts the native 24 fps to a smoother rate.",
          checked: a.rife,
          onChange: (p) => h({ rife: p })
        }
      ),
      /* @__PURE__ */ r.jsxs("span", { className: ij, children: [
        v,
        /* @__PURE__ */ r.jsx("span", { className: Oa, children: " of render time" })
      ] }),
      a.rife ? /* @__PURE__ */ r.jsx(
        nn,
        {
          label: "Output frame rate",
          options: fj,
          value: a.outputFps,
          onChange: (p) => h({ outputFps: p })
        }
      ) : null
    ] }),
    /* @__PURE__ */ r.jsx(mj, { seconds: g.actualSeconds, spec: c, eta: d })
  ] });
}
function mj({ seconds: a, spec: i, eta: c }) {
  const o = ux(i, a), d = [
    ["resolution", `${i.width}×${i.height}`],
    ["frame rate", `${i.fps} fps`],
    ["length", zu(a)],
    ["est. size", `~${lj(o)}`],
    ["est. render time", c]
  ];
  return /* @__PURE__ */ r.jsxs("div", { className: sj, "aria-label": "Output specification", children: [
    /* @__PURE__ */ r.jsx("span", { className: uj, children: "final file" }),
    /* @__PURE__ */ r.jsx("dl", { className: cj, children: d.map(([h, g]) => /* @__PURE__ */ r.jsxs("div", { className: rj, children: [
      /* @__PURE__ */ r.jsx("dt", { className: Oa, children: h }),
      /* @__PURE__ */ r.jsx("dd", { className: oj, children: g })
    ] }, h)) })
  ] });
}
var hj = "rkh4kr0", gj = "rkh4kr1", pj = "rkh4kr2", vj = "rkh4kr3", yj = "rkh4kr4", bj = "rkh4kr5", xj = "rkh4kr6", Sj = "rkh4kr7", _j = "rkh4kr8", Nj = "rkh4kr9", np = "rkh4kra", lp = "rkh4krb", jj = "rkh4krc";
const Di = "rtx50-ltx25-nvfp4", Ej = `nexus.video.ltx23.${Di}`;
function Tj(a, i, c, o) {
  return a?.in_flight || c ? "installing" : a === void 0 ? o ? "unknown" : "checking" : a.installed ? i && !i.healthy ? "degraded" : "ready" : "missing";
}
function Rj() {
  const [a, i] = j.useState(!1), [c, o] = j.useState(null), { data: d } = Un(
    "ltx:runtime-profiles",
    () => dt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: h, error: g, mutate: v } = Un(
    `profile-install:${Di}`,
    () => xu.status(Di),
    { refreshInterval: (S) => S?.in_flight ? 2e3 : 0 }
  ), p = j.useCallback(() => {
    i(!0), o(null), xu.start(Di).then(() => v()).catch((S) => o(S instanceof Error ? S.message : String(S))).finally(() => i(!1));
  }, [v]), y = d?.find((S) => S.runtime_id === Ej);
  return {
    state: Tj(h, y, a, g !== void 0),
    summary: y,
    install: h,
    actionError: c,
    startInstall: p
  };
}
const Mj = {
  checking: "Checking runtime",
  ready: "Runtime ready",
  degraded: "Runtime unhealthy",
  missing: "Runtime not installed",
  installing: "Installing runtime",
  unknown: "Runtime status unavailable"
}, Aj = {
  checking: "idle",
  ready: "ok",
  degraded: "warn",
  missing: "failed",
  installing: "running",
  unknown: "idle"
};
function Cj({ readiness: a }) {
  const { state: i, install: c, summary: o, actionError: d, startInstall: h } = a, g = c?.last_error ?? (i === "degraded" ? o?.status_message : null), v = c?.phase ?? null, p = c?.recent_progress?.at(-1) ?? null;
  return /* @__PURE__ */ r.jsxs("div", { className: xj, "aria-live": "polite", children: [
    /* @__PURE__ */ r.jsxs("div", { className: Sj, children: [
      /* @__PURE__ */ r.jsx("span", { className: gl[Aj[i]], "aria-hidden": "true" }),
      /* @__PURE__ */ r.jsx("span", { className: _j, children: Mj[i] }),
      /* @__PURE__ */ r.jsx("span", { className: `${st} ${Nj}`, children: Di })
    ] }),
    i === "installing" && v ? /* @__PURE__ */ r.jsx("span", { className: `${st} ${np}`, children: v }) : null,
    i === "installing" && p ? /* @__PURE__ */ r.jsx("span", { className: `${st} ${np}`, children: p }) : null,
    g ? /* @__PURE__ */ r.jsx("span", { className: lp, children: g }) : null,
    d ? /* @__PURE__ */ r.jsx("span", { className: lp, children: d }) : null,
    i === "missing" ? /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.ghost, onClick: h, children: [
      /* @__PURE__ */ r.jsx(Ce, { name: "download" }),
      "Install runtime and weights"
    ] }) : null
  ] });
}
var Oj = "_10ipynx0", Dj = "_10ipynx1", zj = "_10ipynx2", wj = "_10ipynx3", Uj = "_10ipynx4", Hj = "_10ipynx5", Lj = "_10ipynx6", Bj = "_10ipynx7", qj = "_10ipynx8", Gj = "_10ipynx9", kj = "_10ipynxa", Yj = "_10ipynxb", Xj = "_10ipynxc", $j = "_10ipynxd", Vj = "_10ipynxf";
const Qj = 5;
function ap(a, i, c) {
  const o = a.filter((h) => h.index !== i);
  return (c === "" ? o : [...o, { index: i, action: c }]).sort((h, g) => h.index - g.index);
}
function Zj({
  overrides: a,
  segmentCount: i,
  ranges: c,
  fallbackPrompt: o,
  onChange: d
}) {
  const h = j.useId(), [g, v] = j.useState(() => a.length > 0), p = j.useRef([]), y = new Map(a.map((O) => [O.index, O.action])), S = a.filter((O) => O.index < i && O.action.trim() !== "").length, T = a.filter((O) => O.index >= i).length, N = c ?? Vi(i * Qj).ranges, w = N.map((O) => O.index), B = (O) => {
    v(!0), requestAnimationFrame(() => p.current[O]?.focus());
  };
  return /* @__PURE__ */ r.jsxs("div", { className: zj, children: [
    /* @__PURE__ */ r.jsxs("div", { className: wj, children: [
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          className: Uj,
          "aria-expanded": g,
          "aria-controls": h,
          onClick: () => v((O) => !O),
          children: [
            /* @__PURE__ */ r.jsx(Ce, { name: g ? "expand_less" : "expand_more" }),
            "Per-range prompts",
            /* @__PURE__ */ r.jsxs("span", { className: `${st} ${Hj}`, children: [
              S,
              " set"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ r.jsx("ol", { className: Lj, "aria-label": "Time ranges; select one to edit its prompt", children: w.map((O) => /* @__PURE__ */ r.jsx("li", { className: Bj, children: /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: `${qj} ${y.get(O)?.trim() ? Gj : ""}`,
          "aria-label": `Prompt for ${N[O]?.label ?? ""}${y.get(O)?.trim() ? ", custom" : ""}`,
          onClick: () => B(O)
        }
      ) }, O)) })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { id: h, className: kj, hidden: !g, children: [
      w.map((O) => {
        const $ = y.get(O) ?? "", K = N[O];
        return /* @__PURE__ */ r.jsxs("div", { className: `${Yj} ${$.trim() ? Xj : ""}`, children: [
          /* @__PURE__ */ r.jsx("label", { className: $j, htmlFor: `${h}-${O}`, children: /* @__PURE__ */ r.jsx("span", { className: st, "aria-label": `Prompt for ${K?.ariaLabel ?? ""}`, children: K?.label }) }),
          /* @__PURE__ */ r.jsx(
            "input",
            {
              id: `${h}-${O}`,
              ref: (Y) => {
                p.current[O] = Y;
              },
              className: lv,
              value: $,
              placeholder: o.trim() ? "Follows the prompt" : "Prompt for this range",
              onChange: (Y) => d(ap(a, O, Y.target.value))
            }
          ),
          $ ? /* @__PURE__ */ r.jsx(
            "button",
            {
              type: "button",
              className: Le.icon,
              "aria-label": `Clear prompt for ${K?.label ?? ""}`,
              onClick: () => d(ap(a, O, "")),
              children: /* @__PURE__ */ r.jsx(Ce, { name: "backspace" })
            }
          ) : /* @__PURE__ */ r.jsx("span", { className: Vj, "aria-hidden": "true" })
        ] }, O);
      }),
      T > 0 ? /* @__PURE__ */ r.jsxs("p", { className: Jt, children: [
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
function Kj({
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
    /* @__PURE__ */ r.jsxs("div", { className: dl, children: [
      /* @__PURE__ */ r.jsx("label", { className: vt, htmlFor: v, children: "Prompt" }),
      /* @__PURE__ */ r.jsx(
        "textarea",
        {
          id: v,
          className: Fx,
          value: a,
          "aria-describedby": p,
          placeholder: "Describe the motion and camera: the subject turns toward the window as the camera slowly pushes in…",
          onChange: (y) => d(y.target.value),
          onKeyDown: (y) => {
            y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), g());
          }
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: Oj, children: [
        /* @__PURE__ */ r.jsx("p", { className: Jt, id: p, children: "Drives the whole video unless a time range below sets its own prompt." }),
        /* @__PURE__ */ r.jsx("kbd", { className: Dj, children: "Ctrl ↵ generate" })
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(
      Zj,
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
const Fj = 18e4, bu = { phase: "idle" };
function Jj(a, i) {
  switch (i.type) {
    case "open":
      return a.phase === "idle" ? { phase: "confirming" } : a;
    case "keep":
      return a.phase === "confirming" || i.at !== void 0 && Av(a, i.at) ? bu : a;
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
function Av(a, i) {
  return a.phase === "stopping" && i - a.since >= Fj;
}
function Ij(a, i) {
  return a.phase === "sending" && i.phase === "confirming";
}
async function Wj(a, i, c, o) {
  if (c.current) return !1;
  c.current = !0, i({ type: "submit", at: o() });
  try {
    const d = await a();
    return i(d === null ? { type: "accepted", at: o() } : { type: "rejected", message: d }), d === null;
  } finally {
    c.current = !1;
  }
}
function Lu(a, i = 1e3) {
  const [c, o] = j.useState(() => Date.now());
  return j.useEffect(() => {
    if (!a) return;
    o(Date.now());
    const d = window.setInterval(() => o(Date.now()), i);
    return () => window.clearInterval(d);
  }, [a, i]), c;
}
const Pj = "Stopping… the current stage finishes first (up to ~1 min).", eE = "Still stopping — the worker is finishing a long stage.";
function tE(a) {
  return a === null ? "Nothing has finished yet, so nothing is kept." : `Everything up to ${a} is kept and you can resume from ${a} later.`;
}
function Cv({ keptClock: a, state: i, onStop: c, onKeep: o }) {
  const d = j.useRef(null), h = j.useRef(null), g = j.useRef(i);
  j.useEffect(() => d.current?.focus(), []), j.useEffect(() => {
    Ij(g.current, i) && h.current?.focus(), g.current = i;
  }, [i]);
  const v = Lu(i.phase === "stopping"), p = Av(i, v), y = i.phase === "sending" || i.phase === "stopping", S = i.phase === "confirming" ? i.error : void 0;
  return /* @__PURE__ */ r.jsxs("fieldset", { className: YN, "aria-busy": y, children: [
    /* @__PURE__ */ r.jsx("legend", { className: Oa, children: "Confirm cancel" }),
    /* @__PURE__ */ r.jsxs("p", { className: vo, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Stop this render now?" }),
      " ",
      tE(a)
    ] }),
    /* @__PURE__ */ r.jsx("output", { className: vo, "aria-live": "polite", children: i.phase === "stopping" ? Pj : null }),
    p ? /* @__PURE__ */ r.jsx("p", { className: jv, children: eE }) : null,
    S ? /* @__PURE__ */ r.jsxs("p", { className: vo, role: "alert", children: [
      "Cancel failed: ",
      S
    ] }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: lf, children: [
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          ref: h,
          type: "button",
          className: Le.danger,
          disabled: y,
          "aria-busy": y,
          onClick: c,
          children: [
            /* @__PURE__ */ r.jsx(Ce, { name: "stop_circle" }),
            y ? "Stopping…" : "Stop render"
          ]
        }
      ),
      /* @__PURE__ */ r.jsx("button", { ref: d, type: "button", className: Le.ghost, disabled: y && !p, onClick: o, children: p ? "Close" : "Keep rendering" })
    ] })
  ] });
}
function Ov(a, i) {
  const [c, o] = j.useReducer(Jj, bu), d = j.useRef(!1);
  j.useEffect(() => {
    i || o({ type: "terminal" });
  }, [i]);
  const h = j.useCallback(() => Wj(a, o, d, Date.now), [a]), g = j.useCallback(() => o({ type: "open" }), []), v = j.useCallback(() => o({ type: "keep", at: Date.now() }), []);
  return { state: c, open: g, keep: v, stop: h };
}
const nE = 8, lE = /* @__PURE__ */ new Set(["failed", "cancelled"]);
function aE(a, i) {
  const c = !Mt(a.status);
  return {
    id: a.id,
    prompt: a.prompt_excerpt || i?.prompt || "",
    status: a.status,
    completed: a.completed_segments,
    segments: a.segment_count,
    seconds: a.requested_duration_seconds,
    createdAt: a.created_at,
    thumb: i?.thumb ?? (a.input_image_artifact_id ? Xo(a.input_image_artifact_id) : null),
    legacy: !Wo(a.runtime_profile),
    missing: !1,
    unreachable: !1,
    live: c,
    resumable: lE.has(a.status) && a.segment_count > 0
  };
}
function iE(a, i) {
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
    legacy: !!(c?.runtime_profile && !Wo(c.runtime_profile)),
    missing: i?.kind === "missing",
    unreachable: i?.kind === "error",
    live: c ? !Mt(c.status) : !1,
    resumable: c ? Da(c) !== null : !1
  };
}
function sE(a, i) {
  return !i || i.id !== a.id ? a : {
    ...a,
    status: i.status,
    completed: i.completed_segments,
    segments: i.segment_count,
    live: !Mt(i.status),
    resumable: Da(i) !== null
  };
}
function uE(a) {
  if (a.missing) return "expired · no longer on the host";
  if (a.status === null) return a.unreachable ? "status unavailable" : "checking…";
  const i = zp(a.completed, a.segments, a.seconds), c = `${a.status.replace(/_/g, " ")}${a.resumable ? ` at ${i} · resumable` : ` · ${i}`}`;
  return a.legacy ? `${c} · view only` : c;
}
var cE = "_18llawu0", rE = "_18llawu1", oE = "_18llawu2", fE = "_18llawu3", ip = "_18llawu4", dE = "_18llawu5", mE = "_18llawu6", hE = "_18llawu7", gE = "_18llawu8";
const pE = 15e3, vE = 3e4;
async function yE(a) {
  const i = await Promise.all(
    a.map(async (c) => {
      try {
        return [c, { kind: "ok", run: await dt.getRender(c) }];
      } catch (o) {
        return [c, Mv(o) ? { kind: "missing" } : { kind: "error" }];
      }
    })
  );
  return Object.fromEntries(i);
}
function bE(a, i) {
  const c = i ? `${i.id}:${i.status}` : "", o = { revalidateOnFocus: !1, keepPreviousData: !0, shouldRetryOnError: !1 }, d = Un(`ltx:studio:history:${c}`, () => dt.listRenders(nE), {
    ...o,
    refreshInterval: pE
  }), h = d.error !== void 0, g = h ? a.map((N) => N.id).filter((N) => N !== i?.id) : [], v = Un(g.length > 0 ? `ltx:studio:recent:${g.join(",")}:${c}` : null, () => yE(g), {
    ...o,
    refreshInterval: vE
  }), p = new Map(a.map((N) => [N.id, N])), y = (N) => i?.id === N ? { kind: "ok", run: i } : v.data?.[N], S = h ? a.map((N) => iE(N, y(N.id))) : (d.data?.runs ?? []).map((N) => aE(N, p.get(N.id))), T = h && !Mv(d.error) ? `History unavailable (${ql(d.error)}); showing renders started in this browser.` : null;
  return {
    rows: S.map((N) => sE(N, i)),
    source: h ? "local" : "server",
    note: T,
    refresh: () => {
      d.mutate(), v.mutate();
    }
  };
}
function xE({ studioRun: a, onOpen: i }) {
  const c = j.useId(), o = bE(a.recent, a.run), [d, h] = j.useState([]);
  if (o.rows.length === 0 && !o.note) return null;
  const g = Date.now(), v = (p) => h((y) => y.filter((S) => S !== p));
  return /* @__PURE__ */ r.jsxs("section", { className: cE, "aria-labelledby": c, children: [
    /* @__PURE__ */ r.jsx("h2", { id: c, className: `${Ca} ${iv}`, children: "Recent renders" }),
    o.note ? /* @__PURE__ */ r.jsx("p", { className: Jt, children: o.note }) : null,
    /* @__PURE__ */ r.jsx("ul", { className: rE, children: o.rows.map((p) => /* @__PURE__ */ r.jsxs("li", { className: gE, children: [
      /* @__PURE__ */ r.jsxs("div", { className: oE, children: [
        /* @__PURE__ */ r.jsx(_E, { row: p, current: p.id === a.runId, now: g, onOpen: () => i(p) }),
        p.live && p.id !== a.runId && !p.legacy ? /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: Le.icon,
            "aria-label": `Cancel ${p.prompt || p.id}`,
            onClick: () => h((y) => y.includes(p.id) ? y : [...y, p.id]),
            children: /* @__PURE__ */ r.jsx(Ce, { name: "stop_circle" })
          }
        ) : null,
        o.source === "local" && p.id !== a.runId ? /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: Le.icon,
            "aria-label": `Forget ${p.prompt || p.id}`,
            onClick: () => a.forget(p.id),
            children: /* @__PURE__ */ r.jsx(Ce, { name: "close" })
          }
        ) : null
      ] }),
      d.includes(p.id) ? /* @__PURE__ */ r.jsx(SE, { row: p, refresh: o.refresh, onClose: () => v(p.id) }) : null
    ] }, p.id)) })
  ] });
}
function SE({ row: a, refresh: i, onClose: c }) {
  const { id: o } = a, d = j.useCallback(async () => {
    try {
      return await dt.cancel(o), i(), null;
    } catch (p) {
      return ql(p);
    }
  }, [o, i]), h = Ov(d, a.live), { open: g, state: v } = h;
  return j.useEffect(() => g(), [g]), j.useEffect(() => {
    a.live || c();
  }, [a.live, c]), v.phase === "idle" ? null : /* @__PURE__ */ r.jsx(
    Cv,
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
function _E({ row: a, current: i, now: c, onOpen: o }) {
  const d = i || a.missing, h = [
    i ? "watching" : null,
    uE(a),
    a.seconds > 0 ? `${Math.round(a.seconds)} s` : null,
    OS(a.createdAt, c)
  ];
  return /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      className: fE,
      "aria-current": i,
      "aria-disabled": d,
      title: a.legacy ? "Rendered by the legacy LTX-2.3 path: view only" : void 0,
      onClick: d ? void 0 : o,
      children: [
        a.thumb ? /* @__PURE__ */ r.jsx("img", { className: ip, src: a.thumb, alt: "", width: 40, height: 28, loading: "lazy" }) : /* @__PURE__ */ r.jsx("span", { className: ip, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx(Ce, { name: "movie" }) }),
        /* @__PURE__ */ r.jsxs("span", { className: dE, children: [
          /* @__PURE__ */ r.jsx("span", { className: mE, children: a.prompt || "Untitled render" }),
          /* @__PURE__ */ r.jsx("span", { className: hE, children: h.filter(Boolean).join(" · ") })
        ] })
      ]
    }
  );
}
var NE = "_6rufpa0", jE = "_6rufpa1", EE = "_6rufpa2", TE = "_6rufpa3", RE = "_6rufpa4", ME = "_6rufpa5", AE = "_6rufpa6", CE = "_6rufpa7", OE = "_6rufpa8", DE = "_6rufpa9", zE = "_6rufpaa", wE = "_6rufpab", UE = "_6rufpac", HE = "_6rufpad", LE = "_6rufpae", BE = "_6rufpaf", qE = "_6rufpag", GE = "_6rufpai _6rufpah", Dv = "_6rufpaj _6rufpah", kE = "_6rufpak", YE = { idle: "_6rufpal", running: "_6rufpam", ok: "_6rufpan", failed: "_6rufpao" }, XE = "_6rufpap", $E = "_6rufpaq", VE = "_6rufpar", QE = "_6rufpas", ZE = "_6rufpat", KE = "_6rufpau", FE = "_6rufpav", JE = "_6rufpaw", IE = "_6rufpax";
const WE = {
  unsupported: "",
  off: "Notify me when done",
  on: "Notifications on",
  blocked: "Notifications blocked by the browser"
};
function PE(a, i) {
  const c = hl(a.segments).map((o) => o.seconds);
  return $_(i, a.segment_count, Fo(c, i));
}
function e2(a) {
  const { run: i, studioRun: c, resumeIndex: o, notify: d, onToggleNotify: h, onFocusMonitor: g } = a, v = Mt(i.status), p = j.useRef(null), y = Ov(c.cancel, !v);
  if (y.state.phase !== "idle" && !v)
    return /* @__PURE__ */ r.jsx(
      Cv,
      {
        keptClock: i.completed_segments > 0 ? Fo(hl(i.segments).map((N) => N.seconds), i.completed_segments) : null,
        state: y.state,
        onStop: async () => {
          await y.stop() && g();
        },
        onKeep: () => {
          y.keep(), requestAnimationFrame(() => p.current?.focus());
        }
      }
    );
  const S = c.resumingIndex !== null, T = !v && d !== "unsupported";
  return o === null && v ? null : /* @__PURE__ */ r.jsxs("div", { className: lf, children: [
    o !== null ? /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: Le.write,
        "aria-disabled": S,
        "aria-busy": S,
        onClick: S ? void 0 : () => void c.resume(o).then(g),
        children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "play_arrow" }),
          S ? "Resuming…" : PE(i, o)
        ]
      }
    ) : null,
    v ? null : /* @__PURE__ */ r.jsxs("button", { ref: p, type: "button", className: Le.danger, onClick: y.open, children: [
      /* @__PURE__ */ r.jsx(Ce, { name: "stop_circle" }),
      "Cancel render…"
    ] }),
    T ? /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: Le.quiet,
        "aria-pressed": d === "on",
        "aria-disabled": d === "blocked",
        onClick: d === "blocked" ? void 0 : h,
        children: [
          /* @__PURE__ */ r.jsx(Ce, { name: d === "on" ? "notifications_active" : "notifications" }),
          WE[d]
        ]
      }
    ) : null
  ] });
}
function t2({ run: a, recent: i, onReuseSeed: c, onLoadSettings: o }) {
  const d = i?.seconds || a.planned_duration_seconds || a.requested_duration_seconds, h = i?.frame ?? { width: a.width, height: a.height }, g = i?.seed ?? a.request?.seed ?? null, v = i?.prompt || a.request?.prompt || "";
  return /* @__PURE__ */ r.jsxs("div", { className: BN, children: [
    i?.thumb ? /* @__PURE__ */ r.jsx("img", { className: Pg, src: i.thumb, alt: "", width: 56, height: 40 }) : /* @__PURE__ */ r.jsx("span", { className: Pg, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx(Ce, { name: "image" }) }),
    /* @__PURE__ */ r.jsxs("div", { className: qN, children: [
      /* @__PURE__ */ r.jsx("p", { className: GN, title: v || void 0, children: v || "Prompt not recorded for this run" }),
      /* @__PURE__ */ r.jsxs("span", { className: kN, children: [
        /* @__PURE__ */ r.jsx("span", { children: zu(d) }),
        /* @__PURE__ */ r.jsx("span", { children: `${h.width}×${h.height}` }),
        g !== null ? /* @__PURE__ */ r.jsx("span", { children: `seed ${g}` }) : null,
        g !== null && c ? /* @__PURE__ */ r.jsx("button", { type: "button", className: ep, onClick: () => c(g), children: "Reuse this seed" }) : null,
        o ? /* @__PURE__ */ r.jsx("button", { type: "button", className: ep, onClick: o, children: "Load settings" }) : null
      ] })
    ] })
  ] });
}
const sp = 8;
function n2(a, i) {
  j.useEffect(() => {
    const c = a.current;
    if (!c || i === null) return;
    const o = c.querySelector(`[data-seg="${i}"]`);
    if (!o) return;
    const d = c.getBoundingClientRect(), h = o.getBoundingClientRect();
    h.top < d.top ? c.scrollTop -= d.top - h.top + sp : h.bottom > d.bottom && (c.scrollTop += h.bottom - d.bottom + sp);
  }, [a, i]);
}
function l2({ url: a, label: i }) {
  const [c, o] = j.useState(!1);
  return c ? /* @__PURE__ */ r.jsx("span", { className: Dv, title: "Tail frame unavailable", "aria-hidden": "true" }) : /* @__PURE__ */ r.jsx(
    "img",
    {
      className: GE,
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
function a2({ segments: a, resumeIndex: i, resumingIndex: c, focusIndex: o, onResume: d }) {
  const h = j.useRef(null);
  n2(h, o);
  const g = hl(a);
  return /* @__PURE__ */ r.jsx("ol", { ref: h, className: BE, "aria-label": "Time ranges", children: a.map((v) => {
    const p = g[v.index], y = nf(v.status), S = v.index === i, T = J_(v);
    return /* @__PURE__ */ r.jsxs("li", { "data-seg": v.index, className: `${qE} ${YE[y]}`, children: [
      /* @__PURE__ */ r.jsx("span", { className: gl[y], "aria-hidden": "true" }),
      T ? /* @__PURE__ */ r.jsx(l2, { url: T, label: `Last frame of ${p?.label ?? "this range"}` }, T) : /* @__PURE__ */ r.jsx("span", { className: Dv, "aria-hidden": "true" }),
      /* @__PURE__ */ r.jsx("span", { className: `${st} ${XE}`, "aria-label": p?.ariaLabel, children: p?.label }),
      /* @__PURE__ */ r.jsx("span", { className: $E, children: v.status.replace(/_/g, " ") }),
      S ? /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          className: Le.ghost,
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
function i2({ artifactId: a, fileName: i, spec: c, finished: o, notices: d = [] }) {
  const h = vp(a);
  return /* @__PURE__ */ r.jsxs("figure", { className: VE, children: [
    d.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: kE, children: d.map((g) => /* @__PURE__ */ r.jsx(kl, { tone: "warn", children: g }, g)) }) : null,
    /* @__PURE__ */ r.jsx(
      "video",
      {
        className: QE,
        style: { aspectRatio: `${c.width} / ${c.height}` },
        src: h,
        controls: !0,
        preload: "metadata",
        playsInline: !0
      }
    ),
    /* @__PURE__ */ r.jsxs("figcaption", { className: ZE, children: [
      /* @__PURE__ */ r.jsxs("span", { className: KE, children: [
        /* @__PURE__ */ r.jsx("span", { className: `${st} ${JE}`, children: i }),
        /* @__PURE__ */ r.jsx("span", { className: `${st} ${FE}`, children: [`${c.width}×${c.height} · ${c.fps} fps`, o].filter(Boolean).join(" · ") })
      ] }),
      /* @__PURE__ */ r.jsxs("a", { className: Le.accent, href: h, download: i, children: [
        /* @__PURE__ */ r.jsx(Ce, { name: "download" }),
        "Download MP4"
      ] })
    ] })
  ] });
}
function s2(a) {
  const i = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  if (!Number.isFinite(i)) return null;
  const c = tN(a), o = `finished ${Uu(i, 0)}`;
  return c === null ? o : `${o} · took ${ln(c / 6e4)}`;
}
function u2(a, i, c) {
  const o = i[i.length - 1]?.endS ?? 0;
  if (a.status === "completed") return { label: "length", value: `${Math.round(o)} s` };
  const d = c ?? Zi(a)?.index ?? a.completed_segments, h = i[d]?.label ?? "finishing";
  return { label: Mt(a.status) ? "stopped at" : "now", value: h };
}
function c2(a, i) {
  const c = new Map(a.segments.map((o) => [o.index, nf(o.status)]));
  return i.map((o) => {
    const d = c.get(o.index);
    return d === "ok" ? "done" : d === "running" ? "running" : "pending";
  });
}
function r2(a) {
  const { run: i, studioRun: c, estimate: o, signals: d, onFocusMonitor: h, onReuseSeed: g } = a, v = Mt(i.status), p = Lu(!v), y = Zi(i), S = K_(y, p), T = xv(i, p, o.segmentMs, o.finishingMs), N = _v(i), w = Sv(i).map((q) => F_(q, i)), B = W_(i, c.current?.output), O = i.status === "completed" && i.final_artifact_id ? i.final_artifact_id : null, $ = Da(i), K = Math.max(0, Math.min(100, i.progress_percent)), Y = hl(i.segments), F = u2(i, Y, $);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(
      t2,
      {
        run: i,
        recent: c.current,
        onReuseSeed: v ? g : void 0,
        onLoadSettings: a.onLoadSettings
      }
    ),
    /* @__PURE__ */ r.jsxs("div", { className: CE, "aria-live": "polite", children: [
      /* @__PURE__ */ r.jsxs("span", { className: Yi, children: [
        /* @__PURE__ */ r.jsx("span", { className: gl[o2(i.status)], "aria-hidden": "true" }),
        i.status.replace(/_/g, " ")
      ] }),
      i.restart_count > 0 ? /* @__PURE__ */ r.jsx("span", { className: Yi, children: `recovered ×${i.restart_count} (VRAM)` }) : null
    ] }),
    i.restart_count > 0 ? /* @__PURE__ */ r.jsxs("p", { className: jv, children: [
      `The VRAM supervisor restarted the chain ${i.restart_count} of ${i.max_restart_count || i.restart_count} allowed times`,
      i.last_breach_reason ? `: ${i.last_breach_reason}` : "."
    ] }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: OE, children: [
      /* @__PURE__ */ r.jsx("span", { className: DE, children: F.label }),
      /* @__PURE__ */ r.jsx("span", { className: `${zE} ${wE}`, children: F.value })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: `${st} ${UE}`, children: [
      N ? `step ${N.step}/${N.total}` : null,
      S !== null ? `${nj(S)} in this range` : null,
      T !== null ? fv(T, p) : null,
      `${O ? "delivered " : ""}${B.width}×${B.height} · ${B.fps} fps`
    ].filter(Boolean).join(" · ") }),
    /* @__PURE__ */ r.jsx("progress", { className: Oa, "aria-label": "Render progress", max: 100, value: Math.round(K) }),
    /* @__PURE__ */ r.jsx("div", { className: HE, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("span", { className: LE, style: { width: `${Math.max(2, K)}%` } }) }),
    /* @__PURE__ */ r.jsx(uv, { ranges: Y, states: c2(i, Y) }),
    i.error_code ? /* @__PURE__ */ r.jsxs(kl, { tone: "error", children: [
      /* @__PURE__ */ r.jsx("strong", { className: st, children: i.error_code }),
      " ",
      i.error_message ?? ""
    ] }) : null,
    /* @__PURE__ */ r.jsx(
      e2,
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
      i2,
      {
        artifactId: O,
        fileName: ej(c.current, O),
        spec: B,
        finished: s2(i),
        notices: w
      }
    ) : w.map((q) => /* @__PURE__ */ r.jsx(kl, { tone: "warn", children: q }, q)),
    /* @__PURE__ */ r.jsx(
      a2,
      {
        segments: i.segments,
        resumeIndex: $,
        resumingIndex: c.resumingIndex,
        focusIndex: $ ?? y?.index ?? null,
        onResume: (q) => void c.resume(q).then(h)
      }
    ),
    v ? /* @__PURE__ */ r.jsx("div", { className: IE, children: /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.quiet, onClick: c.dismiss, children: [
      /* @__PURE__ */ r.jsx(Ce, { name: "close" }),
      "Clear monitor"
    ] }) }) : null
  ] });
}
function o2(a) {
  if (a === "cancelled") return "idle";
  const i = nf(a);
  return i === "idle" && !Mt(a) ? "running" : i;
}
function f2(a) {
  const { studioRun: i, plannedSegments: c, headingRef: o } = a, { run: d, runId: h, error: g } = i, v = j.useId();
  return /* @__PURE__ */ r.jsxs("aside", { className: NE, "aria-labelledby": v, children: [
    /* @__PURE__ */ r.jsxs("div", { className: jE, children: [
      /* @__PURE__ */ r.jsx("h2", { id: v, ref: o, tabIndex: -1, className: `${Ca} ${LN}`, children: "Render monitor" }),
      h ? /* @__PURE__ */ r.jsx("span", { className: `${st} ${EE}`, children: h }) : null
    ] }),
    d ? /* @__PURE__ */ r.jsx(
      r2,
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
      m2,
      {
        plannedSegments: c,
        carry: Vp(a.joinMode, a.contextFrames),
        loading: h !== null && g === null
      }
    ),
    g ? /* @__PURE__ */ r.jsx(kl, { tone: "error", children: g }) : null,
    h && !d && g ? /* @__PURE__ */ r.jsx("button", { type: "button", className: Le.ghost, onClick: i.dismiss, children: "Clear" }) : null
  ] });
}
function d2(a, i) {
  return a <= 1 ? "The next run renders one 5 s range." : `The next run renders in 5 s ranges, each ${i}.`;
}
function m2({ plannedSegments: a, carry: i, loading: c }) {
  return /* @__PURE__ */ r.jsxs("div", { className: TE, children: [
    /* @__PURE__ */ r.jsx("div", { className: RE, "aria-hidden": "true", children: Array.from({ length: a }, (o, d) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: static decorative cells
      /* @__PURE__ */ r.jsx("span", { className: ME }, d)
    )) }),
    /* @__PURE__ */ r.jsx("p", { className: AE, children: c ? "Reconnecting to the last render…" : "Nothing rendering" }),
    /* @__PURE__ */ r.jsx("p", { className: Jt, children: c ? "Fetching its status from the host." : d2(a, i) })
  ] });
}
var h2 = "ozeyh60", g2 = "ozeyh61";
function p2(a, i, c) {
  const o = hl(a.segments), d = Da(a);
  if (d !== null && Hu(d, a.segment_count)) return `${a.status} · every range done · finish available`;
  if (d !== null) return `${a.status} at ${o[d]?.label ?? ""} · resumable`;
  const h = _v(a), g = xv(a, i, c.segmentMs, c.finishingMs);
  return [
    a.segment_count > 0 && a.completed_segments >= a.segment_count ? "finishing" : o[Zi(a)?.index ?? a.completed_segments]?.label,
    h ? `step ${h.step}/${h.total}` : null,
    g !== null ? fv(g, i) : a.status.replace(/_/g, " ")
  ].filter(Boolean).join(" · ");
}
function v2({ run: a, estimate: i, onView: c }) {
  const o = a !== void 0 && !Mt(a.status), d = Lu(o);
  return !a || !(o || Da(a) !== null) ? null : /* @__PURE__ */ r.jsxs("div", { className: h2, children: [
    /* @__PURE__ */ r.jsx("span", { className: gl[o ? "running" : "failed"], "aria-hidden": "true" }),
    /* @__PURE__ */ r.jsx("span", { className: g2, children: p2(a, d, i) }),
    /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.ghost, onClick: c, children: [
      /* @__PURE__ */ r.jsx(Ce, { name: "south" }),
      "View"
    ] })
  ] });
}
const y2 = [
  { value: "keep", label: "Keep seed" },
  { value: "new", label: "New seed each render" }
];
function b2(a, i) {
  return a === "new" ? `A fresh seed is drawn at each Generate and shown in the render monitor (last used ${i}).` : "The same seed with the same settings reproduces the same shot.";
}
function x2({ value: a, onChange: i }) {
  const c = j.useId(), o = j.useId(), [d, h] = j.useState(String(a.seed));
  j.useEffect(() => h(String(a.seed)), [a.seed]);
  const g = rx(d), v = g === null, p = a.seedMode === "new", y = () => {
    g === null ? h(String(a.seed)) : g !== a.seed && i({ seed: g });
  };
  return /* @__PURE__ */ r.jsxs("div", { className: bN, children: [
    /* @__PURE__ */ r.jsxs("div", { className: dl, children: [
      /* @__PURE__ */ r.jsx("label", { className: vt, htmlFor: c, children: "Seed" }),
      /* @__PURE__ */ r.jsxs("div", { className: Kx, children: [
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: c,
            className: `${av} ${xN}`,
            type: "text",
            inputMode: "numeric",
            autoComplete: "off",
            value: d,
            disabled: p,
            "aria-invalid": v,
            "aria-describedby": o,
            onChange: (S) => h(S.target.value),
            onBlur: y,
            onKeyDown: (S) => {
              S.key === "Enter" && y();
            }
          }
        ),
        /* @__PURE__ */ r.jsxs(
          "button",
          {
            type: "button",
            className: Le.ghost,
            disabled: p,
            onClick: () => i({ seed: Jp() }),
            children: [
              /* @__PURE__ */ r.jsx(Ce, { name: "casino" }),
              "Randomize"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: dl, children: [
      /* @__PURE__ */ r.jsx("span", { className: vt, children: "Each render" }),
      /* @__PURE__ */ r.jsx(
        nn,
        {
          label: "Seed for each render",
          options: y2,
          value: a.seedMode,
          onChange: (S) => i({ seedMode: S })
        }
      )
    ] }),
    /* @__PURE__ */ r.jsx("p", { id: o, className: v && !p ? _N : SN, children: v && !p ? `Use a whole number from 0 to ${wu}.` : b2(a.seedMode, a.seed) })
  ] });
}
var S2 = "_1qpxnsx0", _2 = "_1qpxnsx1", N2 = "_1qpxnsx2", j2 = "_1qpxnsx3", E2 = "_1qpxnsx4", T2 = "_1qpxnsx5", R2 = "_1qpxnsx6", M2 = "_1qpxnsx7", A2 = "_1qpxnsx8", C2 = "_1qpxnsx9";
const zv = "nexus.ltx23.studio.source", O2 = 480;
function Bu(a) {
  if (a === null) return null;
  try {
    const i = globalThis.localStorage?.getItem(zv), c = i ? JSON.parse(i) : null;
    return c?.artifactId === a && typeof c.dataUrl == "string" ? c : null;
  } catch {
    return null;
  }
}
function D2(a) {
  try {
    globalThis.localStorage?.setItem(zv, JSON.stringify(a));
  } catch {
  }
}
async function z2(a) {
  const i = await createImageBitmap(a), c = Math.min(1, O2 / Math.max(i.width, i.height)), o = document.createElement("canvas");
  o.width = Math.max(1, Math.round(i.width * c)), o.height = Math.max(1, Math.round(i.height * c)), o.getContext("2d")?.drawImage(i, 0, 0, o.width, o.height);
  const d = { dataUrl: o.toDataURL("image/jpeg", 0.82), width: i.width, height: i.height };
  return i.close(), d;
}
function w2(a, i) {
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
function U2({ artifactId: a, onChange: i, onDims: c }) {
  const o = j.useId(), d = j.useRef(null), [h, g] = j.useState(() => Bu(a)), [v, p] = j.useState(!1), [y, S] = j.useState(null), [T, N] = j.useState(!1), [w, B] = j.useState(null), O = j.useCallback(
    async (k) => {
      const te = p_(k);
      if (te !== null) {
        S(te);
        return;
      }
      p(!0), S(null);
      try {
        const [I, fe] = await Promise.all([z2(k), dt.uploadInputImage(k)]), V = { ...I, artifactId: fe.artifact_id, fileName: k.name };
        D2(V), g(V), i(fe.artifact_id, { width: I.width, height: I.height });
      } catch (I) {
        S(I instanceof Error ? I.message : String(I));
      } finally {
        p(!1);
      }
    },
    [i]
  );
  j.useEffect(() => {
    const k = (te) => {
      if (v || v_(te)) return;
      const fe = [...te.clipboardData?.items ?? []].find(
        (V) => V.kind === "file" && V.type.startsWith("image/")
      )?.getAsFile();
      fe && (te.preventDefault(), O(fe));
    };
    return window.addEventListener("paste", k), () => window.removeEventListener("paste", k);
  }, [O, v]);
  const $ = (k) => {
    k.preventDefault(), N(!1);
    const te = k.dataTransfer.files?.[0];
    te && O(te);
  }, K = h !== null && h.artifactId === a ? h : null, Y = w?.artifactId === a ? w : null, F = a && !K && !Y?.failed ? Xo(a) : null, q = K?.dataUrl ?? F, P = K ?? Y?.dims ?? null, ae = () => d.current?.click();
  return /* @__PURE__ */ r.jsxs(Qi, { index: "01", title: "Source", children: [
    /* @__PURE__ */ r.jsx(
      "input",
      {
        ref: d,
        id: o,
        className: Oa,
        type: "file",
        tabIndex: -1,
        accept: Mu.join(","),
        onChange: (k) => {
          const te = k.target.files?.[0];
          k.target.value = "", te && O(te);
        }
      }
    ),
    /* @__PURE__ */ r.jsxs("div", { className: S2, children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: `${_2} ${q ? "" : N2} ${T ? j2 : ""}`,
          onClick: ae,
          onDragOver: (k) => {
            k.preventDefault(), N(!0);
          },
          onDragLeave: () => N(!1),
          onDrop: $,
          "aria-busy": v,
          "aria-label": a ? "Replace source image" : "Upload source image",
          children: q && a ? /* @__PURE__ */ r.jsx(
            "img",
            {
              className: E2,
              src: q,
              alt: "",
              onLoad: (k) => {
                if (K) return;
                const te = { width: k.currentTarget.naturalWidth, height: k.currentTarget.naturalHeight };
                B({ artifactId: a, dims: te, failed: !1 }), c?.(te);
              },
              onError: () => B({ artifactId: a, dims: null, failed: !0 })
            }
          ) : /* @__PURE__ */ r.jsxs("span", { className: T2, children: [
            /* @__PURE__ */ r.jsx(Ce, { name: a ? "image" : "add_photo_alternate" }),
            /* @__PURE__ */ r.jsx("strong", { children: b_(v, T, a) }),
            /* @__PURE__ */ r.jsx("span", { className: R2, children: "PNG · JPEG · WEBP · drop, paste or click" })
          ] })
        }
      ),
      a ? /* @__PURE__ */ r.jsxs("div", { className: M2, children: [
        /* @__PURE__ */ r.jsxs("span", { className: `${st} ${A2}`, children: [
          K ? K.fileName : a,
          P ? ` · ${P.width}×${P.height}` : ""
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: C2, children: [
          /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.ghost, onClick: ae, children: [
            /* @__PURE__ */ r.jsx(Ce, { name: "image" }),
            "Replace image"
          ] }),
          /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.quiet, onClick: () => i(null, null), children: [
            /* @__PURE__ */ r.jsx(Ce, { name: "close" }),
            "Remove"
          ] })
        ] })
      ] }) : null
    ] }),
    y ? /* @__PURE__ */ r.jsx(kl, { tone: "error", children: y }) : null
  ] });
}
function H2({ readiness: a, joinMode: i, contextFrames: c, viewSwitch: o }) {
  return /* @__PURE__ */ r.jsxs("header", { className: hj, children: [
    /* @__PURE__ */ r.jsxs("div", { className: gj, children: [
      /* @__PURE__ */ r.jsx("span", { className: Ca, children: "nexus.video.ltx23 · long image-to-video" }),
      o
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: pj, children: [
      /* @__PURE__ */ r.jsxs("h1", { className: vj, children: [
        "LTX-2.5 Long I2V ",
        /* @__PURE__ */ r.jsx("span", { className: yj, children: "Studio" })
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: bj, children: [
        "One source image, one direction, chained into a single shot in ",
        zn,
        " s ranges, each",
        " ",
        Vp(i, c),
        ", rendered with the recommended LTX-2.5 recipe tuned for smooth long shots."
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(Cj, { readiness: a })
  ] });
}
const wv = "LTX studio", Uv = "nexus.ltx23.studio.notify";
function qo() {
  return typeof Notification > "u" ? null : Notification;
}
function L2() {
  try {
    return globalThis.localStorage?.getItem(Uv) === "1";
  } catch {
    return !1;
  }
}
function up(a) {
  try {
    globalThis.localStorage?.setItem(Uv, a ? "1" : "0");
  } catch {
    return;
  }
}
function cp(a) {
  const i = qo();
  return i ? i.permission === "denied" ? "blocked" : a && i.permission === "granted" ? "on" : "off" : "unsupported";
}
function B2(a) {
  const i = j.useRef(null);
  j.useEffect(() => {
    i.current === null && (i.current = document.title), document.title = a ? Nv(a, wv) : i.current;
  }, [a]), j.useEffect(
    () => () => {
      i.current !== null && (document.title = i.current);
    },
    []
  );
}
function q2(a, i) {
  B2(a);
  const [c, o] = j.useState(L2), [, d] = j.useState(0), h = j.useRef(null);
  j.useEffect(() => {
    const v = h.current?.id === a?.id ? h.current?.status : void 0;
    if (h.current = a ? { id: a.id, status: a.status } : null, !a || !eN(v, a.status) || cp(c) !== "on") return;
    const p = qo();
    p && new p(`${Nv(a, wv)}`, { body: i, tag: `ltx25-${a.id}` });
  }, [a, c, i]);
  const g = j.useCallback(() => {
    const v = qo();
    if (v) {
      if (c && v.permission === "granted") {
        up(!1), o(!1);
        return;
      }
      v.requestPermission().then((p) => {
        const y = p === "granted";
        up(y), o(y), d((S) => S + 1);
      });
    }
  }, [c]);
  return { notify: cp(c), toggleNotify: g };
}
const G2 = "Rendered by the legacy LTX-2.3 path, so it is view only here.", k2 = "This run did not record its settings, so the form was left as it was.";
function Hv(a) {
  return a.runtime_profile && !Wo(a.runtime_profile) ? G2 : a.request ? null : k2;
}
function Y2(a, i, c, o) {
  const [d, h] = j.useState(null), [g, v] = j.useState(null);
  j.useEffect(() => {
    if (!d || !a || a.id !== d) return;
    h(null);
    const y = Hv(a), S = a.request?.prompt ?? "";
    if (y || !a.request) {
      v({ runId: a.id, prompt: S, previous: null, failure: y });
      return;
    }
    const T = { ...a.request, width: a.request.width ?? a.width, height: a.request.height ?? a.height };
    v({ runId: a.id, prompt: S, previous: { state: i, dims: c }, failure: null }), o(qx(T, i), null);
  }, [d, a, i, c, o]);
  const p = j.useCallback(() => {
    g?.previous && o(g.previous.state, g.previous.dims), v(null);
  }, [g, o]);
  return { notice: g, request: h, undo: p, dismiss: () => v(null) };
}
function X2() {
  const [a, i] = j.useState(() => WN());
  j.useEffect(() => PN(a), [a]);
  const c = j.useCallback((h) => i((g) => KN(g, h)), []), o = j.useCallback(
    (h, g) => i((v) => JN(v, h, g)),
    []
  ), d = j.useCallback((h) => i((g) => IN(g, h)), []);
  return { list: a, record: c, patch: o, forget: d };
}
const $2 = 15e3, V2 = 96;
function Q2() {
  const [a, i] = j.useState(nN), [c, o] = j.useState(!1), [d, h] = j.useState(null), g = j.useRef(!1), [v, p] = j.useState(null), [y, S] = j.useState(0), T = X2(), { data: N, error: w, mutate: B } = Un(
    X_(a, y),
    () => dt.getRender(a ?? ""),
    { refreshInterval: Y_, revalidateOnFocus: !1, keepPreviousData: !0 }
  ), O = N && N.id === a ? N : void 0, $ = O?.segment_count;
  j.useEffect(() => lN(a), [a]), j.useEffect(() => {
    if (d === null) return;
    if (O && !Mt(O.status)) {
      g.current = !1, h(null);
      return;
    }
    const fe = window.setTimeout(() => {
      g.current = !1, h(null);
    }, $2);
    return () => window.clearTimeout(fe);
  }, [O, d]);
  const { record: K, patch: Y, list: F } = T;
  j.useEffect(() => {
    O && O.id === a && !F.some((fe) => fe.id === O.id) && K(FN(O));
  }, [O, a, F, K]);
  const q = j.useCallback(
    async (fe, V) => {
      o(!0), p(null);
      try {
        const me = await dt.createRender(fe), { thumbSource: Ke, ...ne } = V;
        return K({ ...ne, prompt: af(ne.prompt), id: me.id, createdAt: (/* @__PURE__ */ new Date()).toISOString(), thumb: null }), i(me.id), Ke && w2(Ke, V2).then((Ne) => Ne && Y(me.id, { thumb: Ne })), !0;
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
      return await dt.cancel(a), B(), null;
    } catch (fe) {
      return ql(fe);
    }
  }, [a, B]), ae = j.useCallback(
    async (fe) => {
      if (!(!a || g.current)) {
        g.current = !0, h(fe), p(null);
        try {
          await dt.retrySegment(a, fe), S((V) => V + 1);
        } catch (V) {
          const me = $ !== void 0 && Hu(fe, $);
          me && ql(V).startsWith("409") ? p(V_) : p(`${me ? "Finish" : "Resume"} failed: ${ql(V)}`), g.current = !1, h(null);
        }
      }
    },
    [a, $]
  ), k = j.useCallback((fe) => {
    g.current = !1, h(null), p(null), i(fe), S((V) => V + 1);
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
    busy: c || a !== null && (O === void 0 ? !w : !Mt(O.status)),
    submit: q,
    cancel: P,
    resume: ae,
    attach: k,
    forget: T.forget,
    dismiss: te
  };
}
const Z2 = 6e4;
function sf(a) {
  return (a.low + a.high) / 2 * Z2;
}
function Lv(a, i) {
  return a > 0 ? sf(i) / a : 0;
}
function K2(a, i) {
  const c = Vi(a.durationSeconds), o = Vo(a.aspect, a.tier, i, a.customRatio), d = Kp(a, o), h = d.upscaled, g = Lp(c.segmentCount, {
    weightedSegments: c.weightedSegments,
    rife: a.rife,
    upscale: h,
    frame: o,
    outputFps: a.outputFps,
    upscaleTarget: a.upscaleTarget,
    joinMode: a.joinMode
  }), v = [
    zu(c.actualSeconds),
    `${d.width}×${d.height} @ ${d.fps} fps${o.tier === "draft" ? " draft" : ""}`
  ].join(" · ");
  return {
    plan: c,
    frame: o,
    spec: d,
    phases: g,
    eta: g.total,
    extendCost: Fb(c.segmentCount, o),
    upscaleOn: h,
    segmentMs: Lv(c.segmentCount, g.segments),
    finishingMs: sf(g.finishing),
    summary: v
  };
}
const F2 = 2160;
function J2(a, i) {
  const c = i?.frame ?? { width: a.width, height: a.height }, o = i?.output ?? { width: a.width, height: a.height, fps: a.output_fps }, d = o.width !== c.width || o.height !== c.height, h = hl(a.segments ?? []), g = h.length === a.segment_count ? Dp(h) : a.segment_count, v = Lp(a.segment_count, {
    weightedSegments: g,
    rife: o.fps > wn,
    upscale: d,
    frame: c,
    outputFps: o.fps,
    upscaleTarget: Math.min(o.width, o.height) >= F2 ? "2160p" : "1080p",
    joinMode: a.request?.advanced?.join_mode ?? Io
  });
  return { segmentMs: Lv(a.segment_count, v.segments), finishingMs: sf(v.finishing) };
}
function I2(a, i, c) {
  const o = [];
  return c ? ["Rendering · edits here apply to the next render"] : (a.imageArtifactId || o.push("Add a source image to generate"), a.prompt.trim() || o.push("Write a prompt"), i === "missing" && o.push("Install the runtime"), i === "installing" && o.push("Runtime is installing"), o);
}
function W2(a, i) {
  return a === "degraded" ? `Runtime reports: ${i || "unhealthy"}. The render may fail.` : a === "unknown" ? "Runtime status unavailable. The render may fail to start." : null;
}
function P2(a, i, c, o) {
  const d = I_(a);
  if (i || !a || d.kind !== "resume") return null;
  const h = c === "missing" ? "Install the runtime to resume" : c === "installing" ? "Runtime is installing" : null, g = hl(a.segments), v = g[d.index]?.label ?? "";
  return {
    index: d.index,
    finalize: Hu(d.index, a.segment_count),
    finished: a.completed_segments,
    from: Fo(g.map((p) => p.seconds), d.index),
    range: v,
    pending: o !== null,
    blocked: h
  };
}
const eT = 3e4;
function tT(a) {
  return a === null ? null : Bu(a)?.dataUrl ?? Xo(a);
}
function nT(a) {
  const i = Bu(a);
  return i ? { width: i.width, height: i.height } : null;
}
function lT({ viewSwitch: a }) {
  const [i, c] = j.useState(() => Mx()), [o, d] = j.useState(() => nT(i.imageArtifactId)), h = Rj(), g = Q2(), v = q2(g.run, g.current?.prompt || "LTX-2.5 render"), p = j.useRef(null), y = Lu(!0, eT), [S, T] = j.useState(null);
  j.useEffect(() => Ax(i), [i]);
  const N = j.useCallback((ne) => c((Ne) => ({ ...Ne, ...ne })), []), w = j.useCallback((ne, Ne) => {
    c(ne), d(Ne);
  }, []), B = Y2(g.run, i, o, w), { attach: O } = g, { request: $ } = B, K = j.useCallback(
    (ne) => {
      O(ne.id), ne.legacy || $(ne.id);
    },
    [O, $]
  ), Y = g.run, F = Y && !Hv(Y) ? () => $(Y.id) : void 0, q = K2(i, o), { frame: P, spec: ae } = q, k = j.useMemo(() => tT(i.imageArtifactId), [i.imageArtifactId]), te = [...I2(i, h.state, g.busy), ...S ? [S] : []], I = P2(g.run, g.busy, h.state, g.resumingIndex), fe = g.run ? J2(g.run, g.current) : { segmentMs: q.segmentMs, finishingMs: q.finishingMs }, V = j.useCallback((ne) => {
    const Ne = p.current;
    Ne && (Ne.focus({ preventScroll: !0 }), ne && Ne.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, []), me = j.useCallback(async () => {
    if (te.length > 0 || g.submitting) return;
    const ne = ox(i);
    ne !== i.seed && N({ seed: ne });
    const { plan: Ne } = q;
    await g.submit(Ex({ ...i, seed: ne }, o), {
      prompt: i.prompt,
      seconds: Ne.actualSeconds,
      frame: { width: P.width, height: P.height },
      output: { width: ae.width, height: ae.height, fps: ae.fps },
      seed: ne,
      thumbSource: Bu(i.imageArtifactId)?.dataUrl ?? null
    }) && V(!1);
  }, [te.length, q, V, P, N, o, ae, i, g]), Ke = j.useCallback(() => {
    !I || I.pending || I.blocked || g.resume(I.index).then(() => V(!1));
  }, [V, I, g]);
  return /* @__PURE__ */ r.jsxs("div", { className: nv, children: [
    /* @__PURE__ */ r.jsx(
      H2,
      {
        readiness: h,
        joinMode: i.joinMode,
        contextFrames: i.extendContextFrames,
        viewSwitch: a
      }
    ),
    /* @__PURE__ */ r.jsx(v2, { run: g.run, estimate: fe, onView: () => V(!0) }),
    /* @__PURE__ */ r.jsxs("div", { className: kx, children: [
      /* @__PURE__ */ r.jsxs("div", { className: Yx, children: [
        B.notice ? /* @__PURE__ */ r.jsx(tj, { notice: B.notice, onUndo: B.undo, onDismiss: B.dismiss }) : null,
        /* @__PURE__ */ r.jsx(
          U2,
          {
            artifactId: i.imageArtifactId,
            onChange: (ne, Ne) => {
              d(Ne), N({ imageArtifactId: ne });
            },
            onDims: d
          }
        ),
        /* @__PURE__ */ r.jsx(
          Kj,
          {
            prompt: i.prompt,
            overrides: i.overrides,
            segmentCount: q.plan.segmentCount,
            ranges: q.plan.ranges,
            onPrompt: (ne) => N({ prompt: ne }),
            onOverrides: (ne) => N({ overrides: ne }),
            onSubmitShortcut: I ? Ke : () => void me()
          }
        ),
        /* @__PURE__ */ r.jsx(
          M_,
          {
            value: i,
            frame: P,
            spec: ae,
            source: o,
            imageUrl: k,
            segmentCount: q.plan.segmentCount,
            onChange: N,
            onInvalid: T
          }
        ),
        /* @__PURE__ */ r.jsxs(
          UN,
          {
            durationSeconds: i.durationSeconds,
            phases: q.phases,
            now: y,
            onDuration: (ne) => N({ durationSeconds: ne }),
            children: [
              /* @__PURE__ */ r.jsx(
                zN,
                {
                  recipe: Wb(i),
                  segmentCount: q.plan.segmentCount,
                  extendCost: q.extendCost,
                  onChange: (ne) => N(ex(ne))
                }
              ),
              /* @__PURE__ */ r.jsx(x2, { value: i, onChange: N })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx(
          dj,
          {
            value: i,
            frame: P,
            spec: ae,
            segmentCount: q.plan.segmentCount,
            eta: rv(q.eta, q.phases.finishing),
            onChange: N
          }
        ),
        /* @__PURE__ */ r.jsx(MS, { value: i, onChange: N }),
        /* @__PURE__ */ r.jsx(
          oN,
          {
            summary: q.summary,
            eta: ov(q.eta, y, q.phases.finishing),
            blockers: te,
            warning: W2(h.state, h.summary?.status_message),
            submitting: g.submitting,
            resume: I,
            onGenerate: () => void me(),
            onResume: Ke
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Xx, children: [
        /* @__PURE__ */ r.jsx(
          f2,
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
        /* @__PURE__ */ r.jsx(xE, { studioRun: g, onOpen: K })
      ] })
    ] })
  ] });
}
var aT = "ozy5by0", iT = "ozy5by1", sT = "ozy5by2", uT = "ozy5by3", cT = "ozy5by4";
function rT() {
  try {
    return globalThis.localStorage?.removeItem(Po), !0;
  } catch {
    return !1;
  }
}
class oT extends j.Component {
  state = { error: null, resetFailed: !1 };
  static getDerivedStateFromError(i) {
    return { error: i instanceof Error ? i : new Error(String(i)) };
  }
  componentDidCatch(i, c) {
    console.error("LTX-2.5 studio crashed", i, c.componentStack);
  }
  reset = () => {
    rT() ? this.setState({ error: null, resetFailed: !1 }) : this.setState({ resetFailed: !0 });
  };
  render() {
    const { error: i, resetFailed: c } = this.state;
    return i ? /* @__PURE__ */ r.jsx("div", { className: nv, children: /* @__PURE__ */ r.jsxs("section", { className: aT, role: "alert", "aria-labelledby": "ltx25-studio-crash-title", children: [
      /* @__PURE__ */ r.jsx("span", { className: Ca, children: "nexus.video.ltx23 · studio error" }),
      /* @__PURE__ */ r.jsx("h1", { id: "ltx25-studio-crash-title", className: iT, children: "The LTX-2.5 studio stopped rendering" }),
      /* @__PURE__ */ r.jsx("p", { className: sT, children: "Something in the studio view failed, often a saved setting from an older version. Renders already running on the host are unaffected. Resetting clears the studio settings kept in this browser (prompt, length, output and advanced knobs) and reopens the studio." }),
      /* @__PURE__ */ r.jsx("pre", { className: uT, children: i.message || i.name }),
      c ? /* @__PURE__ */ r.jsx("p", { className: Jt, children: "Browser storage is unavailable, so the settings could not be cleared." }) : null,
      /* @__PURE__ */ r.jsxs("div", { className: cT, children: [
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.accent, onClick: this.reset, children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "restart_alt" }),
          "Reset studio settings"
        ] }),
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Le.ghost, onClick: this.props.onOpenLegacy, children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "history" }),
          "Open legacy LTX-2.3 form"
        ] })
      ] })
    ] }) }) : this.props.children;
  }
}
const Bv = "nexus.ltx23.view";
function fT() {
  try {
    return globalThis.localStorage?.getItem(Bv) === "legacy" ? "legacy" : "studio";
  } catch {
    return "studio";
  }
}
function dT(a) {
  try {
    globalThis.localStorage?.setItem(Bv, a);
  } catch {
  }
}
function mT({ view: a, onChange: i }) {
  const c = a === "legacy", o = /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      className: Le.quiet,
      "aria-pressed": c,
      onClick: () => i(c ? "studio" : "legacy"),
      children: [
        /* @__PURE__ */ r.jsx(Ce, { name: c ? "movie" : "history" }),
        c ? "Back to LTX-2.5 studio" : "Legacy LTX-2.3"
      ]
    }
  );
  return c ? /* @__PURE__ */ r.jsxs("nav", { className: jj, "aria-label": "Generator view", children: [
    /* @__PURE__ */ r.jsx("span", { className: Ca, children: "legacy ltx-2.3 form" }),
    o
  ] }) : o;
}
const hT = {
  prompt: "a slow cinematic dolly shot over a futuristic city at dusk",
  duration_seconds: 6,
  runtime_profile: "auto",
  quality_preset: "balanced_16gb"
};
function gT() {
  const [a, i] = j.useState(fT), c = j.useCallback((d) => {
    dT(d), i(d);
  }, []), o = /* @__PURE__ */ r.jsx(mT, { view: a, onChange: c });
  return a === "studio" ? /* @__PURE__ */ r.jsx(oT, { onOpenLegacy: () => c("legacy"), children: /* @__PURE__ */ r.jsx(lT, { viewSwitch: o }) }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    o,
    /* @__PURE__ */ r.jsx(pT, {})
  ] });
}
function pT() {
  const [a, i] = j.useState(hT), [c, o] = j.useState(null), [d, h] = j.useState(null), [g, v] = j.useState(!1), [p, y] = j.useState(null), [S, T] = j.useState(null), [N, w] = j.useState(!1), [B, O] = j.useState(!1), [$, K] = j.useState(
    null
  ), [Y, F] = j.useState(null), { data: q } = Un(
    "ltx:runtime-profiles",
    () => dt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: P, mutate: ae } = Un(
    p ? `ltx:renders:${p}` : null,
    () => p ? dt.getRender(p) : Promise.resolve(null),
    {
      // Adaptive cadence — the original 600ms-always polling was wasteful
      // for renders that take 4+ min per segment. Poll fast on first
      // load (no data yet), slower while a segment is mid-flight,
      // stop entirely on terminal status.
      refreshInterval: (V) => V ? V.status === "completed" || V.status === "failed" || V.status === "cancelled" ? 0 : 2e3 : 1e3
    }
  ), k = j.useCallback(async () => {
    v(!0), h(null);
    try {
      const V = await dt.plan(a);
      o(V);
    } catch (V) {
      h(V instanceof Error ? V.message : String(V)), o(null);
    } finally {
      v(!1);
    }
  }, [a]), te = j.useCallback(async () => {
    w(!0), T(null);
    try {
      const V = await dt.createRender(a);
      y(V.id), ae();
    } catch (V) {
      T(V instanceof Error ? V.message : String(V));
    } finally {
      w(!1);
    }
  }, [a, ae]), I = j.useCallback(async () => {
    if (!(!p || B)) {
      O(!0), T(null);
      try {
        await dt.cancel(p), ae();
      } catch (V) {
        T(
          `Cancel failed: ${V instanceof Error ? V.message : String(V)}`
        );
      } finally {
        O(!1);
      }
    }
  }, [p, B, ae]), fe = j.useCallback(
    async (V) => {
      if (!(!p || $ !== null)) {
        K(V), F(null);
        try {
          await dt.retrySegment(p, V), ae();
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
  return /* @__PURE__ */ r.jsxs("div", { className: I1, children: [
    /* @__PURE__ */ r.jsx("div", { className: gb, children: /* @__PURE__ */ r.jsx(
      vT,
      {
        draft: a,
        onChange: i,
        profiles: q ?? [],
        onPlan: k,
        onSubmit: te,
        planning: g,
        submitting: N,
        plan: c,
        planError: d,
        submitError: S
      }
    ) }),
    /* @__PURE__ */ r.jsx(
      TT,
      {
        run: P ?? null,
        onCancel: I,
        cancelling: B,
        onRetrySegment: fe,
        retryingSegmentIndex: $,
        retryError: Y
      }
    )
  ] });
}
function vT({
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
  const S = j.useCallback(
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
    /* @__PURE__ */ r.jsx("p", { className: W1, children: "Prompt-driven video synthesis · external-segments mode · 16 GB safe defaults" }),
    /* @__PURE__ */ r.jsx("div", { className: Se, children: /* @__PURE__ */ r.jsx(
      _b,
      {
        artifactId: a.input_image_artifact_id,
        onChange: (N) => S("input_image_artifact_id", N)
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
          onChange: (N) => S("prompt", N.target.value),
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
          className: He,
          value: a.negative_prompt ?? "",
          onChange: (N) => S(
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
          className: He,
          value: a.character_prompt ?? "",
          onChange: (N) => S(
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
          className: He,
          value: a.style_prompt ?? "",
          onChange: (N) => S(
            "style_prompt",
            N.target.value.length > 0 ? N.target.value : void 0
          ),
          placeholder: "moody noir, deep teal shadows, neon highlights, 35mm film grain"
        }
      ),
      /* @__PURE__ */ r.jsx("span", { className: se, children: "Appended to every scene's prompt; threads visual style across segment boundaries." })
    ] }),
    /* @__PURE__ */ r.jsx(_T, { draft: a, update: S }),
    /* @__PURE__ */ r.jsxs("div", { className: Ui, children: [
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-duration", children: "Duration (s)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-duration",
            className: He,
            type: "number",
            min: 1,
            max: 300,
            value: a.duration_seconds,
            onChange: (N) => {
              const w = Number(N.target.value);
              Number.isFinite(w) && S(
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
            className: He,
            type: "number",
            value: a.seed ?? "",
            onChange: (N) => {
              const w = N.target.value;
              if (w === "") {
                S("seed", void 0);
                return;
              }
              const B = Number(w);
              Number.isFinite(B) && S("seed", B);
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
            className: _g,
            value: a.runtime_profile,
            onChange: (N) => S(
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
            className: _g,
            value: a.quality_preset,
            onChange: (N) => S("quality_preset", N.target.value),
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
    /* @__PURE__ */ r.jsx(ST, { profiles: c, selected: a.runtime_profile }),
    /* @__PURE__ */ r.jsx(yT, { selected: a.runtime_profile }),
    /* @__PURE__ */ r.jsx(NT, { draft: a, update: S }),
    /* @__PURE__ */ r.jsxs("div", { className: Au, children: [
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
    p ? /* @__PURE__ */ r.jsx("div", { className: Li, role: "alert", children: p }) : null,
    y ? /* @__PURE__ */ r.jsx("div", { className: Li, role: "alert", children: y }) : null,
    v ? /* @__PURE__ */ r.jsx(ET, { plan: v }) : null
  ] });
}
function yT({
  selected: a
}) {
  const i = xT(a), [c, o] = j.useState(!1), [d, h] = j.useState(null), { data: g, mutate: v } = Un(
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
    return /* @__PURE__ */ r.jsxs("div", { className: Hi, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Runtime installed" }),
      " · ",
      g.repo
    ] });
  const y = g.in_flight || c, S = qv(g.phase), T = y ? S ?? "Installing…" : "Install runtime & download weights";
  return /* @__PURE__ */ r.jsxs("div", { className: Hi, children: [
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
    /* @__PURE__ */ r.jsx("div", { className: Au, style: { marginTop: 8 }, children: /* @__PURE__ */ r.jsx(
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
      bT,
      {
        phase: g.phase,
        recentProgress: g.recent_progress
      }
    )
  ] });
}
function qv(a) {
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
function bT({
  phase: a,
  recentProgress: i
}) {
  if (!a && i.length === 0) return null;
  const c = qv(a);
  return /* @__PURE__ */ r.jsxs("details", { className: Cu, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Ou, children: [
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
    i.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: se, style: { marginTop: 6 }, children: "No output captured yet." }) : /* @__PURE__ */ r.jsx("pre", { className: xb, children: i.join(`
`) })
  ] });
}
function xT(a) {
  return a === "auto" ? null : a;
}
function ST({
  profiles: a,
  selected: i
}) {
  if (a.length === 0) return null;
  const c = i === "auto" ? "nexus.video.ltx23.fake" : `nexus.video.ltx23.${i}`, o = a.find((h) => h.runtime_id === c);
  if (!o) return null;
  const d = o.healthy ? "ok" : "warn";
  return /* @__PURE__ */ r.jsxs("div", { className: Hi, children: [
    /* @__PURE__ */ r.jsx("strong", { children: o.display_name }),
    ": ",
    o.status_message,
    o.experimental ? " (experimental)" : null
  ] });
}
function _T({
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
      const B = c.map((O, $) => {
        if ($ !== N) return O;
        const K = { ...O };
        return w.prompt !== void 0 && (K.prompt = w.prompt ?? ""), w.duration_seconds !== void 0 && (w.duration_seconds === null ? delete K.duration_seconds : K.duration_seconds = w.duration_seconds), w.seed !== void 0 && (w.seed === null ? delete K.seed : K.seed = w.seed), K;
      });
      g(B, d);
    },
    [c, d, g]
  ), y = j.useCallback(
    (N) => {
      g(
        c.filter((w, B) => B !== N),
        d.filter((w, B) => B !== N)
      );
    },
    [c, d, g]
  ), S = j.useCallback(
    (N, w) => {
      const B = N + w;
      if (B < 0 || B >= c.length) return;
      const O = c[N], $ = c[B], K = d[N], Y = d[B];
      if (O === void 0 || $ === void 0 || K === void 0 || Y === void 0)
        return;
      const F = [...c], q = [...d];
      F[N] = $, F[B] = O, q[N] = Y, q[B] = K, g(F, q);
    },
    [c, d, g]
  ), T = c.reduce(
    (N, w) => N + (w.duration_seconds ?? 0),
    0
  );
  return /* @__PURE__ */ r.jsxs("details", { className: Cu, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Ou, children: [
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
      const B = d[w] ?? `scene-fallback-${w}`, O = ($) => {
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
                        onClick: () => S(w, -1),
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
                        onClick: () => S(w, 1),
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
              /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: `ltx-${B}-prompt`, children: "Scene prompt" }),
              /* @__PURE__ */ r.jsx(
                "textarea",
                {
                  id: `ltx-${B}-prompt`,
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
                    htmlFor: `ltx-${B}-duration`,
                    children: "Duration (s)"
                  }
                ),
                /* @__PURE__ */ r.jsx(
                  "input",
                  {
                    id: `ltx-${B}-duration`,
                    className: He,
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
                    htmlFor: `ltx-${B}-seed`,
                    children: "Scene seed (optional)"
                  }
                ),
                /* @__PURE__ */ r.jsx(
                  "input",
                  {
                    id: `ltx-${B}-seed`,
                    className: He,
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
        B
      );
    }),
    /* @__PURE__ */ r.jsx("div", { className: Au, style: { marginTop: 10 }, children: /* @__PURE__ */ r.jsx(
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
function NT({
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
  return /* @__PURE__ */ r.jsxs("details", { className: Cu, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Ou, children: [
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
      /* @__PURE__ */ r.jsx(jT, { advanced: c, setAdvanced: o })
    ] })
  ] });
}
function jT({
  advanced: a,
  setAdvanced: i
}) {
  const { data: c } = Un(
    "ltx:models",
    () => dt.listModels(),
    { revalidateOnFocus: !1 }
  ), o = a.component_placement ?? {}, d = o.transformer && o.transformer !== "auto" || o.vae && o.vae !== "auto" || o.text_encoder && o.text_encoder !== "auto", h = (v, p) => {
    const y = { ...o };
    p === "auto" ? delete y[v] : y[v] = p;
    const S = Object.keys(y).length === 0 || Object.values(y).every((T) => T === "auto" || T === void 0);
    i("component_placement", S ? void 0 : y);
  }, g = [
    o.transformer && o.transformer !== "auto" ? `T:${o.transformer}` : null,
    o.vae && o.vae !== "auto" ? `V:${o.vae}` : null,
    o.text_encoder && o.text_encoder !== "auto" ? `E:${o.text_encoder}` : null,
    a.quantization && a.quantization !== "none" ? `quant:${a.quantization}` : null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ r.jsxs("details", { className: Cu, style: { marginTop: 10 }, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Ou, children: [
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
          yo,
          {
            label: "Transformer",
            value: o.transformer ?? "auto",
            onChange: (v) => h("transformer", v)
          }
        ),
        /* @__PURE__ */ r.jsx(
          yo,
          {
            label: "VAE",
            value: o.vae ?? "auto",
            onChange: (v) => h("vae", v)
          }
        ),
        /* @__PURE__ */ r.jsx(
          yo,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
            className: He,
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
          /* @__PURE__ */ r.jsx("a", { href: Z1, children: "Model Foundry" }),
          " (search",
          " ",
          /* @__PURE__ */ r.jsx("code", { children: "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF" }),
          "), then reload."
        ] }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          /* @__PURE__ */ r.jsxs(
            "select",
            {
              id: "ltx-model-id",
              className: He,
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
            className: He,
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
function yo({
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
function ET({ plan: a }) {
  const i = a.vram_risk === "safe" ? eb : a.vram_risk === "moderate" ? tb : a.vram_risk === "risky" ? nb : lb;
  return /* @__PURE__ */ r.jsxs("div", { className: wi, style: { background: "transparent", padding: 0 }, children: [
    /* @__PURE__ */ r.jsx("h3", { className: Su, style: { fontSize: "15px" }, children: "Render plan" }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "Mode" }),
      /* @__PURE__ */ r.jsx("span", { className: Ll, children: a.mode })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "Segments" }),
      /* @__PURE__ */ r.jsx("span", { className: Ll, children: a.segment_count })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "Resolution" }),
      /* @__PURE__ */ r.jsxs("span", { className: Ll, children: [
        a.width,
        "×",
        a.height
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "FPS" }),
      /* @__PURE__ */ r.jsxs("span", { className: Ll, children: [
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
      /* @__PURE__ */ r.jsxs("span", { className: Ll, children: [
        a.requested_duration_seconds.toFixed(1),
        "s"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "VRAM budget" }),
      /* @__PURE__ */ r.jsxs("span", { className: Ll, children: [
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
      /* @__PURE__ */ r.jsx("span", { className: Ll, children: a.runtime_profile })
    ] }),
    a.warnings.length > 0 ? /* @__PURE__ */ r.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: a.warnings.map((c) => /* @__PURE__ */ r.jsxs("div", { className: Hi, children: [
      /* @__PURE__ */ r.jsx("strong", { children: c.code }),
      ": ",
      c.message
    ] }, c.code)) }) : null
  ] });
}
function TT({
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
      /* @__PURE__ */ r.jsx("p", { className: hb, children: "No render in progress yet. Configure the form on the left and press “Generate video”." })
    ] });
  const g = a.status === "completed" || a.status === "failed" || a.status === "cancelled", v = a.status !== "completed" && a.status !== "cancelled";
  return /* @__PURE__ */ r.jsxs("section", { className: wi, children: [
    /* @__PURE__ */ r.jsxs("h2", { className: Su, children: [
      "Render ",
      wT(a.id)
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
    /* @__PURE__ */ r.jsx(RT, { run: a }),
    a.error_code ? /* @__PURE__ */ r.jsxs("div", { className: Li, role: "alert", "aria-live": "polite", children: [
      /* @__PURE__ */ r.jsx("strong", { children: a.error_code }),
      ":",
      " ",
      a.error_message ?? "unknown error"
    ] }) : null,
    h ? /* @__PURE__ */ r.jsx("div", { className: Li, role: "alert", "aria-live": "polite", children: h }) : null,
    /* @__PURE__ */ r.jsx(
      MT,
      {
        segments: a.segments,
        onRetry: v ? o : null,
        retryingSegmentIndex: d
      }
    ),
    a.status === "completed" && a.final_artifact_id ? /* @__PURE__ */ r.jsx(zT, { artifactId: a.final_artifact_id }) : null,
    g ? null : /* @__PURE__ */ r.jsx("div", { className: Au, children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: P1,
        onClick: i,
        disabled: c,
        "aria-busy": c,
        children: c ? "Cancelling…" : "Cancel"
      }
    ) })
  ] });
}
function RT({ run: a }) {
  const i = AT(a), c = OT(a);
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
    /* @__PURE__ */ r.jsx("div", { className: rb, children: /* @__PURE__ */ r.jsx(
      "div",
      {
        className: ob,
        style: { width: `${Math.max(2, a.progress_percent)}%` }
      }
    ) })
  ] });
}
function MT({
  segments: a,
  onRetry: i,
  retryingSegmentIndex: c
}) {
  return /* @__PURE__ */ r.jsx("div", { className: ab, children: a.map((o) => {
    const d = c === o.index, h = i !== null && o.status === "failed";
    return /* @__PURE__ */ r.jsxs("div", { className: ib, children: [
      /* @__PURE__ */ r.jsx("span", { className: DT(o.status) }),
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
function AT(a) {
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
  return `~${CT(h)} remaining`;
}
function CT(a) {
  const i = Math.round(a / 1e3);
  if (i < 60)
    return `${i}s`;
  const c = Math.floor(i / 60), o = i % 60;
  if (c < 60)
    return o === 0 ? `${c}m` : `${c}m ${o}s`;
  const d = Math.floor(c / 60), h = c % 60;
  return `${d}h ${h}m`;
}
function OT(a) {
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
function DT(a) {
  switch (a) {
    case "queued":
      return Ng;
    case "rendering":
      return sb;
    case "completed":
      return ub;
    case "failed":
      return cb;
    default:
      return Ng;
  }
}
function zT({ artifactId: a }) {
  const i = vp(a);
  return /* @__PURE__ */ r.jsxs("div", { className: fb, children: [
    /* @__PURE__ */ r.jsx("video", { className: db, src: i, controls: !0, preload: "metadata" }),
    /* @__PURE__ */ r.jsx(
      "a",
      {
        className: mb,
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
function wT(a) {
  return a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a;
}
const Eu = "ltx23-video-app", UT = new URL("./ltx23-video.css", import.meta.url).href;
class Gv extends HTMLElement {
  root = null;
  shadow = null;
  connectedCallback() {
    this.shadow || (this.shadow = this.attachShadow({ mode: "open" }), this.injectStylesheet(this.shadow)), this.root = m1.createRoot(this.shadow), this.paint();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null;
  }
  injectStylesheet(i) {
    const c = document.createElement("link");
    c.rel = "stylesheet", c.href = UT, i.appendChild(c);
  }
  paint() {
    this.root && this.root.render(
      /* @__PURE__ */ r.jsx(j.StrictMode, { children: /* @__PURE__ */ r.jsx(gT, {}) })
    );
  }
}
customElements.get(Eu) || customElements.define(Eu, Gv);
function HT() {
  customElements.get(Eu) || customElements.define(Eu, Gv);
}
export {
  HT as register
};
//# sourceMappingURL=ltx23-video.js.map
