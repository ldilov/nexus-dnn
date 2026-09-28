function Y0(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Lr = { exports: {} }, Ni = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dh;
function k0() {
  if (Dh) return Ni;
  Dh = 1;
  var n = Symbol.for("react.transitional.element"), s = Symbol.for("react.fragment");
  function r(o, m, g) {
    var h = null;
    if (g !== void 0 && (h = "" + g), m.key !== void 0 && (h = "" + m.key), "key" in m) {
      g = {};
      for (var y in m)
        y !== "key" && (g[y] = m[y]);
    } else g = m;
    return m = g.ref, {
      $$typeof: n,
      type: o,
      key: h,
      ref: m !== void 0 ? m : null,
      props: g
    };
  }
  return Ni.Fragment = s, Ni.jsx = r, Ni.jsxs = r, Ni;
}
var zh;
function X0() {
  return zh || (zh = 1, Lr.exports = k0()), Lr.exports;
}
var c = X0(), Gr = { exports: {} }, se = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ch;
function $0() {
  if (Ch) return se;
  Ch = 1;
  var n = Symbol.for("react.transitional.element"), s = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), m = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), h = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), j = Symbol.for("react.lazy"), M = Symbol.for("react.activity"), x = Symbol.iterator;
  function D(_) {
    return _ === null || typeof _ != "object" ? null : (_ = x && _[x] || _["@@iterator"], typeof _ == "function" ? _ : null);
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
  }, k = Object.assign, Z = {};
  function K(_, w, G) {
    this.props = _, this.context = w, this.refs = Z, this.updater = G || B;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(_, w) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, _, w, "setState");
  }, K.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function q() {
  }
  q.prototype = K.prototype;
  function te(_, w, G) {
    this.props = _, this.context = w, this.refs = Z, this.updater = G || B;
  }
  var X = te.prototype = new q();
  X.constructor = te, k(X, K.prototype), X.isPureReactComponent = !0;
  var I = Array.isArray;
  function ae() {
  }
  var V = { H: null, A: null, T: null, S: null }, P = Object.prototype.hasOwnProperty;
  function L(_, w, G) {
    var $ = G.ref;
    return {
      $$typeof: n,
      type: _,
      key: w,
      ref: $ !== void 0 ? $ : null,
      props: G
    };
  }
  function fe(_, w) {
    return L(_.type, w, _.props);
  }
  function F(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === n;
  }
  function ne(_) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(G) {
      return w[G];
    });
  }
  var He = /\/+/g;
  function Te(_, w) {
    return typeof _ == "object" && _ !== null && _.key != null ? ne("" + _.key) : w.toString(36);
  }
  function Ke(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (typeof _.status == "string" ? _.then(ae, ae) : (_.status = "pending", _.then(
          function(w) {
            _.status === "pending" && (_.status = "fulfilled", _.value = w);
          },
          function(w) {
            _.status === "pending" && (_.status = "rejected", _.reason = w);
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
  function z(_, w, G, $, ie) {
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
            case n:
            case s:
              de = !0;
              break;
            case j:
              return de = _._init, z(
                de(_._payload),
                w,
                G,
                $,
                ie
              );
          }
      }
    if (de)
      return ie = ie(_), de = $ === "" ? "." + Te(_, 0) : $, I(ie) ? (G = "", de != null && (G = de.replace(He, "$&/") + "/"), z(ie, w, G, "", function(zl) {
        return zl;
      })) : ie != null && (F(ie) && (ie = fe(
        ie,
        G + (ie.key == null || _ && _.key === ie.key ? "" : ("" + ie.key).replace(
          He,
          "$&/"
        ) + "/") + de
      )), w.push(ie)), 1;
    de = 0;
    var Je = $ === "" ? "." : $ + ":";
    if (I(_))
      for (var $e = 0; $e < _.length; $e++)
        $ = _[$e], ce = Je + Te($, $e), de += z(
          $,
          w,
          G,
          ce,
          ie
        );
    else if ($e = D(_), typeof $e == "function")
      for (_ = $e.call(_), $e = 0; !($ = _.next()).done; )
        $ = $.value, ce = Je + Te($, $e++), de += z(
          $,
          w,
          G,
          ce,
          ie
        );
    else if (ce === "object") {
      if (typeof _.then == "function")
        return z(
          Ke(_),
          w,
          G,
          $,
          ie
        );
      throw w = String(_), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return de;
  }
  function Y(_, w, G) {
    if (_ == null) return _;
    var $ = [], ie = 0;
    return z(_, $, "", "", function(ce) {
      return w.call(G, ce, ie++);
    }), $;
  }
  function ee(_) {
    if (_._status === -1) {
      var w = _._result;
      w = w(), w.then(
        function(G) {
          (_._status === 0 || _._status === -1) && (_._status = 1, _._result = G);
        },
        function(G) {
          (_._status === 0 || _._status === -1) && (_._status = 2, _._result = G);
        }
      ), _._status === -1 && (_._status = 0, _._result = w);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var je = typeof reportError == "function" ? reportError : function(_) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof _ == "object" && _ !== null && typeof _.message == "string" ? String(_.message) : String(_),
        error: _
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", _);
      return;
    }
    console.error(_);
  }, be = {
    map: Y,
    forEach: function(_, w, G) {
      Y(
        _,
        function() {
          w.apply(this, arguments);
        },
        G
      );
    },
    count: function(_) {
      var w = 0;
      return Y(_, function() {
        w++;
      }), w;
    },
    toArray: function(_) {
      return Y(_, function(w) {
        return w;
      }) || [];
    },
    only: function(_) {
      if (!F(_))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return _;
    }
  };
  return se.Activity = M, se.Children = be, se.Component = K, se.Fragment = r, se.Profiler = m, se.PureComponent = te, se.StrictMode = o, se.Suspense = p, se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(_) {
      return V.H.useMemoCache(_);
    }
  }, se.cache = function(_) {
    return function() {
      return _.apply(null, arguments);
    };
  }, se.cacheSignal = function() {
    return null;
  }, se.cloneElement = function(_, w, G) {
    if (_ == null)
      throw Error(
        "The argument must be a React element, but you passed " + _ + "."
      );
    var $ = k({}, _.props), ie = _.key;
    if (w != null)
      for (ce in w.key !== void 0 && (ie = "" + w.key), w)
        !P.call(w, ce) || ce === "key" || ce === "__self" || ce === "__source" || ce === "ref" && w.ref === void 0 || ($[ce] = w[ce]);
    var ce = arguments.length - 2;
    if (ce === 1) $.children = G;
    else if (1 < ce) {
      for (var de = Array(ce), Je = 0; Je < ce; Je++)
        de[Je] = arguments[Je + 2];
      $.children = de;
    }
    return L(_.type, ie, $);
  }, se.createContext = function(_) {
    return _ = {
      $$typeof: h,
      _currentValue: _,
      _currentValue2: _,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, _.Provider = _, _.Consumer = {
      $$typeof: g,
      _context: _
    }, _;
  }, se.createElement = function(_, w, G) {
    var $, ie = {}, ce = null;
    if (w != null)
      for ($ in w.key !== void 0 && (ce = "" + w.key), w)
        P.call(w, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (ie[$] = w[$]);
    var de = arguments.length - 2;
    if (de === 1) ie.children = G;
    else if (1 < de) {
      for (var Je = Array(de), $e = 0; $e < de; $e++)
        Je[$e] = arguments[$e + 2];
      ie.children = Je;
    }
    if (_ && _.defaultProps)
      for ($ in de = _.defaultProps, de)
        ie[$] === void 0 && (ie[$] = de[$]);
    return L(_, ce, ie);
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(_) {
    return { $$typeof: y, render: _ };
  }, se.isValidElement = F, se.lazy = function(_) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: _ },
      _init: ee
    };
  }, se.memo = function(_, w) {
    return {
      $$typeof: v,
      type: _,
      compare: w === void 0 ? null : w
    };
  }, se.startTransition = function(_) {
    var w = V.T, G = {};
    V.T = G;
    try {
      var $ = _(), ie = V.S;
      ie !== null && ie(G, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(ae, je);
    } catch (ce) {
      je(ce);
    } finally {
      w !== null && G.types !== null && (w.types = G.types), V.T = w;
    }
  }, se.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, se.use = function(_) {
    return V.H.use(_);
  }, se.useActionState = function(_, w, G) {
    return V.H.useActionState(_, w, G);
  }, se.useCallback = function(_, w) {
    return V.H.useCallback(_, w);
  }, se.useContext = function(_) {
    return V.H.useContext(_);
  }, se.useDebugValue = function() {
  }, se.useDeferredValue = function(_, w) {
    return V.H.useDeferredValue(_, w);
  }, se.useEffect = function(_, w) {
    return V.H.useEffect(_, w);
  }, se.useEffectEvent = function(_) {
    return V.H.useEffectEvent(_);
  }, se.useId = function() {
    return V.H.useId();
  }, se.useImperativeHandle = function(_, w, G) {
    return V.H.useImperativeHandle(_, w, G);
  }, se.useInsertionEffect = function(_, w) {
    return V.H.useInsertionEffect(_, w);
  }, se.useLayoutEffect = function(_, w) {
    return V.H.useLayoutEffect(_, w);
  }, se.useMemo = function(_, w) {
    return V.H.useMemo(_, w);
  }, se.useOptimistic = function(_, w) {
    return V.H.useOptimistic(_, w);
  }, se.useReducer = function(_, w, G) {
    return V.H.useReducer(_, w, G);
  }, se.useRef = function(_) {
    return V.H.useRef(_);
  }, se.useState = function(_) {
    return V.H.useState(_);
  }, se.useSyncExternalStore = function(_, w, G) {
    return V.H.useSyncExternalStore(
      _,
      w,
      G
    );
  }, se.useTransition = function() {
    return V.H.useTransition();
  }, se.version = "19.2.6", se;
}
var Uh;
function ms() {
  return Uh || (Uh = 1, Gr.exports = $0()), Gr.exports;
}
var R = ms();
const po = /* @__PURE__ */ Y0(R);
var Yr = { exports: {} }, ji = {}, kr = { exports: {} }, Xr = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wh;
function V0() {
  return wh || (wh = 1, (function(n) {
    function s(z, Y) {
      var ee = z.length;
      z.push(Y);
      e: for (; 0 < ee; ) {
        var je = ee - 1 >>> 1, be = z[je];
        if (0 < m(be, Y))
          z[je] = Y, z[ee] = be, ee = je;
        else break e;
      }
    }
    function r(z) {
      return z.length === 0 ? null : z[0];
    }
    function o(z) {
      if (z.length === 0) return null;
      var Y = z[0], ee = z.pop();
      if (ee !== Y) {
        z[0] = ee;
        e: for (var je = 0, be = z.length, _ = be >>> 1; je < _; ) {
          var w = 2 * (je + 1) - 1, G = z[w], $ = w + 1, ie = z[$];
          if (0 > m(G, ee))
            $ < be && 0 > m(ie, G) ? (z[je] = ie, z[$] = ee, je = $) : (z[je] = G, z[w] = ee, je = w);
          else if ($ < be && 0 > m(ie, ee))
            z[je] = ie, z[$] = ee, je = $;
          else break e;
        }
      }
      return Y;
    }
    function m(z, Y) {
      var ee = z.sortIndex - Y.sortIndex;
      return ee !== 0 ? ee : z.id - Y.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      n.unstable_now = function() {
        return g.now();
      };
    } else {
      var h = Date, y = h.now();
      n.unstable_now = function() {
        return h.now() - y;
      };
    }
    var p = [], v = [], j = 1, M = null, x = 3, D = !1, B = !1, k = !1, Z = !1, K = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, te = typeof setImmediate < "u" ? setImmediate : null;
    function X(z) {
      for (var Y = r(v); Y !== null; ) {
        if (Y.callback === null) o(v);
        else if (Y.startTime <= z)
          o(v), Y.sortIndex = Y.expirationTime, s(p, Y);
        else break;
        Y = r(v);
      }
    }
    function I(z) {
      if (k = !1, X(z), !B)
        if (r(p) !== null)
          B = !0, ae || (ae = !0, ne());
        else {
          var Y = r(v);
          Y !== null && Ke(I, Y.startTime - z);
        }
    }
    var ae = !1, V = -1, P = 5, L = -1;
    function fe() {
      return Z ? !0 : !(n.unstable_now() - L < P);
    }
    function F() {
      if (Z = !1, ae) {
        var z = n.unstable_now();
        L = z;
        var Y = !0;
        try {
          e: {
            B = !1, k && (k = !1, q(V), V = -1), D = !0;
            var ee = x;
            try {
              t: {
                for (X(z), M = r(p); M !== null && !(M.expirationTime > z && fe()); ) {
                  var je = M.callback;
                  if (typeof je == "function") {
                    M.callback = null, x = M.priorityLevel;
                    var be = je(
                      M.expirationTime <= z
                    );
                    if (z = n.unstable_now(), typeof be == "function") {
                      M.callback = be, X(z), Y = !0;
                      break t;
                    }
                    M === r(p) && o(p), X(z);
                  } else o(p);
                  M = r(p);
                }
                if (M !== null) Y = !0;
                else {
                  var _ = r(v);
                  _ !== null && Ke(
                    I,
                    _.startTime - z
                  ), Y = !1;
                }
              }
              break e;
            } finally {
              M = null, x = ee, D = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? ne() : ae = !1;
        }
      }
    }
    var ne;
    if (typeof te == "function")
      ne = function() {
        te(F);
      };
    else if (typeof MessageChannel < "u") {
      var He = new MessageChannel(), Te = He.port2;
      He.port1.onmessage = F, ne = function() {
        Te.postMessage(null);
      };
    } else
      ne = function() {
        K(F, 0);
      };
    function Ke(z, Y) {
      V = K(function() {
        z(n.unstable_now());
      }, Y);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, n.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : P = 0 < z ? Math.floor(1e3 / z) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, n.unstable_next = function(z) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = x;
      }
      var ee = x;
      x = Y;
      try {
        return z();
      } finally {
        x = ee;
      }
    }, n.unstable_requestPaint = function() {
      Z = !0;
    }, n.unstable_runWithPriority = function(z, Y) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var ee = x;
      x = z;
      try {
        return Y();
      } finally {
        x = ee;
      }
    }, n.unstable_scheduleCallback = function(z, Y, ee) {
      var je = n.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? je + ee : je) : ee = je, z) {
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
      return be = ee + be, z = {
        id: j++,
        callback: Y,
        priorityLevel: z,
        startTime: ee,
        expirationTime: be,
        sortIndex: -1
      }, ee > je ? (z.sortIndex = ee, s(v, z), r(p) === null && z === r(v) && (k ? (q(V), V = -1) : k = !0, Ke(I, ee - je))) : (z.sortIndex = be, s(p, z), B || D || (B = !0, ae || (ae = !0, ne()))), z;
    }, n.unstable_shouldYield = fe, n.unstable_wrapCallback = function(z) {
      var Y = x;
      return function() {
        var ee = x;
        x = Y;
        try {
          return z.apply(this, arguments);
        } finally {
          x = ee;
        }
      };
    };
  })(Xr)), Xr;
}
var Hh;
function Q0() {
  return Hh || (Hh = 1, kr.exports = V0()), kr.exports;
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
var Bh;
function Z0() {
  if (Bh) return mt;
  Bh = 1;
  var n = ms();
  function s(p) {
    var v = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        v += "&args[]=" + encodeURIComponent(arguments[j]);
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
  function g(p, v, j) {
    var M = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: m,
      key: M == null ? null : "" + M,
      children: p,
      containerInfo: v,
      implementation: j
    };
  }
  var h = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(p, v) {
    if (p === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return mt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, mt.createPortal = function(p, v) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(s(299));
    return g(p, v, null, j);
  }, mt.flushSync = function(p) {
    var v = h.T, j = o.p;
    try {
      if (h.T = null, o.p = 2, p) return p();
    } finally {
      h.T = v, o.p = j, o.d.f();
    }
  }, mt.preconnect = function(p, v) {
    typeof p == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, o.d.C(p, v));
  }, mt.prefetchDNS = function(p) {
    typeof p == "string" && o.d.D(p);
  }, mt.preinit = function(p, v) {
    if (typeof p == "string" && v && typeof v.as == "string") {
      var j = v.as, M = y(j, v.crossOrigin), x = typeof v.integrity == "string" ? v.integrity : void 0, D = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      j === "style" ? o.d.S(
        p,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: M,
          integrity: x,
          fetchPriority: D
        }
      ) : j === "script" && o.d.X(p, {
        crossOrigin: M,
        integrity: x,
        fetchPriority: D,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, mt.preinitModule = function(p, v) {
    if (typeof p == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var j = y(
            v.as,
            v.crossOrigin
          );
          o.d.M(p, {
            crossOrigin: j,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0
          });
        }
      } else v == null && o.d.M(p);
  }, mt.preload = function(p, v) {
    if (typeof p == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var j = v.as, M = y(j, v.crossOrigin);
      o.d.L(p, j, {
        crossOrigin: M,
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
        var j = y(v.as, v.crossOrigin);
        o.d.m(p, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: j,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0
        });
      } else o.d.m(p);
  }, mt.requestFormReset = function(p) {
    o.d.r(p);
  }, mt.unstable_batchedUpdates = function(p, v) {
    return p(v);
  }, mt.useFormState = function(p, v, j) {
    return h.H.useFormState(p, v, j);
  }, mt.useFormStatus = function() {
    return h.H.useHostTransitionStatus();
  }, mt.version = "19.2.6", mt;
}
var qh;
function K0() {
  if (qh) return $r.exports;
  qh = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (s) {
        console.error(s);
      }
  }
  return n(), $r.exports = Z0(), $r.exports;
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
var Lh;
function J0() {
  if (Lh) return ji;
  Lh = 1;
  var n = Q0(), s = ms(), r = K0();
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
    for (var l = e, a = t; ; ) {
      var i = l.return;
      if (i === null) break;
      var u = i.alternate;
      if (u === null) {
        if (a = i.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (i.child === u.child) {
        for (u = i.child; u; ) {
          if (u === l) return p(i), e;
          if (u === a) return p(i), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = i, a = u;
      else {
        for (var f = !1, d = i.child; d; ) {
          if (d === l) {
            f = !0, l = i, a = u;
            break;
          }
          if (d === a) {
            f = !0, a = i, l = u;
            break;
          }
          d = d.sibling;
        }
        if (!f) {
          for (d = u.child; d; ) {
            if (d === l) {
              f = !0, l = u, a = i;
              break;
            }
            if (d === a) {
              f = !0, a = u, l = i;
              break;
            }
            d = d.sibling;
          }
          if (!f) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? e : t;
  }
  function j(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = j(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var M = Object.assign, x = Symbol.for("react.element"), D = Symbol.for("react.transitional.element"), B = Symbol.for("react.portal"), k = Symbol.for("react.fragment"), Z = Symbol.for("react.strict_mode"), K = Symbol.for("react.profiler"), q = Symbol.for("react.consumer"), te = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), ae = Symbol.for("react.suspense_list"), V = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), L = Symbol.for("react.activity"), fe = Symbol.for("react.memo_cache_sentinel"), F = Symbol.iterator;
  function ne(e) {
    return e === null || typeof e != "object" ? null : (e = F && e[F] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var He = Symbol.for("react.client.reference");
  function Te(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === He ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case k:
        return "Fragment";
      case K:
        return "Profiler";
      case Z:
        return "StrictMode";
      case I:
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
  var Ke = Array.isArray, z = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, je = [], be = -1;
  function _(e) {
    return { current: e };
  }
  function w(e) {
    0 > be || (e.current = je[be], je[be] = null, be--);
  }
  function G(e, t) {
    be++, je[be] = e.current, e.current = t;
  }
  var $ = _(null), ie = _(null), ce = _(null), de = _(null);
  function Je(e, t) {
    switch (G(ce, t), G(ie, e), G($, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? eh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = eh(t), e = th(t, e);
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
    var t = $.current, l = th(t, e.type);
    t !== l && (G(ie, e), G($, l));
  }
  function oa(e) {
    ie.current === e && (w($), w(ie)), de.current === e && (w(de), bi._currentValue = ee);
  }
  var Mn, wi;
  function Rt(e) {
    if (Mn === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Mn = t && t[1] || "", wi = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Mn + e + wi;
  }
  var qa = !1;
  function Hi(e, t) {
    if (!e || qa) return "";
    qa = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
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
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), f = u[0], d = u[1];
      if (f && d) {
        var b = f.split(`
`), T = d.split(`
`);
        for (i = a = 0; a < b.length && !b[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < T.length && !T[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === b.length || i === T.length)
          for (a = b.length - 1, i = T.length - 1; 1 <= a && 0 <= i && b[a] !== T[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (b[a] !== T[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || b[a] !== T[i]) {
                  var C = `
` + b[a].replace(" at new ", " at ");
                  return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      qa = !1, Error.prepareStackTrace = l;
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
        return Hi(e.type, !1);
      case 11:
        return Hi(e.type.render, !1);
      case 1:
        return Hi(e.type, !0);
      case 31:
        return Rt("Activity");
      default:
        return "";
    }
  }
  function ke(e) {
    try {
      var t = "", l = null;
      do
        t += Me(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Be = Object.prototype.hasOwnProperty, qe = n.unstable_scheduleCallback, vt = n.unstable_cancelCallback, pt = n.unstable_shouldYield, Fe = n.unstable_requestPaint, Le = n.unstable_now, fa = n.unstable_getCurrentPriorityLevel, Cl = n.unstable_ImmediatePriority, On = n.unstable_UserBlockingPriority, da = n.unstable_NormalPriority, yt = n.unstable_LowPriority, Bt = n.unstable_IdlePriority, Dn = n.log, Ts = n.unstable_setDisableYieldValue, sl = null, At = null;
  function Ul(e) {
    if (typeof Dn == "function" && Ts(e), At && typeof At.setStrictMode == "function")
      try {
        At.setStrictMode(sl, e);
      } catch {
      }
  }
  var Mt = Math.clz32 ? Math.clz32 : Rv, Ev = Math.log, Tv = Math.LN2;
  function Rv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ev(e) / Tv | 0) | 0;
  }
  var Bi = 256, qi = 262144, Li = 4194304;
  function ma(e) {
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
  function Gi(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var i = 0, u = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var d = a & 134217727;
    return d !== 0 ? (a = d & ~u, a !== 0 ? i = ma(a) : (f &= d, f !== 0 ? i = ma(f) : l || (l = d & ~e, l !== 0 && (i = ma(l))))) : (d = a & ~u, d !== 0 ? i = ma(d) : f !== 0 ? i = ma(f) : l || (l = a & ~e, l !== 0 && (i = ma(l)))), i === 0 ? 0 : t !== 0 && t !== i && (t & u) === 0 && (u = i & -i, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : i;
  }
  function zn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Av(e, t) {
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
  function Uo() {
    var e = Li;
    return Li <<= 1, (Li & 62914560) === 0 && (Li = 4194304), e;
  }
  function Rs(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Cn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Mv(e, t, l, a, i, u) {
    var f = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var d = e.entanglements, b = e.expirationTimes, T = e.hiddenUpdates;
    for (l = f & ~l; 0 < l; ) {
      var C = 31 - Mt(l), H = 1 << C;
      d[C] = 0, b[C] = -1;
      var A = T[C];
      if (A !== null)
        for (T[C] = null, C = 0; C < A.length; C++) {
          var O = A[C];
          O !== null && (O.lane &= -536870913);
        }
      l &= ~H;
    }
    a !== 0 && wo(e, a, 0), u !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(f & ~t));
  }
  function wo(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Mt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function Ho(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - Mt(l), i = 1 << a;
      i & t | e[a] & t && (e[a] |= t), l &= ~i;
    }
  }
  function Bo(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : As(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function As(e) {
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
  function Ms(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function qo() {
    var e = Y.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : jh(e.type));
  }
  function Lo(e, t) {
    var l = Y.p;
    try {
      return Y.p = e, t();
    } finally {
      Y.p = l;
    }
  }
  var wl = Math.random().toString(36).slice(2), st = "__reactFiber$" + wl, bt = "__reactProps$" + wl, La = "__reactContainer$" + wl, Os = "__reactEvents$" + wl, Ov = "__reactListeners$" + wl, Dv = "__reactHandles$" + wl, Go = "__reactResources$" + wl, Un = "__reactMarker$" + wl;
  function Ds(e) {
    delete e[st], delete e[bt], delete e[Os], delete e[Ov], delete e[Dv];
  }
  function Ga(e) {
    var t = e[st];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[La] || l[st]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = ch(e); e !== null; ) {
            if (l = e[st]) return l;
            e = ch(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Ya(e) {
    if (e = e[st] || e[La]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function wn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ka(e) {
    var t = e[Go];
    return t || (t = e[Go] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function it(e) {
    e[Un] = !0;
  }
  var Yo = /* @__PURE__ */ new Set(), ko = {};
  function ha(e, t) {
    Xa(e, t), Xa(e + "Capture", t);
  }
  function Xa(e, t) {
    for (ko[e] = t, e = 0; e < t.length; e++)
      Yo.add(t[e]);
  }
  var zv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Xo = {}, $o = {};
  function Cv(e) {
    return Be.call($o, e) ? !0 : Be.call(Xo, e) ? !1 : zv.test(e) ? $o[e] = !0 : (Xo[e] = !0, !1);
  }
  function Yi(e, t, l) {
    if (Cv(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + l);
      }
  }
  function ki(e, t, l) {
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
  function cl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, "" + a);
    }
  }
  function qt(e) {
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
  function Vo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Uv(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(f) {
          l = "" + f, u.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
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
  function zs(e) {
    if (!e._valueTracker) {
      var t = Vo(e) ? "checked" : "value";
      e._valueTracker = Uv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Qo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = Vo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  function Xi(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var wv = /[\n"\\]/g;
  function Lt(e) {
    return e.replace(
      wv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Cs(e, t, l, a, i, u, f, d) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + qt(t)) : e.value !== "" + qt(t) && (e.value = "" + qt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? Us(e, f, qt(t)) : l != null ? Us(e, f, qt(l)) : a != null && e.removeAttribute("value"), i == null && u != null && (e.defaultChecked = !!u), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.name = "" + qt(d) : e.removeAttribute("name");
  }
  function Zo(e, t, l, a, i, u, f, d) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        zs(e);
        return;
      }
      l = l != null ? "" + qt(l) : "", t = t != null ? "" + qt(t) : l, d || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = d ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), zs(e);
  }
  function Us(e, t, l) {
    t === "number" && Xi(e.ownerDocument) === e || e.defaultValue === "" + l || (e.defaultValue = "" + l);
  }
  function $a(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < l.length; i++)
        t["$" + l[i]] = !0;
      for (l = 0; l < e.length; l++)
        i = t.hasOwnProperty("$" + e[l].value), e[l].selected !== i && (e[l].selected = i), i && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + qt(l), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === l) {
          e[i].selected = !0, a && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ko(e, t, l) {
    if (t != null && (t = "" + qt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + qt(l) : "";
  }
  function Jo(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (Ke(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = qt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), zs(e);
  }
  function Va(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Hv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Fo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Hv.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Wo(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "");
      for (var i in t)
        a = t[i], t.hasOwnProperty(i) && l[i] !== a && Fo(e, i, a);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Fo(e, u, t[u]);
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
  var Bv = /* @__PURE__ */ new Map([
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
  ]), qv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function $i(e) {
    return qv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function rl() {
  }
  var Hs = null;
  function Bs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Qa = null, Za = null;
  function Io(e) {
    var t = Ya(e);
    if (t && (e = t.stateNode)) {
      var l = e[bt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Cs(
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
              'input[name="' + Lt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var i = a[bt] || null;
                if (!i) throw Error(o(90));
                Cs(
                  a,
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
              a = l[t], a.form === e.form && Qo(a);
          }
          break e;
        case "textarea":
          Ko(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && $a(e, !!l.multiple, t, !1);
      }
    }
  }
  var qs = !1;
  function Po(e, t, l) {
    if (qs) return e(t, l);
    qs = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (qs = !1, (Qa !== null || Za !== null) && (Du(), Qa && (t = Qa, e = Za, Za = Qa = null, Io(t), e)))
        for (t = 0; t < e.length; t++) Io(e[t]);
    }
  }
  function Hn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[bt] || null;
    if (a === null) return null;
    l = a[t];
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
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
  var ol = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ls = !1;
  if (ol)
    try {
      var Bn = {};
      Object.defineProperty(Bn, "passive", {
        get: function() {
          Ls = !0;
        }
      }), window.addEventListener("test", Bn, Bn), window.removeEventListener("test", Bn, Bn);
    } catch {
      Ls = !1;
    }
  var Hl = null, Gs = null, Vi = null;
  function ef() {
    if (Vi) return Vi;
    var e, t = Gs, l = t.length, a, i = "value" in Hl ? Hl.value : Hl.textContent, u = i.length;
    for (e = 0; e < l && t[e] === i[e]; e++) ;
    var f = l - e;
    for (a = 1; a <= f && t[l - a] === i[u - a]; a++) ;
    return Vi = i.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Qi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Zi() {
    return !0;
  }
  function tf() {
    return !1;
  }
  function St(e) {
    function t(l, a, i, u, f) {
      this._reactName = l, this._targetInst = i, this.type = a, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var d in e)
        e.hasOwnProperty(d) && (l = e[d], this[d] = l ? l(u) : u[d]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Zi : tf, this.isPropagationStopped = tf, this;
    }
    return M(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Zi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Zi);
      },
      persist: function() {
      },
      isPersistent: Zi
    }), t;
  }
  var ga = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ki = St(ga), qn = M({}, ga, { view: 0, detail: 0 }), Lv = St(qn), Ys, ks, Ln, Ji = M({}, qn, {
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
      return "movementX" in e ? e.movementX : (e !== Ln && (Ln && e.type === "mousemove" ? (Ys = e.screenX - Ln.screenX, ks = e.screenY - Ln.screenY) : ks = Ys = 0, Ln = e), Ys);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ks;
    }
  }), lf = St(Ji), Gv = M({}, Ji, { dataTransfer: 0 }), Yv = St(Gv), kv = M({}, qn, { relatedTarget: 0 }), Xs = St(kv), Xv = M({}, ga, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $v = St(Xv), Vv = M({}, ga, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Qv = St(Vv), Zv = M({}, ga, { data: 0 }), af = St(Zv), Kv = {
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
  }, Jv = {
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
  }, Fv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Wv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Fv[e]) ? !!t[e] : !1;
  }
  function $s() {
    return Wv;
  }
  var Iv = M({}, qn, {
    key: function(e) {
      if (e.key) {
        var t = Kv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Qi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Jv[e.keyCode] || "Unidentified" : "";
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
      return e.type === "keypress" ? Qi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Qi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Pv = St(Iv), ep = M({}, Ji, {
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
  }), nf = St(ep), tp = M({}, qn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: $s
  }), lp = St(tp), ap = M({}, ga, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), np = St(ap), ip = M({}, Ji, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), up = St(ip), sp = M({}, ga, {
    newState: 0,
    oldState: 0
  }), cp = St(sp), rp = [9, 13, 27, 32], Vs = ol && "CompositionEvent" in window, Gn = null;
  ol && "documentMode" in document && (Gn = document.documentMode);
  var op = ol && "TextEvent" in window && !Gn, uf = ol && (!Vs || Gn && 8 < Gn && 11 >= Gn), sf = " ", cf = !1;
  function rf(e, t) {
    switch (e) {
      case "keyup":
        return rp.indexOf(t.keyCode) !== -1;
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
  function of(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ka = !1;
  function fp(e, t) {
    switch (e) {
      case "compositionend":
        return of(t);
      case "keypress":
        return t.which !== 32 ? null : (cf = !0, sf);
      case "textInput":
        return e = t.data, e === sf && cf ? null : e;
      default:
        return null;
    }
  }
  function dp(e, t) {
    if (Ka)
      return e === "compositionend" || !Vs && rf(e, t) ? (e = ef(), Vi = Gs = Hl = null, Ka = !1, e) : null;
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
        return uf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var mp = {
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
  function ff(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!mp[e.type] : t === "textarea";
  }
  function df(e, t, l, a) {
    Qa ? Za ? Za.push(a) : Za = [a] : Qa = a, t = qu(t, "onChange"), 0 < t.length && (l = new Ki(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var Yn = null, kn = null;
  function hp(e) {
    Km(e, 0);
  }
  function Fi(e) {
    var t = wn(e);
    if (Qo(t)) return e;
  }
  function mf(e, t) {
    if (e === "change") return t;
  }
  var hf = !1;
  if (ol) {
    var Qs;
    if (ol) {
      var Zs = "oninput" in document;
      if (!Zs) {
        var gf = document.createElement("div");
        gf.setAttribute("oninput", "return;"), Zs = typeof gf.oninput == "function";
      }
      Qs = Zs;
    } else Qs = !1;
    hf = Qs && (!document.documentMode || 9 < document.documentMode);
  }
  function vf() {
    Yn && (Yn.detachEvent("onpropertychange", pf), kn = Yn = null);
  }
  function pf(e) {
    if (e.propertyName === "value" && Fi(kn)) {
      var t = [];
      df(
        t,
        kn,
        e,
        Bs(e)
      ), Po(hp, t);
    }
  }
  function gp(e, t, l) {
    e === "focusin" ? (vf(), Yn = t, kn = l, Yn.attachEvent("onpropertychange", pf)) : e === "focusout" && vf();
  }
  function vp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Fi(kn);
  }
  function pp(e, t) {
    if (e === "click") return Fi(t);
  }
  function yp(e, t) {
    if (e === "input" || e === "change")
      return Fi(t);
  }
  function bp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ot = typeof Object.is == "function" ? Object.is : bp;
  function Xn(e, t) {
    if (Ot(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var i = l[a];
      if (!Be.call(t, i) || !Ot(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function yf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function bf(e, t) {
    var l = yf(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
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
      l = yf(l);
    }
  }
  function Sf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Sf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function _f(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Xi(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Xi(e.document);
    }
    return t;
  }
  function Ks(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Sp = ol && "documentMode" in document && 11 >= document.documentMode, Ja = null, Js = null, $n = null, Fs = !1;
  function xf(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Fs || Ja == null || Ja !== Xi(a) || (a = Ja, "selectionStart" in a && Ks(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), $n && Xn($n, a) || ($n = a, a = qu(Js, "onSelect"), 0 < a.length && (t = new Ki(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Ja)));
  }
  function va(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Fa = {
    animationend: va("Animation", "AnimationEnd"),
    animationiteration: va("Animation", "AnimationIteration"),
    animationstart: va("Animation", "AnimationStart"),
    transitionrun: va("Transition", "TransitionRun"),
    transitionstart: va("Transition", "TransitionStart"),
    transitioncancel: va("Transition", "TransitionCancel"),
    transitionend: va("Transition", "TransitionEnd")
  }, Ws = {}, Nf = {};
  ol && (Nf = document.createElement("div").style, "AnimationEvent" in window || (delete Fa.animationend.animation, delete Fa.animationiteration.animation, delete Fa.animationstart.animation), "TransitionEvent" in window || delete Fa.transitionend.transition);
  function pa(e) {
    if (Ws[e]) return Ws[e];
    if (!Fa[e]) return e;
    var t = Fa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Nf)
        return Ws[e] = t[l];
    return e;
  }
  var jf = pa("animationend"), Ef = pa("animationiteration"), Tf = pa("animationstart"), _p = pa("transitionrun"), xp = pa("transitionstart"), Np = pa("transitioncancel"), Rf = pa("transitionend"), Af = /* @__PURE__ */ new Map(), Is = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Is.push("scrollEnd");
  function Kt(e, t) {
    Af.set(e, t), ha(t, [e]);
  }
  var Wi = typeof reportError == "function" ? reportError : function(e) {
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
  }, Gt = [], Wa = 0, Ps = 0;
  function Ii() {
    for (var e = Wa, t = Ps = Wa = 0; t < e; ) {
      var l = Gt[t];
      Gt[t++] = null;
      var a = Gt[t];
      Gt[t++] = null;
      var i = Gt[t];
      Gt[t++] = null;
      var u = Gt[t];
      if (Gt[t++] = null, a !== null && i !== null) {
        var f = a.pending;
        f === null ? i.next = i : (i.next = f.next, f.next = i), a.pending = i;
      }
      u !== 0 && Mf(l, i, u);
    }
  }
  function Pi(e, t, l, a) {
    Gt[Wa++] = e, Gt[Wa++] = t, Gt[Wa++] = l, Gt[Wa++] = a, Ps |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function ec(e, t, l, a) {
    return Pi(e, t, l, a), eu(e);
  }
  function ya(e, t) {
    return Pi(e, null, null, t), eu(e);
  }
  function Mf(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var i = !1, u = e.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (i = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, i && t !== null && (i = 31 - Mt(l), e = u.hiddenUpdates, a = e[i], a === null ? e[i] = [t] : a.push(t), t.lane = l | 536870912), u) : null;
  }
  function eu(e) {
    if (50 < di)
      throw di = 0, rr = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ia = {};
  function jp(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Dt(e, t, l, a) {
    return new jp(e, t, l, a);
  }
  function tc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function fl(e, t) {
    var l = e.alternate;
    return l === null ? (l = Dt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 65011712, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function Of(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function tu(e, t, l, a, i, u) {
    var f = 0;
    if (a = e, typeof e == "function") tc(e) && (f = 1);
    else if (typeof e == "string")
      f = M0(
        e,
        l,
        $.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case L:
          return e = Dt(31, l, t, i), e.elementType = L, e.lanes = u, e;
        case k:
          return ba(l.children, i, u, t);
        case Z:
          f = 8, i |= 24;
          break;
        case K:
          return e = Dt(12, l, t, i | 2), e.elementType = K, e.lanes = u, e;
        case I:
          return e = Dt(13, l, t, i), e.elementType = I, e.lanes = u, e;
        case ae:
          return e = Dt(19, l, t, i), e.elementType = ae, e.lanes = u, e;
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
              case P:
                f = 16, a = null;
                break e;
            }
          f = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Dt(f, l, t, i), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function ba(e, t, l, a) {
    return e = Dt(7, e, a, t), e.lanes = l, e;
  }
  function lc(e, t, l) {
    return e = Dt(6, e, null, t), e.lanes = l, e;
  }
  function Df(e) {
    var t = Dt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ac(e, t, l) {
    return t = Dt(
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
  var zf = /* @__PURE__ */ new WeakMap();
  function Yt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = zf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: ke(t)
      }, zf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ke(t)
    };
  }
  var Pa = [], en = 0, lu = null, Vn = 0, kt = [], Xt = 0, Bl = null, el = 1, tl = "";
  function dl(e, t) {
    Pa[en++] = Vn, Pa[en++] = lu, lu = e, Vn = t;
  }
  function Cf(e, t, l) {
    kt[Xt++] = el, kt[Xt++] = tl, kt[Xt++] = Bl, Bl = e;
    var a = el;
    e = tl;
    var i = 32 - Mt(a) - 1;
    a &= ~(1 << i), l += 1;
    var u = 32 - Mt(t) + i;
    if (30 < u) {
      var f = i - i % 5;
      u = (a & (1 << f) - 1).toString(32), a >>= f, i -= f, el = 1 << 32 - Mt(t) + i | l << i | a, tl = u + e;
    } else
      el = 1 << u | l << i | a, tl = e;
  }
  function nc(e) {
    e.return !== null && (dl(e, 1), Cf(e, 1, 0));
  }
  function ic(e) {
    for (; e === lu; )
      lu = Pa[--en], Pa[en] = null, Vn = Pa[--en], Pa[en] = null;
    for (; e === Bl; )
      Bl = kt[--Xt], kt[Xt] = null, tl = kt[--Xt], kt[Xt] = null, el = kt[--Xt], kt[Xt] = null;
  }
  function Uf(e, t) {
    kt[Xt++] = el, kt[Xt++] = tl, kt[Xt++] = Bl, el = t.id, tl = t.overflow, Bl = e;
  }
  var ct = null, Ge = null, ye = !1, ql = null, $t = !1, uc = Error(o(519));
  function Ll(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Qn(Yt(t, e)), uc;
  }
  function wf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[st] = e, t[bt] = a, l) {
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
        for (l = 0; l < hi.length; l++)
          he(hi[l], t);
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
        he("invalid", t), Zo(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        he("invalid", t);
        break;
      case "textarea":
        he("invalid", t), Jo(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Im(t.textContent, l) ? (a.popover != null && (he("beforetoggle", t), he("toggle", t)), a.onScroll != null && he("scroll", t), a.onScrollEnd != null && he("scrollend", t), a.onClick != null && (t.onclick = rl), t = !0) : t = !1, t || Ll(e, !0);
  }
  function Hf(e) {
    for (ct = e.return; ct; )
      switch (ct.tag) {
        case 5:
        case 31:
        case 13:
          $t = !1;
          return;
        case 27:
        case 3:
          $t = !0;
          return;
        default:
          ct = ct.return;
      }
  }
  function tn(e) {
    if (e !== ct) return !1;
    if (!ye) return Hf(e), ye = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || jr(e.type, e.memoizedProps)), l = !l), l && Ge && Ll(e), Hf(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = sh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = sh(e);
    } else
      t === 27 ? (t = Ge, Pl(e.type) ? (e = Mr, Mr = null, Ge = e) : Ge = t) : Ge = ct ? Qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Sa() {
    Ge = ct = null, ye = !1;
  }
  function sc() {
    var e = ql;
    return e !== null && (jt === null ? jt = e : jt.push.apply(
      jt,
      e
    ), ql = null), e;
  }
  function Qn(e) {
    ql === null ? ql = [e] : ql.push(e);
  }
  var cc = _(null), _a = null, ml = null;
  function Gl(e, t, l) {
    G(cc, t._currentValue), t._currentValue = l;
  }
  function hl(e) {
    e._currentValue = cc.current, w(cc);
  }
  function rc(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function oc(e, t, l, a) {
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
              ), a || (f = null);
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
  function ln(e, t, l, a) {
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
        f.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(bi) : e = [bi]);
      }
      i = i.return;
    }
    e !== null && oc(
      t,
      e,
      l,
      a
    ), t.flags |= 262144;
  }
  function au(e) {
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
  function xa(e) {
    _a = e, ml = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function rt(e) {
    return Bf(_a, e);
  }
  function nu(e, t) {
    return _a === null && xa(e), Bf(e, t);
  }
  function Bf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, ml === null) {
      if (e === null) throw Error(o(308));
      ml = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ml = ml.next = t;
    return l;
  }
  var Ep = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, Tp = n.unstable_scheduleCallback, Rp = n.unstable_NormalPriority, et = {
    $$typeof: te,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function fc() {
    return {
      controller: new Ep(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Zn(e) {
    e.refCount--, e.refCount === 0 && Tp(Rp, function() {
      e.controller.abort();
    });
  }
  var Kn = null, dc = 0, an = 0, nn = null;
  function Ap(e, t) {
    if (Kn === null) {
      var l = Kn = [];
      dc = 0, an = gr(), nn = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return dc++, t.then(qf, qf), t;
  }
  function qf() {
    if (--dc === 0 && Kn !== null) {
      nn !== null && (nn.status = "fulfilled");
      var e = Kn;
      Kn = null, an = 0, nn = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Mp(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        l.push(i);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var i = 0; i < l.length; i++) (0, l[i])(t);
      },
      function(i) {
        for (a.status = "rejected", a.reason = i, i = 0; i < l.length; i++)
          (0, l[i])(void 0);
      }
    ), a;
  }
  var Lf = z.S;
  z.S = function(e, t) {
    xm = Le(), typeof t == "object" && t !== null && typeof t.then == "function" && Ap(e, t), Lf !== null && Lf(e, t);
  };
  var Na = _(null);
  function mc() {
    var e = Na.current;
    return e !== null ? e : Ue.pooledCache;
  }
  function iu(e, t) {
    t === null ? G(Na, Na.current) : G(Na, t.pool);
  }
  function Gf() {
    var e = mc();
    return e === null ? null : { parent: et._currentValue, pool: e };
  }
  var un = Error(o(460)), hc = Error(o(474)), uu = Error(o(542)), su = { then: function() {
  } };
  function Yf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function kf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(rl, rl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, $f(e), e;
      default:
        if (typeof t.status == "string") t.then(rl, rl);
        else {
          if (e = Ue, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, $f(e), e;
        }
        throw Ea = t, un;
    }
  }
  function ja(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ea = l, un) : l;
    }
  }
  var Ea = null;
  function Xf() {
    if (Ea === null) throw Error(o(459));
    var e = Ea;
    return Ea = null, e;
  }
  function $f(e) {
    if (e === un || e === uu)
      throw Error(o(483));
  }
  var sn = null, Jn = 0;
  function cu(e) {
    var t = Jn;
    return Jn += 1, sn === null && (sn = []), kf(sn, e, t);
  }
  function Fn(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function ru(e, t) {
    throw t.$$typeof === x ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Vf(e) {
    function t(N, S) {
      if (e) {
        var E = N.deletions;
        E === null ? (N.deletions = [S], N.flags |= 16) : E.push(S);
      }
    }
    function l(N, S) {
      if (!e) return null;
      for (; S !== null; )
        t(N, S), S = S.sibling;
      return null;
    }
    function a(N) {
      for (var S = /* @__PURE__ */ new Map(); N !== null; )
        N.key !== null ? S.set(N.key, N) : S.set(N.index, N), N = N.sibling;
      return S;
    }
    function i(N, S) {
      return N = fl(N, S), N.index = 0, N.sibling = null, N;
    }
    function u(N, S, E) {
      return N.index = E, e ? (E = N.alternate, E !== null ? (E = E.index, E < S ? (N.flags |= 67108866, S) : E) : (N.flags |= 67108866, S)) : (N.flags |= 1048576, S);
    }
    function f(N) {
      return e && N.alternate === null && (N.flags |= 67108866), N;
    }
    function d(N, S, E, U) {
      return S === null || S.tag !== 6 ? (S = lc(E, N.mode, U), S.return = N, S) : (S = i(S, E), S.return = N, S);
    }
    function b(N, S, E, U) {
      var W = E.type;
      return W === k ? C(
        N,
        S,
        E.props.children,
        U,
        E.key
      ) : S !== null && (S.elementType === W || typeof W == "object" && W !== null && W.$$typeof === P && ja(W) === S.type) ? (S = i(S, E.props), Fn(S, E), S.return = N, S) : (S = tu(
        E.type,
        E.key,
        E.props,
        null,
        N.mode,
        U
      ), Fn(S, E), S.return = N, S);
    }
    function T(N, S, E, U) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== E.containerInfo || S.stateNode.implementation !== E.implementation ? (S = ac(E, N.mode, U), S.return = N, S) : (S = i(S, E.children || []), S.return = N, S);
    }
    function C(N, S, E, U, W) {
      return S === null || S.tag !== 7 ? (S = ba(
        E,
        N.mode,
        U,
        W
      ), S.return = N, S) : (S = i(S, E), S.return = N, S);
    }
    function H(N, S, E) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return S = lc(
          "" + S,
          N.mode,
          E
        ), S.return = N, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case D:
            return E = tu(
              S.type,
              S.key,
              S.props,
              null,
              N.mode,
              E
            ), Fn(E, S), E.return = N, E;
          case B:
            return S = ac(
              S,
              N.mode,
              E
            ), S.return = N, S;
          case P:
            return S = ja(S), H(N, S, E);
        }
        if (Ke(S) || ne(S))
          return S = ba(
            S,
            N.mode,
            E,
            null
          ), S.return = N, S;
        if (typeof S.then == "function")
          return H(N, cu(S), E);
        if (S.$$typeof === te)
          return H(
            N,
            nu(N, S),
            E
          );
        ru(N, S);
      }
      return null;
    }
    function A(N, S, E, U) {
      var W = S !== null ? S.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return W !== null ? null : d(N, S, "" + E, U);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case D:
            return E.key === W ? b(N, S, E, U) : null;
          case B:
            return E.key === W ? T(N, S, E, U) : null;
          case P:
            return E = ja(E), A(N, S, E, U);
        }
        if (Ke(E) || ne(E))
          return W !== null ? null : C(N, S, E, U, null);
        if (typeof E.then == "function")
          return A(
            N,
            S,
            cu(E),
            U
          );
        if (E.$$typeof === te)
          return A(
            N,
            S,
            nu(N, E),
            U
          );
        ru(N, E);
      }
      return null;
    }
    function O(N, S, E, U, W) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return N = N.get(E) || null, d(S, N, "" + U, W);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case D:
            return N = N.get(
              U.key === null ? E : U.key
            ) || null, b(S, N, U, W);
          case B:
            return N = N.get(
              U.key === null ? E : U.key
            ) || null, T(S, N, U, W);
          case P:
            return U = ja(U), O(
              N,
              S,
              E,
              U,
              W
            );
        }
        if (Ke(U) || ne(U))
          return N = N.get(E) || null, C(S, N, U, W, null);
        if (typeof U.then == "function")
          return O(
            N,
            S,
            E,
            cu(U),
            W
          );
        if (U.$$typeof === te)
          return O(
            N,
            S,
            E,
            nu(S, U),
            W
          );
        ru(S, U);
      }
      return null;
    }
    function Q(N, S, E, U) {
      for (var W = null, xe = null, J = S, oe = S = 0, ve = null; J !== null && oe < E.length; oe++) {
        J.index > oe ? (ve = J, J = null) : ve = J.sibling;
        var Ne = A(
          N,
          J,
          E[oe],
          U
        );
        if (Ne === null) {
          J === null && (J = ve);
          break;
        }
        e && J && Ne.alternate === null && t(N, J), S = u(Ne, S, oe), xe === null ? W = Ne : xe.sibling = Ne, xe = Ne, J = ve;
      }
      if (oe === E.length)
        return l(N, J), ye && dl(N, oe), W;
      if (J === null) {
        for (; oe < E.length; oe++)
          J = H(N, E[oe], U), J !== null && (S = u(
            J,
            S,
            oe
          ), xe === null ? W = J : xe.sibling = J, xe = J);
        return ye && dl(N, oe), W;
      }
      for (J = a(J); oe < E.length; oe++)
        ve = O(
          J,
          N,
          oe,
          E[oe],
          U
        ), ve !== null && (e && ve.alternate !== null && J.delete(
          ve.key === null ? oe : ve.key
        ), S = u(
          ve,
          S,
          oe
        ), xe === null ? W = ve : xe.sibling = ve, xe = ve);
      return e && J.forEach(function(na) {
        return t(N, na);
      }), ye && dl(N, oe), W;
    }
    function le(N, S, E, U) {
      if (E == null) throw Error(o(151));
      for (var W = null, xe = null, J = S, oe = S = 0, ve = null, Ne = E.next(); J !== null && !Ne.done; oe++, Ne = E.next()) {
        J.index > oe ? (ve = J, J = null) : ve = J.sibling;
        var na = A(N, J, Ne.value, U);
        if (na === null) {
          J === null && (J = ve);
          break;
        }
        e && J && na.alternate === null && t(N, J), S = u(na, S, oe), xe === null ? W = na : xe.sibling = na, xe = na, J = ve;
      }
      if (Ne.done)
        return l(N, J), ye && dl(N, oe), W;
      if (J === null) {
        for (; !Ne.done; oe++, Ne = E.next())
          Ne = H(N, Ne.value, U), Ne !== null && (S = u(Ne, S, oe), xe === null ? W = Ne : xe.sibling = Ne, xe = Ne);
        return ye && dl(N, oe), W;
      }
      for (J = a(J); !Ne.done; oe++, Ne = E.next())
        Ne = O(J, N, oe, Ne.value, U), Ne !== null && (e && Ne.alternate !== null && J.delete(Ne.key === null ? oe : Ne.key), S = u(Ne, S, oe), xe === null ? W = Ne : xe.sibling = Ne, xe = Ne);
      return e && J.forEach(function(G0) {
        return t(N, G0);
      }), ye && dl(N, oe), W;
    }
    function ze(N, S, E, U) {
      if (typeof E == "object" && E !== null && E.type === k && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case D:
            e: {
              for (var W = E.key; S !== null; ) {
                if (S.key === W) {
                  if (W = E.type, W === k) {
                    if (S.tag === 7) {
                      l(
                        N,
                        S.sibling
                      ), U = i(
                        S,
                        E.props.children
                      ), U.return = N, N = U;
                      break e;
                    }
                  } else if (S.elementType === W || typeof W == "object" && W !== null && W.$$typeof === P && ja(W) === S.type) {
                    l(
                      N,
                      S.sibling
                    ), U = i(S, E.props), Fn(U, E), U.return = N, N = U;
                    break e;
                  }
                  l(N, S);
                  break;
                } else t(N, S);
                S = S.sibling;
              }
              E.type === k ? (U = ba(
                E.props.children,
                N.mode,
                U,
                E.key
              ), U.return = N, N = U) : (U = tu(
                E.type,
                E.key,
                E.props,
                null,
                N.mode,
                U
              ), Fn(U, E), U.return = N, N = U);
            }
            return f(N);
          case B:
            e: {
              for (W = E.key; S !== null; ) {
                if (S.key === W)
                  if (S.tag === 4 && S.stateNode.containerInfo === E.containerInfo && S.stateNode.implementation === E.implementation) {
                    l(
                      N,
                      S.sibling
                    ), U = i(S, E.children || []), U.return = N, N = U;
                    break e;
                  } else {
                    l(N, S);
                    break;
                  }
                else t(N, S);
                S = S.sibling;
              }
              U = ac(E, N.mode, U), U.return = N, N = U;
            }
            return f(N);
          case P:
            return E = ja(E), ze(
              N,
              S,
              E,
              U
            );
        }
        if (Ke(E))
          return Q(
            N,
            S,
            E,
            U
          );
        if (ne(E)) {
          if (W = ne(E), typeof W != "function") throw Error(o(150));
          return E = W.call(E), le(
            N,
            S,
            E,
            U
          );
        }
        if (typeof E.then == "function")
          return ze(
            N,
            S,
            cu(E),
            U
          );
        if (E.$$typeof === te)
          return ze(
            N,
            S,
            nu(N, E),
            U
          );
        ru(N, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, S !== null && S.tag === 6 ? (l(N, S.sibling), U = i(S, E), U.return = N, N = U) : (l(N, S), U = lc(E, N.mode, U), U.return = N, N = U), f(N)) : l(N, S);
    }
    return function(N, S, E, U) {
      try {
        Jn = 0;
        var W = ze(
          N,
          S,
          E,
          U
        );
        return sn = null, W;
      } catch (J) {
        if (J === un || J === uu) throw J;
        var xe = Dt(29, J, null, N.mode);
        return xe.lanes = U, xe.return = N, xe;
      } finally {
      }
    };
  }
  var Ta = Vf(!0), Qf = Vf(!1), Yl = !1;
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
  function Xl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ee & 2) !== 0) {
      var i = a.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), a.pending = t, t = eu(e), Mf(e, null, l), t;
    }
    return Pi(e, a, t, l), eu(e);
  }
  function Wn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Ho(e, l);
    }
  }
  function pc(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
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
        baseState: a.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var yc = !1;
  function In() {
    if (yc) {
      var e = nn;
      if (e !== null) throw e;
    }
  }
  function Pn(e, t, l, a) {
    yc = !1;
    var i = e.updateQueue;
    Yl = !1;
    var u = i.firstBaseUpdate, f = i.lastBaseUpdate, d = i.shared.pending;
    if (d !== null) {
      i.shared.pending = null;
      var b = d, T = b.next;
      b.next = null, f === null ? u = T : f.next = T, f = b;
      var C = e.alternate;
      C !== null && (C = C.updateQueue, d = C.lastBaseUpdate, d !== f && (d === null ? C.firstBaseUpdate = T : d.next = T, C.lastBaseUpdate = b));
    }
    if (u !== null) {
      var H = i.baseState;
      f = 0, C = T = b = null, d = u;
      do {
        var A = d.lane & -536870913, O = A !== d.lane;
        if (O ? (ge & A) === A : (a & A) === A) {
          A !== 0 && A === an && (yc = !0), C !== null && (C = C.next = {
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: null,
            next: null
          });
          e: {
            var Q = e, le = d;
            A = t;
            var ze = l;
            switch (le.tag) {
              case 1:
                if (Q = le.payload, typeof Q == "function") {
                  H = Q.call(ze, H, A);
                  break e;
                }
                H = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = le.payload, A = typeof Q == "function" ? Q.call(ze, H, A) : Q, A == null) break e;
                H = M({}, H, A);
                break e;
              case 2:
                Yl = !0;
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
          }, C === null ? (T = C = O, b = H) : C = C.next = O, f |= A;
        if (d = d.next, d === null) {
          if (d = i.shared.pending, d === null)
            break;
          O = d, d = O.next, O.next = null, i.lastBaseUpdate = O, i.shared.pending = null;
        }
      } while (!0);
      C === null && (b = H), i.baseState = b, i.firstBaseUpdate = T, i.lastBaseUpdate = C, u === null && (i.shared.lanes = 0), Kl |= f, e.lanes = f, e.memoizedState = H;
    }
  }
  function Zf(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Kf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Zf(l[e], t);
  }
  var cn = _(null), ou = _(0);
  function Jf(e, t) {
    e = Nl, G(ou, e), G(cn, t), Nl = e | t.baseLanes;
  }
  function bc() {
    G(ou, Nl), G(cn, cn.current);
  }
  function Sc() {
    Nl = ou.current, w(cn), w(ou);
  }
  var zt = _(null), Vt = null;
  function $l(e) {
    var t = e.alternate;
    G(We, We.current & 1), G(zt, e), Vt === null && (t === null || cn.current !== null || t.memoizedState !== null) && (Vt = e);
  }
  function _c(e) {
    G(We, We.current), G(zt, e), Vt === null && (Vt = e);
  }
  function Ff(e) {
    e.tag === 22 ? (G(We, We.current), G(zt, e), Vt === null && (Vt = e)) : Vl();
  }
  function Vl() {
    G(We, We.current), G(zt, zt.current);
  }
  function Ct(e) {
    w(zt), Vt === e && (Vt = null), w(We);
  }
  var We = _(0);
  function fu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Rr(l) || Ar(l)))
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
  var gl = 0, re = null, Oe = null, tt = null, du = !1, rn = !1, Ra = !1, mu = 0, ei = 0, on = null, Op = 0;
  function Qe() {
    throw Error(o(321));
  }
  function xc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Ot(e[l], t[l])) return !1;
    return !0;
  }
  function Nc(e, t, l, a, i, u) {
    return gl = u, re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? Cd : qc, Ra = !1, u = l(a, i), Ra = !1, rn && (u = If(
      t,
      l,
      a,
      i
    )), Wf(e), u;
  }
  function Wf(e) {
    z.H = ai;
    var t = Oe !== null && Oe.next !== null;
    if (gl = 0, tt = Oe = re = null, du = !1, ei = 0, on = null, t) throw Error(o(300));
    e === null || lt || (e = e.dependencies, e !== null && au(e) && (lt = !0));
  }
  function If(e, t, l, a) {
    re = e;
    var i = 0;
    do {
      if (rn && (on = null), ei = 0, rn = !1, 25 <= i) throw Error(o(301));
      if (i += 1, tt = Oe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      z.H = Ud, u = t(l, a);
    } while (rn);
    return u;
  }
  function Dp() {
    var e = z.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? ti(t) : t, e = e.useState()[0], (Oe !== null ? Oe.memoizedState : null) !== e && (re.flags |= 1024), t;
  }
  function jc() {
    var e = mu !== 0;
    return mu = 0, e;
  }
  function Ec(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Tc(e) {
    if (du) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      du = !1;
    }
    gl = 0, tt = Oe = re = null, rn = !1, ei = mu = 0, on = null;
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
  function hu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ti(e) {
    var t = ei;
    return ei += 1, on === null && (on = []), e = kf(on, e, t), t = re, (tt === null ? t.memoizedState : tt.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? Cd : qc), e;
  }
  function gu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return ti(e);
      if (e.$$typeof === te) return rt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Rc(e) {
    var t = null, l = re.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = re.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = hu(), re.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = fe;
    return t.index++, l;
  }
  function vl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function vu(e) {
    var t = Ie();
    return Ac(t, Oe, e);
  }
  function Ac(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var i = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (i !== null) {
        var f = i.next;
        i.next = u.next, u.next = f;
      }
      t.baseQueue = i = u, a.pending = null;
    }
    if (u = e.baseState, i === null) e.memoizedState = u;
    else {
      t = i.next;
      var d = f = null, b = null, T = t, C = !1;
      do {
        var H = T.lane & -536870913;
        if (H !== T.lane ? (ge & H) === H : (gl & H) === H) {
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
            }), H === an && (C = !0);
          else if ((gl & A) === A) {
            T = T.next, A === an && (C = !0);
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
            }, b === null ? (d = b = H, f = u) : b = b.next = H, re.lanes |= A, Kl |= A;
          H = T.action, Ra && l(u, H), u = T.hasEagerState ? T.eagerState : l(u, H);
        } else
          A = {
            lane: H,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, b === null ? (d = b = A, f = u) : b = b.next = A, re.lanes |= H, Kl |= H;
        T = T.next;
      } while (T !== null && T !== t);
      if (b === null ? f = u : b.next = d, !Ot(u, e.memoizedState) && (lt = !0, C && (l = nn, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = f, e.baseQueue = b, a.lastRenderedState = u;
    }
    return i === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Mc(e) {
    var t = Ie(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, i = l.pending, u = t.memoizedState;
    if (i !== null) {
      l.pending = null;
      var f = i = i.next;
      do
        u = e(u, f.action), f = f.next;
      while (f !== i);
      Ot(u, t.memoizedState) || (lt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Pf(e, t, l) {
    var a = re, i = Ie(), u = ye;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var f = !Ot(
      (Oe || i).memoizedState,
      l
    );
    if (f && (i.memoizedState = l, lt = !0), i = i.queue, zc(ld.bind(null, a, i, e), [
      e
    ]), i.getSnapshot !== t || f || tt !== null && tt.memoizedState.tag & 1) {
      if (a.flags |= 2048, fn(
        9,
        { destroy: void 0 },
        td.bind(
          null,
          a,
          i,
          l,
          t
        ),
        null
      ), Ue === null) throw Error(o(349));
      u || (gl & 127) !== 0 || ed(a, t, l);
    }
    return l;
  }
  function ed(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = re.updateQueue, t === null ? (t = hu(), re.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function td(e, t, l, a) {
    t.value = l, t.getSnapshot = a, ad(t) && nd(e);
  }
  function ld(e, t, l) {
    return l(function() {
      ad(t) && nd(e);
    });
  }
  function ad(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Ot(e, l);
    } catch {
      return !0;
    }
  }
  function nd(e) {
    var t = ya(e, 2);
    t !== null && Et(t, e, 2);
  }
  function Oc(e) {
    var t = gt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Ra) {
        Ul(!0);
        try {
          l();
        } finally {
          Ul(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vl,
      lastRenderedState: e
    }, t;
  }
  function id(e, t, l, a) {
    return e.baseState = l, Ac(
      e,
      Oe,
      typeof a == "function" ? a : vl
    );
  }
  function zp(e, t, l, a, i) {
    if (bu(e)) throw Error(o(485));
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
      z.T !== null ? l(!0) : u.isTransition = !1, a(u), l = t.pending, l === null ? (u.next = t.pending = u, ud(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function ud(e, t) {
    var l = t.action, a = t.payload, i = e.state;
    if (t.isTransition) {
      var u = z.T, f = {};
      z.T = f;
      try {
        var d = l(i, a), b = z.S;
        b !== null && b(f, d), sd(e, t, d);
      } catch (T) {
        Dc(e, t, T);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), z.T = u;
      }
    } else
      try {
        u = l(i, a), sd(e, t, u);
      } catch (T) {
        Dc(e, t, T);
      }
  }
  function sd(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        cd(e, t, a);
      },
      function(a) {
        return Dc(e, t, a);
      }
    ) : cd(e, t, l);
  }
  function cd(e, t, l) {
    t.status = "fulfilled", t.value = l, rd(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, ud(e, l)));
  }
  function Dc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, rd(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function rd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function od(e, t) {
    return t;
  }
  function fd(e, t) {
    if (ye) {
      var l = Ue.formState;
      if (l !== null) {
        e: {
          var a = re;
          if (ye) {
            if (Ge) {
              t: {
                for (var i = Ge, u = $t; i.nodeType !== 8; ) {
                  if (!u) {
                    i = null;
                    break t;
                  }
                  if (i = Qt(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                u = i.data, i = u === "F!" || u === "F" ? i : null;
              }
              if (i) {
                Ge = Qt(
                  i.nextSibling
                ), a = i.data === "F!";
                break e;
              }
            }
            Ll(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = gt(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: od,
      lastRenderedState: t
    }, l.queue = a, l = Od.bind(
      null,
      re,
      a
    ), a.dispatch = l, a = Oc(!1), u = Bc.bind(
      null,
      re,
      !1,
      a.queue
    ), a = gt(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = i, l = zp.bind(
      null,
      re,
      i,
      u,
      l
    ), i.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function dd(e) {
    var t = Ie();
    return md(t, Oe, e);
  }
  function md(e, t, l) {
    if (t = Ac(
      e,
      t,
      od
    )[0], e = vu(vl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = ti(t);
      } catch (f) {
        throw f === un ? uu : f;
      }
    else a = t;
    t = Ie();
    var i = t.queue, u = i.dispatch;
    return l !== t.memoizedState && (re.flags |= 2048, fn(
      9,
      { destroy: void 0 },
      Cp.bind(null, i, l),
      null
    )), [a, u, e];
  }
  function Cp(e, t) {
    e.action = t;
  }
  function hd(e) {
    var t = Ie(), l = Oe;
    if (l !== null)
      return md(t, l, e);
    Ie(), t = t.memoizedState, l = Ie();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function fn(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = re.updateQueue, t === null && (t = hu(), re.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function gd() {
    return Ie().memoizedState;
  }
  function pu(e, t, l, a) {
    var i = gt();
    re.flags |= e, i.memoizedState = fn(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function yu(e, t, l, a) {
    var i = Ie();
    a = a === void 0 ? null : a;
    var u = i.memoizedState.inst;
    Oe !== null && a !== null && xc(a, Oe.memoizedState.deps) ? i.memoizedState = fn(t, u, l, a) : (re.flags |= e, i.memoizedState = fn(
      1 | t,
      u,
      l,
      a
    ));
  }
  function vd(e, t) {
    pu(8390656, 8, e, t);
  }
  function zc(e, t) {
    yu(2048, 8, e, t);
  }
  function Up(e) {
    re.flags |= 4;
    var t = re.updateQueue;
    if (t === null)
      t = hu(), re.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function pd(e) {
    var t = Ie().memoizedState;
    return Up({ ref: t, nextImpl: e }), function() {
      if ((Ee & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function yd(e, t) {
    return yu(4, 2, e, t);
  }
  function bd(e, t) {
    return yu(4, 4, e, t);
  }
  function Sd(e, t) {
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
  function _d(e, t, l) {
    l = l != null ? l.concat([e]) : null, yu(4, 4, Sd.bind(null, t, e), l);
  }
  function Cc() {
  }
  function xd(e, t) {
    var l = Ie();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && xc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Nd(e, t) {
    var l = Ie();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && xc(t, a[1]))
      return a[0];
    if (a = e(), Ra) {
      Ul(!0);
      try {
        e();
      } finally {
        Ul(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Uc(e, t, l) {
    return l === void 0 || (gl & 1073741824) !== 0 && (ge & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = jm(), re.lanes |= e, Kl |= e, l);
  }
  function jd(e, t, l, a) {
    return Ot(l, t) ? l : cn.current !== null ? (e = Uc(e, l, a), Ot(e, t) || (lt = !0), e) : (gl & 42) === 0 || (gl & 1073741824) !== 0 && (ge & 261930) === 0 ? (lt = !0, e.memoizedState = l) : (e = jm(), re.lanes |= e, Kl |= e, t);
  }
  function Ed(e, t, l, a, i) {
    var u = Y.p;
    Y.p = u !== 0 && 8 > u ? u : 8;
    var f = z.T, d = {};
    z.T = d, Bc(e, !1, t, l);
    try {
      var b = i(), T = z.S;
      if (T !== null && T(d, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var C = Mp(
          b,
          a
        );
        li(
          e,
          t,
          C,
          Ht(e)
        );
      } else
        li(
          e,
          t,
          a,
          Ht(e)
        );
    } catch (H) {
      li(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: H },
        Ht()
      );
    } finally {
      Y.p = u, f !== null && d.types !== null && (f.types = d.types), z.T = f;
    }
  }
  function wp() {
  }
  function wc(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var i = Td(e).queue;
    Ed(
      e,
      i,
      t,
      ee,
      l === null ? wp : function() {
        return Rd(e), l(a);
      }
    );
  }
  function Td(e) {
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
        lastRenderedReducer: vl,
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
        lastRenderedReducer: vl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Rd(e) {
    var t = Td(e);
    t.next === null && (t = e.alternate.memoizedState), li(
      e,
      t.next.queue,
      {},
      Ht()
    );
  }
  function Hc() {
    return rt(bi);
  }
  function Ad() {
    return Ie().memoizedState;
  }
  function Md() {
    return Ie().memoizedState;
  }
  function Hp(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Ht();
          e = kl(l);
          var a = Xl(t, e, l);
          a !== null && (Et(a, t, l), Wn(a, t, l)), t = { cache: fc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Bp(e, t, l) {
    var a = Ht();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, bu(e) ? Dd(t, l) : (l = ec(e, t, l, a), l !== null && (Et(l, e, a), zd(l, t, a)));
  }
  function Od(e, t, l) {
    var a = Ht();
    li(e, t, l, a);
  }
  function li(e, t, l, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (bu(e)) Dd(t, i);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var f = t.lastRenderedState, d = u(f, l);
          if (i.hasEagerState = !0, i.eagerState = d, Ot(d, f))
            return Pi(e, t, i, 0), Ue === null && Ii(), !1;
        } catch {
        } finally {
        }
      if (l = ec(e, t, i, a), l !== null)
        return Et(l, e, a), zd(l, t, a), !0;
    }
    return !1;
  }
  function Bc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: gr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, bu(e)) {
      if (t) throw Error(o(479));
    } else
      t = ec(
        e,
        l,
        a,
        2
      ), t !== null && Et(t, e, 2);
  }
  function bu(e) {
    var t = e.alternate;
    return e === re || t !== null && t === re;
  }
  function Dd(e, t) {
    rn = du = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function zd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Ho(e, l);
    }
  }
  var ai = {
    readContext: rt,
    use: gu,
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
  var Cd = {
    readContext: rt,
    use: gu,
    useCallback: function(e, t) {
      return gt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: rt,
    useEffect: vd,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, pu(
        4194308,
        4,
        Sd.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return pu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      pu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = gt();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ra) {
        Ul(!0);
        try {
          e();
        } finally {
          Ul(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = gt();
      if (l !== void 0) {
        var i = l(t);
        if (Ra) {
          Ul(!0);
          try {
            l(t);
          } finally {
            Ul(!1);
          }
        }
      } else i = t;
      return a.memoizedState = a.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, a.queue = e, e = e.dispatch = Bp.bind(
        null,
        re,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = gt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Oc(e);
      var t = e.queue, l = Od.bind(null, re, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Cc,
    useDeferredValue: function(e, t) {
      var l = gt();
      return Uc(l, e, t);
    },
    useTransition: function() {
      var e = Oc(!1);
      return e = Ed.bind(
        null,
        re,
        e.queue,
        !0,
        !1
      ), gt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = re, i = gt();
      if (ye) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), Ue === null)
          throw Error(o(349));
        (ge & 127) !== 0 || ed(a, t, l);
      }
      i.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return i.queue = u, vd(ld.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, fn(
        9,
        { destroy: void 0 },
        td.bind(
          null,
          a,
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
        var l = tl, a = el;
        l = (a & ~(1 << 32 - Mt(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = mu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = Op++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Hc,
    useFormState: fd,
    useActionState: fd,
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
      return gt().memoizedState = Hp.bind(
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
    use: gu,
    useCallback: xd,
    useContext: rt,
    useEffect: zc,
    useImperativeHandle: _d,
    useInsertionEffect: yd,
    useLayoutEffect: bd,
    useMemo: Nd,
    useReducer: vu,
    useRef: gd,
    useState: function() {
      return vu(vl);
    },
    useDebugValue: Cc,
    useDeferredValue: function(e, t) {
      var l = Ie();
      return jd(
        l,
        Oe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = vu(vl)[0], t = Ie().memoizedState;
      return [
        typeof e == "boolean" ? e : ti(e),
        t
      ];
    },
    useSyncExternalStore: Pf,
    useId: Ad,
    useHostTransitionStatus: Hc,
    useFormState: dd,
    useActionState: dd,
    useOptimistic: function(e, t) {
      var l = Ie();
      return id(l, Oe, e, t);
    },
    useMemoCache: Rc,
    useCacheRefresh: Md
  };
  qc.useEffectEvent = pd;
  var Ud = {
    readContext: rt,
    use: gu,
    useCallback: xd,
    useContext: rt,
    useEffect: zc,
    useImperativeHandle: _d,
    useInsertionEffect: yd,
    useLayoutEffect: bd,
    useMemo: Nd,
    useReducer: Mc,
    useRef: gd,
    useState: function() {
      return Mc(vl);
    },
    useDebugValue: Cc,
    useDeferredValue: function(e, t) {
      var l = Ie();
      return Oe === null ? Uc(l, e, t) : jd(
        l,
        Oe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Mc(vl)[0], t = Ie().memoizedState;
      return [
        typeof e == "boolean" ? e : ti(e),
        t
      ];
    },
    useSyncExternalStore: Pf,
    useId: Ad,
    useHostTransitionStatus: Hc,
    useFormState: hd,
    useActionState: hd,
    useOptimistic: function(e, t) {
      var l = Ie();
      return Oe !== null ? id(l, Oe, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Rc,
    useCacheRefresh: Md
  };
  Ud.useEffectEvent = pd;
  function Lc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : M({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Gc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ht(), i = kl(a);
      i.payload = t, l != null && (i.callback = l), t = Xl(e, i, a), t !== null && (Et(t, e, a), Wn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ht(), i = kl(a);
      i.tag = 1, i.payload = t, l != null && (i.callback = l), t = Xl(e, i, a), t !== null && (Et(t, e, a), Wn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Ht(), a = kl(l);
      a.tag = 2, t != null && (a.callback = t), t = Xl(e, a, l), t !== null && (Et(t, e, l), Wn(t, e, l));
    }
  };
  function wd(e, t, l, a, i, u, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, f) : t.prototype && t.prototype.isPureReactComponent ? !Xn(l, a) || !Xn(i, u) : !0;
  }
  function Hd(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Gc.enqueueReplaceState(t, t.state, null);
  }
  function Aa(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = M({}, l));
      for (var i in e)
        l[i] === void 0 && (l[i] = e[i]);
    }
    return l;
  }
  function Bd(e) {
    Wi(e);
  }
  function qd(e) {
    console.error(e);
  }
  function Ld(e) {
    Wi(e);
  }
  function Su(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Gd(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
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
      Su(e, t);
    }, l;
  }
  function Yd(e) {
    return e = kl(e), e.tag = 3, e;
  }
  function kd(e, t, l, a) {
    var i = l.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = a.value;
      e.payload = function() {
        return i(u);
      }, e.callback = function() {
        Gd(t, l, a);
      };
    }
    var f = l.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      Gd(t, l, a), typeof i != "function" && (Jl === null ? Jl = /* @__PURE__ */ new Set([this]) : Jl.add(this));
      var d = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: d !== null ? d : ""
      });
    });
  }
  function qp(e, t, l, a, i) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && ln(
        t,
        l,
        i,
        !0
      ), l = zt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Vt === null ? zu() : l.alternate === null && Ze === 0 && (Ze = 3), l.flags &= -257, l.flags |= 65536, l.lanes = i, a === su ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), dr(e, a, i)), !1;
          case 22:
            return l.flags |= 65536, a === su ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), dr(e, a, i)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return dr(e, a, i), zu(), !1;
    }
    if (ye)
      return t = zt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, a !== uc && (e = Error(o(422), { cause: a }), Qn(Yt(e, l)))) : (a !== uc && (t = Error(o(423), {
        cause: a
      }), Qn(
        Yt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, a = Yt(a, l), i = Yc(
        e.stateNode,
        a,
        i
      ), pc(e, i), Ze !== 4 && (Ze = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Yt(u, l), fi === null ? fi = [u] : fi.push(u), Ze !== 4 && (Ze = 2), t === null) return !0;
    a = Yt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = i & -i, l.lanes |= e, e = Yc(l.stateNode, a, e), pc(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Jl === null || !Jl.has(u))))
            return l.flags |= 65536, i &= -i, l.lanes |= i, i = Yd(i), kd(
              i,
              e,
              l,
              a
            ), pc(l, i), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var kc = Error(o(461)), lt = !1;
  function ot(e, t, l, a) {
    t.child = e === null ? Qf(t, null, l, a) : Ta(
      t,
      e.child,
      l,
      a
    );
  }
  function Xd(e, t, l, a, i) {
    l = l.render;
    var u = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var d in a)
        d !== "ref" && (f[d] = a[d]);
    } else f = a;
    return xa(t), a = Nc(
      e,
      t,
      l,
      f,
      u,
      i
    ), d = jc(), e !== null && !lt ? (Ec(e, t, i), pl(e, t, i)) : (ye && d && nc(t), t.flags |= 1, ot(e, t, a, i), t.child);
  }
  function $d(e, t, l, a, i) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !tc(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, Vd(
        e,
        t,
        u,
        a,
        i
      )) : (e = tu(
        l.type,
        null,
        a,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Fc(e, i)) {
      var f = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Xn, l(f, a) && e.ref === t.ref)
        return pl(e, t, i);
    }
    return t.flags |= 1, e = fl(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Vd(e, t, l, a, i) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Xn(u, a) && e.ref === t.ref)
        if (lt = !1, t.pendingProps = a = u, Fc(e, i))
          (e.flags & 131072) !== 0 && (lt = !0);
        else
          return t.lanes = e.lanes, pl(e, t, i);
    }
    return Xc(
      e,
      t,
      l,
      a,
      i
    );
  }
  function Qd(e, t, l, a) {
    var i = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, i = 0; a !== null; )
            i = i | a.lanes | a.childLanes, a = a.sibling;
          a = i & ~u;
        } else a = 0, t.child = null;
        return Zd(
          e,
          t,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && iu(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Jf(t, u) : bc(), Ff(t);
      else
        return a = t.lanes = 536870912, Zd(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (iu(t, u.cachePool), Jf(t, u), Vl(), t.memoizedState = null) : (e !== null && iu(t, null), bc(), Vl());
    return ot(e, t, i, l), t.child;
  }
  function ni(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Zd(e, t, l, a, i) {
    var u = mc();
    return u = u === null ? null : { parent: et._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && iu(t, null), bc(), Ff(t), e !== null && ln(e, t, a, !0), t.childLanes = i, null;
  }
  function _u(e, t) {
    return t = Nu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Kd(e, t, l) {
    return Ta(t, e.child, null, l), e = _u(t, t.pendingProps), e.flags |= 2, Ct(t), t.memoizedState = null, e;
  }
  function Lp(e, t, l) {
    var a = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ye) {
        if (a.mode === "hidden")
          return e = _u(t, a), t.lanes = 536870912, ni(null, e);
        if (_c(t), (e = Ge) ? (e = uh(
          e,
          $t
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Bl !== null ? { id: el, overflow: tl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Df(e), l.return = t, t.child = l, ct = t, Ge = null)) : e = null, e === null) throw Ll(t);
        return t.lanes = 536870912, null;
      }
      return _u(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (_c(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = Kd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (lt || ln(e, t, l, !1), i = (l & e.childLanes) !== 0, lt || i) {
        if (a = Ue, a !== null && (f = Bo(a, l), f !== 0 && f !== u.retryLane))
          throw u.retryLane = f, ya(e, f), Et(a, e, f), kc;
        zu(), t = Kd(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, Ge = Qt(f.nextSibling), ct = t, ye = !0, ql = null, $t = !1, e !== null && Uf(t, e), t = _u(t, a), t.flags |= 4096;
      return t;
    }
    return e = fl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function xu(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Xc(e, t, l, a, i) {
    return xa(t), l = Nc(
      e,
      t,
      l,
      a,
      void 0,
      i
    ), a = jc(), e !== null && !lt ? (Ec(e, t, i), pl(e, t, i)) : (ye && a && nc(t), t.flags |= 1, ot(e, t, l, i), t.child);
  }
  function Jd(e, t, l, a, i, u) {
    return xa(t), t.updateQueue = null, l = If(
      t,
      a,
      l,
      i
    ), Wf(e), a = jc(), e !== null && !lt ? (Ec(e, t, u), pl(e, t, u)) : (ye && a && nc(t), t.flags |= 1, ot(e, t, l, u), t.child);
  }
  function Fd(e, t, l, a, i) {
    if (xa(t), t.stateNode === null) {
      var u = Ia, f = l.contextType;
      typeof f == "object" && f !== null && (u = rt(f)), u = new l(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Gc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, gc(t), f = l.contextType, u.context = typeof f == "object" && f !== null ? rt(f) : Ia, u.state = t.memoizedState, f = l.getDerivedStateFromProps, typeof f == "function" && (Lc(
        t,
        l,
        f,
        a
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && Gc.enqueueReplaceState(u, u.state, null), Pn(t, a, u, i), In(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var d = t.memoizedProps, b = Aa(l, d);
      u.props = b;
      var T = u.context, C = l.contextType;
      f = Ia, typeof C == "object" && C !== null && (f = rt(C));
      var H = l.getDerivedStateFromProps;
      C = typeof H == "function" || typeof u.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, C || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d || T !== f) && Hd(
        t,
        u,
        a,
        f
      ), Yl = !1;
      var A = t.memoizedState;
      u.state = A, Pn(t, a, u, i), In(), T = t.memoizedState, d || A !== T || Yl ? (typeof H == "function" && (Lc(
        t,
        l,
        H,
        a
      ), T = t.memoizedState), (b = Yl || wd(
        t,
        l,
        b,
        a,
        A,
        T,
        f
      )) ? (C || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = T), u.props = a, u.state = T, u.context = f, a = b) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, vc(e, t), f = t.memoizedProps, C = Aa(l, f), u.props = C, H = t.pendingProps, A = u.context, T = l.contextType, b = Ia, typeof T == "object" && T !== null && (b = rt(T)), d = l.getDerivedStateFromProps, (T = typeof d == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== H || A !== b) && Hd(
        t,
        u,
        a,
        b
      ), Yl = !1, A = t.memoizedState, u.state = A, Pn(t, a, u, i), In();
      var O = t.memoizedState;
      f !== H || A !== O || Yl || e !== null && e.dependencies !== null && au(e.dependencies) ? (typeof d == "function" && (Lc(
        t,
        l,
        d,
        a
      ), O = t.memoizedState), (C = Yl || wd(
        t,
        l,
        C,
        a,
        A,
        O,
        b
      ) || e !== null && e.dependencies !== null && au(e.dependencies)) ? (T || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, O, b), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        O,
        b
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = O), u.props = a, u.state = O, u.context = b, a = C) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, xu(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = Ta(
      t,
      e.child,
      null,
      i
    ), t.child = Ta(
      t,
      null,
      l,
      i
    )) : ot(e, t, l, i), t.memoizedState = u.state, e = t.child) : e = pl(
      e,
      t,
      i
    ), e;
  }
  function Wd(e, t, l, a) {
    return Sa(), t.flags |= 256, ot(e, t, l, a), t.child;
  }
  var $c = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Vc(e) {
    return { baseLanes: e, cachePool: Gf() };
  }
  function Qc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= wt), e;
  }
  function Id(e, t, l) {
    var a = t.pendingProps, i = !1, u = (t.flags & 128) !== 0, f;
    if ((f = u) || (f = e !== null && e.memoizedState === null ? !1 : (We.current & 2) !== 0), f && (i = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ye) {
        if (i ? $l(t) : Vl(), (e = Ge) ? (e = uh(
          e,
          $t
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Bl !== null ? { id: el, overflow: tl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Df(e), l.return = t, t.child = l, ct = t, Ge = null)) : e = null, e === null) throw Ll(t);
        return Ar(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var d = a.children;
      return a = a.fallback, i ? (Vl(), i = t.mode, d = Nu(
        { mode: "hidden", children: d },
        i
      ), a = ba(
        a,
        i,
        l,
        null
      ), d.return = t, a.return = t, d.sibling = a, t.child = d, a = t.child, a.memoizedState = Vc(l), a.childLanes = Qc(
        e,
        f,
        l
      ), t.memoizedState = $c, ni(null, a)) : ($l(t), Zc(t, d));
    }
    var b = e.memoizedState;
    if (b !== null && (d = b.dehydrated, d !== null)) {
      if (u)
        t.flags & 256 ? ($l(t), t.flags &= -257, t = Kc(
          e,
          t,
          l
        )) : t.memoizedState !== null ? (Vl(), t.child = e.child, t.flags |= 128, t = null) : (Vl(), d = a.fallback, i = t.mode, a = Nu(
          { mode: "visible", children: a.children },
          i
        ), d = ba(
          d,
          i,
          l,
          null
        ), d.flags |= 2, a.return = t, d.return = t, a.sibling = d, t.child = a, Ta(
          t,
          e.child,
          null,
          l
        ), a = t.child, a.memoizedState = Vc(l), a.childLanes = Qc(
          e,
          f,
          l
        ), t.memoizedState = $c, t = ni(null, a));
      else if ($l(t), Ar(d)) {
        if (f = d.nextSibling && d.nextSibling.dataset, f) var T = f.dgst;
        f = T, a = Error(o(419)), a.stack = "", a.digest = f, Qn({ value: a, source: null, stack: null }), t = Kc(
          e,
          t,
          l
        );
      } else if (lt || ln(e, t, l, !1), f = (l & e.childLanes) !== 0, lt || f) {
        if (f = Ue, f !== null && (a = Bo(f, l), a !== 0 && a !== b.retryLane))
          throw b.retryLane = a, ya(e, a), Et(f, e, a), kc;
        Rr(d) || zu(), t = Kc(
          e,
          t,
          l
        );
      } else
        Rr(d) ? (t.flags |= 192, t.child = e.child, t = null) : (e = b.treeContext, Ge = Qt(
          d.nextSibling
        ), ct = t, ye = !0, ql = null, $t = !1, e !== null && Uf(t, e), t = Zc(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return i ? (Vl(), d = a.fallback, i = t.mode, b = e.child, T = b.sibling, a = fl(b, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = b.subtreeFlags & 65011712, T !== null ? d = fl(
      T,
      d
    ) : (d = ba(
      d,
      i,
      l,
      null
    ), d.flags |= 2), d.return = t, a.return = t, a.sibling = d, t.child = a, ni(null, a), a = t.child, d = e.child.memoizedState, d === null ? d = Vc(l) : (i = d.cachePool, i !== null ? (b = et._currentValue, i = i.parent !== b ? { parent: b, pool: b } : i) : i = Gf(), d = {
      baseLanes: d.baseLanes | l,
      cachePool: i
    }), a.memoizedState = d, a.childLanes = Qc(
      e,
      f,
      l
    ), t.memoizedState = $c, ni(e.child, a)) : ($l(t), l = e.child, e = l.sibling, l = fl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Zc(e, t) {
    return t = Nu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Nu(e, t) {
    return e = Dt(22, e, null, t), e.lanes = 0, e;
  }
  function Kc(e, t, l) {
    return Ta(t, e.child, null, l), e = Zc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Pd(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), rc(e.return, t, l);
  }
  function Jc(e, t, l, a, i, u) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: i,
      treeForkCount: u
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = l, f.tailMode = i, f.treeForkCount = u);
  }
  function em(e, t, l) {
    var a = t.pendingProps, i = a.revealOrder, u = a.tail;
    a = a.children;
    var f = We.current, d = (f & 2) !== 0;
    if (d ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, G(We, f), ot(e, t, a, l), a = ye ? Vn : 0, !d && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Pd(e, l, t);
        else if (e.tag === 19)
          Pd(e, l, t);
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
          e = l.alternate, e !== null && fu(e) === null && (i = l), l = l.sibling;
        l = i, l === null ? (i = t.child, t.child = null) : (i = l.sibling, l.sibling = null), Jc(
          t,
          !1,
          i,
          l,
          u,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && fu(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = l, l = i, i = e;
        }
        Jc(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Jc(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function pl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Kl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (ln(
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
      for (e = t.child, l = fl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = fl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Fc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && au(e)));
  }
  function Gp(e, t, l) {
    switch (t.tag) {
      case 3:
        Je(t, t.stateNode.containerInfo), Gl(t, et, e.memoizedState.cache), Sa();
        break;
      case 27:
      case 5:
        zl(t);
        break;
      case 4:
        Je(t, t.stateNode.containerInfo);
        break;
      case 10:
        Gl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, _c(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? ($l(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? Id(e, t, l) : ($l(t), e = pl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        $l(t);
        break;
      case 19:
        var i = (e.flags & 128) !== 0;
        if (a = (l & t.childLanes) !== 0, a || (ln(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), i) {
          if (a)
            return em(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), G(We, We.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Qd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Gl(t, et, e.memoizedState.cache);
    }
    return pl(e, t, l);
  }
  function tm(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        lt = !0;
      else {
        if (!Fc(e, l) && (t.flags & 128) === 0)
          return lt = !1, Gp(
            e,
            t,
            l
          );
        lt = (e.flags & 131072) !== 0;
      }
    else
      lt = !1, ye && (t.flags & 1048576) !== 0 && Cf(t, Vn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ja(t.elementType), t.type = e, typeof e == "function")
            tc(e) ? (a = Aa(e, a), t.tag = 1, t = Fd(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Xc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === X) {
                t.tag = 11, t = Xd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (i === V) {
                t.tag = 14, t = $d(
                  null,
                  t,
                  e,
                  a,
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
        return Xc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, i = Aa(
          a,
          t.pendingProps
        ), Fd(
          e,
          t,
          a,
          i,
          l
        );
      case 3:
        e: {
          if (Je(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          i = u.element, vc(e, t), Pn(t, a, null, l);
          var f = t.memoizedState;
          if (a = f.cache, Gl(t, et, a), a !== u.cache && oc(
            t,
            [et],
            l,
            !0
          ), In(), a = f.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Wd(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== i) {
              i = Yt(
                Error(o(424)),
                t
              ), Qn(i), t = Wd(
                e,
                t,
                a,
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
              for (Ge = Qt(e.firstChild), ct = t, ye = !0, ql = null, $t = !0, l = Qf(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
            }
          else {
            if (Sa(), a === i) {
              t = pl(
                e,
                t,
                l
              );
              break e;
            }
            ot(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return xu(e, t), e === null ? (l = dh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : ye || (l = t.type, e = t.pendingProps, a = Lu(
          ce.current
        ).createElement(l), a[st] = t, a[bt] = e, ft(a, l, e), it(a), t.stateNode = a) : t.memoizedState = dh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return zl(t), e === null && ye && (a = t.stateNode = rh(
          t.type,
          t.pendingProps,
          ce.current
        ), ct = t, $t = !0, i = Ge, Pl(t.type) ? (Mr = i, Ge = Qt(a.firstChild)) : Ge = i), ot(
          e,
          t,
          t.pendingProps.children,
          l
        ), xu(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ye && ((i = a = Ge) && (a = v0(
          a,
          t.type,
          t.pendingProps,
          $t
        ), a !== null ? (t.stateNode = a, ct = t, Ge = Qt(a.firstChild), $t = !1, i = !0) : i = !1), i || Ll(t)), zl(t), i = t.type, u = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = u.children, jr(i, u) ? a = null : f !== null && jr(i, f) && (t.flags |= 32), t.memoizedState !== null && (i = Nc(
          e,
          t,
          Dp,
          null,
          null,
          l
        ), bi._currentValue = i), xu(e, t), ot(e, t, a, l), t.child;
      case 6:
        return e === null && ye && ((e = l = Ge) && (l = p0(
          l,
          t.pendingProps,
          $t
        ), l !== null ? (t.stateNode = l, ct = t, Ge = null, e = !0) : e = !1), e || Ll(t)), null;
      case 13:
        return Id(e, t, l);
      case 4:
        return Je(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ta(
          t,
          null,
          a,
          l
        ) : ot(e, t, a, l), t.child;
      case 11:
        return Xd(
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
        return a = t.pendingProps, Gl(t, t.type, a.value), ot(e, t, a.children, l), t.child;
      case 9:
        return i = t.type._context, a = t.pendingProps.children, xa(t), i = rt(i), a = a(i), t.flags |= 1, ot(e, t, a, l), t.child;
      case 14:
        return $d(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Vd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return em(e, t, l);
      case 31:
        return Lp(e, t, l);
      case 22:
        return Qd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return xa(t), a = rt(et), e === null ? (i = mc(), i === null && (i = Ue, u = fc(), i.pooledCache = u, u.refCount++, u !== null && (i.pooledCacheLanes |= l), i = u), t.memoizedState = { parent: a, cache: i }, gc(t), Gl(t, et, i)) : ((e.lanes & l) !== 0 && (vc(e, t), Pn(t, null, null, l), In()), i = e.memoizedState, u = t.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Gl(t, et, a)) : (a = u.cache, Gl(t, et, a), a !== i.cache && oc(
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
  function yl(e) {
    e.flags |= 4;
  }
  function Wc(e, t, l, a, i) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Am()) e.flags |= 8192;
        else
          throw Ea = su, hc;
    } else e.flags &= -16777217;
  }
  function lm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !ph(t))
      if (Am()) e.flags |= 8192;
      else
        throw Ea = su, hc;
  }
  function ju(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Uo() : 536870912, e.lanes |= t, gn |= t);
  }
  function ii(e, t) {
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
          for (var a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
      }
  }
  function Ye(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var i = e.child; i !== null; )
        l |= i.lanes | i.childLanes, a |= i.subtreeFlags & 65011712, a |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        l |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function Yp(e, t, l) {
    var a = t.pendingProps;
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
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), hl(et), $e(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (tn(t) ? yl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, sc())), Ye(t), null;
      case 26:
        var i = t.type, u = t.memoizedState;
        return e === null ? (yl(t), u !== null ? (Ye(t), lm(t, u)) : (Ye(t), Wc(
          t,
          i,
          null,
          a,
          l
        ))) : u ? u !== e.memoizedState ? (yl(t), Ye(t), lm(t, u)) : (Ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && yl(t), Ye(t), Wc(
          t,
          i,
          e,
          a,
          l
        )), null;
      case 27:
        if (oa(t), l = ce.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && yl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), null;
          }
          e = $.current, tn(t) ? wf(t) : (e = rh(i, a, l), t.stateNode = e, yl(t));
        }
        return Ye(t), null;
      case 5:
        if (oa(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && yl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), null;
          }
          if (u = $.current, tn(t))
            wf(t);
          else {
            var f = Lu(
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
                    u = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? f.createElement(i, { is: a.is }) : f.createElement(i);
                }
            }
            u[st] = t, u[bt] = a;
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
            e: switch (ft(u, i, a), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && yl(t);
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
          e.memoizedProps !== a && yl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = ce.current, tn(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, i = ct, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            e[st] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Im(e.nodeValue, l)), e || Ll(t, !0);
          } else
            e = Lu(e).createTextNode(
              a
            ), e[st] = t, t.stateNode = e;
        }
        return Ye(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = tn(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[st] = t;
            } else
              Sa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), e = !1;
          } else
            l = sc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Ct(t), t) : (Ct(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ye(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = tn(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(o(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(o(317));
              i[st] = t;
            } else
              Sa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), i = !1;
          } else
            i = sc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (Ct(t), t) : (Ct(t), null);
        }
        return Ct(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== i && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), ju(t, t.updateQueue), Ye(t), null);
      case 4:
        return $e(), e === null && br(t.stateNode.containerInfo), Ye(t), null;
      case 10:
        return hl(t.type), Ye(t), null;
      case 19:
        if (w(We), a = t.memoizedState, a === null) return Ye(t), null;
        if (i = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (i) ii(a, !1);
          else {
            if (Ze !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = fu(e), u !== null) {
                  for (t.flags |= 128, ii(a, !1), e = u.updateQueue, t.updateQueue = e, ju(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    Of(l, e), l = l.sibling;
                  return G(
                    We,
                    We.current & 1 | 2
                  ), ye && dl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Le() > Mu && (t.flags |= 128, i = !0, ii(a, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = fu(u), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, ju(t, e), ii(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !ye)
                return Ye(t), null;
            } else
              2 * Le() - a.renderingStartTime > Mu && l !== 536870912 && (t.flags |= 128, i = !0, ii(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        return a.tail !== null ? (e = a.tail, a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Le(), e.sibling = null, l = We.current, G(
          We,
          i ? l & 1 | 2 : l & 1
        ), ye && dl(t, a.treeForkCount), e) : (Ye(t), null);
      case 22:
      case 23:
        return Ct(t), Sc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ye(t), l = t.updateQueue, l !== null && ju(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && w(Na), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), hl(et), Ye(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function kp(e, t) {
    switch (ic(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return hl(et), $e(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return oa(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ct(t), t.alternate === null)
            throw Error(o(340));
          Sa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ct(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Sa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return w(We), null;
      case 4:
        return $e(), null;
      case 10:
        return hl(t.type), null;
      case 22:
      case 23:
        return Ct(t), Sc(), e !== null && w(Na), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return hl(et), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function am(e, t) {
    switch (ic(t), t.tag) {
      case 3:
        hl(et), $e();
        break;
      case 26:
      case 27:
      case 5:
        oa(t);
        break;
      case 4:
        $e();
        break;
      case 31:
        t.memoizedState !== null && Ct(t);
        break;
      case 13:
        Ct(t);
        break;
      case 19:
        w(We);
        break;
      case 10:
        hl(t.type);
        break;
      case 22:
      case 23:
        Ct(t), Sc(), e !== null && w(Na);
        break;
      case 24:
        hl(et);
    }
  }
  function ui(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        l = i;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var u = l.create, f = l.inst;
            a = u(), f.destroy = a;
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (d) {
      Ae(t, t.return, d);
    }
  }
  function Ql(e, t, l) {
    try {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, d = f.destroy;
            if (d !== void 0) {
              f.destroy = void 0, i = t;
              var b = l, T = d;
              try {
                T();
              } catch (C) {
                Ae(
                  i,
                  b,
                  C
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (C) {
      Ae(t, t.return, C);
    }
  }
  function nm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Kf(t, l);
      } catch (a) {
        Ae(e, e.return, a);
      }
    }
  }
  function im(e, t, l) {
    l.props = Aa(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ae(e, t, a);
    }
  }
  function si(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (i) {
      Ae(e, t, i);
    }
  }
  function ll(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (i) {
          Ae(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (i) {
          Ae(e, t, i);
        }
      else l.current = null;
  }
  function um(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (i) {
      Ae(e, e.return, i);
    }
  }
  function Ic(e, t, l) {
    try {
      var a = e.stateNode;
      o0(a, e.type, l, t), a[bt] = t;
    } catch (i) {
      Ae(e, e.return, i);
    }
  }
  function sm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Pl(e.type) || e.tag === 4;
  }
  function Pc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || sm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Pl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function er(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = rl));
    else if (a !== 4 && (a === 27 && Pl(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null))
      for (er(e, t, l), e = e.sibling; e !== null; )
        er(e, t, l), e = e.sibling;
  }
  function Eu(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (a !== 4 && (a === 27 && Pl(e.type) && (l = e.stateNode), e = e.child, e !== null))
      for (Eu(e, t, l), e = e.sibling; e !== null; )
        Eu(e, t, l), e = e.sibling;
  }
  function cm(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      ft(t, a, l), t[st] = e, t[bt] = l;
    } catch (u) {
      Ae(e, e.return, u);
    }
  }
  var bl = !1, at = !1, tr = !1, rm = typeof WeakSet == "function" ? WeakSet : Set, ut = null;
  function Xp(e, t) {
    if (e = e.containerInfo, xr = Qu, e = _f(e), Ks(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var i = a.anchorOffset, u = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break e;
            }
            var f = 0, d = -1, b = -1, T = 0, C = 0, H = e, A = null;
            t: for (; ; ) {
              for (var O; H !== l || i !== 0 && H.nodeType !== 3 || (d = f + i), H !== u || a !== 0 && H.nodeType !== 3 || (b = f + a), H.nodeType === 3 && (f += H.nodeValue.length), (O = H.firstChild) !== null; )
                A = H, H = O;
              for (; ; ) {
                if (H === e) break t;
                if (A === l && ++T === i && (d = f), A === u && ++C === a && (b = f), (O = H.nextSibling) !== null) break;
                H = A, A = H.parentNode;
              }
              H = O;
            }
            l = d === -1 || b === -1 ? null : { start: d, end: b };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Nr = { focusedElem: e, selectionRange: l }, Qu = !1, ut = t; ut !== null; )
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
                e = void 0, l = t, i = u.memoizedProps, u = u.memoizedState, a = l.stateNode;
                try {
                  var Q = Aa(
                    l.type,
                    i
                  );
                  e = a.getSnapshotBeforeUpdate(
                    Q,
                    u
                  ), a.__reactInternalSnapshotBeforeUpdate = e;
                } catch (le) {
                  Ae(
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
  function om(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        _l(e, l), a & 4 && ui(5, l);
        break;
      case 1:
        if (_l(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              Ae(l, l.return, f);
            }
          else {
            var i = Aa(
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
              Ae(
                l,
                l.return,
                f
              );
            }
          }
        a & 64 && nm(l), a & 512 && si(l, l.return);
        break;
      case 3:
        if (_l(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            Kf(e, t);
          } catch (f) {
            Ae(l, l.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && cm(l);
      case 26:
      case 5:
        _l(e, l), t === null && a & 4 && um(l), a & 512 && si(l, l.return);
        break;
      case 12:
        _l(e, l);
        break;
      case 31:
        _l(e, l), a & 4 && mm(e, l);
        break;
      case 13:
        _l(e, l), a & 4 && hm(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = Ip.bind(
          null,
          l
        ), y0(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || bl, !a) {
          t = t !== null && t.memoizedState !== null || at, i = bl;
          var u = at;
          bl = a, (at = t) && !u ? xl(
            e,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : _l(e, l), bl = i, at = u;
        }
        break;
      case 30:
        break;
      default:
        _l(e, l);
    }
  }
  function fm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, fm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ds(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, _t = !1;
  function Sl(e, t, l) {
    for (l = l.child; l !== null; )
      dm(e, t, l), l = l.sibling;
  }
  function dm(e, t, l) {
    if (At && typeof At.onCommitFiberUnmount == "function")
      try {
        At.onCommitFiberUnmount(sl, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        at || ll(l, t), Sl(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        at || ll(l, t);
        var a = Xe, i = _t;
        Pl(l.type) && (Xe = l.stateNode, _t = !1), Sl(
          e,
          t,
          l
        ), vi(l.stateNode), Xe = a, _t = i;
        break;
      case 5:
        at || ll(l, t);
      case 6:
        if (a = Xe, i = _t, Xe = null, Sl(
          e,
          t,
          l
        ), Xe = a, _t = i, Xe !== null)
          if (_t)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(l.stateNode);
            } catch (u) {
              Ae(
                l,
                t,
                u
              );
            }
          else
            try {
              Xe.removeChild(l.stateNode);
            } catch (u) {
              Ae(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        Xe !== null && (_t ? (e = Xe, nh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Nn(e)) : nh(Xe, l.stateNode));
        break;
      case 4:
        a = Xe, i = _t, Xe = l.stateNode.containerInfo, _t = !0, Sl(
          e,
          t,
          l
        ), Xe = a, _t = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ql(2, l, t), at || Ql(4, l, t), Sl(
          e,
          t,
          l
        );
        break;
      case 1:
        at || (ll(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && im(
          l,
          t,
          a
        )), Sl(
          e,
          t,
          l
        );
        break;
      case 21:
        Sl(
          e,
          t,
          l
        );
        break;
      case 22:
        at = (a = at) || l.memoizedState !== null, Sl(
          e,
          t,
          l
        ), at = a;
        break;
      default:
        Sl(
          e,
          t,
          l
        );
    }
  }
  function mm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Nn(e);
      } catch (l) {
        Ae(t, t.return, l);
      }
    }
  }
  function hm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Nn(e);
      } catch (l) {
        Ae(t, t.return, l);
      }
  }
  function $p(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new rm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new rm()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Tu(e, t) {
    var l = $p(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var i = Pp.bind(null, e, a);
        a.then(i, i);
      }
    });
  }
  function xt(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var i = l[a], u = e, f = t, d = f;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (Pl(d.type)) {
                Xe = d.stateNode, _t = !1;
                break e;
              }
              break;
            case 5:
              Xe = d.stateNode, _t = !1;
              break e;
            case 3:
            case 4:
              Xe = d.stateNode.containerInfo, _t = !0;
              break e;
          }
          d = d.return;
        }
        if (Xe === null) throw Error(o(160));
        dm(u, f, i), Xe = null, _t = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        gm(t, e), t = t.sibling;
  }
  var Jt = null;
  function gm(e, t) {
    var l = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        xt(t, e), Nt(e), a & 4 && (Ql(3, e, e.return), ui(3, e), Ql(5, e, e.return));
        break;
      case 1:
        xt(t, e), Nt(e), a & 512 && (at || l === null || ll(l, l.return)), a & 64 && bl && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var i = Jt;
        if (xt(t, e), Nt(e), a & 512 && (at || l === null || ll(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  a = e.type, l = e.memoizedProps, i = i.ownerDocument || i;
                  t: switch (a) {
                    case "title":
                      u = i.getElementsByTagName("title")[0], (!u || u[Un] || u[st] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = i.createElement(a), i.head.insertBefore(
                        u,
                        i.querySelector("head > title")
                      )), ft(u, a, l), u[st] = e, it(u), a = u;
                      break e;
                    case "link":
                      var f = gh(
                        "link",
                        "href",
                        i
                      ).get(a + (l.href || ""));
                      if (f) {
                        for (var d = 0; d < f.length; d++)
                          if (u = f[d], u.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && u.getAttribute("rel") === (l.rel == null ? null : l.rel) && u.getAttribute("title") === (l.title == null ? null : l.title) && u.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                            f.splice(d, 1);
                            break t;
                          }
                      }
                      u = i.createElement(a), ft(u, a, l), i.head.appendChild(u);
                      break;
                    case "meta":
                      if (f = gh(
                        "meta",
                        "content",
                        i
                      ).get(a + (l.content || ""))) {
                        for (d = 0; d < f.length; d++)
                          if (u = f[d], u.getAttribute("content") === (l.content == null ? null : "" + l.content) && u.getAttribute("name") === (l.name == null ? null : l.name) && u.getAttribute("property") === (l.property == null ? null : l.property) && u.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && u.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                            f.splice(d, 1);
                            break t;
                          }
                      }
                      u = i.createElement(a), ft(u, a, l), i.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  u[st] = e, it(u), a = u;
                }
                e.stateNode = a;
              } else
                vh(
                  i,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = hh(
                i,
                a,
                e.memoizedProps
              );
          else
            u !== a ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, a === null ? vh(
              i,
              e.type,
              e.stateNode
            ) : hh(
              i,
              a,
              e.memoizedProps
            )) : a === null && e.stateNode !== null && Ic(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        xt(t, e), Nt(e), a & 512 && (at || l === null || ll(l, l.return)), l !== null && a & 4 && Ic(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (xt(t, e), Nt(e), a & 512 && (at || l === null || ll(l, l.return)), e.flags & 32) {
          i = e.stateNode;
          try {
            Va(i, "");
          } catch (Q) {
            Ae(e, e.return, Q);
          }
        }
        a & 4 && e.stateNode != null && (i = e.memoizedProps, Ic(
          e,
          i,
          l !== null ? l.memoizedProps : i
        )), a & 1024 && (tr = !0);
        break;
      case 6:
        if (xt(t, e), Nt(e), a & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          a = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = a;
          } catch (Q) {
            Ae(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (ku = null, i = Jt, Jt = Gu(t.containerInfo), xt(t, e), Jt = i, Nt(e), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Nn(t.containerInfo);
          } catch (Q) {
            Ae(e, e.return, Q);
          }
        tr && (tr = !1, vm(e));
        break;
      case 4:
        a = Jt, Jt = Gu(
          e.stateNode.containerInfo
        ), xt(t, e), Nt(e), Jt = a;
        break;
      case 12:
        xt(t, e), Nt(e);
        break;
      case 31:
        xt(t, e), Nt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Tu(e, a)));
        break;
      case 13:
        xt(t, e), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Au = Le()), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Tu(e, a)));
        break;
      case 22:
        i = e.memoizedState !== null;
        var b = l !== null && l.memoizedState !== null, T = bl, C = at;
        if (bl = T || i, at = C || b, xt(t, e), at = C, bl = T, Nt(e), a & 8192)
          e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (l === null || b || bl || at || Ma(e)), l = null, t = e; ; ) {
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
                  Ae(b, b.return, Q);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                b = t;
                try {
                  b.stateNode.nodeValue = i ? "" : b.memoizedProps;
                } catch (Q) {
                  Ae(b, b.return, Q);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                b = t;
                try {
                  var O = b.stateNode;
                  i ? ih(O, !0) : ih(b.stateNode, !1);
                } catch (Q) {
                  Ae(b, b.return, Q);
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
        a & 4 && (a = e.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Tu(e, l))));
        break;
      case 19:
        xt(t, e), Nt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Tu(e, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        xt(t, e), Nt(e);
    }
  }
  function Nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (sm(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var i = l.stateNode, u = Pc(e);
            Eu(e, u, i);
            break;
          case 5:
            var f = l.stateNode;
            l.flags & 32 && (Va(f, ""), l.flags &= -33);
            var d = Pc(e);
            Eu(e, d, f);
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
      } catch (C) {
        Ae(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function vm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        vm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function _l(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        om(e, t.alternate, t), t = t.sibling;
  }
  function Ma(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ql(4, t, t.return), Ma(t);
          break;
        case 1:
          ll(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && im(
            t,
            t.return,
            l
          ), Ma(t);
          break;
        case 27:
          vi(t.stateNode);
        case 26:
        case 5:
          ll(t, t.return), Ma(t);
          break;
        case 22:
          t.memoizedState === null && Ma(t);
          break;
        case 30:
          Ma(t);
          break;
        default:
          Ma(t);
      }
      e = e.sibling;
    }
  }
  function xl(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate, i = e, u = t, f = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          xl(
            i,
            u,
            l
          ), ui(4, u);
          break;
        case 1:
          if (xl(
            i,
            u,
            l
          ), a = u, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (T) {
              Ae(a, a.return, T);
            }
          if (a = u, i = a.updateQueue, i !== null) {
            var d = a.stateNode;
            try {
              var b = i.shared.hiddenCallbacks;
              if (b !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < b.length; i++)
                  Zf(b[i], d);
            } catch (T) {
              Ae(a, a.return, T);
            }
          }
          l && f & 64 && nm(u), si(u, u.return);
          break;
        case 27:
          cm(u);
        case 26:
        case 5:
          xl(
            i,
            u,
            l
          ), l && a === null && f & 4 && um(u), si(u, u.return);
          break;
        case 12:
          xl(
            i,
            u,
            l
          );
          break;
        case 31:
          xl(
            i,
            u,
            l
          ), l && f & 4 && mm(i, u);
          break;
        case 13:
          xl(
            i,
            u,
            l
          ), l && f & 4 && hm(i, u);
          break;
        case 22:
          u.memoizedState === null && xl(
            i,
            u,
            l
          ), si(u, u.return);
          break;
        case 30:
          break;
        default:
          xl(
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
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Zn(l));
  }
  function ar(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Zn(e));
  }
  function Ft(e, t, l, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        pm(
          e,
          t,
          l,
          a
        ), t = t.sibling;
  }
  function pm(e, t, l, a) {
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ft(
          e,
          t,
          l,
          a
        ), i & 2048 && ui(9, t);
        break;
      case 1:
        Ft(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Ft(
          e,
          t,
          l,
          a
        ), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Zn(e)));
        break;
      case 12:
        if (i & 2048) {
          Ft(
            e,
            t,
            l,
            a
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
            Ae(t, t.return, b);
          }
        } else
          Ft(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Ft(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Ft(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, f = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? Ft(
          e,
          t,
          l,
          a
        ) : ci(e, t) : u._visibility & 2 ? Ft(
          e,
          t,
          l,
          a
        ) : (u._visibility |= 2, dn(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), i & 2048 && lr(f, t);
        break;
      case 24:
        Ft(
          e,
          t,
          l,
          a
        ), i & 2048 && ar(t.alternate, t);
        break;
      default:
        Ft(
          e,
          t,
          l,
          a
        );
    }
  }
  function dn(e, t, l, a, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, f = t, d = l, b = a, T = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          dn(
            u,
            f,
            d,
            b,
            i
          ), ui(8, f);
          break;
        case 23:
          break;
        case 22:
          var C = f.stateNode;
          f.memoizedState !== null ? C._visibility & 2 ? dn(
            u,
            f,
            d,
            b,
            i
          ) : ci(
            u,
            f
          ) : (C._visibility |= 2, dn(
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
          dn(
            u,
            f,
            d,
            b,
            i
          ), i && T & 2048 && ar(f.alternate, f);
          break;
        default:
          dn(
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
  function ci(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, i = a.flags;
        switch (a.tag) {
          case 22:
            ci(l, a), i & 2048 && lr(
              a.alternate,
              a
            );
            break;
          case 24:
            ci(l, a), i & 2048 && ar(a.alternate, a);
            break;
          default:
            ci(l, a);
        }
        t = t.sibling;
      }
  }
  var ri = 8192;
  function mn(e, t, l) {
    if (e.subtreeFlags & ri)
      for (e = e.child; e !== null; )
        ym(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function ym(e, t, l) {
    switch (e.tag) {
      case 26:
        mn(
          e,
          t,
          l
        ), e.flags & ri && e.memoizedState !== null && O0(
          l,
          Jt,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        mn(
          e,
          t,
          l
        );
        break;
      case 3:
      case 4:
        var a = Jt;
        Jt = Gu(e.stateNode.containerInfo), mn(
          e,
          t,
          l
        ), Jt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = ri, ri = 16777216, mn(
          e,
          t,
          l
        ), ri = a) : mn(
          e,
          t,
          l
        ));
        break;
      default:
        mn(
          e,
          t,
          l
        );
    }
  }
  function bm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function oi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ut = a, _m(
            a,
            e
          );
        }
      bm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Sm(e), e = e.sibling;
  }
  function Sm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        oi(e), e.flags & 2048 && Ql(9, e, e.return);
        break;
      case 3:
        oi(e);
        break;
      case 12:
        oi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ru(e)) : oi(e);
        break;
      default:
        oi(e);
    }
  }
  function Ru(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ut = a, _m(
            a,
            e
          );
        }
      bm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ql(8, t, t.return), Ru(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Ru(t));
          break;
        default:
          Ru(t);
      }
      e = e.sibling;
    }
  }
  function _m(e, t) {
    for (; ut !== null; ) {
      var l = ut;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Ql(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Zn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, ut = a;
      else
        e: for (l = e; ut !== null; ) {
          a = ut;
          var i = a.sibling, u = a.return;
          if (fm(a), a === l) {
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
  var Vp = {
    getCacheForType: function(e) {
      var t = rt(et), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return rt(et).controller.signal;
    }
  }, Qp = typeof WeakMap == "function" ? WeakMap : Map, Ee = 0, Ue = null, me = null, ge = 0, Re = 0, Ut = null, Zl = !1, hn = !1, nr = !1, Nl = 0, Ze = 0, Kl = 0, Oa = 0, ir = 0, wt = 0, gn = 0, fi = null, jt = null, ur = !1, Au = 0, xm = 0, Mu = 1 / 0, Ou = null, Jl = null, nt = 0, Fl = null, vn = null, jl = 0, sr = 0, cr = null, Nm = null, di = 0, rr = null;
  function Ht() {
    return (Ee & 2) !== 0 && ge !== 0 ? ge & -ge : z.T !== null ? gr() : qo();
  }
  function jm() {
    if (wt === 0)
      if ((ge & 536870912) === 0 || ye) {
        var e = qi;
        qi <<= 1, (qi & 3932160) === 0 && (qi = 262144), wt = e;
      } else wt = 536870912;
    return e = zt.current, e !== null && (e.flags |= 32), wt;
  }
  function Et(e, t, l) {
    (e === Ue && (Re === 2 || Re === 9) || e.cancelPendingCommit !== null) && (pn(e, 0), Wl(
      e,
      ge,
      wt,
      !1
    )), Cn(e, l), ((Ee & 2) === 0 || e !== Ue) && (e === Ue && ((Ee & 2) === 0 && (Oa |= l), Ze === 4 && Wl(
      e,
      ge,
      wt,
      !1
    )), al(e));
  }
  function Em(e, t, l) {
    if ((Ee & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || zn(e, t), i = a ? Jp(e, t) : fr(e, t, !0), u = a;
    do {
      if (i === 0) {
        hn && !a && Wl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !Zp(l)) {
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
              i = fi;
              var b = d.current.memoizedState.isDehydrated;
              if (b && (pn(d, f).flags |= 256), f = fr(
                d,
                f,
                !1
              ), f !== 2) {
                if (nr && !b) {
                  d.errorRecoveryDisabledLanes |= u, Oa |= u, i = 4;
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
          pn(e, 0), Wl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = i, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Wl(
                a,
                t,
                wt,
                !Zl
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
          if ((t & 62914560) === t && (i = Au + 300 - Le(), 10 < i)) {
            if (Wl(
              a,
              t,
              wt,
              !Zl
            ), Gi(a, 0, !0) !== 0) break e;
            jl = t, a.timeoutHandle = lh(
              Tm.bind(
                null,
                a,
                l,
                jt,
                Ou,
                ur,
                t,
                wt,
                Oa,
                gn,
                Zl,
                u,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          Tm(
            a,
            l,
            jt,
            Ou,
            ur,
            t,
            wt,
            Oa,
            gn,
            Zl,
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
  function Tm(e, t, l, a, i, u, f, d, b, T, C, H, A, O) {
    if (e.timeoutHandle = -1, H = t.subtreeFlags, H & 8192 || (H & 16785408) === 16785408) {
      H = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: rl
      }, ym(
        t,
        u,
        H
      );
      var Q = (u & 62914560) === u ? Au - Le() : (u & 4194048) === u ? xm - Le() : 0;
      if (Q = D0(
        H,
        Q
      ), Q !== null) {
        jl = u, e.cancelPendingCommit = Q(
          Um.bind(
            null,
            e,
            t,
            u,
            l,
            a,
            i,
            f,
            d,
            b,
            C,
            H,
            null,
            A,
            O
          )
        ), Wl(e, u, f, !T);
        return;
      }
    }
    Um(
      e,
      t,
      u,
      l,
      a,
      i,
      f,
      d,
      b
    );
  }
  function Zp(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var i = l[a], u = i.getSnapshot;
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
  function Wl(e, t, l, a) {
    t &= ~ir, t &= ~Oa, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var u = 31 - Mt(i), f = 1 << u;
      a[u] = -1, i &= ~f;
    }
    l !== 0 && wo(e, l, t);
  }
  function Du() {
    return (Ee & 6) === 0 ? (mi(0), !1) : !0;
  }
  function or() {
    if (me !== null) {
      if (Re === 0)
        var e = me.return;
      else
        e = me, ml = _a = null, Tc(e), sn = null, Jn = 0, e = me;
      for (; e !== null; )
        am(e.alternate, e), e = e.return;
      me = null;
    }
  }
  function pn(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && (e.timeoutHandle = -1, m0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), jl = 0, or(), Ue = e, me = l = fl(e.current, null), ge = t, Re = 0, Ut = null, Zl = !1, hn = zn(e, t), nr = !1, gn = wt = ir = Oa = Kl = Ze = 0, jt = fi = null, ur = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var i = 31 - Mt(a), u = 1 << i;
        t |= e[i], a &= ~u;
      }
    return Nl = t, Ii(), l;
  }
  function Rm(e, t) {
    re = null, z.H = ai, t === un || t === uu ? (t = Xf(), Re = 3) : t === hc ? (t = Xf(), Re = 4) : Re = t === kc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ut = t, me === null && (Ze = 1, Su(
      e,
      Yt(t, e.current)
    ));
  }
  function Am() {
    var e = zt.current;
    return e === null ? !0 : (ge & 4194048) === ge ? Vt === null : (ge & 62914560) === ge || (ge & 536870912) !== 0 ? e === Vt : !1;
  }
  function Mm() {
    var e = z.H;
    return z.H = ai, e === null ? ai : e;
  }
  function Om() {
    var e = z.A;
    return z.A = Vp, e;
  }
  function zu() {
    Ze = 4, Zl || (ge & 4194048) !== ge && zt.current !== null || (hn = !0), (Kl & 134217727) === 0 && (Oa & 134217727) === 0 || Ue === null || Wl(
      Ue,
      ge,
      wt,
      !1
    );
  }
  function fr(e, t, l) {
    var a = Ee;
    Ee |= 2;
    var i = Mm(), u = Om();
    (Ue !== e || ge !== t) && (Ou = null, pn(e, t)), t = !1;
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
              zt.current === null && (t = !0);
              var T = Re;
              if (Re = 0, Ut = null, yn(e, d, b, T), l && hn) {
                f = 0;
                break e;
              }
              break;
            default:
              T = Re, Re = 0, Ut = null, yn(e, d, b, T);
          }
        }
        Kp(), f = Ze;
        break;
      } catch (C) {
        Rm(e, C);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ml = _a = null, Ee = a, z.H = i, z.A = u, me === null && (Ue = null, ge = 0, Ii()), f;
  }
  function Kp() {
    for (; me !== null; ) Dm(me);
  }
  function Jp(e, t) {
    var l = Ee;
    Ee |= 2;
    var a = Mm(), i = Om();
    Ue !== e || ge !== t ? (Ou = null, Mu = Le() + 500, pn(e, t)) : hn = zn(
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
              Re = 0, Ut = null, yn(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Yf(u)) {
                Re = 0, Ut = null, zm(t);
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
              Yf(u) ? (Re = 0, Ut = null, zm(t)) : (Re = 0, Ut = null, yn(e, t, u, 7));
              break;
            case 5:
              var f = null;
              switch (me.tag) {
                case 26:
                  f = me.memoizedState;
                case 5:
                case 27:
                  var d = me;
                  if (f ? ph(f) : d.stateNode.complete) {
                    Re = 0, Ut = null;
                    var b = d.sibling;
                    if (b !== null) me = b;
                    else {
                      var T = d.return;
                      T !== null ? (me = T, Cu(T)) : me = null;
                    }
                    break t;
                  }
              }
              Re = 0, Ut = null, yn(e, t, u, 5);
              break;
            case 6:
              Re = 0, Ut = null, yn(e, t, u, 6);
              break;
            case 8:
              or(), Ze = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        Fp();
        break;
      } catch (C) {
        Rm(e, C);
      }
    while (!0);
    return ml = _a = null, z.H = a, z.A = i, Ee = l, me !== null ? 0 : (Ue = null, ge = 0, Ii(), Ze);
  }
  function Fp() {
    for (; me !== null && !pt(); )
      Dm(me);
  }
  function Dm(e) {
    var t = tm(e.alternate, e, Nl);
    e.memoizedProps = e.pendingProps, t === null ? Cu(e) : me = t;
  }
  function zm(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Jd(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ge
        );
        break;
      case 11:
        t = Jd(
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
        am(l, t), t = me = Of(t, Nl), t = tm(l, t, Nl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Cu(e) : me = t;
  }
  function yn(e, t, l, a) {
    ml = _a = null, Tc(t), sn = null, Jn = 0;
    var i = t.return;
    try {
      if (qp(
        e,
        i,
        t,
        l,
        ge
      )) {
        Ze = 1, Su(
          e,
          Yt(l, e.current)
        ), me = null;
        return;
      }
    } catch (u) {
      if (i !== null) throw me = i, u;
      Ze = 1, Su(
        e,
        Yt(l, e.current)
      ), me = null;
      return;
    }
    t.flags & 32768 ? (ye || a === 1 ? e = !0 : hn || (ge & 536870912) !== 0 ? e = !1 : (Zl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = zt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Cm(t, e)) : Cu(t);
  }
  function Cu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Cm(
          t,
          Zl
        );
        return;
      }
      e = t.return;
      var l = Yp(
        t.alternate,
        t,
        Nl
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
  function Cm(e, t) {
    do {
      var l = kp(e.alternate, e);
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
  function Um(e, t, l, a, i, u, f, d, b) {
    e.cancelPendingCommit = null;
    do
      Uu();
    while (nt !== 0);
    if ((Ee & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= Ps, Mv(
        e,
        l,
        u,
        f,
        d,
        b
      ), e === Ue && (me = Ue = null, ge = 0), vn = t, Fl = e, jl = l, sr = u, cr = i, Nm = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, e0(da, function() {
        return Lm(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null, i = Y.p, Y.p = 2, f = Ee, Ee |= 4;
        try {
          Xp(e, t, l);
        } finally {
          Ee = f, Y.p = i, z.T = a;
        }
      }
      nt = 1, wm(), Hm(), Bm();
    }
  }
  function wm() {
    if (nt === 1) {
      nt = 0;
      var e = Fl, t = vn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = z.T, z.T = null;
        var a = Y.p;
        Y.p = 2;
        var i = Ee;
        Ee |= 4;
        try {
          gm(t, e);
          var u = Nr, f = _f(e.containerInfo), d = u.focusedElem, b = u.selectionRange;
          if (f !== d && d && d.ownerDocument && Sf(
            d.ownerDocument.documentElement,
            d
          )) {
            if (b !== null && Ks(d)) {
              var T = b.start, C = b.end;
              if (C === void 0 && (C = T), "selectionStart" in d)
                d.selectionStart = T, d.selectionEnd = Math.min(
                  C,
                  d.value.length
                );
              else {
                var H = d.ownerDocument || document, A = H && H.defaultView || window;
                if (A.getSelection) {
                  var O = A.getSelection(), Q = d.textContent.length, le = Math.min(b.start, Q), ze = b.end === void 0 ? le : Math.min(b.end, Q);
                  !O.extend && le > ze && (f = ze, ze = le, le = f);
                  var N = bf(
                    d,
                    le
                  ), S = bf(
                    d,
                    ze
                  );
                  if (N && S && (O.rangeCount !== 1 || O.anchorNode !== N.node || O.anchorOffset !== N.offset || O.focusNode !== S.node || O.focusOffset !== S.offset)) {
                    var E = H.createRange();
                    E.setStart(N.node, N.offset), O.removeAllRanges(), le > ze ? (O.addRange(E), O.extend(S.node, S.offset)) : (E.setEnd(S.node, S.offset), O.addRange(E));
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
          Qu = !!xr, Nr = xr = null;
        } finally {
          Ee = i, Y.p = a, z.T = l;
        }
      }
      e.current = t, nt = 2;
    }
  }
  function Hm() {
    if (nt === 2) {
      nt = 0;
      var e = Fl, t = vn, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = z.T, z.T = null;
        var a = Y.p;
        Y.p = 2;
        var i = Ee;
        Ee |= 4;
        try {
          om(e, t.alternate, t);
        } finally {
          Ee = i, Y.p = a, z.T = l;
        }
      }
      nt = 3;
    }
  }
  function Bm() {
    if (nt === 4 || nt === 3) {
      nt = 0, Fe();
      var e = Fl, t = vn, l = jl, a = Nm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? nt = 5 : (nt = 0, vn = Fl = null, qm(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (i === 0 && (Jl = null), Ms(l), t = t.stateNode, At && typeof At.onCommitFiberRoot == "function")
        try {
          At.onCommitFiberRoot(
            sl,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        t = z.T, i = Y.p, Y.p = 2, z.T = null;
        try {
          for (var u = e.onRecoverableError, f = 0; f < a.length; f++) {
            var d = a[f];
            u(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          z.T = t, Y.p = i;
        }
      }
      (jl & 3) !== 0 && Uu(), al(e), i = e.pendingLanes, (l & 261930) !== 0 && (i & 42) !== 0 ? e === rr ? di++ : (di = 0, rr = e) : di = 0, mi(0);
    }
  }
  function qm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Zn(t)));
  }
  function Uu() {
    return wm(), Hm(), Bm(), Lm();
  }
  function Lm() {
    if (nt !== 5) return !1;
    var e = Fl, t = sr;
    sr = 0;
    var l = Ms(jl), a = z.T, i = Y.p;
    try {
      Y.p = 32 > l ? 32 : l, z.T = null, l = cr, cr = null;
      var u = Fl, f = jl;
      if (nt = 0, vn = Fl = null, jl = 0, (Ee & 6) !== 0) throw Error(o(331));
      var d = Ee;
      if (Ee |= 4, Sm(u.current), pm(
        u,
        u.current,
        f,
        l
      ), Ee = d, mi(0, !1), At && typeof At.onPostCommitFiberRoot == "function")
        try {
          At.onPostCommitFiberRoot(sl, u);
        } catch {
        }
      return !0;
    } finally {
      Y.p = i, z.T = a, qm(e, t);
    }
  }
  function Gm(e, t, l) {
    t = Yt(l, t), t = Yc(e.stateNode, t, 2), e = Xl(e, t, 2), e !== null && (Cn(e, 2), al(e));
  }
  function Ae(e, t, l) {
    if (e.tag === 3)
      Gm(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Gm(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Jl === null || !Jl.has(a))) {
            e = Yt(l, e), l = Yd(2), a = Xl(t, l, 2), a !== null && (kd(
              l,
              a,
              t,
              e
            ), Cn(a, 2), al(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function dr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Qp();
      var i = /* @__PURE__ */ new Set();
      a.set(t, i);
    } else
      i = a.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(t, i));
    i.has(l) || (nr = !0, i.add(l), e = Wp.bind(null, e, t, l), t.then(e, e));
  }
  function Wp(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ue === e && (ge & l) === l && (Ze === 4 || Ze === 3 && (ge & 62914560) === ge && 300 > Le() - Au ? (Ee & 2) === 0 && pn(e, 0) : ir |= l, gn === ge && (gn = 0)), al(e);
  }
  function Ym(e, t) {
    t === 0 && (t = Uo()), e = ya(e, t), e !== null && (Cn(e, t), al(e));
  }
  function Ip(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Ym(e, l);
  }
  function Pp(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, i = e.memoizedState;
        i !== null && (l = i.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), Ym(e, l);
  }
  function e0(e, t) {
    return qe(e, t);
  }
  var wu = null, bn = null, mr = !1, Hu = !1, hr = !1, Il = 0;
  function al(e) {
    e !== bn && e.next === null && (bn === null ? wu = bn = e : bn = bn.next = e), Hu = !0, mr || (mr = !0, l0());
  }
  function mi(e, t) {
    if (!hr && Hu) {
      hr = !0;
      do
        for (var l = !1, a = wu; a !== null; ) {
          if (e !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var u = 0;
            else {
              var f = a.suspendedLanes, d = a.pingedLanes;
              u = (1 << 31 - Mt(42 | e) + 1) - 1, u &= i & ~(f & ~d), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Vm(a, u));
          } else
            u = ge, u = Gi(
              a,
              a === Ue ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || zn(a, u) || (l = !0, Vm(a, u));
          a = a.next;
        }
      while (l);
      hr = !1;
    }
  }
  function t0() {
    km();
  }
  function km() {
    Hu = mr = !1;
    var e = 0;
    Il !== 0 && d0() && (e = Il);
    for (var t = Le(), l = null, a = wu; a !== null; ) {
      var i = a.next, u = Xm(a, t);
      u === 0 ? (a.next = null, l === null ? wu = i : l.next = i, i === null && (bn = l)) : (l = a, (e !== 0 || (u & 3) !== 0) && (Hu = !0)), a = i;
    }
    nt !== 0 && nt !== 5 || mi(e), Il !== 0 && (Il = 0);
  }
  function Xm(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, i = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - Mt(u), d = 1 << f, b = i[f];
      b === -1 ? ((d & l) === 0 || (d & a) !== 0) && (i[f] = Av(d, t)) : b <= t && (e.expiredLanes |= d), u &= ~d;
    }
    if (t = Ue, l = ge, l = Gi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Re === 2 || Re === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && vt(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || zn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && vt(a), Ms(l)) {
        case 2:
        case 8:
          l = On;
          break;
        case 32:
          l = da;
          break;
        case 268435456:
          l = Bt;
          break;
        default:
          l = da;
      }
      return a = $m.bind(null, e), l = qe(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && vt(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function $m(e, t) {
    if (nt !== 0 && nt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Uu() && e.callbackNode !== l)
      return null;
    var a = ge;
    return a = Gi(
      e,
      e === Ue ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Em(e, a, t), Xm(e, Le()), e.callbackNode != null && e.callbackNode === l ? $m.bind(null, e) : null);
  }
  function Vm(e, t) {
    if (Uu()) return null;
    Em(e, t, !0);
  }
  function l0() {
    h0(function() {
      (Ee & 6) !== 0 ? qe(
        Cl,
        t0
      ) : km();
    });
  }
  function gr() {
    if (Il === 0) {
      var e = an;
      e === 0 && (e = Bi, Bi <<= 1, (Bi & 261888) === 0 && (Bi = 256)), Il = e;
    }
    return Il;
  }
  function Qm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : $i("" + e);
  }
  function Zm(e, t) {
    var l = t.ownerDocument.createElement("input");
    return l.name = t.name, l.value = t.value, e.id && l.setAttribute("form", e.id), t.parentNode.insertBefore(l, t), e = new FormData(e), l.parentNode.removeChild(l), e;
  }
  function a0(e, t, l, a, i) {
    if (t === "submit" && l && l.stateNode === i) {
      var u = Qm(
        (i[bt] || null).action
      ), f = a.submitter;
      f && (t = (t = f[bt] || null) ? Qm(t.formAction) : f.getAttribute("formAction"), t !== null && (u = t, f = null));
      var d = new Ki(
        "action",
        "action",
        null,
        a,
        i
      );
      e.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Il !== 0) {
                  var b = f ? Zm(i, f) : new FormData(i);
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
                typeof u == "function" && (d.preventDefault(), b = f ? Zm(i, f) : new FormData(i), wc(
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
    var pr = Is[vr], n0 = pr.toLowerCase(), i0 = pr[0].toUpperCase() + pr.slice(1);
    Kt(
      n0,
      "on" + i0
    );
  }
  Kt(jf, "onAnimationEnd"), Kt(Ef, "onAnimationIteration"), Kt(Tf, "onAnimationStart"), Kt("dblclick", "onDoubleClick"), Kt("focusin", "onFocus"), Kt("focusout", "onBlur"), Kt(_p, "onTransitionRun"), Kt(xp, "onTransitionStart"), Kt(Np, "onTransitionCancel"), Kt(Rf, "onTransitionEnd"), Xa("onMouseEnter", ["mouseout", "mouseover"]), Xa("onMouseLeave", ["mouseout", "mouseover"]), Xa("onPointerEnter", ["pointerout", "pointerover"]), Xa("onPointerLeave", ["pointerout", "pointerover"]), ha(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ha(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ha("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ha(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ha(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ha(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var hi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), u0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hi)
  );
  function Km(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], i = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var d = a[f], b = d.instance, T = d.currentTarget;
            if (d = d.listener, b !== u && i.isPropagationStopped())
              break e;
            u = d, i.currentTarget = T;
            try {
              u(i);
            } catch (C) {
              Wi(C);
            }
            i.currentTarget = null, u = b;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (d = a[f], b = d.instance, T = d.currentTarget, d = d.listener, b !== u && i.isPropagationStopped())
              break e;
            u = d, i.currentTarget = T;
            try {
              u(i);
            } catch (C) {
              Wi(C);
            }
            i.currentTarget = null, u = b;
          }
      }
    }
  }
  function he(e, t) {
    var l = t[Os];
    l === void 0 && (l = t[Os] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Jm(t, e, 2, !1), l.add(a));
  }
  function yr(e, t, l) {
    var a = 0;
    t && (a |= 4), Jm(
      l,
      e,
      a,
      t
    );
  }
  var Bu = "_reactListening" + Math.random().toString(36).slice(2);
  function br(e) {
    if (!e[Bu]) {
      e[Bu] = !0, Yo.forEach(function(l) {
        l !== "selectionchange" && (u0.has(l) || yr(l, !1, e), yr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Bu] || (t[Bu] = !0, yr("selectionchange", !1, t));
    }
  }
  function Jm(e, t, l, a) {
    switch (jh(t)) {
      case 2:
        var i = U0;
        break;
      case 8:
        i = w0;
        break;
      default:
        i = Ur;
    }
    l = i.bind(
      null,
      t,
      l,
      e
    ), i = void 0, !Ls || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), a ? i !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, l, !0) : i !== void 0 ? e.addEventListener(t, l, {
      passive: i
    }) : e.addEventListener(t, l, !1);
  }
  function Sr(e, t, l, a, i) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var d = a.stateNode.containerInfo;
          if (d === i) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var b = f.tag;
              if ((b === 3 || b === 4) && f.stateNode.containerInfo === i)
                return;
              f = f.return;
            }
          for (; d !== null; ) {
            if (f = Ga(d), f === null) return;
            if (b = f.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              a = u = f;
              continue e;
            }
            d = d.parentNode;
          }
        }
        a = a.return;
      }
    Po(function() {
      var T = u, C = Bs(l), H = [];
      e: {
        var A = Af.get(e);
        if (A !== void 0) {
          var O = Ki, Q = e;
          switch (e) {
            case "keypress":
              if (Qi(l) === 0) break e;
            case "keydown":
            case "keyup":
              O = Pv;
              break;
            case "focusin":
              Q = "focus", O = Xs;
              break;
            case "focusout":
              Q = "blur", O = Xs;
              break;
            case "beforeblur":
            case "afterblur":
              O = Xs;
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
              O = lf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = Yv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = lp;
              break;
            case jf:
            case Ef:
            case Tf:
              O = $v;
              break;
            case Rf:
              O = np;
              break;
            case "scroll":
            case "scrollend":
              O = Lv;
              break;
            case "wheel":
              O = up;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = Qv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = nf;
              break;
            case "toggle":
            case "beforetoggle":
              O = cp;
          }
          var le = (t & 4) !== 0, ze = !le && (e === "scroll" || e === "scrollend"), N = le ? A !== null ? A + "Capture" : null : A;
          le = [];
          for (var S = T, E; S !== null; ) {
            var U = S;
            if (E = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || E === null || N === null || (U = Hn(S, N), U != null && le.push(
              gi(S, U, E)
            )), ze) break;
            S = S.return;
          }
          0 < le.length && (A = new O(
            A,
            Q,
            null,
            l,
            C
          ), H.push({ event: A, listeners: le }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (A = e === "mouseover" || e === "pointerover", O = e === "mouseout" || e === "pointerout", A && l !== Hs && (Q = l.relatedTarget || l.fromElement) && (Ga(Q) || Q[La]))
            break e;
          if ((O || A) && (A = C.window === C ? C : (A = C.ownerDocument) ? A.defaultView || A.parentWindow : window, O ? (Q = l.relatedTarget || l.toElement, O = T, Q = Q ? Ga(Q) : null, Q !== null && (ze = g(Q), le = Q.tag, Q !== ze || le !== 5 && le !== 27 && le !== 6) && (Q = null)) : (O = null, Q = T), O !== Q)) {
            if (le = lf, U = "onMouseLeave", N = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (le = nf, U = "onPointerLeave", N = "onPointerEnter", S = "pointer"), ze = O == null ? A : wn(O), E = Q == null ? A : wn(Q), A = new le(
              U,
              S + "leave",
              O,
              l,
              C
            ), A.target = ze, A.relatedTarget = E, U = null, Ga(C) === T && (le = new le(
              N,
              S + "enter",
              Q,
              l,
              C
            ), le.target = E, le.relatedTarget = ze, U = le), ze = U, O && Q)
              t: {
                for (le = s0, N = O, S = Q, E = 0, U = N; U; U = le(U))
                  E++;
                U = 0;
                for (var W = S; W; W = le(W))
                  U++;
                for (; 0 < E - U; )
                  N = le(N), E--;
                for (; 0 < U - E; )
                  S = le(S), U--;
                for (; E--; ) {
                  if (N === S || S !== null && N === S.alternate) {
                    le = N;
                    break t;
                  }
                  N = le(N), S = le(S);
                }
                le = null;
              }
            else le = null;
            O !== null && Fm(
              H,
              A,
              O,
              le,
              !1
            ), Q !== null && ze !== null && Fm(
              H,
              ze,
              Q,
              le,
              !0
            );
          }
        }
        e: {
          if (A = T ? wn(T) : window, O = A.nodeName && A.nodeName.toLowerCase(), O === "select" || O === "input" && A.type === "file")
            var xe = mf;
          else if (ff(A))
            if (hf)
              xe = yp;
            else {
              xe = vp;
              var J = gp;
            }
          else
            O = A.nodeName, !O || O.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? T && ws(T.elementType) && (xe = mf) : xe = pp;
          if (xe && (xe = xe(e, T))) {
            df(
              H,
              xe,
              l,
              C
            );
            break e;
          }
          J && J(e, A, T), e === "focusout" && T && A.type === "number" && T.memoizedProps.value != null && Us(A, "number", A.value);
        }
        switch (J = T ? wn(T) : window, e) {
          case "focusin":
            (ff(J) || J.contentEditable === "true") && (Ja = J, Js = T, $n = null);
            break;
          case "focusout":
            $n = Js = Ja = null;
            break;
          case "mousedown":
            Fs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Fs = !1, xf(H, l, C);
            break;
          case "selectionchange":
            if (Sp) break;
          case "keydown":
          case "keyup":
            xf(H, l, C);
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
          Ka ? rf(e, l) && (ve = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ve = "onCompositionStart");
        ve && (uf && l.locale !== "ko" && (Ka || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && Ka && (oe = ef()) : (Hl = C, Gs = "value" in Hl ? Hl.value : Hl.textContent, Ka = !0)), J = qu(T, ve), 0 < J.length && (ve = new af(
          ve,
          e,
          null,
          l,
          C
        ), H.push({ event: ve, listeners: J }), oe ? ve.data = oe : (oe = of(l), oe !== null && (ve.data = oe)))), (oe = op ? fp(e, l) : dp(e, l)) && (ve = qu(T, "onBeforeInput"), 0 < ve.length && (J = new af(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          C
        ), H.push({
          event: J,
          listeners: ve
        }), J.data = oe)), a0(
          H,
          e,
          T,
          l,
          C
        );
      }
      Km(H, t);
    });
  }
  function gi(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function qu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var i = e, u = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || u === null || (i = Hn(e, l), i != null && a.unshift(
        gi(e, i, u)
      ), i = Hn(e, t), i != null && a.push(
        gi(e, i, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function s0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Fm(e, t, l, a, i) {
    for (var u = t._reactName, f = []; l !== null && l !== a; ) {
      var d = l, b = d.alternate, T = d.stateNode;
      if (d = d.tag, b !== null && b === a) break;
      d !== 5 && d !== 26 && d !== 27 || T === null || (b = T, i ? (T = Hn(l, u), T != null && f.unshift(
        gi(l, T, b)
      )) : i || (T = Hn(l, u), T != null && f.push(
        gi(l, T, b)
      ))), l = l.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var c0 = /\r\n?/g, r0 = /\u0000|\uFFFD/g;
  function Wm(e) {
    return (typeof e == "string" ? e : "" + e).replace(c0, `
`).replace(r0, "");
  }
  function Im(e, t) {
    return t = Wm(t), Wm(e) === t;
  }
  function De(e, t, l, a, i, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? t === "body" || t === "textarea" && a === "" || Va(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && Va(e, "" + a);
        break;
      case "className":
        ki(e, "class", a);
        break;
      case "tabIndex":
        ki(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ki(e, l, a);
        break;
      case "style":
        Wo(e, a, u);
        break;
      case "data":
        if (t !== "object") {
          ki(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = $i("" + a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (t !== "input" && De(e, t, "name", i.name, i, null), De(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), De(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), De(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (De(e, t, "encType", i.encType, i, null), De(e, t, "method", i.method, i, null), De(e, t, "target", i.target, i, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = $i("" + a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = rl);
        break;
      case "onScroll":
        a != null && he("scroll", e);
        break;
      case "onScrollEnd":
        a != null && he("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (i.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = $i("" + a), e.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "" + a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        he("beforetoggle", e), he("toggle", e), Yi(e, "popover", a);
        break;
      case "xlinkActuate":
        cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        cl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        cl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        cl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Yi(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Bv.get(l) || l, Yi(e, l, a));
    }
  }
  function _r(e, t, l, a, i, u) {
    switch (l) {
      case "style":
        Wo(e, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (i.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string" ? Va(e, a) : (typeof a == "number" || typeof a == "bigint") && Va(e, "" + a);
        break;
      case "onScroll":
        a != null && he("scroll", e);
        break;
      case "onScrollEnd":
        a != null && he("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = rl);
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
        if (!ko.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (i = l.endsWith("Capture"), t = l.slice(2, i ? l.length - 7 : void 0), u = e[bt] || null, u = u != null ? u[l] : null, typeof u == "function" && e.removeEventListener(t, u, i), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, a, i);
              break e;
            }
            l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Yi(e, l, a);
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
        var a = !1, i = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var f = l[u];
            if (f != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  De(e, t, u, f, l, null);
              }
          }
        i && De(e, t, "srcSet", l.srcSet, l, null), a && De(e, t, "src", l.src, l, null);
        return;
      case "input":
        he("invalid", e);
        var d = u = f = i = null, b = null, T = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var C = l[a];
            if (C != null)
              switch (a) {
                case "name":
                  i = C;
                  break;
                case "type":
                  f = C;
                  break;
                case "checked":
                  b = C;
                  break;
                case "defaultChecked":
                  T = C;
                  break;
                case "value":
                  u = C;
                  break;
                case "defaultValue":
                  d = C;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (C != null)
                    throw Error(o(137, t));
                  break;
                default:
                  De(e, t, a, C, l, null);
              }
          }
        Zo(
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
        he("invalid", e), a = f = u = null;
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
                a = d;
              default:
                De(e, t, i, d, l, null);
            }
        t = u, l = f, e.multiple = !!a, t != null ? $a(e, !!a, t, !1) : l != null && $a(e, !!a, l, !0);
        return;
      case "textarea":
        he("invalid", e), u = i = a = null;
        for (f in l)
          if (l.hasOwnProperty(f) && (d = l[f], d != null))
            switch (f) {
              case "value":
                a = d;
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
                De(e, t, f, d, l, null);
            }
        Jo(e, a, i, u);
        return;
      case "option":
        for (b in l)
          if (l.hasOwnProperty(b) && (a = l[b], a != null))
            switch (b) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                De(e, t, b, a, l, null);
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
        for (a = 0; a < hi.length; a++)
          he(hi[a], e);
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
          if (l.hasOwnProperty(T) && (a = l[T], a != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                De(e, t, T, a, l, null);
            }
        return;
      default:
        if (ws(t)) {
          for (C in l)
            l.hasOwnProperty(C) && (a = l[C], a !== void 0 && _r(
              e,
              t,
              C,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (d in l)
      l.hasOwnProperty(d) && (a = l[d], a != null && De(e, t, d, a, l, null));
  }
  function o0(e, t, l, a) {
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
        var i = null, u = null, f = null, d = null, b = null, T = null, C = null;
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
                a.hasOwnProperty(O) || De(e, t, O, null, a, H);
            }
        }
        for (var A in a) {
          var O = a[A];
          if (H = l[A], a.hasOwnProperty(A) && (O != null || H != null))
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
                C = O;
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
                O !== H && De(
                  e,
                  t,
                  A,
                  O,
                  a,
                  H
                );
            }
        }
        Cs(
          e,
          f,
          d,
          b,
          T,
          C,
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
                a.hasOwnProperty(u) || De(
                  e,
                  t,
                  u,
                  null,
                  a,
                  b
                );
            }
        for (i in a)
          if (u = a[i], b = l[i], a.hasOwnProperty(i) && (u != null || b != null))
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
                u !== b && De(
                  e,
                  t,
                  i,
                  u,
                  a,
                  b
                );
            }
        t = d, l = f, a = O, A != null ? $a(e, !!l, A, !1) : !!a != !!l && (t != null ? $a(e, !!l, t, !0) : $a(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        O = A = null;
        for (d in l)
          if (i = l[d], l.hasOwnProperty(d) && i != null && !a.hasOwnProperty(d))
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                De(e, t, d, null, a, i);
            }
        for (f in a)
          if (i = a[f], u = l[f], a.hasOwnProperty(f) && (i != null || u != null))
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
                i !== u && De(e, t, f, i, a, u);
            }
        Ko(e, A, O);
        return;
      case "option":
        for (var Q in l)
          if (A = l[Q], l.hasOwnProperty(Q) && A != null && !a.hasOwnProperty(Q))
            switch (Q) {
              case "selected":
                e.selected = !1;
                break;
              default:
                De(
                  e,
                  t,
                  Q,
                  null,
                  a,
                  A
                );
            }
        for (b in a)
          if (A = a[b], O = l[b], a.hasOwnProperty(b) && A !== O && (A != null || O != null))
            switch (b) {
              case "selected":
                e.selected = A && typeof A != "function" && typeof A != "symbol";
                break;
              default:
                De(
                  e,
                  t,
                  b,
                  A,
                  a,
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
          A = l[le], l.hasOwnProperty(le) && A != null && !a.hasOwnProperty(le) && De(e, t, le, null, a, A);
        for (T in a)
          if (A = a[T], O = l[T], a.hasOwnProperty(T) && A !== O && (A != null || O != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(o(137, t));
                break;
              default:
                De(
                  e,
                  t,
                  T,
                  A,
                  a,
                  O
                );
            }
        return;
      default:
        if (ws(t)) {
          for (var ze in l)
            A = l[ze], l.hasOwnProperty(ze) && A !== void 0 && !a.hasOwnProperty(ze) && _r(
              e,
              t,
              ze,
              void 0,
              a,
              A
            );
          for (C in a)
            A = a[C], O = l[C], !a.hasOwnProperty(C) || A === O || A === void 0 && O === void 0 || _r(
              e,
              t,
              C,
              A,
              a,
              O
            );
          return;
        }
    }
    for (var N in l)
      A = l[N], l.hasOwnProperty(N) && A != null && !a.hasOwnProperty(N) && De(e, t, N, null, a, A);
    for (H in a)
      A = a[H], O = l[H], !a.hasOwnProperty(H) || A === O || A == null && O == null || De(e, t, H, A, a, O);
  }
  function Pm(e) {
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
  function f0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var i = l[a], u = i.transferSize, f = i.initiatorType, d = i.duration;
        if (u && d && Pm(f)) {
          for (f = 0, d = i.responseEnd, a += 1; a < l.length; a++) {
            var b = l[a], T = b.startTime;
            if (T > d) break;
            var C = b.transferSize, H = b.initiatorType;
            C && Pm(H) && (b = b.responseEnd, f += C * (b < d ? 1 : (d - T) / (b - T)));
          }
          if (--a, t += 8 * (u + f) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var xr = null, Nr = null;
  function Lu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function eh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function th(e, t) {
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
  function d0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Er ? !1 : (Er = e, !0) : (Er = null, !1);
  }
  var lh = typeof setTimeout == "function" ? setTimeout : void 0, m0 = typeof clearTimeout == "function" ? clearTimeout : void 0, ah = typeof Promise == "function" ? Promise : void 0, h0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ah < "u" ? function(e) {
    return ah.resolve(null).then(e).catch(g0);
  } : lh;
  function g0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Pl(e) {
    return e === "head";
  }
  function nh(e, t) {
    var l = t, a = 0;
    do {
      var i = l.nextSibling;
      if (e.removeChild(l), i && i.nodeType === 8)
        if (l = i.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(i), Nn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          vi(e.ownerDocument.documentElement);
        else if (l === "head") {
          l = e.ownerDocument.head, vi(l);
          for (var u = l.firstChild; u; ) {
            var f = u.nextSibling, d = u.nodeName;
            u[Un] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = f;
          }
        } else
          l === "body" && vi(e.ownerDocument.body);
      l = i;
    } while (l);
    Nn(t);
  }
  function ih(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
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
          Tr(l), Ds(l);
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
  function v0(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var i = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Un])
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
      if (e = Qt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function p0(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function uh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Rr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Ar(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function y0(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Qt(e) {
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
  var Mr = null;
  function sh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Qt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function ch(e) {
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
  function rh(e, t, l) {
    switch (t = Lu(l), e) {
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
    Ds(e);
  }
  var Zt = /* @__PURE__ */ new Map(), oh = /* @__PURE__ */ new Set();
  function Gu(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var El = Y.d;
  Y.d = {
    f: b0,
    r: S0,
    D: _0,
    C: x0,
    L: N0,
    m: j0,
    X: T0,
    S: E0,
    M: R0
  };
  function b0() {
    var e = El.f(), t = Du();
    return e || t;
  }
  function S0(e) {
    var t = Ya(e);
    t !== null && t.tag === 5 && t.type === "form" ? Rd(t) : El.r(e);
  }
  var Sn = typeof document > "u" ? null : document;
  function fh(e, t, l) {
    var a = Sn;
    if (a && typeof t == "string" && t) {
      var i = Lt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof l == "string" && (i += '[crossorigin="' + l + '"]'), oh.has(i) || (oh.add(i), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(i) === null && (t = a.createElement("link"), ft(t, "link", e), it(t), a.head.appendChild(t)));
    }
  }
  function _0(e) {
    El.D(e), fh("dns-prefetch", e, null);
  }
  function x0(e, t) {
    El.C(e, t), fh("preconnect", e, t);
  }
  function N0(e, t, l) {
    El.L(e, t, l);
    var a = Sn;
    if (a && e && t) {
      var i = 'link[rel="preload"][as="' + Lt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (i += '[imagesrcset="' + Lt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (i += '[imagesizes="' + Lt(
        l.imageSizes
      ) + '"]')) : i += '[href="' + Lt(e) + '"]';
      var u = i;
      switch (t) {
        case "style":
          u = _n(e);
          break;
        case "script":
          u = xn(e);
      }
      Zt.has(u) || (e = M(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Zt.set(u, e), a.querySelector(i) !== null || t === "style" && a.querySelector(pi(u)) || t === "script" && a.querySelector(yi(u)) || (t = a.createElement("link"), ft(t, "link", e), it(t), a.head.appendChild(t)));
    }
  }
  function j0(e, t) {
    El.m(e, t);
    var l = Sn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + Lt(a) + '"][href="' + Lt(e) + '"]', u = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = xn(e);
      }
      if (!Zt.has(u) && (e = M({ rel: "modulepreload", href: e }, t), Zt.set(u, e), l.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(yi(u)))
              return;
        }
        a = l.createElement("link"), ft(a, "link", e), it(a), l.head.appendChild(a);
      }
    }
  }
  function E0(e, t, l) {
    El.S(e, t, l);
    var a = Sn;
    if (a && e) {
      var i = ka(a).hoistableStyles, u = _n(e);
      t = t || "default";
      var f = i.get(u);
      if (!f) {
        var d = { loading: 0, preload: null };
        if (f = a.querySelector(
          pi(u)
        ))
          d.loading = 5;
        else {
          e = M(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Zt.get(u)) && Or(e, l);
          var b = f = a.createElement("link");
          it(b), ft(b, "link", e), b._p = new Promise(function(T, C) {
            b.onload = T, b.onerror = C;
          }), b.addEventListener("load", function() {
            d.loading |= 1;
          }), b.addEventListener("error", function() {
            d.loading |= 2;
          }), d.loading |= 4, Yu(f, t, a);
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
  function T0(e, t) {
    El.X(e, t);
    var l = Sn;
    if (l && e) {
      var a = ka(l).hoistableScripts, i = xn(e), u = a.get(i);
      u || (u = l.querySelector(yi(i)), u || (e = M({ src: e, async: !0 }, t), (t = Zt.get(i)) && Dr(e, t), u = l.createElement("script"), it(u), ft(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(i, u));
    }
  }
  function R0(e, t) {
    El.M(e, t);
    var l = Sn;
    if (l && e) {
      var a = ka(l).hoistableScripts, i = xn(e), u = a.get(i);
      u || (u = l.querySelector(yi(i)), u || (e = M({ src: e, async: !0, type: "module" }, t), (t = Zt.get(i)) && Dr(e, t), u = l.createElement("script"), it(u), ft(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(i, u));
    }
  }
  function dh(e, t, l, a) {
    var i = (i = ce.current) ? Gu(i) : null;
    if (!i) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (t = _n(l.href), l = ka(
          i
        ).hoistableStyles, a = l.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = _n(l.href);
          var u = ka(
            i
          ).hoistableStyles, f = u.get(e);
          if (f || (i = i.ownerDocument || i, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, f), (u = i.querySelector(
            pi(e)
          )) && !u._p && (f.instance = u, f.state.loading = 5), Zt.has(e) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Zt.set(e, l), u || A0(
            i,
            e,
            l,
            f.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = xn(l), l = ka(
          i
        ).hoistableScripts, a = l.get(t), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function _n(e) {
    return 'href="' + Lt(e) + '"';
  }
  function pi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function mh(e) {
    return M({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function A0(e, t, l, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"), a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    }), ft(t, "link", l), it(t), e.head.appendChild(t));
  }
  function xn(e) {
    return '[src="' + Lt(e) + '"]';
  }
  function yi(e) {
    return "script[async]" + e;
  }
  function hh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Lt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, it(a), a;
          var i = M({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), it(a), ft(a, "style", i), Yu(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          i = _n(l.href);
          var u = e.querySelector(
            pi(i)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, it(u), u;
          a = mh(l), (i = Zt.get(i)) && Or(a, i), u = (e.ownerDocument || e).createElement("link"), it(u);
          var f = u;
          return f._p = new Promise(function(d, b) {
            f.onload = d, f.onerror = b;
          }), ft(u, "link", a), t.state.loading |= 4, Yu(u, l.precedence, e), t.instance = u;
        case "script":
          return u = xn(l.src), (i = e.querySelector(
            yi(u)
          )) ? (t.instance = i, it(i), i) : (a = l, (i = Zt.get(u)) && (a = M({}, l), Dr(a, i)), e = e.ownerDocument || e, i = e.createElement("script"), it(i), ft(i, "link", a), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Yu(a, l.precedence, e));
    return t.instance;
  }
  function Yu(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = a.length ? a[a.length - 1] : null, u = i, f = 0; f < a.length; f++) {
      var d = a[f];
      if (d.dataset.precedence === t) u = d;
      else if (u !== i) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Or(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Dr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var ku = null;
  function gh(e, t, l) {
    if (ku === null) {
      var a = /* @__PURE__ */ new Map(), i = ku = /* @__PURE__ */ new Map();
      i.set(l, a);
    } else
      i = ku, a = i.get(l), a || (a = /* @__PURE__ */ new Map(), i.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), i = 0; i < l.length; i++) {
      var u = l[i];
      if (!(u[Un] || u[st] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = u.getAttribute(t) || "";
        f = e + f;
        var d = a.get(f);
        d ? d.push(u) : a.set(f, [u]);
      }
    }
    return a;
  }
  function vh(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function M0(e, t, l) {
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
  function ph(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function O0(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var i = _n(a.href), u = t.querySelector(
          pi(i)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Xu.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, it(u);
          return;
        }
        u = t.ownerDocument || t, a = mh(a), (i = Zt.get(i)) && Or(a, i), u = u.createElement("link"), it(u);
        var f = u;
        f._p = new Promise(function(d, b) {
          f.onload = d, f.onerror = b;
        }), ft(u, "link", a), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Xu.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var zr = 0;
  function D0(e, t) {
    return e.stylesheets && e.count === 0 && Vu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && Vu(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && zr === 0 && (zr = 62500 * f0());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Vu(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > zr ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(i);
      };
    } : null;
  }
  function Xu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Vu(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var $u = null;
  function Vu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, $u = /* @__PURE__ */ new Map(), t.forEach(z0, e), $u = null, Xu.call(e));
  }
  function z0(e, t) {
    if (!(t.state.loading & 4)) {
      var l = $u.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), $u.set(e, l);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < i.length; u++) {
          var f = i[u];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (l.set(f.dataset.precedence, f), a = f);
        }
        a && l.set(null, a);
      }
      i = t.instance, f = i.getAttribute("data-precedence"), u = l.get(f) || a, u === a && l.set(null, i), l.set(f, i), this.count++, a = Xu.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), u ? u.parentNode.insertBefore(i, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var bi = {
    $$typeof: te,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0
  };
  function C0(e, t, l, a, i, u, f, d, b) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Rs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rs(0), this.hiddenUpdates = Rs(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function yh(e, t, l, a, i, u, f, d, b, T, C, H) {
    return e = new C0(
      e,
      t,
      l,
      f,
      b,
      T,
      C,
      H,
      d
    ), t = 1, u === !0 && (t |= 24), u = Dt(3, null, null, t), e.current = u, u.stateNode = e, t = fc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, gc(u), e;
  }
  function bh(e) {
    return e ? (e = Ia, e) : Ia;
  }
  function Sh(e, t, l, a, i, u) {
    i = bh(i), a.context === null ? a.context = i : a.pendingContext = i, a = kl(t), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Xl(e, a, t), l !== null && (Et(l, e, t), Wn(l, e, t));
  }
  function _h(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Cr(e, t) {
    _h(e, t), (e = e.alternate) && _h(e, t);
  }
  function xh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ya(e, 67108864);
      t !== null && Et(t, e, 67108864), Cr(e, 67108864);
    }
  }
  function Nh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ht();
      t = As(t);
      var l = ya(e, t);
      l !== null && Et(l, e, t), Cr(e, t);
    }
  }
  var Qu = !0;
  function U0(e, t, l, a) {
    var i = z.T;
    z.T = null;
    var u = Y.p;
    try {
      Y.p = 2, Ur(e, t, l, a);
    } finally {
      Y.p = u, z.T = i;
    }
  }
  function w0(e, t, l, a) {
    var i = z.T;
    z.T = null;
    var u = Y.p;
    try {
      Y.p = 8, Ur(e, t, l, a);
    } finally {
      Y.p = u, z.T = i;
    }
  }
  function Ur(e, t, l, a) {
    if (Qu) {
      var i = wr(a);
      if (i === null)
        Sr(
          e,
          t,
          a,
          Zu,
          l
        ), Eh(e, a);
      else if (B0(
        i,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Eh(e, a), t & 4 && -1 < H0.indexOf(e)) {
        for (; i !== null; ) {
          var u = Ya(i);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var f = ma(u.pendingLanes);
                  if (f !== 0) {
                    var d = u;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; f; ) {
                      var b = 1 << 31 - Mt(f);
                      d.entanglements[1] |= b, f &= ~b;
                    }
                    al(u), (Ee & 6) === 0 && (Mu = Le() + 500, mi(0));
                  }
                }
                break;
              case 31:
              case 13:
                d = ya(u, 2), d !== null && Et(d, u, 2), Du(), Cr(u, 2);
            }
          if (u = wr(a), u === null && Sr(
            e,
            t,
            a,
            Zu,
            l
          ), u === i) break;
          i = u;
        }
        i !== null && a.stopPropagation();
      } else
        Sr(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function wr(e) {
    return e = Bs(e), Hr(e);
  }
  var Zu = null;
  function Hr(e) {
    if (Zu = null, e = Ga(e), e !== null) {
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
    return Zu = e, null;
  }
  function jh(e) {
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
        switch (fa()) {
          case Cl:
            return 2;
          case On:
            return 8;
          case da:
          case yt:
            return 32;
          case Bt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Br = !1, ea = null, ta = null, la = null, Si = /* @__PURE__ */ new Map(), _i = /* @__PURE__ */ new Map(), aa = [], H0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Eh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ea = null;
        break;
      case "dragenter":
      case "dragleave":
        ta = null;
        break;
      case "mouseover":
      case "mouseout":
        la = null;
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
  function xi(e, t, l, a, i, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [i]
    }, t !== null && (t = Ya(t), t !== null && xh(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function B0(e, t, l, a, i) {
    switch (t) {
      case "focusin":
        return ea = xi(
          ea,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "dragenter":
        return ta = xi(
          ta,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "mouseover":
        return la = xi(
          la,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "pointerover":
        var u = i.pointerId;
        return Si.set(
          u,
          xi(
            Si.get(u) || null,
            e,
            t,
            l,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return u = i.pointerId, _i.set(
          u,
          xi(
            _i.get(u) || null,
            e,
            t,
            l,
            a,
            i
          )
        ), !0;
    }
    return !1;
  }
  function Th(e) {
    var t = Ga(e.target);
    if (t !== null) {
      var l = g(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = h(l), t !== null) {
            e.blockedOn = t, Lo(e.priority, function() {
              Nh(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = y(l), t !== null) {
            e.blockedOn = t, Lo(e.priority, function() {
              Nh(l);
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
  function Ku(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = wr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Hs = a, l.target.dispatchEvent(a), Hs = null;
      } else
        return t = Ya(l), t !== null && xh(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Rh(e, t, l) {
    Ku(e) && l.delete(t);
  }
  function q0() {
    Br = !1, ea !== null && Ku(ea) && (ea = null), ta !== null && Ku(ta) && (ta = null), la !== null && Ku(la) && (la = null), Si.forEach(Rh), _i.forEach(Rh);
  }
  function Ju(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Br || (Br = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      q0
    )));
  }
  var Fu = null;
  function Ah(e) {
    Fu !== e && (Fu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Fu === e && (Fu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], i = e[t + 2];
          if (typeof a != "function") {
            if (Hr(a || l) === null)
              continue;
            break;
          }
          var u = Ya(l);
          u !== null && (e.splice(t, 3), t -= 3, wc(
            u,
            {
              pending: !0,
              data: i,
              method: l.method,
              action: a
            },
            a,
            i
          ));
        }
      }
    ));
  }
  function Nn(e) {
    function t(b) {
      return Ju(b, e);
    }
    ea !== null && Ju(ea, e), ta !== null && Ju(ta, e), la !== null && Ju(la, e), Si.forEach(t), _i.forEach(t);
    for (var l = 0; l < aa.length; l++) {
      var a = aa[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < aa.length && (l = aa[0], l.blockedOn === null); )
      Th(l), l.blockedOn === null && aa.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var i = l[a], u = l[a + 1], f = i[bt] || null;
        if (typeof u == "function")
          f || Ah(l);
        else if (f) {
          var d = null;
          if (u && u.hasAttribute("formAction")) {
            if (i = u, f = u[bt] || null)
              d = f.formAction;
            else if (Hr(i) !== null) continue;
          } else d = f.action;
          typeof d == "function" ? l[a + 1] = d : (l.splice(a, 3), a -= 3), Ah(l);
        }
      }
  }
  function Mh() {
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
      i !== null && (i(), i = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function qr(e) {
    this._internalRoot = e;
  }
  Wu.prototype.render = qr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, a = Ht();
    Sh(l, a, e, t, null, null);
  }, Wu.prototype.unmount = qr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Sh(e.current, 2, null, e, null, null), Du(), t[La] = null;
    }
  };
  function Wu(e) {
    this._internalRoot = e;
  }
  Wu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = qo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < aa.length && t !== 0 && t < aa[l].priority; l++) ;
      aa.splice(l, 0, e), l === 0 && Th(e);
    }
  };
  var Oh = s.version;
  if (Oh !== "19.2.6")
    throw Error(
      o(
        527,
        Oh,
        "19.2.6"
      )
    );
  Y.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = v(t), e = e !== null ? j(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var L0 = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: z,
    reconcilerVersion: "19.2.6"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Iu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Iu.isDisabled && Iu.supportsFiber)
      try {
        sl = Iu.inject(
          L0
        ), At = Iu;
      } catch {
      }
  }
  return ji.createRoot = function(e, t) {
    if (!m(e)) throw Error(o(299));
    var l = !1, a = "", i = Bd, u = qd, f = Ld;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = yh(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      i,
      u,
      f,
      Mh
    ), e[La] = t.current, br(e), new qr(t);
  }, ji.hydrateRoot = function(e, t, l) {
    if (!m(e)) throw Error(o(299));
    var a = !1, i = "", u = Bd, f = qd, d = Ld, b = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (i = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (f = l.onCaughtError), l.onRecoverableError !== void 0 && (d = l.onRecoverableError), l.formState !== void 0 && (b = l.formState)), t = yh(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      i,
      b,
      u,
      f,
      d,
      Mh
    ), t.context = bh(null), l = t.current, a = Ht(), a = As(a), i = kl(a), i.callback = null, Xl(l, i, a), l = a, t.current.lanes = l, Cn(t, l), al(t), e[La] = t.current, br(e), new Wu(t);
  }, ji.version = "19.2.6", ji;
}
var Gh;
function F0() {
  if (Gh) return Yr.exports;
  Gh = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (s) {
        console.error(s);
      }
  }
  return n(), Yr.exports = J0(), Yr.exports;
}
var W0 = F0(), Vr = { exports: {} }, Qr = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yh;
function I0() {
  if (Yh) return Qr;
  Yh = 1;
  var n = ms();
  function s(M, x) {
    return M === x && (M !== 0 || 1 / M === 1 / x) || M !== M && x !== x;
  }
  var r = typeof Object.is == "function" ? Object.is : s, o = n.useState, m = n.useEffect, g = n.useLayoutEffect, h = n.useDebugValue;
  function y(M, x) {
    var D = x(), B = o({ inst: { value: D, getSnapshot: x } }), k = B[0].inst, Z = B[1];
    return g(
      function() {
        k.value = D, k.getSnapshot = x, p(k) && Z({ inst: k });
      },
      [M, D, x]
    ), m(
      function() {
        return p(k) && Z({ inst: k }), M(function() {
          p(k) && Z({ inst: k });
        });
      },
      [M]
    ), h(D), D;
  }
  function p(M) {
    var x = M.getSnapshot;
    M = M.value;
    try {
      var D = x();
      return !r(M, D);
    } catch {
      return !0;
    }
  }
  function v(M, x) {
    return x();
  }
  var j = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? v : y;
  return Qr.useSyncExternalStore = n.useSyncExternalStore !== void 0 ? n.useSyncExternalStore : j, Qr;
}
var kh;
function P0() {
  return kh || (kh = 1, Vr.exports = I0()), Vr.exports;
}
var Xh = P0();
const Rg = 0, Ag = 1, Mg = 2, $h = 3;
var Vh = Object.prototype.hasOwnProperty;
function eo(n, s) {
  var r, o;
  if (n === s) return !0;
  if (n && s && (r = n.constructor) === s.constructor) {
    if (r === Date) return n.getTime() === s.getTime();
    if (r === RegExp) return n.toString() === s.toString();
    if (r === Array) {
      if ((o = n.length) === s.length)
        for (; o-- && eo(n[o], s[o]); ) ;
      return o === -1;
    }
    if (!r || typeof n == "object") {
      o = 0;
      for (r in n)
        if (Vh.call(n, r) && ++o && !Vh.call(s, r) || !(r in s) || !eo(n[r], s[r])) return !1;
      return Object.keys(s).length === o;
    }
  }
  return n !== n && s !== s;
}
const Rl = /* @__PURE__ */ new WeakMap(), Al = () => {
}, ht = (
  /*#__NOINLINE__*/
  Al()
), to = Object, pe = (n) => n === ht, il = (n) => typeof n == "function", ca = (n, s) => ({
  ...n,
  ...s
}), Og = (n) => il(n.then), Zr = {}, Pu = {}, yo = "undefined", Ui = typeof window != yo, lo = typeof document != yo, ey = Ui && "Deno" in window, ty = () => Ui && typeof window.requestAnimationFrame != yo, Dg = (n, s) => {
  const r = Rl.get(n);
  return [
    // Getter
    () => !pe(s) && n.get(s) || Zr,
    // Setter
    (o) => {
      if (!pe(s)) {
        const m = n.get(s);
        s in Pu || (Pu[s] = m), r[5](s, ca(m, o), m || Zr);
      }
    },
    // Subscriber
    r[6],
    // Get server cache snapshot
    () => !pe(s) && s in Pu ? Pu[s] : !pe(s) && n.get(s) || Zr
  ];
};
let ao = !0;
const ly = () => ao, [no, io] = Ui && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  Al,
  Al
], ay = () => {
  const n = lo && document.visibilityState;
  return pe(n) || n !== "hidden";
}, ny = (n) => (lo && document.addEventListener("visibilitychange", n), no("focus", n), () => {
  lo && document.removeEventListener("visibilitychange", n), io("focus", n);
}), iy = (n) => {
  const s = () => {
    ao = !0, n();
  }, r = () => {
    ao = !1;
  };
  return no("online", s), no("offline", r), () => {
    io("online", s), io("offline", r);
  };
}, uy = {
  isOnline: ly,
  isVisible: ay
}, sy = {
  initFocus: ny,
  initReconnect: iy
}, Qh = !po.useId, jn = !Ui || ey, cy = (n) => ty() ? window.requestAnimationFrame(n) : setTimeout(n, 1), Kr = jn ? R.useEffect : R.useLayoutEffect, Jr = typeof navigator < "u" && navigator.connection, Zh = !jn && Jr && ([
  "slow-2g",
  "2g"
].includes(Jr.effectiveType) || Jr.saveData), es = /* @__PURE__ */ new WeakMap(), ry = (n) => to.prototype.toString.call(n), Fr = (n, s) => n === `[object ${s}]`;
let oy = 0;
const uo = (n) => {
  const s = typeof n, r = ry(n), o = Fr(r, "Date"), m = Fr(r, "RegExp"), g = Fr(r, "Object");
  let h, y;
  if (to(n) === n && !o && !m) {
    if (h = es.get(n), h) return h;
    if (h = ++oy + "~", es.set(n, h), Array.isArray(n)) {
      for (h = "@", y = 0; y < n.length; y++)
        h += uo(n[y]) + ",";
      es.set(n, h);
    }
    if (g) {
      h = "#";
      const p = to.keys(n).sort();
      for (; !pe(y = p.pop()); )
        pe(n[y]) || (h += y + ":" + uo(n[y]) + ",");
      es.set(n, h);
    }
  } else
    h = o ? n.toJSON() : s == "symbol" ? n.toString() : s == "string" ? JSON.stringify(n) : "" + n;
  return h;
}, bo = (n) => {
  if (il(n))
    try {
      n = n();
    } catch {
      n = "";
    }
  const s = n;
  return n = typeof n == "string" ? n : (Array.isArray(n) ? n.length : n) ? uo(n) : "", [
    n,
    s
  ];
};
let fy = 0;
const so = () => ++fy;
async function zg(...n) {
  const [s, r, o, m] = n, g = ca({
    populateCache: !0,
    throwOnError: !0
  }, typeof m == "boolean" ? {
    revalidate: m
  } : m || {});
  let h = g.populateCache;
  const y = g.rollbackOnError;
  let p = g.optimisticData;
  const v = (x) => typeof y == "function" ? y(x) : y !== !1, j = g.throwOnError;
  if (il(r)) {
    const x = r, D = [], B = s.keys();
    for (const k of B)
      // Skip the special useSWRInfinite and useSWRSubscription keys.
      !/^\$(inf|sub)\$/.test(k) && x(s.get(k)._k) && D.push(k);
    return Promise.all(D.map(M));
  }
  return M(r);
  async function M(x) {
    const [D] = bo(x);
    if (!D) return;
    const [B, k] = Dg(s, D), [Z, K, q, te] = Rl.get(s), X = () => {
      const Te = Z[D];
      return (il(g.revalidate) ? g.revalidate(B().data, x) : g.revalidate !== !1) && (delete q[D], delete te[D], Te && Te[0]) ? Te[0](Mg).then(() => B().data) : B().data;
    };
    if (n.length < 3)
      return X();
    let I = o, ae, V = !1;
    const P = so();
    K[D] = [
      P,
      0
    ];
    const L = !pe(p), fe = B(), F = fe.data, ne = fe._c, He = pe(ne) ? F : ne;
    if (L && (p = il(p) ? p(He, F) : p, k({
      data: p,
      _c: He
    })), il(I))
      try {
        I = I(He);
      } catch (Te) {
        ae = Te, V = !0;
      }
    if (I && Og(I))
      if (I = await I.catch((Te) => {
        ae = Te, V = !0;
      }), P !== K[D][0]) {
        if (V) throw ae;
        return I;
      } else V && L && v(ae) && (h = !0, k({
        data: He,
        _c: ht
      }));
    if (h && !V)
      if (il(h)) {
        const Te = h(I, He);
        k({
          data: Te,
          error: ht,
          _c: ht
        });
      } else
        k({
          data: I,
          error: ht,
          _c: ht
        });
    if (K[D][1] = so(), Promise.resolve(X()).then(() => {
      k({
        _c: ht
      });
    }), V) {
      if (j) throw ae;
      return;
    }
    return I;
  }
}
const Kh = (n, s) => {
  for (const r in n)
    n[r][0] && n[r][0](s);
}, dy = (n, s) => {
  if (!Rl.has(n)) {
    const r = ca(sy, s), o = /* @__PURE__ */ Object.create(null), m = zg.bind(ht, n);
    let g = Al;
    const h = /* @__PURE__ */ Object.create(null), y = (j, M) => {
      const x = h[j] || [];
      return h[j] = x, x.push(M), () => x.splice(x.indexOf(M), 1);
    }, p = (j, M, x) => {
      n.set(j, M);
      const D = h[j];
      if (D)
        for (const B of D)
          B(M, x);
    }, v = () => {
      if (!Rl.has(n) && (Rl.set(n, [
        o,
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        m,
        p,
        y
      ]), !jn)) {
        const j = r.initFocus(setTimeout.bind(ht, Kh.bind(ht, o, Rg))), M = r.initReconnect(setTimeout.bind(ht, Kh.bind(ht, o, Ag)));
        g = () => {
          j && j(), M && M(), Rl.delete(n);
        };
      }
    };
    return v(), [
      n,
      m,
      v,
      g
    ];
  }
  return [
    n,
    Rl.get(n)[4]
  ];
}, my = (n, s, r, o, m) => {
  const g = r.errorRetryCount, h = m.retryCount, y = ~~((Math.random() + 0.5) * (1 << (h < 8 ? h : 8))) * r.errorRetryInterval;
  !pe(g) && h > g || setTimeout(o, y, m);
}, hy = eo, [Cg, gy] = dy(/* @__PURE__ */ new Map()), vy = ca(
  {
    // events
    onLoadingSlow: Al,
    onSuccess: Al,
    onError: Al,
    onErrorRetry: my,
    onDiscarded: Al,
    // switches
    revalidateOnFocus: !0,
    revalidateOnReconnect: !0,
    revalidateIfStale: !0,
    shouldRetryOnError: !0,
    // timeouts
    errorRetryInterval: Zh ? 1e4 : 5e3,
    focusThrottleInterval: 5 * 1e3,
    dedupingInterval: 2 * 1e3,
    loadingTimeout: Zh ? 5e3 : 3e3,
    // providers
    compare: hy,
    isPaused: () => !1,
    cache: Cg,
    mutate: gy,
    fallback: {}
  },
  // use web preset by default
  uy
), py = (n, s) => {
  const r = ca(n, s);
  if (s) {
    const { use: o, fallback: m } = n, { use: g, fallback: h } = s;
    o && g && (r.use = o.concat(g)), m && h && (r.fallback = ca(m, h));
  }
  return r;
}, yy = R.createContext({}), by = "$inf$", Ug = Ui && window.__SWR_DEVTOOLS_USE__, Sy = Ug ? window.__SWR_DEVTOOLS_USE__ : [], _y = () => {
  Ug && (window.__SWR_DEVTOOLS_REACT__ = po);
}, xy = (n) => il(n[1]) ? [
  n[0],
  n[1],
  n[2] || {}
] : [
  n[0],
  null,
  (n[1] === null ? n[2] : n[1]) || {}
], Ny = () => {
  const n = R.useContext(yy);
  return R.useMemo(() => ca(vy, n), [
    n
  ]);
}, jy = (n) => (s, r, o) => n(s, r && ((...g) => {
  const [h] = bo(s), [, , , y] = Rl.get(Cg);
  if (h.startsWith(by))
    return r(...g);
  const p = y[h];
  return pe(p) ? r(...g) : (delete y[h], p);
}), o), Ey = Sy.concat(jy), Ty = (n) => function(...r) {
  const o = Ny(), [m, g, h] = xy(r), y = py(o, h);
  let p = n;
  const { use: v } = y, j = (v || []).concat(Ey);
  for (let M = j.length; M--; )
    p = j[M](p);
  return p(m, g || y.fetcher || null, y);
}, Ry = (n, s, r) => {
  const o = s[n] || (s[n] = []);
  return o.push(r), () => {
    const m = o.indexOf(r);
    m >= 0 && (o[m] = o[o.length - 1], o.pop());
  };
};
_y();
const Wr = po.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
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
      throw n.status = "pending", n.then((s) => {
        n.status = "fulfilled", n.value = s;
      }, (s) => {
        n.status = "rejected", n.reason = s;
      }), n;
  }
}), Ir = {
  dedupe: !0
}, Jh = Promise.resolve(ht), Ay = () => Al, My = (n, s, r) => {
  const { cache: o, compare: m, suspense: g, fallbackData: h, revalidateOnMount: y, revalidateIfStale: p, refreshInterval: v, refreshWhenHidden: j, refreshWhenOffline: M, keepPreviousData: x, strictServerPrefetchWarning: D } = r, [B, k, Z, K] = Rl.get(o), [q, te] = bo(n), X = R.useRef(!1), I = R.useRef(!1), ae = R.useRef(q), V = R.useRef(s), P = R.useRef(r), L = () => P.current, fe = () => L().isVisible() && L().isOnline(), [F, ne, He, Te] = Dg(o, q), Ke = R.useRef({}).current, z = pe(h) ? pe(r.fallback) ? ht : r.fallback[q] : h, Y = (Me, ke) => {
    for (const Be in Ke) {
      const qe = Be;
      if (qe === "data") {
        if (!m(Me[qe], ke[qe]) && (!pe(Me[qe]) || !m(ce, ke[qe])))
          return !1;
      } else if (ke[qe] !== Me[qe])
        return !1;
    }
    return !0;
  }, ee = !X.current, je = R.useMemo(() => {
    const Me = F(), ke = Te(), Be = (Fe) => {
      const Le = ca(Fe);
      return delete Le._k, (() => {
        if (!q || !s || L().isPaused()) return !1;
        if (ee && !pe(y)) return y;
        const Cl = pe(z) ? Le.data : z;
        return pe(Cl) || p;
      })() ? {
        isValidating: !0,
        isLoading: !0,
        ...Le
      } : Le;
    }, qe = Be(Me), vt = Me === ke ? qe : Be(ke);
    let pt = qe;
    return [
      () => {
        const Fe = Be(F());
        return Y(Fe, pt) ? (pt.data = Fe.data, pt.isLoading = Fe.isLoading, pt.isValidating = Fe.isValidating, pt.error = Fe.error, pt) : (pt = Fe, Fe);
      },
      () => vt
    ];
  }, [
    o,
    q
  ]), be = Xh.useSyncExternalStore(R.useCallback(
    (Me) => He(q, (ke, Be) => {
      Y(Be, ke) || Me();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      o,
      q
    ]
  ), je[0], je[1]), _ = B[q] && B[q].length > 0, w = be.data, G = pe(w) ? z && Og(z) ? Wr(z) : z : w, $ = be.error, ie = R.useRef(G), ce = x ? pe(w) ? pe(ie.current) ? G : ie.current : w : G, de = q && pe(G), Je = R.useRef(null);
  !jn && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  Xh.useSyncExternalStore(Ay, () => (Je.current = !1, Je), () => (Je.current = !0, Je));
  const $e = Je.current;
  D && $e && !g && de && console.warn(`Missing pre-initiated data for serialized key "${q}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  const zl = !q || !s || L().isPaused() || _ && !pe($) ? !1 : ee && !pe(y) ? y : g ? pe(G) ? !1 : p : pe(G) || p, oa = ee && zl, Mn = pe(be.isValidating) ? oa : be.isValidating, wi = pe(be.isLoading) ? oa : be.isLoading, Rt = R.useCallback(
    async (Me) => {
      const ke = V.current;
      if (!q || !ke || I.current || L().isPaused())
        return !1;
      let Be, qe, vt = !0;
      const pt = Me || {}, Fe = !Z[q] || !pt.dedupe, Le = () => Qh ? !I.current && q === ae.current && X.current : q === ae.current, fa = {
        isValidating: !1,
        isLoading: !1
      }, Cl = () => {
        ne(fa);
      }, On = () => {
        const yt = Z[q];
        yt && yt[1] === qe && delete Z[q];
      }, da = {
        isValidating: !0
      };
      pe(F().data) && (da.isLoading = !0);
      try {
        if (Fe && (ne(da), r.loadingTimeout && pe(F().data) && setTimeout(() => {
          vt && Le() && L().onLoadingSlow(q, r);
        }, r.loadingTimeout), Z[q] = [
          ke(te),
          so()
        ]), [Be, qe] = Z[q], Be = await Be, Fe && setTimeout(On, r.dedupingInterval), !Z[q] || Z[q][1] !== qe)
          return Fe && Le() && L().onDiscarded(q), !1;
        fa.error = ht;
        const yt = k[q];
        if (!pe(yt) && // case 1
        (qe <= yt[0] || // case 2
        qe <= yt[1] || // case 3
        yt[1] === 0))
          return Cl(), Fe && Le() && L().onDiscarded(q), !1;
        const Bt = F().data;
        fa.data = m(Bt, Be) ? Bt : Be, Fe && Le() && L().onSuccess(Be, q, r);
      } catch (yt) {
        On();
        const Bt = L(), { shouldRetryOnError: Dn } = Bt;
        Bt.isPaused() || (fa.error = yt, Fe && Le() && (Bt.onError(yt, q, Bt), (Dn === !0 || il(Dn) && Dn(yt)) && (!L().revalidateOnFocus || !L().revalidateOnReconnect || fe()) && Bt.onErrorRetry(yt, q, Bt, (Ts) => {
          const sl = B[q];
          sl && sl[0] && sl[0]($h, Ts);
        }, {
          retryCount: (pt.retryCount || 0) + 1,
          dedupe: !0
        })));
      }
      return vt = !1, Cl(), !0;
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
  ), qa = R.useCallback(
    // Use callback to make sure `keyRef.current` returns latest result every time
    (...Me) => zg(o, ae.current, ...Me),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  if (Kr(() => {
    V.current = s, P.current = r, pe(w) || (ie.current = w);
  }), Kr(() => {
    if (!q) return;
    const Me = Rt.bind(ht, Ir);
    let ke = 0;
    L().revalidateOnFocus && (ke = Date.now() + L().focusThrottleInterval);
    const qe = Ry(q, B, (vt, pt = {}) => {
      if (vt == Rg) {
        const Fe = Date.now();
        L().revalidateOnFocus && Fe > ke && fe() && (ke = Fe + L().focusThrottleInterval, Me());
      } else if (vt == Ag)
        L().revalidateOnReconnect && fe() && Me();
      else {
        if (vt == Mg)
          return Rt();
        if (vt == $h)
          return Rt(pt);
      }
    });
    return I.current = !1, ae.current = q, X.current = !0, ne({
      _k: te
    }), zl && (Z[q] || (pe(G) || jn ? Me() : cy(Me))), () => {
      I.current = !0, qe();
    };
  }, [
    q
  ]), Kr(() => {
    let Me;
    function ke() {
      const qe = il(v) ? v(F().data) : v;
      qe && Me !== -1 && (Me = setTimeout(Be, qe));
    }
    function Be() {
      !F().error && (j || L().isVisible()) && (M || L().isOnline()) ? Rt(Ir).then(ke) : ke();
    }
    return ke(), () => {
      Me && (clearTimeout(Me), Me = -1);
    };
  }, [
    v,
    j,
    M,
    q
  ]), R.useDebugValue(ce), g) {
    if (!Qh && jn && de)
      throw new Error("Fallback data is required when using Suspense in SSR.");
    de && (V.current = s, P.current = r, I.current = !1);
    const Me = K[q], ke = !pe(Me) && de ? qa(Me) : Jh;
    if (Wr(ke), !pe($) && de)
      throw $;
    const Be = de ? Rt(Ir) : Jh;
    !pe(ce) && de && (Be.status = "fulfilled", Be.value = !0), Wr(Be);
  }
  return {
    mutate: qa,
    get data() {
      return Ke.data = !0, ce;
    },
    get error() {
      return Ke.error = !0, $;
    },
    get isValidating() {
      return Ke.isValidating = !0, Mn;
    },
    get isLoading() {
      return Ke.isLoading = !0, wi;
    }
  };
}, Dl = Ty(My), hs = "/api/v1/extensions/nexus.video.ltx23", Ri = 8 * 1024 * 1024, gs = [
  "image/png",
  "image/jpeg",
  "image/webp"
], Oy = "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF", Dy = "/models", zy = [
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
async function nl(n, s) {
  const r = await fetch(`${hs}${n}`, {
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
  health: () => nl("/health"),
  listProfiles: () => nl("/runtime-profiles"),
  listModels: async () => {
    const { installs: n } = await Uy(
      `/host-models?repo=${encodeURIComponent(Oy)}`
    );
    return n.length > 0 ? [...zy] : [];
  },
  plan: (n) => nl("/recipe/plan", {
    method: "POST",
    body: JSON.stringify(n)
  }),
  createRender: (n) => nl(
    "/renders",
    { method: "POST", body: JSON.stringify(n) }
  ),
  getRender: (n) => nl(`/renders/${n}`),
  listRenders: (n, s) => nl(
    `/renders?limit=${n}${s ? `&before=${encodeURIComponent(s)}` : ""}`
  ),
  cancel: (n) => nl(`/renders/${n}/cancel`, { method: "POST" }),
  retrySegment: (n, s) => nl(`/renders/${n}/retry-segment`, {
    method: "POST",
    body: JSON.stringify({ segment_index: s })
  }),
  uploadInputImage: async (n) => {
    const s = new FormData();
    s.append("image", n, n.name);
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
function wg(n) {
  return `${hs}/artifacts/${n}`;
}
function Hg(n) {
  return `${hs}/input-images/${encodeURIComponent(n)}`;
}
const Cy = "/api/v1";
async function Uy(n, s) {
  const r = await fetch(`${Cy}${n}`, {
    headers: { "Content-Type": "application/json" },
    ...s
  });
  if (!r.ok) {
    const m = await r.text();
    throw new Error(`${r.status}: ${m}`);
  }
  return (await r.json()).data;
}
const is = {
  status: (n) => nl(`/profiles/${n}/install`),
  start: (n) => nl(`/profiles/${n}/install`, {
    method: "POST"
  })
};
var wy = "_1vmg9ib0", Ai = "_1vmg9ib1", us = "_1vmg9ib2", Hy = "_1vmg9ib3", Se = "_1vmg9ib4", _e = "_1vmg9ib5", we = "_1vmg9ib6", Bg = "_1vmg9ib7 _1vmg9ib6", Fh = "_1vmg9ib8 _1vmg9ib6", Mi = "_1vmg9ib9", qg = "_1vmg9iba", Lg = "_1vmg9ibb _1vmg9iba", By = "_1vmg9ibc _1vmg9iba", as = "_1vmg9ibd _1vmg9iba", vs = "_1vmg9ibe", ia = "_1vmg9ibf", ua = "_1vmg9ibg", Da = "_1vmg9ibh", qy = "_1vmg9ibj _1vmg9ibi", Ly = "_1vmg9ibk _1vmg9ibi", Gy = "_1vmg9ibl _1vmg9ibi", Yy = "_1vmg9ibm _1vmg9ibi", Oi = "_1vmg9ibn", Di = "_1vmg9ibo", ky = "_1vmg9ibp", Xy = "_1vmg9ibq", Wh = "_1vmg9ibs _1vmg9ibr", $y = "_1vmg9ibt _1vmg9ibr", Vy = "_1vmg9ibu _1vmg9ibr", Qy = "_1vmg9ibv _1vmg9ibr", Zy = "_1vmg9ibw", Ky = "_1vmg9ibx", Jy = "_1vmg9iby", Fy = "_1vmg9ibz", Wy = "_1vmg9ib10 _1vmg9iba", ue = "_1vmg9ib11", Iy = "_1vmg9ib12", Py = "_1vmg9ib13", ps = "_1vmg9ib14", ys = "_1vmg9ib15", Ih = "_1vmg9ib16", e1 = "_1vmg9ib17", t1 = "_1vmg9ib18", l1 = "_1vmg9ib19", a1 = "_1vmg9ib1a _1vmg9ibd _1vmg9iba", n1 = "_1vmg9ib1b";
function ss(n) {
  return n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / (1024 * 1024)).toFixed(2)} MB`;
}
function i1(n) {
  return gs.includes(n.type) ? n.size === 0 ? "The selected file is empty." : n.size > Ri ? `Image is ${ss(n.size)} — limit is ${ss(
    Ri
  )}.` : null : `Unsupported type ${n.type || "unknown"}. Use PNG, JPEG, or WEBP.`;
}
function u1({
  artifactId: n,
  onChange: s
}) {
  const r = R.useId(), o = R.useRef(null), [m, g] = R.useState(null), [h, y] = R.useState(!1), [p, v] = R.useState(null), [j, M] = R.useState(!1);
  R.useEffect(() => {
    n === void 0 && m !== null && (URL.revokeObjectURL(m.url), g(null), v(null));
  }, [n, m]), R.useEffect(
    () => () => {
      m !== null && URL.revokeObjectURL(m.url);
    },
    [m]
  );
  const x = R.useCallback(
    async (X) => {
      const I = i1(X);
      if (I !== null) {
        v(I);
        return;
      }
      const ae = URL.createObjectURL(X), V = m;
      g({
        url: ae,
        fileName: X.name,
        byteLength: X.size,
        mime: X.type
      }), y(!0), v(null);
      let P;
      try {
        P = await dt.uploadInputImage(X);
      } catch (L) {
        URL.revokeObjectURL(ae), g(V), v(L instanceof Error ? L.message : String(L)), y(!1);
        return;
      }
      V !== null && URL.revokeObjectURL(V.url), s(P.artifact_id), y(!1);
    },
    [s, m]
  ), D = R.useCallback(
    (X) => {
      const I = X.target.files?.[0];
      X.target.value = "", I !== void 0 && x(I);
    },
    [x]
  ), B = R.useCallback(
    (X) => {
      X.preventDefault(), X.stopPropagation(), M(!1);
      const I = X.dataTransfer.files?.[0];
      I !== void 0 && x(I);
    },
    [x]
  ), k = R.useCallback((X) => {
    X.preventDefault(), X.stopPropagation(), M(!0);
  }, []), Z = R.useCallback((X) => {
    X.preventDefault(), X.stopPropagation(), M(!1);
  }, []), K = R.useCallback(
    (X) => {
      (X.key === " " || X.key === "Enter") && (X.preventDefault(), o.current?.click());
    },
    []
  );
  R.useEffect(() => {
    const X = (I) => {
      if (h) return;
      const ae = I.clipboardData?.items;
      if (ae) {
        for (const V of ae)
          if (V.kind === "file" && V.type.startsWith("image/")) {
            const P = V.getAsFile();
            if (P !== null) {
              I.preventDefault(), x(P);
              return;
            }
          }
      }
    };
    return window.addEventListener("paste", X), () => window.removeEventListener("paste", X);
  }, [x, h]);
  const q = R.useCallback(() => {
    m !== null && URL.revokeObjectURL(m.url), g(null), v(null), s(void 0);
  }, [s, m]);
  if (m !== null && n !== void 0 && !h)
    return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: r, children: "Reference image" }),
      /* @__PURE__ */ c.jsxs("div", { className: t1, children: [
        /* @__PURE__ */ c.jsx(
          "img",
          {
            className: l1,
            src: m.url,
            alt: "Reference frame to condition the first segment of the render."
          }
        ),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("div", { style: { color: "inherit", fontSize: 13 }, children: m.fileName }),
          /* @__PURE__ */ c.jsxs("div", { className: ue, children: [
            m.mime,
            " · ",
            ss(m.byteLength)
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: ue, style: { marginTop: 2 }, children: [
            "artifact: ",
            n
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: a1,
            onClick: q,
            "aria-label": "Remove reference image",
            title: "Remove reference image",
            children: "✕"
          }
        )
      ] })
    ] });
  const te = j ? `${Ih} ${e1}` : Ih;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: r, children: "Reference image (optional)" }),
    /* @__PURE__ */ c.jsxs(
      "label",
      {
        className: te,
        htmlFor: r,
        onDrop: B,
        onDragOver: k,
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
              onChange: D,
              disabled: h
            }
          ),
          /* @__PURE__ */ c.jsx("strong", { style: { color: "inherit" }, children: h ? "Uploading…" : j ? "Drop to upload" : "Drag, paste, or click" }),
          /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
            "PNG · JPEG · WEBP, up to ",
            ss(Ri),
            ". Anchors the first segment's identity; later segments still chain off the prior segment's last frame."
          ] })
        ]
      }
    ),
    p !== null ? /* @__PURE__ */ c.jsx("div", { className: Di, role: "alert", children: p }) : null
  ] });
}
const bs = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], s1 = ["standard", "draft"], c1 = 1536 * 896, Ph = "16:9", zi = {
  "16:9": { standard: { width: 1536, height: 896 }, draft: { width: 1024, height: 576 } },
  "9:16": { standard: { width: 896, height: 1536 }, draft: { width: 576, height: 1024 } },
  "1:1": { standard: { width: 1152, height: 1152 }, draft: { width: 768, height: 768 } },
  "4:3": { standard: { width: 1344, height: 1024 }, draft: { width: 896, height: 704 } },
  "3:4": { standard: { width: 1024, height: 1344 }, draft: { width: 704, height: 896 } },
  "21:9": { standard: { width: 1792, height: 768 }, draft: { width: 1216, height: 512 } }
}, r1 = {
  "16:9": 16 / 9,
  "9:16": 9 / 16,
  "1:1": 1,
  "4:3": 4 / 3,
  "3:4": 3 / 4,
  "21:9": 21 / 9
}, o1 = 0.01;
function co(n) {
  if (!n) return null;
  const { width: s, height: r } = n;
  return Number.isFinite(s) && Number.isFinite(r) && s > 0 && r > 0 ? s / r : null;
}
function So(n) {
  const s = co(n);
  if (s === null) return Ph;
  const r = (o) => Math.abs(Math.log(s / r1[o]));
  return bs.reduce((o, m) => r(m) < r(o) ? m : o, Ph);
}
function Gg(n, s, r) {
  const o = n === "auto", m = o ? So(r) : n;
  return { aspect: m, tier: s, auto: o, ...zi[m][s] };
}
function f1(n, s) {
  const r = co(s), o = co(n);
  if (r === null || o === null) return { axis: null, percent: 0 };
  const m = r > o ? 1 - o / r : 1 - r / o;
  return m < o1 ? { axis: null, percent: 0 } : { axis: r > o ? "sides" : "top-bottom", percent: Math.round(m * 100) };
}
const cs = 5, ro = 121, Ha = 24, eg = [5, 10, 20, 30, 60], rs = 5, _o = 300, tg = { low: 1.7, high: 2.5 }, ts = { low: 0.15, high: 0.65 }, lg = { low: 1.17, high: 1.68 }, ag = { low: 0.14, high: 0.2 }, ng = { low: 3.6, high: 4.3 }, d1 = 1.1, m1 = "2160p";
function Ss(n) {
  const s = Number.isFinite(n) ? n : rs;
  return Math.min(_o, Math.max(rs, s));
}
function _s(n) {
  const s = Math.ceil(Ss(n) / cs), r = s * ro;
  return { segmentCount: s, totalFrames: r, actualSeconds: r / Ha };
}
function Yg(n) {
  return !n || !(n.width > 0) || !(n.height > 0) ? 1 : n.width * n.height / c1;
}
function h1(n) {
  return {
    low: ts.low + (tg.low - ts.low) * n,
    high: ts.high + (tg.high - ts.high) * n
  };
}
function oo(n, s) {
  const r = n.outputFps ?? 2 * Ha, o = n.rife ? Math.max(0, r / Ha - 1) : 0, m = n.rife ? r / Ha : 1, g = n.upscaleTarget === m1 ? d1 : 1, h = n.upscale ? m * g : 0;
  return {
    low: (ag.low * o + ng.low * h) * s,
    high: (ag.high * o + ng.high * h) * s
  };
}
function ns(n, s, r = { low: 0, high: 0 }) {
  const o = s > 0 ? r : { low: 0, high: 0 };
  return {
    low: Math.max(0, Math.floor(n.low * s + o.low + 1e-9)),
    high: Math.max(0, Math.ceil(n.high * s + o.high - 1e-9))
  };
}
function kg(n, s) {
  const r = Math.max(0, n), o = Yg(s.frame), m = h1(o), g = oo(s, o);
  return {
    segments: ns(m, r, lg),
    finishing: ns(g, r),
    total: ns({ low: m.low + g.low, high: m.high + g.high }, r, lg)
  };
}
function ig(n, s, r = {}) {
  const o = Math.max(0, n), m = Yg(r.frame), g = { ...r, rife: r.rife ?? !1, upscale: r.upscale ?? !1 }, h = oo({ ...g, [s]: !0 }, m), y = oo({ ...g, [s]: !1 }, m);
  return ns({ low: h.low - y.low, high: h.high - y.high }, o);
}
const g1 = 24, v1 = { "1080p": 1080, "1440p": 1440, "2160p": 2160 }, p1 = 0.1, y1 = zi["16:9"].standard;
function b1(n) {
  return Math.floor(n / 2 + 0.5) * 2;
}
function xo(n, s) {
  const r = v1[s], o = n.width >= n.height, [m, g] = o ? [n.height, n.width] : [n.width, n.height];
  if (m >= r) return { width: n.width, height: n.height };
  const h = b1(r * g / m);
  return o ? { width: h, height: r } : { width: r, height: h };
}
function fo(n, s) {
  const r = xo(n, s);
  return r.width !== n.width || r.height !== n.height;
}
function No(n, s = y1) {
  const { width: r, height: o } = n.upscale ? xo(s, n.upscaleTarget) : s, m = n.rife ? n.outputFps : g1;
  return { width: r, height: o, fps: m, label: `${r}x${o} @ ${m} fps` };
}
function S1(n, s) {
  if (s <= 0) return 0;
  const r = n.width * n.height * n.fps * p1 * s;
  return Math.round(r / 8 / 1e6 * 10) / 10;
}
const Ci = "ltx25-i2v-official", Wt = {
  keyframeStrength: 1,
  referenceStrength: 0,
  stillSpanFrames: 0,
  sampler: "euler_ancestral",
  stage2Sampler: "euler",
  eta: 1,
  sNoise: 1,
  keepResidentBlocks: 32,
  keepResidentBlocksStage2: -1
}, ul = {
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
  colorLock: !1,
  presetId: Ci,
  knobs: Wt
}, xs = 2 ** 31 - 1, _1 = ["keep", "new"];
function Xg(n) {
  return typeof n == "number" && Number.isInteger(n) && n >= 0 && n <= xs;
}
function $g(n = Math.random) {
  const s = n(), r = Number.isFinite(s) ? Math.min(Math.max(s, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(r * (xs + 1));
}
function x1(n) {
  const s = n.trim();
  if (!/^\d+$/.test(s)) return null;
  const r = Number(s);
  return Xg(r) ? r : null;
}
function N1(n, s = Math.random) {
  return n.seedMode === "new" ? $g(s) : Xg(n.seed) ? n.seed : 0;
}
const ug = ["euler", "euler_ancestral"], j1 = ["1080p", "1440p", "2160p"], E1 = ["cut", "rife_bridge"], T1 = [48, 60], R1 = ["auto", ...bs];
function Vg(n, s, r, o = !1) {
  return typeof n == "number" && Number.isFinite(n) && n >= s && n <= r && (!o || Number.isInteger(n));
}
function sa(n, s, r) {
  return s.includes(n) ? n : r;
}
function Tl(n, s, r, o, m = !1) {
  return Vg(n, s, r, m) ? n : o;
}
function Qg(n) {
  return Array.isArray(n) ? n.flatMap((s) => {
    const r = s;
    return typeof r == "object" && r !== null && Vg(r.index, 0, Number.MAX_SAFE_INTEGER, !0) && typeof r.action == "string" ? [{ index: r.index, action: r.action }] : [];
  }) : [];
}
function Zg(n) {
  const s = ul.knobs;
  return {
    keyframeStrength: Tl(n.keyframeStrength, 0, 1, s.keyframeStrength),
    referenceStrength: Tl(n.referenceStrength, 0, 1, s.referenceStrength),
    stillSpanFrames: Tl(n.stillSpanFrames, 0, 16, s.stillSpanFrames, !0),
    sampler: sa(n.sampler, ug, s.sampler),
    stage2Sampler: sa(n.stage2Sampler, ug, s.stage2Sampler),
    eta: Tl(n.eta, 0, 2, s.eta),
    sNoise: Tl(n.sNoise, 0, 2, s.sNoise),
    keepResidentBlocks: Tl(n.keepResidentBlocks, -1, 48, s.keepResidentBlocks, !0),
    keepResidentBlocksStage2: Tl(n.keepResidentBlocksStage2, -1, 48, s.keepResidentBlocksStage2, !0)
  };
}
function Kg(n) {
  const s = ul, r = (g, h) => typeof g == "string" ? g : h, o = (g, h) => typeof g == "boolean" ? g : h, m = typeof n.knobs == "object" && n.knobs !== null ? n.knobs : {};
  return {
    imageArtifactId: typeof n.imageArtifactId == "string" ? n.imageArtifactId : null,
    prompt: r(n.prompt, s.prompt),
    negativePrompt: r(n.negativePrompt, s.negativePrompt),
    durationSeconds: Tl(n.durationSeconds, rs, _o, s.durationSeconds),
    aspect: sa(n.aspect, R1, s.aspect),
    tier: sa(n.tier, s1, s.tier),
    seed: Tl(n.seed, 0, xs, s.seed, !0),
    seedMode: sa(n.seedMode, _1, s.seedMode),
    overrides: Qg(n.overrides),
    rife: o(n.rife, s.rife),
    outputFps: sa(n.outputFps, T1, s.outputFps),
    upscale: o(n.upscale, s.upscale),
    upscaleTarget: sa(n.upscaleTarget, j1, s.upscaleTarget),
    seamMode: sa(n.seamMode, E1, s.seamMode),
    colorLock: o(n.colorLock, s.colorLock),
    presetId: r(n.presetId, s.presetId),
    knobs: Zg(m)
  };
}
function za(n, s, r, o, m = !1) {
  if (typeof n != "number" || !Number.isFinite(n)) return o;
  const g = Math.min(r, Math.max(s, n));
  return m ? Math.round(g) : g;
}
function A1(n) {
  const s = Zg(n);
  return {
    ...s,
    keyframeStrength: za(n.keyframeStrength, 0, 1, s.keyframeStrength),
    referenceStrength: za(n.referenceStrength, 0, 1, s.referenceStrength),
    stillSpanFrames: za(n.stillSpanFrames, 0, 16, s.stillSpanFrames, !0),
    eta: za(n.eta, 0, 2, s.eta),
    sNoise: za(n.sNoise, 0, 2, s.sNoise),
    keepResidentBlocks: za(n.keepResidentBlocks, -1, 48, s.keepResidentBlocks, !0),
    keepResidentBlocksStage2: za(n.keepResidentBlocksStage2, -1, 48, s.keepResidentBlocksStage2, !0)
  };
}
function M1(n, s) {
  const r = /* @__PURE__ */ new Map();
  for (const o of n) {
    const m = o.action.trim();
    o.index >= 0 && o.index < s && m && r.set(o.index, m);
  }
  return r.size === 0 ? [] : Array.from({ length: s }, (o, m) => ({
    prompt: r.get(m) ?? "",
    duration_seconds: cs
  }));
}
const O1 = "rtx50-ltx25-nvfp4";
function jo(n) {
  return typeof n == "string" && n.includes("ltx25");
}
function D1(n) {
  const s = A1(n.knobs);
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
    output_fps: No(n).fps,
    upscale_engine: n.upscale ? "realesrgan" : "off",
    upscale_target: n.upscaleTarget,
    seam_mode: n.seamMode,
    color_lock: n.colorLock
  };
}
function z1(n, s) {
  const { width: r, height: o } = Gg(n.aspect, n.tier, s), { segmentCount: m } = _s(n.durationSeconds), g = M1(Qg(n.overrides), m), h = {
    prompt: n.prompt,
    duration_seconds: Ss(n.durationSeconds),
    runtime_profile: O1,
    quality_preset: "high",
    width: r,
    height: o,
    seed: Number.isInteger(n.seed) && n.seed >= 0 ? n.seed : 0,
    advanced: D1(n)
  };
  return g.length > 0 && (h.scenes = g), n.imageArtifactId && (h.input_image_artifact_id = n.imageArtifactId), h;
}
const Eo = "ltx25.studio.v1";
function C1(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function U1(n) {
  return Kg(n);
}
function Jg() {
  return typeof localStorage > "u" ? void 0 : localStorage;
}
function w1(n = Jg()) {
  try {
    const s = n?.getItem(Eo);
    if (!s) return ul;
    const r = JSON.parse(s);
    return C1(r) ? U1(r) : ul;
  } catch {
    return ul;
  }
}
function H1(n, s = Jg()) {
  try {
    s?.setItem(Eo, JSON.stringify(n));
  } catch {
    return;
  }
}
function B1(n) {
  for (const m of bs)
    for (const g of ["standard", "draft"]) {
      const h = zi[m][g];
      if (h.width === n.width && h.height === n.height) return { aspect: m, tier: g };
    }
  const s = So(n), r = n.width * n.height, o = (m) => {
    const g = zi[s][m];
    return Math.abs(g.width * g.height - r);
  };
  return { aspect: s, tier: o("draft") < o("standard") ? "draft" : "standard" };
}
function q1(n) {
  return (n.scenes ?? []).flatMap((s, r) => {
    const o = typeof s?.prompt == "string" ? s.prompt.trim() : "";
    return o ? [{ index: r, action: o }] : [];
  });
}
function L1(n, s) {
  const { width: r, height: o } = n;
  return typeof r != "number" || typeof o != "number" || !(r > 0) || !(o > 0) ? { aspect: s.aspect, tier: s.tier } : B1({ width: r, height: o });
}
function G1(n, s) {
  const r = n.advanced ?? {}, o = typeof r.output_fps == "number" ? r.output_fps : Ha, m = o > Ha;
  return Kg({
    ...s,
    imageArtifactId: n.input_image_artifact_id ?? null,
    prompt: n.prompt,
    durationSeconds: Ss(n.duration_seconds),
    ...L1(n, s),
    seed: n.seed ?? s.seed,
    seedMode: "keep",
    overrides: q1(n),
    rife: m,
    outputFps: m ? o : s.outputFps,
    upscale: r.upscale_engine === "realesrgan",
    upscaleTarget: r.upscale_target ?? s.upscaleTarget,
    seamMode: r.seam_mode ?? s.seamMode,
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
var Fg = "_18tn8m30", Y1 = "_18tn8m31", k1 = "_18tn8m32", X1 = "_18tn8m33", $1 = "_18tn8m34", V1 = "_18tn8m35", Q1 = "_18tn8m36", Z1 = "_18tn8m37", Wg = "_18tn8m38", Ba = "_18tn8m39", Ml = "_18tn8m3a", Pt = "_18tn8m3b", Pe = "_18tn8m3c", wa = "_18tn8m3d", K1 = "_18tn8m3e", Ig = "_18tn8m3f", J1 = "_18tn8m3g _18tn8m3f", Pg = "_18tn8m3h _18tn8m3f", Ve = { ghost: "_18tn8m3j _18tn8m3i", quiet: "_18tn8m3k _18tn8m3i", accent: "_18tn8m3l _18tn8m3i", icon: "_18tn8m3m _18tn8m3i", write: "_18tn8m3n _18tn8m3i", danger: "_18tn8m3o _18tn8m3i" }, F1 = "_18tn8m3p", W1 = "_18tn8m3q", os = "_18tn8m3r", Rn = { idle: "_18tn8m3t _18tn8m3s", running: "_18tn8m3u _18tn8m3s", ok: "_18tn8m3v _18tn8m3s", warn: "_18tn8m3w _18tn8m3s", failed: "_18tn8m3x _18tn8m3s" }, I1 = "_18tn8m3y", P1 = { warn: "_18tn8m3z", error: "_18tn8m310", info: "_18tn8m311" }, ev = "_18tn8m312", Tn = "_18tn8m313", eb = "mdhfsr0", tb = "mdhfsr1", lb = "mdhfsr2", ab = "mdhfsr3", sg = "mdhfsr7", nb = "mdhfsr8", ib = "mdhfsr9", ub = "mdhfsra", sb = "mdhfsrb", cb = "mdhfsrc", rb = "mdhfsrd", ob = "mdhfsre", fb = "mdhfsrf", db = "mdhfsrg";
function Ca({
  label: n,
  hint: s,
  value: r,
  min: o,
  max: m,
  step: g,
  profileValue: h,
  format: y = (v) => String(v),
  onChange: p
}) {
  const v = R.useId(), j = R.useId(), M = r !== h, x = `${(r - o) / (m - o) * 100}%`;
  return /* @__PURE__ */ c.jsxs("div", { className: ib, children: [
    /* @__PURE__ */ c.jsxs("div", { className: ub, children: [
      /* @__PURE__ */ c.jsx("label", { className: Ml, htmlFor: v, children: n }),
      /* @__PURE__ */ c.jsx("output", { htmlFor: v, className: `${Pe} ${M ? cb : sb}`, children: y(r) })
    ] }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: v,
        className: fb,
        style: { "--fill": x },
        type: "range",
        min: o,
        max: m,
        step: g,
        value: r,
        "aria-valuetext": y(r),
        "aria-describedby": j,
        onChange: (D) => p(Number(D.target.value))
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: ob, id: j, children: s }),
    /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${rb}`, children: [
      "recommended ",
      y(h)
    ] })
  ] });
}
var mb = "_1qvk5k60", hb = "_1qvk5k61", gb = "_1qvk5k62", vb = "_1qvk5k63", pb = "_1qvk5k64", yb = "_1qvk5k65";
function Ce({ name: n }) {
  return /* @__PURE__ */ c.jsx("span", { className: `material-symbols-outlined ${Y1}`, "aria-hidden": "true", children: n });
}
function Ns({ index: n, title: s, aside: r, children: o }) {
  const m = R.useId();
  return /* @__PURE__ */ c.jsxs("section", { className: V1, "aria-labelledby": m, children: [
    /* @__PURE__ */ c.jsxs("header", { className: Q1, children: [
      /* @__PURE__ */ c.jsxs("h2", { className: Z1, id: m, children: [
        /* @__PURE__ */ c.jsx("span", { className: Wg, "aria-hidden": "true", children: n }),
        s
      ] }),
      r
    ] }),
    o
  ] });
}
function Ol({
  label: n,
  options: s,
  value: r,
  onChange: o,
  disabled: m = !1
}) {
  const g = (y, p, v) => {
    const j = (y + p + s.length) % s.length, M = s[j];
    M !== void 0 && (o(M.value), v?.children[j]?.focus());
  }, h = Math.max(
    0,
    s.findIndex((y) => y.value === r)
  );
  return /* @__PURE__ */ c.jsx("div", { className: F1, role: "radiogroup", "aria-label": n, "aria-disabled": m, children: s.map((y, p) => /* @__PURE__ */ c.jsx(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": y.value === r,
      tabIndex: p === h ? 0 : -1,
      className: W1,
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
function mo({ label: n, description: s, checked: r, onChange: o }) {
  const m = R.useId();
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": r,
      "aria-describedby": s ? m : void 0,
      className: mb,
      onClick: () => o(!r),
      children: [
        /* @__PURE__ */ c.jsx("span", { className: hb, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: gb }) }),
        /* @__PURE__ */ c.jsxs("span", { className: vb, children: [
          /* @__PURE__ */ c.jsx("span", { className: pb, children: n }),
          s ? /* @__PURE__ */ c.jsx("span", { className: yb, id: m, children: s }) : null
        ] })
      ]
    }
  );
}
const bb = { warn: "warning", error: "error", info: "info" };
function ra({ tone: n, icon: s, children: r }) {
  return /* @__PURE__ */ c.jsxs("div", { className: `${I1} ${P1[n]}`, role: n === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ c.jsx(Ce, { name: s ?? bb[n] }),
    /* @__PURE__ */ c.jsx("div", { children: r })
  ] });
}
const cg = [
  { value: "euler", label: "euler" },
  { value: "euler_ancestral", label: "euler_a" }
], Sb = [
  { value: "cut", label: "Cut" },
  { value: "rife_bridge", label: "RIFE bridge" }
], _b = {
  presetId: Ci,
  negativePrompt: ul.negativePrompt,
  seamMode: ul.seamMode,
  colorLock: ul.colorLock,
  knobs: Wt
}, ls = (n) => n.toFixed(2), rg = (n) => n < 0 ? "all" : String(n);
function xb(n) {
  const s = Object.keys(Wt);
  return n.presetId === Ci && n.seamMode === ul.seamMode && n.colorLock === ul.colorLock && s.every((r) => n.knobs[r] === Wt[r]);
}
function Nb({ value: n, onChange: s }) {
  const r = R.useId(), o = R.useId(), m = R.useId(), [g, h] = R.useState(!1), y = xb(n), p = (v, j) => s({ knobs: { ...n.knobs, [v]: j } });
  return /* @__PURE__ */ c.jsxs("section", { className: eb, "aria-labelledby": `${r}-h`, children: [
    /* @__PURE__ */ c.jsx("h2", { className: ev, id: `${r}-h`, children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: tb, "aria-expanded": g, "aria-controls": r, onClick: () => h((v) => !v), children: [
      /* @__PURE__ */ c.jsx("span", { className: Wg, "aria-hidden": "true", children: "05" }),
      /* @__PURE__ */ c.jsx("span", { className: lb, children: "Advanced" }),
      /* @__PURE__ */ c.jsxs("span", { className: os, title: `Preset ${Ci} (profile D)`, children: [
        /* @__PURE__ */ c.jsx("span", { className: Rn[y ? "ok" : "idle"], "aria-hidden": "true" }),
        y ? "Recommended recipe" : "Custom"
      ] }),
      /* @__PURE__ */ c.jsx(Ce, { name: g ? "expand_less" : "expand_more" })
    ] }) }),
    /* @__PURE__ */ c.jsxs("div", { id: r, className: ab, hidden: !g, children: [
      /* @__PURE__ */ c.jsxs("p", { className: Pt, children: [
        "The recommended recipe (profile D, preset ",
        /* @__PURE__ */ c.jsx("span", { className: Pe, children: Ci }),
        ") is validated for smooth long shots on RTX 50. Changing these knobs can cause drift or visible seams."
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: wa, children: [
        /* @__PURE__ */ c.jsx("label", { className: Ml, htmlFor: o, children: "Negative prompt" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: o,
            className: Ig,
            value: "",
            disabled: !0,
            placeholder: "Off for this recipe",
            "aria-describedby": m,
            readOnly: !0
          }
        ),
        /* @__PURE__ */ c.jsx("p", { className: Pt, id: m, children: "Not used: the recipe renders at guidance 1.0, where a negative prompt has no effect." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: sg, children: [
        /* @__PURE__ */ c.jsxs("div", { className: wa, children: [
          /* @__PURE__ */ c.jsx("span", { className: Ml, children: "Segment seam" }),
          /* @__PURE__ */ c.jsx(Ol, { label: "Segment seam", options: Sb, value: n.seamMode, onChange: (v) => s({ seamMode: v }) })
        ] }),
        /* @__PURE__ */ c.jsx(
          mo,
          {
            label: "Color lock",
            description: "Match each segment's color to the first frame.",
            checked: n.colorLock,
            onChange: (v) => s({ colorLock: v })
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: sg, children: [
        /* @__PURE__ */ c.jsxs("div", { className: wa, children: [
          /* @__PURE__ */ c.jsx("span", { className: Ml, children: "Stage 1 sampler" }),
          /* @__PURE__ */ c.jsx(Ol, { label: "Stage 1 sampler", options: cg, value: n.knobs.sampler, onChange: (v) => p("sampler", v) })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: wa, children: [
          /* @__PURE__ */ c.jsx("span", { className: Ml, children: "Stage 2 sampler" }),
          /* @__PURE__ */ c.jsx(Ol, { label: "Stage 2 sampler", options: cg, value: n.knobs.stage2Sampler, onChange: (v) => p("stage2Sampler", v) })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: nb, children: [
        /* @__PURE__ */ c.jsx(Ca, { label: "Keyframe strength", hint: "How firmly frame 0 holds the seed image. Lower lets the start drift.", value: n.knobs.keyframeStrength, min: 0, max: 1, step: 0.05, profileValue: Wt.keyframeStrength, format: ls, onChange: (v) => p("keyframeStrength", v) }),
        /* @__PURE__ */ c.jsx(Ca, { label: "Reference strength", hint: "Extra pull toward the seed image across the clip. Higher = steadier look, less motion.", value: n.knobs.referenceStrength, min: 0, max: 1, step: 0.05, profileValue: Wt.referenceStrength, format: ls, onChange: (v) => p("referenceStrength", v) }),
        /* @__PURE__ */ c.jsx(Ca, { label: "Still span frames", hint: "Leading frames conditioned toward a still. Higher = slower take-off.", value: n.knobs.stillSpanFrames, min: 0, max: 16, step: 1, profileValue: Wt.stillSpanFrames, onChange: (v) => p("stillSpanFrames", v) }),
        /* @__PURE__ */ c.jsx(Ca, { label: "Eta", hint: "Fresh noise per ancestral step. Higher = livelier motion, more drift.", value: n.knobs.eta, min: 0, max: 2, step: 0.05, profileValue: Wt.eta, format: ls, onChange: (v) => p("eta", v) }),
        /* @__PURE__ */ c.jsx(Ca, { label: "Noise scale", hint: "Size of that injected noise. Above 1 adds grain and drift.", value: n.knobs.sNoise, min: 0, max: 2, step: 0.05, profileValue: Wt.sNoise, format: ls, onChange: (v) => p("sNoise", v) }),
        /* @__PURE__ */ c.jsx(Ca, { label: "Resident blocks", hint: "VRAM placement only; the output stays byte-identical.", value: n.knobs.keepResidentBlocks, min: -1, max: 48, step: 1, profileValue: Wt.keepResidentBlocks, format: rg, onChange: (v) => p("keepResidentBlocks", v) }),
        /* @__PURE__ */ c.jsx(Ca, { label: "GPU blocks · refine pass", hint: "Fewer = less VRAM in the 1536×896 pass, slightly slower. -1 = same as above.", value: n.knobs.keepResidentBlocksStage2, min: -1, max: 48, step: 1, profileValue: Wt.keepResidentBlocksStage2, format: rg, onChange: (v) => p("keepResidentBlocksStage2", v) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: db, children: [
        /* @__PURE__ */ c.jsx("p", { className: Pt, children: "Reset restores every setting in this panel. Seed lives under Length and seed." }),
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, "aria-disabled": y, onClick: y ? void 0 : () => s(_b), children: [
          /* @__PURE__ */ c.jsx(Ce, { name: "restart_alt" }),
          "Reset to recommended"
        ] })
      ] })
    ] })
  ] });
}
const og = 5, tv = 6e4, jb = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function It(n) {
  const s = Math.max(1, Math.round(n));
  if (s < 60) return `${s} min`;
  const r = Math.round(s / og) * og, o = Math.floor(r / 60), m = r % 60;
  return m === 0 ? `${o} h` : `${o} h ${m} min`;
}
function En(n) {
  return (n.low + n.high) / 2;
}
function ho(n, s) {
  return n.getFullYear() === s.getFullYear() && n.getMonth() === s.getMonth() && n.getDate() === s.getDate();
}
function js(n, s) {
  const r = new Date(n), o = new Date(n + Math.max(0, s) * tv), m = `${String(o.getHours()).padStart(2, "0")}:${String(o.getMinutes()).padStart(2, "0")}`;
  if (ho(r, o)) return m;
  const g = new Date(r.getFullYear(), r.getMonth(), r.getDate() + 1);
  return ho(g, o) ? `tomorrow ${m}` : `${jb[o.getDay()]} ${m}`;
}
function lv(n, s) {
  const r = s && s.high > 0 ? ` incl. ≈ ${It(En(s))} finishing` : "";
  return `≈ ${It(En(n))}${r}`;
}
function av(n, s, r) {
  return `${lv(n, r)} · done ≈ ${js(s, En(n))}`;
}
function nv(n, s) {
  const r = n / tv;
  return `~${It(r)} left · done ≈ ${js(s, r)}`;
}
function fg(n) {
  return n.high <= 0 ? "+0 min" : n.low <= 0 ? `+≤${It(n.high)}` : n.low === n.high ? `+${It(n.high)}` : n.high < 60 ? `+${n.low}–${n.high} min` : `+${It(n.low)}–${It(n.high)}`;
}
const Eb = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Tb(n, s) {
  const r = Date.parse(n);
  if (!Number.isFinite(r)) return "";
  const o = js(r, 0), m = new Date(r);
  return ho(m, new Date(s)) ? o : `${Eb[m.getMonth()]} ${m.getDate()} ${o}`;
}
var Rb = "ts352b0", Ab = "ts352b1", Mb = "ts352b2", Ob = "ts352b3", Db = "ts352b4";
function zb(n) {
  const s = (r) => {
    const o = zi[n.aspect][r];
    return `${o.width}×${o.height}`;
  };
  return [
    { value: "standard", label: `Standard · ${s("standard")}` },
    { value: "draft", label: `Draft · ${s("draft")}` }
  ];
}
function Cb(n) {
  return [{ value: "auto", label: n ? `Match source · ${So(n)}` : "Match source" }, ...bs.map((r) => ({ value: r, label: r }))];
}
function Ub({ frame: n, source: s, onChange: r }) {
  const o = n.auto ? "auto" : n.aspect;
  return /* @__PURE__ */ c.jsxs("div", { className: Rb, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Ab, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ba, children: "Frame" }),
      /* @__PURE__ */ c.jsxs("span", { className: Mb, children: [
        `${n.width}×${n.height}`,
        /* @__PURE__ */ c.jsx("span", { className: Ob, children: ` · ${n.aspect}${n.auto ? " · auto" : ""}` })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Db, children: [
      /* @__PURE__ */ c.jsx(
        Ol,
        {
          label: "Frame aspect",
          options: Cb(s),
          value: o,
          onChange: (m) => r({ aspect: m })
        }
      ),
      /* @__PURE__ */ c.jsx(Ol, { label: "Frame quality", options: zb(n), value: n.tier, onChange: (m) => r({ tier: m }) })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: Pt, children: Bb(n, s) })
  ] });
}
const wb = " Draft renders fewer pixels: faster, softer detail. Use it to test motion before an overnight Standard render (not yet validated on the GPU; the ETA shows the time saved).", Hb = " Standard is the largest frame the model renders in this shape (≈1.4 MP).";
function Bb(n, s) {
  const r = n.tier === "draft" ? wb : Hb;
  return n.auto && !s ? `Match source — uses 16:9 until you add an image.${r}` : n.auto ? `Match source picked the preset closest to your image's shape.${r}` : `Fixed at ${n.aspect} regardless of the image.${r}`;
}
var qb = "_1qj8d100", Lb = "_1qj8d101", Gb = "_1qj8d102", Yb = "_1qj8d103", kb = "_1qj8d104", Xb = "_1qj8d105", dg = "_1qj8d106", mg = "_1qj8d107";
const $b = /* @__PURE__ */ new Set(["completed", "failed", "cancelled"]), Vb = /* @__PURE__ */ new Set(["failed", "cancelled"]), Qb = 1e3, Zb = 2e3, To = /* @__PURE__ */ new Set(["rendering", "running", "in_progress", "post_processing"]), go = "nexus.ltx23.studio.activeRun";
function Tt(n) {
  return $b.has(n);
}
function Kb(n) {
  return n ? Tt(n.status) ? 0 : Zb : Qb;
}
function Jb(n, s) {
  return n ? `ltx:studio:renders:${n}#${s}` : null;
}
function An(n) {
  if (!Vb.has(n.status)) return null;
  const s = [...n.segments].sort((r, o) => r.index - o.index).find((r) => r.status !== "completed");
  return s ? s.index : n.segments.length > 0 ? n.segment_count : null;
}
function Es(n, s) {
  return n >= s;
}
const iv = "Finish video (re-stitch)";
function Fb(n, s) {
  return Es(n, s) ? iv : `Resume from segment ${n + 1}`;
}
const Wb = "Segments expired; start a new render.";
function uv(n) {
  return n === "completed" ? "ok" : n === "failed" ? "failed" : To.has(n) ? "running" : "idle";
}
function Ro(n) {
  return n.segments.find((s) => To.has(s.status)) ?? n.segments.find((s) => s.status !== "completed");
}
function Ib(n) {
  const s = n.started_at ? Date.parse(n.started_at) : Number.NaN, r = n.completed_at ? Date.parse(n.completed_at) : Number.NaN;
  return Number.isFinite(s) && Number.isFinite(r) && r > s ? r - s : null;
}
function Pb(n) {
  const s = n.segments.map((r) => r.completed_at ? Date.parse(r.completed_at) : Number.NaN);
  return Math.max(Number.NEGATIVE_INFINITY, ...s.filter(Number.isFinite));
}
function sv(n, s, r, o = 0) {
  if (Tt(n.status)) return null;
  const m = n.segment_count - n.completed_segments;
  if (m <= 0) {
    const j = Pb(n), M = Number.isFinite(j) ? Math.max(0, s - j) : 0;
    return o > 0 ? Math.max(0, o - M) : null;
  }
  const g = n.segments.map(Ib).filter((j) => j !== null), h = g.length > 0 ? g.reduce((j, M) => j + M, 0) / g.length : r, y = Ro(n), p = y?.started_at ? Date.parse(y.started_at) : Number.NaN, v = Number.isFinite(p) ? Math.min(h, Math.max(0, s - p)) : 0;
  return m * h - v + o;
}
function eS(n, s) {
  if (!n?.started_at || !To.has(n.status)) return null;
  const r = Date.parse(n.started_at);
  return Number.isFinite(r) ? Math.max(0, s - r) : null;
}
function cv(n) {
  const s = n.post_fallbacks;
  return Array.isArray(s) ? s.filter((r) => typeof r == "string") : [];
}
function rv(n) {
  const s = n.current_step, r = n.total_steps;
  return typeof s == "number" && typeof r == "number" && r > 0 ? { step: s, total: r } : null;
}
function tS(n, s) {
  return n === "rife:unavailable" ? `RIFE unavailable — delivered at ${s.base_fps} fps` : n === "esrgan:unavailable" ? "Real-ESRGAN unavailable — upscaled with Lanczos instead" : n === "lanczos:failed" ? "Upscale unavailable — delivered at the native render resolution" : n.replace(/[:_]/g, " ");
}
function lS(n) {
  const s = n.tail_frame_url;
  return typeof s != "string" || s === "" ? null : n.completed_at ? `${s}${s.includes("?") ? "&" : "?"}v=${encodeURIComponent(n.completed_at)}` : s;
}
function aS(n) {
  const s = n ? An(n) : null;
  return s === null ? { kind: "generate" } : { kind: "resume", index: s };
}
function Ao(n) {
  return Tt(n.status) ? n.completed_segments : Math.min(n.segment_count, (Ro(n)?.index ?? 0) + 1);
}
function nS(n, s) {
  const r = cv(n), o = r.includes("rife:unavailable") ? n.base_fps : s?.fps ?? n.output_fps;
  return !s || r.includes("lanczos:failed") ? { width: n.width, height: n.height, fps: o } : { width: s.width, height: s.height, fps: o };
}
const iS = {
  completed: "Done",
  failed: "Failed",
  cancelled: "Cancelled"
};
function ov(n, s) {
  const r = iS[n.status];
  return r ? `${r} · ${s}` : `[${Ao(n)}/${n.segment_count}] ${s}`;
}
function uS(n, s) {
  return n !== void 0 && s !== void 0 && !Tt(n) && Tt(s);
}
function sS(n) {
  const s = Date.parse(n.started_at ?? n.created_at), r = n.completed_at ? Date.parse(n.completed_at) : Number.NaN;
  return Number.isFinite(s) && Number.isFinite(r) && r > s ? r - s : null;
}
function cS() {
  try {
    return globalThis.localStorage?.getItem(go) ?? null;
  } catch {
    return null;
  }
}
function rS(n) {
  try {
    n === null ? globalThis.localStorage?.removeItem(go) : globalThis.localStorage?.setItem(go, n);
  } catch {
  }
}
function oS(n) {
  if (n.finalize) return "All segments finished; stitching did not complete. A new render starts over.";
  const s = `${n.finished} finished segment${n.finished === 1 ? "" : "s"} kept`;
  return `Stopped at segment ${n.index + 1} · ${s}. A new render starts over; this one stays in Recent renders.`;
}
function fS(n, s) {
  return s ? s.blocked ?? oS(s) : n.length > 0 ? n.join(" · ") : "Ready to render";
}
function dS(n) {
  const { summary: s, eta: r, blockers: o, warning: m, submitting: g, resume: h, onGenerate: y, onResume: p } = n, v = R.useId(), j = o.length > 0 || g, M = (h ? h.blocked : o.length > 0) ? dg : kb;
  return /* @__PURE__ */ c.jsxs("div", { className: qb, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Lb, children: [
      /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${Gb}`, children: s }),
      /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${Yb}`, children: r }),
      /* @__PURE__ */ c.jsx("span", { id: v, className: M, "aria-live": "polite", children: fS(o, h) }),
      m ? /* @__PURE__ */ c.jsx("span", { className: dg, children: m }) : null
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: Xb, children: h ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: Ve.ghost,
          "aria-disabled": j,
          "aria-describedby": v,
          onClick: j ? void 0 : y,
          children: "Start new render"
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: mg,
          "aria-disabled": h.pending || h.blocked !== null,
          "aria-busy": h.pending,
          "aria-describedby": v,
          onClick: h.pending || h.blocked !== null ? void 0 : p,
          children: [
            /* @__PURE__ */ c.jsx(Ce, { name: "play_arrow" }),
            h.pending ? "Resuming…" : h.finalize ? iv : `Resume from segment ${h.index + 1}`
          ]
        }
      )
    ] }) : /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: mg,
        "aria-disabled": j,
        "aria-describedby": v,
        "aria-busy": g,
        onClick: j ? void 0 : y,
        children: [
          /* @__PURE__ */ c.jsx(Ce, { name: "movie" }),
          g ? "Starting…" : "Generate"
        ]
      }
    ) })
  ] });
}
var mS = "i0a4ui0", hS = "i0a4ui1", gS = "i0a4ui2", vS = "i0a4ui3", pS = "i0a4ui4", yS = "i0a4ui5", bS = "i0a4ui6", SS = "i0a4ui7", _S = "i0a4ui8", xS = "i0a4ui9", NS = "i0a4uia", jS = "i0a4uib i0a4uia", ES = "i0a4uic";
const TS = 45, RS = 60, AS = 5;
function MS({ durationSeconds: n, phases: s, now: r, onDuration: o, children: m }) {
  const g = s.total, h = R.useId(), [y, p] = R.useState(String(n));
  R.useEffect(() => p(String(n)), [n]);
  const v = _s(n), j = eg.includes(n) ? n : null, M = v.segmentCount > 0 ? En(s.segments) / v.segmentCount : 0, x = Math.abs(v.actualSeconds - n) >= 1, D = () => {
    const B = Number(y), k = Number.isFinite(B) && y.trim() !== "" ? Ss(Math.round(B)) : n;
    p(String(k)), k !== n && o(k);
  };
  return /* @__PURE__ */ c.jsxs(Ns, { index: "03", title: "Length and seed", children: [
    /* @__PURE__ */ c.jsxs("div", { className: mS, children: [
      /* @__PURE__ */ c.jsx(
        Ol,
        {
          label: "Length preset",
          options: eg.map((B) => ({ value: B, label: `${B}s` })),
          value: j,
          onChange: o
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: hS, children: [
        /* @__PURE__ */ c.jsx("label", { className: Ml, htmlFor: h, children: "Custom" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: h,
            className: `${Pg} ${gS}`,
            type: "number",
            inputMode: "numeric",
            min: rs,
            max: _o,
            step: AS,
            value: y,
            onChange: (B) => p(B.target.value),
            onBlur: D,
            onKeyDown: (B) => {
              B.key === "Enter" && D();
            }
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: vS, children: "s" })
      ] })
    ] }),
    x ? /* @__PURE__ */ c.jsx("p", { className: ES, children: `Rounded up to ${v.actualSeconds.toFixed(1)} s: ${v.segmentCount} whole segment${v.segmentCount === 1 ? "" : "s"} of ${ro} frames.` }) : null,
    /* @__PURE__ */ c.jsxs("dl", { className: pS, children: [
      /* @__PURE__ */ c.jsx(Ei, { term: "segments", value: String(v.segmentCount) }),
      /* @__PURE__ */ c.jsx(Ei, { term: "frames", value: `${v.segmentCount}×${ro}` }),
      /* @__PURE__ */ c.jsx(Ei, { term: "actual length", value: `${v.actualSeconds.toFixed(2)} s` }),
      /* @__PURE__ */ c.jsx(Ei, { term: "est. render", value: `≈ ${It(En(g))}`, strong: !0 }),
      s.finishing.high > 0 ? /* @__PURE__ */ c.jsx(Ei, { term: "of which finishing", value: `≈ ${It(En(s.finishing))}` }) : null
    ] }),
    g.high >= TS ? /* @__PURE__ */ c.jsxs(ra, { tone: "warn", icon: "schedule", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        n > RS ? "Beyond the validated 60 s: " : "Long render: ",
        av(g, r, s.finishing),
        "."
      ] }),
      " ",
      "Each segment takes about ",
      It(M),
      " on this frame",
      s.finishing.high > 0 ? "; RIFE and upscale then run once over the stitched video" : "",
      ". The run continues on the host if you leave this page. Cancel any time; finished segments are kept."
    ] }) : null,
    m
  ] });
}
function Ei({ term: n, value: s, strong: r = !1 }) {
  return /* @__PURE__ */ c.jsxs("div", { className: yS, children: [
    /* @__PURE__ */ c.jsx("dt", { className: Ba, children: n }),
    /* @__PURE__ */ c.jsx("dd", { className: `${Pe} ${r ? SS : bS}`, children: s })
  ] });
}
var OS = "_1l01k6r0", DS = "_1l01k6r1", hg = "_1l01k6r2", zS = "_1l01k6r3", CS = "_1l01k6r4", US = "_1l01k6r5", gg = "_1l01k6r6", Mo = "_1l01k6r7", wS = "_1l01k6r8", HS = "_1l01k6r9", BS = "_1l01k6ra", qS = "_1l01k6rb";
const fv = "nexus.ltx23.studio.recentRuns", dv = 8, LS = 140, GS = 40;
function Oo(n, s = LS) {
  const r = n.trim().replace(/\s+/g, " ");
  return r.length <= s ? r : `${r.slice(0, s - 1).trimEnd()}…`;
}
function vg(n) {
  const s = n;
  return typeof s == "object" && s !== null && Number(s.width) > 0 && Number(s.height) > 0 ? { width: Number(s.width), height: Number(s.height) } : null;
}
function YS(n) {
  const s = n;
  if (typeof s != "object" || s === null || typeof s.id != "string" || s.id === "") return null;
  const r = vg(s.frame), o = vg(s.output), m = Number(s.output?.fps);
  return !r || !o || !(m > 0) ? null : {
    id: s.id,
    createdAt: typeof s.createdAt == "string" ? s.createdAt : "",
    prompt: typeof s.prompt == "string" ? Oo(s.prompt) : "",
    seconds: Number(s.seconds) > 0 ? Number(s.seconds) : 0,
    frame: r,
    output: { ...o, fps: m },
    seed: Number.isInteger(s.seed) && Number(s.seed) >= 0 ? Number(s.seed) : null,
    thumb: typeof s.thumb == "string" && s.thumb.startsWith("data:image/") ? s.thumb : null
  };
}
function kS(n) {
  if (!Array.isArray(n)) return [];
  const s = /* @__PURE__ */ new Set();
  return n.flatMap((r) => {
    const o = YS(r);
    return !o || s.has(o.id) ? [] : (s.add(o.id), [o]);
  }).slice(0, dv);
}
function XS(n, s, r = dv) {
  return [s, ...n.filter((m) => m.id !== s.id)].sort((m, g) => g.createdAt.localeCompare(m.createdAt)).slice(0, r);
}
function $S(n) {
  return {
    id: n.id,
    createdAt: n.created_at,
    prompt: "",
    seconds: n.planned_duration_seconds ?? n.requested_duration_seconds,
    frame: { width: n.width, height: n.height },
    output: { width: n.width, height: n.height, fps: n.output_fps },
    seed: null,
    thumb: null
  };
}
function VS(n, s, r) {
  return n.map((o) => o.id === s ? { ...o, ...r } : o);
}
function QS(n, s) {
  return n.filter((r) => r.id !== s);
}
function mv() {
  try {
    return globalThis.localStorage ?? void 0;
  } catch {
    return;
  }
}
function ZS(n = mv()) {
  try {
    const s = n?.getItem(fv);
    return s ? kS(JSON.parse(s)) : [];
  } catch {
    return [];
  }
}
function KS(n, s = mv()) {
  try {
    s?.setItem(fv, JSON.stringify(n));
  } catch {
    return;
  }
}
function hv(n) {
  return n instanceof Error && /^404\b/.test(n.message);
}
function JS(n, s) {
  const r = (n?.prompt ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, GS).replace(/^-+|-+$/g, ""), o = n?.createdAt.slice(0, 10).replace(/-/g, "") ?? "", m = n && n.seconds > 0 ? `${Math.round(n.seconds)}s` : "", g = [r || "ltx25", /^\d{8}$/.test(o) ? o : "", m].filter(Boolean);
  return g.length > 1 ? `${g.join("-")}.mp4` : `ltx25-${s}.mp4`;
}
function FS({ notice: n, onUndo: s, onDismiss: r }) {
  const o = n.prompt ? `“${Oo(n.prompt, 60)}”` : n.runId;
  return /* @__PURE__ */ c.jsx(ra, { tone: n.failure ? "warn" : "info", icon: n.failure ? "info" : "history", children: /* @__PURE__ */ c.jsxs("div", { className: qS, children: [
    /* @__PURE__ */ c.jsx("span", { children: n.failure ?? `Loaded the settings of ${o}. Your previous form is kept until you dismiss this.` }),
    /* @__PURE__ */ c.jsxs("span", { className: Mo, children: [
      n.previous ? /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, onClick: s, children: [
        /* @__PURE__ */ c.jsx(Ce, { name: "undo" }),
        "Undo"
      ] }) : null,
      /* @__PURE__ */ c.jsx("button", { type: "button", className: Ve.icon, "aria-label": "Dismiss", onClick: r, children: /* @__PURE__ */ c.jsx(Ce, { name: "close" }) })
    ] })
  ] }) });
}
function fs(n) {
  const s = Math.max(0, Math.round(n));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function WS(n) {
  const s = Math.max(0, Math.round(n / 1e3)), r = Math.floor(s / 3600), o = Math.floor(s % 3600 / 60), m = s % 60;
  return r > 0 ? `${r}h ${String(o).padStart(2, "0")}m` : o > 0 ? `${o}m ${String(m).padStart(2, "0")}s` : `${m}s`;
}
function IS(n) {
  return n >= 1024 ? `${(n / 1024).toFixed(1)} GB` : `${Math.max(1, Math.round(n))} MB`;
}
function Ua(n) {
  return n instanceof Error ? n.message : String(n);
}
var PS = "kgbiw30", pg = "kgbiw31", yg = "kgbiw32", e_ = "kgbiw33", t_ = "kgbiw34", l_ = "kgbiw35", a_ = "kgbiw36", n_ = "kgbiw37";
const i_ = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" }
], u_ = [
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "2160p", label: "4K" }
];
function s_(n, s) {
  const r = xo(n, s);
  return `Real-ESRGAN, then a resize so the short side meets the target: this frame becomes ${r.width}×${r.height}.`;
}
function c_({ value: n, frame: s, segmentCount: r, eta: o, onChange: m }) {
  const g = No(n, s), h = n.upscale && !fo(s, n.upscaleTarget), y = n.upscale && !h, p = { frame: s, outputFps: n.outputFps, upscaleTarget: n.upscaleTarget }, v = fg(ig(r, "rife", { ...p, upscale: y })), j = fo(s, n.upscaleTarget) ? fg(ig(r, "upscale", { ...p, rife: n.rife })) : "+0 min";
  return /* @__PURE__ */ c.jsxs(Ns, { index: "04", title: "Output", children: [
    /* @__PURE__ */ c.jsxs("div", { className: PS, children: [
      /* @__PURE__ */ c.jsxs("div", { className: pg, children: [
        /* @__PURE__ */ c.jsx(
          mo,
          {
            label: "Frame interpolation",
            description: "RIFE lifts the native 24 fps to a smoother rate.",
            checked: n.rife,
            onChange: (M) => m({ rife: M })
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: yg, children: [
          v,
          /* @__PURE__ */ c.jsx("span", { className: Tn, children: " of render time" })
        ] }),
        n.rife ? /* @__PURE__ */ c.jsx(
          Ol,
          {
            label: "Output frame rate",
            options: i_,
            value: n.outputFps,
            onChange: (M) => m({ outputFps: M })
          }
        ) : null
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: pg, children: [
        /* @__PURE__ */ c.jsx(
          mo,
          {
            label: "Upscale",
            description: s_(s, n.upscaleTarget),
            checked: n.upscale,
            onChange: (M) => m({ upscale: M })
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: yg, children: [
          j,
          /* @__PURE__ */ c.jsx("span", { className: Tn, children: " of render time" })
        ] }),
        n.upscale ? /* @__PURE__ */ c.jsx(
          Ol,
          {
            label: "Upscale target",
            options: u_,
            value: n.upscaleTarget,
            onChange: (M) => m({ upscaleTarget: M })
          }
        ) : null,
        h ? /* @__PURE__ */ c.jsxs("p", { className: Pt, children: [
          "The ",
          s.width,
          "×",
          s.height,
          " frame already meets ",
          n.upscaleTarget,
          " on its short side, so the upscale is skipped."
        ] }) : null
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(r_, { value: n, spec: g, eta: o })
  ] });
}
function r_({ value: n, spec: s, eta: r }) {
  const o = _s(n.durationSeconds).actualSeconds, m = S1(s, o), g = [
    ["resolution", `${s.width}×${s.height}`],
    ["frame rate", `${s.fps} fps`],
    ["length", `${o.toFixed(1)} s`],
    ["est. size", `~${IS(m)}`],
    ["est. render time", r]
  ];
  return /* @__PURE__ */ c.jsxs("div", { className: e_, "aria-label": "Output specification", children: [
    /* @__PURE__ */ c.jsx("span", { className: t_, children: "final file" }),
    /* @__PURE__ */ c.jsx("dl", { className: l_, children: g.map(([h, y]) => /* @__PURE__ */ c.jsxs("div", { className: a_, children: [
      /* @__PURE__ */ c.jsx("dt", { className: Tn, children: h }),
      /* @__PURE__ */ c.jsx("dd", { className: n_, children: y })
    ] }, h)) })
  ] });
}
var o_ = "rkh4kr0", f_ = "rkh4kr1", d_ = "rkh4kr2", m_ = "rkh4kr3", h_ = "rkh4kr4", g_ = "rkh4kr5", v_ = "rkh4kr6", p_ = "rkh4kr7", y_ = "rkh4kr8", b_ = "rkh4kr9", bg = "rkh4kra", Sg = "rkh4krb", S_ = "rkh4krc";
const Ti = "rtx50-ltx25-nvfp4", __ = `nexus.video.ltx23.${Ti}`;
function x_(n, s, r, o) {
  return n?.in_flight || r ? "installing" : n === void 0 ? o ? "unknown" : "checking" : n.installed ? s && !s.healthy ? "degraded" : "ready" : "missing";
}
function N_() {
  const [n, s] = R.useState(!1), [r, o] = R.useState(null), { data: m } = Dl(
    "ltx:runtime-profiles",
    () => dt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: g, error: h, mutate: y } = Dl(
    `profile-install:${Ti}`,
    () => is.status(Ti),
    { refreshInterval: (j) => j?.in_flight ? 2e3 : 0 }
  ), p = R.useCallback(() => {
    s(!0), o(null), is.start(Ti).then(() => y()).catch((j) => o(j instanceof Error ? j.message : String(j))).finally(() => s(!1));
  }, [y]), v = m?.find((j) => j.runtime_id === __);
  return {
    state: x_(g, v, n, h !== void 0),
    summary: v,
    install: g,
    actionError: r,
    startInstall: p
  };
}
const j_ = {
  checking: "Checking runtime",
  ready: "Runtime ready",
  degraded: "Runtime unhealthy",
  missing: "Runtime not installed",
  installing: "Installing runtime",
  unknown: "Runtime status unavailable"
}, E_ = {
  checking: "idle",
  ready: "ok",
  degraded: "warn",
  missing: "failed",
  installing: "running",
  unknown: "idle"
};
function T_({ readiness: n }) {
  const { state: s, install: r, summary: o, actionError: m, startInstall: g } = n, h = r?.last_error ?? (s === "degraded" ? o?.status_message : null), y = r?.phase ?? null, p = r?.recent_progress?.at(-1) ?? null;
  return /* @__PURE__ */ c.jsxs("div", { className: v_, "aria-live": "polite", children: [
    /* @__PURE__ */ c.jsxs("div", { className: p_, children: [
      /* @__PURE__ */ c.jsx("span", { className: Rn[E_[s]], "aria-hidden": "true" }),
      /* @__PURE__ */ c.jsx("span", { className: y_, children: j_[s] }),
      /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${b_}`, children: Ti })
    ] }),
    s === "installing" && y ? /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${bg}`, children: y }) : null,
    s === "installing" && p ? /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${bg}`, children: p }) : null,
    h ? /* @__PURE__ */ c.jsx("span", { className: Sg, children: h }) : null,
    m ? /* @__PURE__ */ c.jsx("span", { className: Sg, children: m }) : null,
    s === "missing" ? /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, onClick: g, children: [
      /* @__PURE__ */ c.jsx(Ce, { name: "download" }),
      "Install runtime and weights"
    ] }) : null
  ] });
}
var R_ = "_10ipynx0", A_ = "_10ipynx1", M_ = "_10ipynx2", O_ = "_10ipynx3", D_ = "_10ipynx4", z_ = "_10ipynx5", C_ = "_10ipynx6", U_ = "_10ipynx7", w_ = "_10ipynx8", H_ = "_10ipynx9", B_ = "_10ipynxa", q_ = "_10ipynxb", L_ = "_10ipynxc", G_ = "_10ipynxd", Y_ = "_10ipynxe", k_ = "_10ipynxf";
function _g(n, s, r) {
  const o = n.filter((g) => g.index !== s);
  return (r === "" ? o : [...o, { index: s, action: r }]).sort((g, h) => g.index - h.index);
}
function X_({
  overrides: n,
  segmentCount: s,
  fallbackPrompt: r,
  onChange: o
}) {
  const m = R.useId(), [g, h] = R.useState(() => n.length > 0), y = R.useRef([]), p = new Map(n.map((D) => [D.index, D.action])), v = n.filter((D) => D.index < s && D.action.trim() !== "").length, j = n.filter((D) => D.index >= s).length, M = Array.from({ length: s }, (D, B) => B), x = (D) => {
    h(!0), requestAnimationFrame(() => y.current[D]?.focus());
  };
  return /* @__PURE__ */ c.jsxs("div", { className: M_, children: [
    /* @__PURE__ */ c.jsxs("div", { className: O_, children: [
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: D_,
          "aria-expanded": g,
          "aria-controls": m,
          onClick: () => h((D) => !D),
          children: [
            /* @__PURE__ */ c.jsx(Ce, { name: g ? "expand_less" : "expand_more" }),
            "Per-segment actions",
            /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${z_}`, children: [
              v,
              "/",
              s,
              " set"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("ol", { className: C_, "aria-label": "Segments; select one to edit its action", children: M.map((D) => /* @__PURE__ */ c.jsx("li", { className: U_, children: /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: `${w_} ${p.get(D)?.trim() ? H_ : ""}`,
          "aria-label": `Segment ${D + 1}${p.get(D)?.trim() ? ", custom action" : ""}`,
          onClick: () => x(D)
        }
      ) }, D)) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { id: m, className: B_, hidden: !g, children: [
      M.map((D) => {
        const B = p.get(D) ?? "", k = D * cs;
        return /* @__PURE__ */ c.jsxs("div", { className: `${q_} ${B.trim() ? L_ : ""}`, children: [
          /* @__PURE__ */ c.jsxs("label", { className: G_, htmlFor: `${m}-${D}`, children: [
            /* @__PURE__ */ c.jsxs("span", { className: Pe, children: [
              "SEG ",
              String(D + 1).padStart(2, "0")
            ] }),
            /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${Y_}`, children: [
              fs(k),
              "–",
              fs(k + cs)
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              id: `${m}-${D}`,
              ref: (Z) => {
                y.current[D] = Z;
              },
              className: Ig,
              value: B,
              placeholder: r.trim() ? "Follows the prompt" : "Action for this segment",
              onChange: (Z) => o(_g(n, D, Z.target.value))
            }
          ),
          B ? /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: Ve.icon,
              "aria-label": `Clear segment ${D + 1} action`,
              onClick: () => o(_g(n, D, "")),
              children: /* @__PURE__ */ c.jsx(Ce, { name: "backspace" })
            }
          ) : /* @__PURE__ */ c.jsx("span", { className: k_, "aria-hidden": "true" })
        ] }, D);
      }),
      j > 0 ? /* @__PURE__ */ c.jsxs("p", { className: Pt, children: [
        j,
        " action",
        j === 1 ? "" : "s",
        " past the current length ",
        j === 1 ? "is" : "are",
        " kept but not rendered."
      ] }) : null
    ] })
  ] });
}
function $_({
  prompt: n,
  overrides: s,
  segmentCount: r,
  onPrompt: o,
  onOverrides: m,
  onSubmitShortcut: g
}) {
  const h = R.useId(), y = R.useId();
  return /* @__PURE__ */ c.jsxs(Ns, { index: "02", title: "Direction", children: [
    /* @__PURE__ */ c.jsxs("div", { className: wa, children: [
      /* @__PURE__ */ c.jsx("label", { className: Ml, htmlFor: h, children: "Prompt" }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          id: h,
          className: J1,
          value: n,
          "aria-describedby": y,
          placeholder: "Describe the motion and camera: the subject turns toward the window as the camera slowly pushes in…",
          onChange: (p) => o(p.target.value),
          onKeyDown: (p) => {
            p.key === "Enter" && (p.ctrlKey || p.metaKey) && (p.preventDefault(), g());
          }
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: R_, children: [
        /* @__PURE__ */ c.jsx("p", { className: Pt, id: y, children: "Drives every segment unless a segment below sets its own action." }),
        /* @__PURE__ */ c.jsx("kbd", { className: A_, children: "Ctrl ↵ generate" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(
      X_,
      {
        overrides: s,
        segmentCount: r,
        fallbackPrompt: n,
        onChange: m
      }
    )
  ] });
}
function V_(n) {
  return n === 0 ? "No segment has finished yet, so nothing is kept." : `${`${n} finished segment${n === 1 ? " is" : "s are"} kept`} and you can resume from segment ${n + 1} later.`;
}
function gv({ completed: n, stopping: s, onStop: r, onKeep: o }) {
  const m = R.useRef(null);
  return R.useEffect(() => m.current?.focus(), []), /* @__PURE__ */ c.jsxs("fieldset", { className: wS, children: [
    /* @__PURE__ */ c.jsx("legend", { className: Tn, children: "Confirm cancel" }),
    /* @__PURE__ */ c.jsxs("p", { className: HS, children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Stop this render now?" }),
      " ",
      V_(n)
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Mo, children: [
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: Ve.danger,
          "aria-disabled": s,
          "aria-busy": s,
          onClick: s ? void 0 : r,
          children: [
            /* @__PURE__ */ c.jsx(Ce, { name: "stop_circle" }),
            s ? "Stopping…" : "Stop render"
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("button", { ref: m, type: "button", className: Ve.ghost, onClick: o, children: "Keep rendering" })
    ] })
  ] });
}
const Q_ = 8, Z_ = /* @__PURE__ */ new Set(["failed", "cancelled"]);
function K_(n, s) {
  const r = !Tt(n.status);
  return {
    id: n.id,
    prompt: n.prompt_excerpt || s?.prompt || "",
    status: n.status,
    completed: n.completed_segments,
    segments: n.segment_count,
    seconds: n.requested_duration_seconds,
    createdAt: n.created_at,
    thumb: s?.thumb ?? (n.input_image_artifact_id ? Hg(n.input_image_artifact_id) : null),
    legacy: !jo(n.runtime_profile),
    missing: !1,
    unreachable: !1,
    live: r,
    resumable: Z_.has(n.status) && n.segment_count > 0
  };
}
function J_(n, s) {
  const r = s?.kind === "ok" ? s.run : null;
  return {
    id: n.id,
    prompt: n.prompt,
    status: r?.status ?? null,
    completed: r?.completed_segments ?? 0,
    segments: r?.segment_count ?? 0,
    seconds: n.seconds,
    createdAt: n.createdAt,
    thumb: n.thumb,
    legacy: !!(r?.runtime_profile && !jo(r.runtime_profile)),
    missing: s?.kind === "missing",
    unreachable: s?.kind === "error",
    live: r ? !Tt(r.status) : !1,
    resumable: r ? An(r) !== null : !1
  };
}
function F_(n, s) {
  return !s || s.id !== n.id ? n : {
    ...n,
    status: s.status,
    completed: s.completed_segments,
    segments: s.segment_count,
    live: !Tt(s.status),
    resumable: An(s) !== null
  };
}
function W_(n) {
  if (n.missing) return "expired · no longer on the host";
  if (n.status === null) return n.unreachable ? "status unavailable" : "checking…";
  const s = `${n.completed}/${n.segments}`, r = `${n.status.replace(/_/g, " ")}${n.resumable ? ` at ${s} · resumable` : ` · ${s}`}`;
  return n.legacy ? `${r} · view only` : r;
}
var I_ = "_18llawu0", P_ = "_18llawu1", ex = "_18llawu2", tx = "_18llawu3", xg = "_18llawu4", lx = "_18llawu5", ax = "_18llawu6", nx = "_18llawu7", ix = "_18llawu8";
const ux = 15e3, sx = 3e4;
async function cx(n) {
  const s = await Promise.all(
    n.map(async (r) => {
      try {
        return [r, { kind: "ok", run: await dt.getRender(r) }];
      } catch (o) {
        return [r, hv(o) ? { kind: "missing" } : { kind: "error" }];
      }
    })
  );
  return Object.fromEntries(s);
}
function rx(n, s) {
  const r = s ? `${s.id}:${s.status}` : "", o = { revalidateOnFocus: !1, keepPreviousData: !0, shouldRetryOnError: !1 }, m = Dl(`ltx:studio:history:${r}`, () => dt.listRenders(Q_), {
    ...o,
    refreshInterval: ux
  }), g = m.error !== void 0, h = g ? n.map((x) => x.id).filter((x) => x !== s?.id) : [], y = Dl(h.length > 0 ? `ltx:studio:recent:${h.join(",")}:${r}` : null, () => cx(h), {
    ...o,
    refreshInterval: sx
  }), p = new Map(n.map((x) => [x.id, x])), v = (x) => s?.id === x ? { kind: "ok", run: s } : y.data?.[x], j = g ? n.map((x) => J_(x, v(x.id))) : (m.data?.runs ?? []).map((x) => K_(x, p.get(x.id))), M = g && !hv(m.error) ? `History unavailable (${Ua(m.error)}); showing renders started in this browser.` : null;
  return {
    rows: j.map((x) => F_(x, s)),
    source: g ? "local" : "server",
    note: M,
    refresh: () => {
      m.mutate(), y.mutate();
    }
  };
}
function ox({ studioRun: n, onOpen: s }) {
  const r = R.useId(), o = rx(n.recent, n.run), [m, g] = R.useState(null), [h, y] = R.useState(null), [p, v] = R.useState(null);
  if (o.rows.length === 0 && !o.note) return null;
  const j = Date.now(), M = async (x) => {
    y(x), v(null);
    try {
      await dt.cancel(x), o.refresh();
    } catch (D) {
      v(`Cancel failed: ${Ua(D)}`);
    } finally {
      y(null), g(null);
    }
  };
  return /* @__PURE__ */ c.jsxs("section", { className: I_, "aria-labelledby": r, children: [
    /* @__PURE__ */ c.jsx("h2", { id: r, className: `${Ba} ${ev}`, children: "Recent renders" }),
    o.note ? /* @__PURE__ */ c.jsx("p", { className: Pt, children: o.note }) : null,
    /* @__PURE__ */ c.jsx("ul", { className: P_, children: o.rows.map((x) => /* @__PURE__ */ c.jsxs("li", { className: ix, children: [
      /* @__PURE__ */ c.jsxs("div", { className: ex, children: [
        /* @__PURE__ */ c.jsx(fx, { row: x, current: x.id === n.runId, now: j, onOpen: () => s(x) }),
        x.live && x.id !== n.runId && !x.legacy ? /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: Ve.icon,
            "aria-label": `Cancel ${x.prompt || x.id}`,
            onClick: () => g(x.id),
            children: /* @__PURE__ */ c.jsx(Ce, { name: "stop_circle" })
          }
        ) : null,
        o.source === "local" && x.id !== n.runId ? /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: Ve.icon,
            "aria-label": `Forget ${x.prompt || x.id}`,
            onClick: () => n.forget(x.id),
            children: /* @__PURE__ */ c.jsx(Ce, { name: "close" })
          }
        ) : null
      ] }),
      m === x.id ? /* @__PURE__ */ c.jsx(
        gv,
        {
          completed: x.completed,
          stopping: h === x.id,
          onStop: () => void M(x.id),
          onKeep: () => g(null)
        }
      ) : null
    ] }, x.id)) }),
    p ? /* @__PURE__ */ c.jsx(ra, { tone: "error", children: p }) : null
  ] });
}
function fx({ row: n, current: s, now: r, onOpen: o }) {
  const m = s || n.missing, g = [
    s ? "watching" : null,
    W_(n),
    n.seconds > 0 ? `${Math.round(n.seconds)} s` : null,
    Tb(n.createdAt, r)
  ];
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      className: tx,
      "aria-current": s,
      "aria-disabled": m,
      title: n.legacy ? "Rendered by the legacy LTX-2.3 path: view only" : void 0,
      onClick: m ? void 0 : o,
      children: [
        n.thumb ? /* @__PURE__ */ c.jsx("img", { className: xg, src: n.thumb, alt: "", width: 40, height: 28, loading: "lazy" }) : /* @__PURE__ */ c.jsx("span", { className: xg, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(Ce, { name: "movie" }) }),
        /* @__PURE__ */ c.jsxs("span", { className: lx, children: [
          /* @__PURE__ */ c.jsx("span", { className: ax, children: n.prompt || "Untitled render" }),
          /* @__PURE__ */ c.jsx("span", { className: nx, children: g.filter(Boolean).join(" · ") })
        ] })
      ]
    }
  );
}
var dx = "_6rufpa0", mx = "_6rufpa1", hx = "_6rufpa2", gx = "_6rufpa3", vx = "_6rufpa4", px = "_6rufpa5", yx = "_6rufpa6", bx = "_6rufpa7", Sx = "_6rufpa8", _x = "_6rufpa9", xx = "_6rufpaa", Nx = "_6rufpab", jx = "_6rufpac", Ex = "_6rufpad", Tx = "_6rufpae", Rx = "_6rufpaf", Ax = "_6rufpag", Mx = "_6rufpai _6rufpah", vv = "_6rufpaj _6rufpah", Ox = "_6rufpak", Dx = { idle: "_6rufpal", running: "_6rufpam", ok: "_6rufpan", failed: "_6rufpao" }, zx = "_6rufpap", Cx = "_6rufpaq", Ux = "_6rufpar", wx = "_6rufpas", Hx = "_6rufpat", Bx = "_6rufpau", qx = "_6rufpav", Lx = "_6rufpaw", Gx = "_6rufpax", Yx = "_6rufpay";
const kx = {
  unsupported: "",
  off: "Notify me when done",
  on: "Notifications on",
  blocked: "Notifications blocked by the browser"
};
function Xx(n) {
  const { run: s, studioRun: r, resumeIndex: o, notify: m, onToggleNotify: g, onFocusMonitor: h } = n, y = Tt(s.status), [p, v] = R.useState(!1), j = R.useRef(null);
  if (R.useEffect(() => {
    y && v(!1);
  }, [y]), p && !y)
    return /* @__PURE__ */ c.jsx(
      gv,
      {
        completed: s.completed_segments,
        stopping: r.cancelling,
        onStop: async () => {
          await r.cancel(), h();
        },
        onKeep: () => {
          v(!1), requestAnimationFrame(() => j.current?.focus());
        }
      }
    );
  const M = r.resumingIndex !== null, x = !y && m !== "unsupported";
  return o === null && y ? null : /* @__PURE__ */ c.jsxs("div", { className: Mo, children: [
    o !== null ? /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: Ve.write,
        "aria-disabled": M,
        "aria-busy": M,
        onClick: M ? void 0 : () => void r.resume(o).then(h),
        children: [
          /* @__PURE__ */ c.jsx(Ce, { name: "play_arrow" }),
          M ? "Resuming…" : Fb(o, s.segment_count)
        ]
      }
    ) : null,
    y ? null : /* @__PURE__ */ c.jsxs("button", { ref: j, type: "button", className: Ve.danger, onClick: () => v(!0), children: [
      /* @__PURE__ */ c.jsx(Ce, { name: "stop_circle" }),
      "Cancel render…"
    ] }),
    x ? /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: Ve.quiet,
        "aria-pressed": m === "on",
        "aria-disabled": m === "blocked",
        onClick: m === "blocked" ? void 0 : g,
        children: [
          /* @__PURE__ */ c.jsx(Ce, { name: m === "on" ? "notifications_active" : "notifications" }),
          kx[m]
        ]
      }
    ) : null
  ] });
}
function $x({ run: n, recent: s, onReuseSeed: r, onLoadSettings: o }) {
  const m = s?.seconds || n.planned_duration_seconds || n.requested_duration_seconds, g = s?.frame ?? { width: n.width, height: n.height }, h = s?.seed ?? n.request?.seed ?? null, y = s?.prompt || n.request?.prompt || "";
  return /* @__PURE__ */ c.jsxs("div", { className: DS, children: [
    s?.thumb ? /* @__PURE__ */ c.jsx("img", { className: hg, src: s.thumb, alt: "", width: 56, height: 40 }) : /* @__PURE__ */ c.jsx("span", { className: hg, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(Ce, { name: "image" }) }),
    /* @__PURE__ */ c.jsxs("div", { className: zS, children: [
      /* @__PURE__ */ c.jsx("p", { className: CS, title: y || void 0, children: y || "Prompt not recorded for this run" }),
      /* @__PURE__ */ c.jsxs("span", { className: US, children: [
        /* @__PURE__ */ c.jsx("span", { children: `${m.toFixed(1)} s` }),
        /* @__PURE__ */ c.jsx("span", { children: `${g.width}×${g.height}` }),
        h !== null ? /* @__PURE__ */ c.jsx("span", { children: `seed ${h}` }) : null,
        h !== null && r ? /* @__PURE__ */ c.jsx("button", { type: "button", className: gg, onClick: () => r(h), children: "Reuse this seed" }) : null,
        o ? /* @__PURE__ */ c.jsx("button", { type: "button", className: gg, onClick: o, children: "Load settings" }) : null
      ] })
    ] })
  ] });
}
const Ng = 8;
function Vx(n, s) {
  R.useEffect(() => {
    const r = n.current;
    if (!r || s === null) return;
    const o = r.querySelector(`[data-seg="${s}"]`);
    if (!o) return;
    const m = r.getBoundingClientRect(), g = o.getBoundingClientRect();
    g.top < m.top ? r.scrollTop -= m.top - g.top + Ng : g.bottom > m.bottom && (r.scrollTop += g.bottom - m.bottom + Ng);
  }, [n, s]);
}
function Qx({ url: n, label: s }) {
  const [r, o] = R.useState(!1);
  return r ? /* @__PURE__ */ c.jsx("span", { className: vv, title: "Tail frame unavailable", "aria-hidden": "true" }) : /* @__PURE__ */ c.jsx(
    "img",
    {
      className: Mx,
      src: n,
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
function Zx({ segments: n, resumeIndex: s, resumingIndex: r, focusIndex: o, onResume: m }) {
  const g = R.useRef(null);
  Vx(g, o);
  const h = n.map((y, p) => ({
    seg: y,
    start: n.slice(0, p).reduce((v, j) => v + j.duration_seconds, 0)
  }));
  return /* @__PURE__ */ c.jsx("ol", { ref: g, className: Rx, "aria-label": "Segments", children: h.map(({ seg: y, start: p }) => {
    const v = uv(y.status), j = y.index === s, M = lS(y);
    return /* @__PURE__ */ c.jsxs("li", { "data-seg": y.index, className: `${Ax} ${Dx[v]}`, children: [
      /* @__PURE__ */ c.jsx("span", { className: Rn[v], "aria-hidden": "true" }),
      M ? /* @__PURE__ */ c.jsx(Qx, { url: M, label: `Last frame of segment ${y.index + 1}` }, M) : /* @__PURE__ */ c.jsx("span", { className: vv, "aria-hidden": "true" }),
      /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${zx}`, children: [
        "SEG ",
        String(y.index + 1).padStart(2, "0")
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${Cx}`, children: [
        fs(p),
        "–",
        fs(p + y.duration_seconds)
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: Ux, children: y.status.replace(/_/g, " ") }),
      j ? /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: Ve.ghost,
          "aria-disabled": r !== null,
          "aria-busy": r === y.index,
          onClick: r !== null ? void 0 : () => m(y.index),
          children: [
            /* @__PURE__ */ c.jsx(Ce, { name: "play_arrow" }),
            r === y.index ? "Resuming…" : `Resume from ${y.index + 1}`
          ]
        }
      ) : null
    ] }, y.index);
  }) });
}
function Kx({ artifactId: n, fileName: s, spec: r, finished: o, notices: m = [] }) {
  const g = wg(n);
  return /* @__PURE__ */ c.jsxs("figure", { className: wx, children: [
    m.length > 0 ? /* @__PURE__ */ c.jsx("div", { className: Ox, children: m.map((h) => /* @__PURE__ */ c.jsx(ra, { tone: "warn", children: h }, h)) }) : null,
    /* @__PURE__ */ c.jsx(
      "video",
      {
        className: Hx,
        style: { aspectRatio: `${r.width} / ${r.height}` },
        src: g,
        controls: !0,
        preload: "metadata",
        playsInline: !0
      }
    ),
    /* @__PURE__ */ c.jsxs("figcaption", { className: Bx, children: [
      /* @__PURE__ */ c.jsxs("span", { className: qx, children: [
        /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${Gx}`, children: s }),
        /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${Lx}`, children: [`${r.width}×${r.height} · ${r.fps} fps`, o].filter(Boolean).join(" · ") })
      ] }),
      /* @__PURE__ */ c.jsxs("a", { className: Ve.accent, href: g, download: s, children: [
        /* @__PURE__ */ c.jsx(Ce, { name: "download" }),
        "Download MP4"
      ] })
    ] })
  ] });
}
function Do(n, s = 1e3) {
  const [r, o] = R.useState(() => Date.now());
  return R.useEffect(() => {
    if (!n) return;
    o(Date.now());
    const m = window.setInterval(() => o(Date.now()), s);
    return () => window.clearInterval(m);
  }, [n, s]), r;
}
function Jx(n) {
  const s = n.completed_at ? Date.parse(n.completed_at) : Number.NaN;
  if (!Number.isFinite(s)) return null;
  const r = sS(n), o = `finished ${js(s, 0)}`;
  return r === null ? o : `${o} · took ${It(r / 6e4)}`;
}
function Fx(n) {
  const { run: s, studioRun: r, estimate: o, signals: m, onFocusMonitor: g, onReuseSeed: h } = n, y = Tt(s.status), p = Do(!y), v = Ro(s), j = eS(v, p), M = sv(s, p, o.segmentMs, o.finishingMs), x = rv(s), D = cv(s).map((q) => tS(q, s)), B = nS(s, r.current?.output), k = s.status === "completed" && s.final_artifact_id ? s.final_artifact_id : null, Z = An(s), K = Math.max(0, Math.min(100, s.progress_percent));
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      $x,
      {
        run: s,
        recent: r.current,
        onReuseSeed: y ? h : void 0,
        onLoadSettings: n.onLoadSettings
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: bx, "aria-live": "polite", children: [
      /* @__PURE__ */ c.jsxs("span", { className: os, children: [
        /* @__PURE__ */ c.jsx("span", { className: Rn[Wx(s.status)], "aria-hidden": "true" }),
        s.status.replace(/_/g, " ")
      ] }),
      s.restart_count > 0 ? /* @__PURE__ */ c.jsx("span", { className: os, children: `recovered ×${s.restart_count} (VRAM)` }) : null
    ] }),
    s.restart_count > 0 ? /* @__PURE__ */ c.jsxs("p", { className: BS, children: [
      `The VRAM supervisor restarted the chain ${s.restart_count} of ${s.max_restart_count || s.restart_count} allowed times`,
      s.last_breach_reason ? `: ${s.last_breach_reason}` : "."
    ] }) : null,
    /* @__PURE__ */ c.jsxs("div", { className: Sx, children: [
      /* @__PURE__ */ c.jsx("span", { className: _x, children: "segment" }),
      /* @__PURE__ */ c.jsxs("span", { className: xx, children: [
        Ao(s),
        /* @__PURE__ */ c.jsxs("span", { className: Nx, children: [
          "/",
          s.segment_count
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: `${Pe} ${jx}`, children: [
      x ? `step ${x.step}/${x.total}` : null,
      j !== null ? `${WS(j)} in segment` : null,
      M !== null ? nv(M, p) : null,
      `${k ? "delivered " : ""}${B.width}×${B.height} · ${B.fps} fps`
    ].filter(Boolean).join(" · ") }),
    /* @__PURE__ */ c.jsx("progress", { className: Tn, "aria-label": "Render progress", max: 100, value: Math.round(K) }),
    /* @__PURE__ */ c.jsx("div", { className: Ex, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: Tx, style: { width: `${Math.max(2, K)}%` } }) }),
    s.error_code ? /* @__PURE__ */ c.jsxs(ra, { tone: "error", children: [
      /* @__PURE__ */ c.jsx("strong", { className: Pe, children: s.error_code }),
      " ",
      s.error_message ?? ""
    ] }) : null,
    /* @__PURE__ */ c.jsx(
      Xx,
      {
        run: s,
        studioRun: r,
        resumeIndex: Z,
        notify: m.notify,
        onToggleNotify: m.toggleNotify,
        onFocusMonitor: g
      }
    ),
    k ? /* @__PURE__ */ c.jsx(
      Kx,
      {
        artifactId: k,
        fileName: JS(r.current, k),
        spec: B,
        finished: Jx(s),
        notices: D
      }
    ) : D.map((q) => /* @__PURE__ */ c.jsx(ra, { tone: "warn", children: q }, q)),
    /* @__PURE__ */ c.jsx(
      Zx,
      {
        segments: s.segments,
        resumeIndex: Z,
        resumingIndex: r.resumingIndex,
        focusIndex: Z ?? v?.index ?? null,
        onResume: (q) => void r.resume(q).then(g)
      }
    ),
    y ? /* @__PURE__ */ c.jsx("div", { className: Yx, children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.quiet, onClick: r.dismiss, children: [
      /* @__PURE__ */ c.jsx(Ce, { name: "close" }),
      "Clear monitor"
    ] }) }) : null
  ] });
}
function Wx(n) {
  if (n === "cancelled") return "idle";
  const s = uv(n);
  return s === "idle" && !Tt(n) ? "running" : s;
}
function Ix(n) {
  const { studioRun: s, plannedSegments: r, headingRef: o } = n, { run: m, runId: g, error: h } = s, y = R.useId();
  return /* @__PURE__ */ c.jsxs("aside", { className: dx, "aria-labelledby": y, children: [
    /* @__PURE__ */ c.jsxs("div", { className: mx, children: [
      /* @__PURE__ */ c.jsx("h2", { id: y, ref: o, tabIndex: -1, className: `${Ba} ${OS}`, children: "Render monitor" }),
      g ? /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${hx}`, children: g }) : null
    ] }),
    m ? /* @__PURE__ */ c.jsx(
      Fx,
      {
        run: m,
        studioRun: s,
        estimate: n.estimate,
        signals: n.signals,
        onFocusMonitor: n.onFocusMonitor,
        onReuseSeed: n.onReuseSeed,
        onLoadSettings: n.onLoadSettings
      }
    ) : /* @__PURE__ */ c.jsx(Px, { plannedSegments: r, loading: g !== null && h === null }),
    h ? /* @__PURE__ */ c.jsx(ra, { tone: "error", children: h }) : null,
    g && !m && h ? /* @__PURE__ */ c.jsx("button", { type: "button", className: Ve.ghost, onClick: s.dismiss, children: "Clear" }) : null
  ] });
}
function Px({ plannedSegments: n, loading: s }) {
  return /* @__PURE__ */ c.jsxs("div", { className: gx, children: [
    /* @__PURE__ */ c.jsx("div", { className: vx, "aria-hidden": "true", children: Array.from({ length: n }, (r, o) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: static decorative cells
      /* @__PURE__ */ c.jsx("span", { className: px }, o)
    )) }),
    /* @__PURE__ */ c.jsx("p", { className: yx, children: s ? "Reconnecting to the last render…" : "Nothing rendering" }),
    /* @__PURE__ */ c.jsx("p", { className: Pt, children: s ? "Fetching its status from the host." : `The next run renders ${n} segment${n === 1 ? "" : "s"}, each seeded from the previous segment's last frame.` })
  ] });
}
var eN = "ozeyh60", tN = "ozeyh61";
function lN(n, s, r) {
  const o = An(n);
  if (o !== null && Es(o, n.segment_count)) return `${n.status} · all segments done · finish available`;
  if (o !== null) return `${n.status} at segment ${o + 1}/${n.segment_count} · resumable`;
  const m = rv(n), g = sv(n, s, r.segmentMs, r.finishingMs);
  return [
    `SEG ${Ao(n)}/${n.segment_count}`,
    m ? `step ${m.step}/${m.total}` : null,
    g !== null ? nv(g, s) : n.status.replace(/_/g, " ")
  ].filter(Boolean).join(" · ");
}
function aN({ run: n, estimate: s, onView: r }) {
  const o = n !== void 0 && !Tt(n.status), m = Do(o);
  return !n || !(o || An(n) !== null) ? null : /* @__PURE__ */ c.jsxs("div", { className: eN, children: [
    /* @__PURE__ */ c.jsx("span", { className: Rn[o ? "running" : "failed"], "aria-hidden": "true" }),
    /* @__PURE__ */ c.jsx("span", { className: tN, children: lN(n, m, s) }),
    /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, onClick: r, children: [
      /* @__PURE__ */ c.jsx(Ce, { name: "south" }),
      "View"
    ] })
  ] });
}
const nN = [
  { value: "keep", label: "Keep seed" },
  { value: "new", label: "New seed each render" }
];
function iN(n, s) {
  return n === "new" ? `A fresh seed is drawn at each Generate and shown in the render monitor (last used ${s}).` : "The same seed with the same settings reproduces the same shot.";
}
function uN({ value: n, onChange: s }) {
  const r = R.useId(), o = R.useId(), [m, g] = R.useState(String(n.seed));
  R.useEffect(() => g(String(n.seed)), [n.seed]);
  const h = x1(m), y = h === null, p = n.seedMode === "new", v = () => {
    h === null ? g(String(n.seed)) : h !== n.seed && s({ seed: h });
  };
  return /* @__PURE__ */ c.jsxs("div", { className: _S, children: [
    /* @__PURE__ */ c.jsxs("div", { className: wa, children: [
      /* @__PURE__ */ c.jsx("label", { className: Ml, htmlFor: r, children: "Seed" }),
      /* @__PURE__ */ c.jsxs("div", { className: K1, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: r,
            className: `${Pg} ${xS}`,
            type: "text",
            inputMode: "numeric",
            autoComplete: "off",
            value: m,
            disabled: p,
            "aria-invalid": y,
            "aria-describedby": o,
            onChange: (j) => g(j.target.value),
            onBlur: v,
            onKeyDown: (j) => {
              j.key === "Enter" && v();
            }
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: Ve.ghost,
            disabled: p,
            onClick: () => s({ seed: $g() }),
            children: [
              /* @__PURE__ */ c.jsx(Ce, { name: "casino" }),
              "Randomize"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: wa, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ml, children: "Each render" }),
      /* @__PURE__ */ c.jsx(
        Ol,
        {
          label: "Seed for each render",
          options: nN,
          value: n.seedMode,
          onChange: (j) => s({ seedMode: j })
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx("p", { id: o, className: y && !p ? jS : NS, children: y && !p ? `Use a whole number from 0 to ${xs}.` : iN(n.seedMode, n.seed) })
  ] });
}
var sN = "_1qpxnsx0", cN = "_1qpxnsx1", rN = "_1qpxnsx2", jg = "_1qpxnsx3", oN = "_1qpxnsx4", fN = "_1qpxnsx5", dN = "_1qpxnsx6", mN = "_1qpxnsx7", hN = "_1qpxnsx8";
const gN = 440, vN = 240;
function pN(n, s) {
  const o = Math.round((s ? vN : gN) * n.width / n.height);
  return { aspectRatio: `${n.width} / ${n.height}`, width: `min(100%, ${o}px)` };
}
function yN(n) {
  return gs.includes(n.type) ? n.size === 0 ? "The selected file is empty." : n.size > Ri ? `Image exceeds the ${Ri / (1024 * 1024)} MB upload limit.` : null : "Use a PNG, JPEG or WEBP image.";
}
function bN(n) {
  const s = n.composedPath()[0];
  return s instanceof HTMLElement ? s.isContentEditable || s.tagName === "INPUT" || s.tagName === "TEXTAREA" : !1;
}
function SN(n, s) {
  const r = n.axis === "sides" ? "the sides" : "the top and bottom";
  return s.auto ? `Trims ${n.percent}% from ${r}. The viewfinder shows exactly what is kept.` : `Crops ${n.percent}% from ${r} to fill ${s.aspect}. Choose Match source to keep more of the image.`;
}
function _N(n, s, r) {
  return n ? "Uploading…" : s ? "Drop to use as the first frame" : r ? "Image attached · click to replace" : "Add the first frame";
}
const pv = "nexus.ltx23.studio.source", xN = 480;
function zo(n) {
  if (n === null) return null;
  try {
    const s = globalThis.localStorage?.getItem(pv), r = s ? JSON.parse(s) : null;
    return r?.artifactId === n && typeof r.dataUrl == "string" ? r : null;
  } catch {
    return null;
  }
}
function NN(n) {
  try {
    globalThis.localStorage?.setItem(pv, JSON.stringify(n));
  } catch {
  }
}
async function jN(n) {
  const s = await createImageBitmap(n), r = Math.min(1, xN / Math.max(s.width, s.height)), o = document.createElement("canvas");
  o.width = Math.max(1, Math.round(s.width * r)), o.height = Math.max(1, Math.round(s.height * r)), o.getContext("2d")?.drawImage(s, 0, 0, o.width, o.height);
  const m = { dataUrl: o.toDataURL("image/jpeg", 0.82), width: s.width, height: s.height };
  return s.close(), m;
}
function EN(n, s) {
  return new Promise((r) => {
    const o = new Image();
    o.onload = () => {
      const m = Math.min(1, s / Math.max(o.naturalWidth, o.naturalHeight, 1)), g = document.createElement("canvas");
      g.width = Math.max(1, Math.round(o.naturalWidth * m)), g.height = Math.max(1, Math.round(o.naturalHeight * m));
      const h = g.getContext("2d");
      if (!h) return r(null);
      h.drawImage(o, 0, 0, g.width, g.height), r(g.toDataURL("image/jpeg", 0.72));
    }, o.onerror = () => r(null), o.src = n;
  });
}
const TN = 5;
function RN({ artifactId: n, frame: s, onChange: r, onDims: o, children: m }) {
  const g = R.useId(), h = R.useRef(null), [y, p] = R.useState(() => zo(n)), [v, j] = R.useState(!1), [M, x] = R.useState(null), [D, B] = R.useState(!1), [k, Z] = R.useState(null), K = R.useCallback(
    async (P) => {
      const L = yN(P);
      if (L !== null) {
        x(L);
        return;
      }
      j(!0), x(null);
      try {
        const [fe, F] = await Promise.all([jN(P), dt.uploadInputImage(P)]), ne = { ...fe, artifactId: F.artifact_id, fileName: P.name };
        NN(ne), p(ne), r(F.artifact_id, { width: fe.width, height: fe.height });
      } catch (fe) {
        x(fe instanceof Error ? fe.message : String(fe));
      } finally {
        j(!1);
      }
    },
    [r]
  );
  R.useEffect(() => {
    const P = (L) => {
      if (v || bN(L)) return;
      const F = [...L.clipboardData?.items ?? []].find(
        (ne) => ne.kind === "file" && ne.type.startsWith("image/")
      )?.getAsFile();
      F && (L.preventDefault(), K(F));
    };
    return window.addEventListener("paste", P), () => window.removeEventListener("paste", P);
  }, [K, v]);
  const q = (P) => {
    P.preventDefault(), B(!1);
    const L = P.dataTransfer.files?.[0];
    L && K(L);
  }, te = y !== null && y.artifactId === n ? y : null, X = k?.artifactId === n ? k : null, I = n && !te && !X?.failed ? Hg(n) : null, ae = te ?? X?.dims ?? null, V = ae ? f1(s, ae) : null;
  return /* @__PURE__ */ c.jsxs(
    Ns,
    {
      index: "01",
      title: "Source frame",
      aside: /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${sN}`, children: `${s.width}×${s.height}` }),
      children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            ref: h,
            id: g,
            className: Tn,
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
            className: `${cN} ${D ? rN : ""}`,
            style: pN(s, te === null && I === null),
            onClick: () => h.current?.click(),
            onDragOver: (P) => {
              P.preventDefault(), B(!0);
            },
            onDragLeave: () => B(!1),
            onDrop: q,
            "aria-busy": v,
            "aria-label": n ? "Replace source image" : "Upload source image",
            children: [
              te ? /* @__PURE__ */ c.jsx("img", { className: jg, src: te.dataUrl, alt: `Source frame ${te.fileName}` }) : I && n ? /* @__PURE__ */ c.jsx(
                "img",
                {
                  className: jg,
                  src: I,
                  alt: "Source frame from the loaded render",
                  onLoad: (P) => {
                    const L = { width: P.currentTarget.naturalWidth, height: P.currentTarget.naturalHeight };
                    Z({ artifactId: n, dims: L, failed: !1 }), o?.(L);
                  },
                  onError: () => Z({ artifactId: n, dims: null, failed: !0 })
                }
              ) : /* @__PURE__ */ c.jsxs("span", { className: fN, children: [
                /* @__PURE__ */ c.jsx(Ce, { name: n ? "image" : "add_photo_alternate" }),
                /* @__PURE__ */ c.jsx("strong", { children: _N(v, D, n) }),
                /* @__PURE__ */ c.jsx("span", { className: dN, children: "PNG · JPEG · WEBP · drop, paste or click" })
              ] }),
              /* @__PURE__ */ c.jsx("span", { className: oN, "aria-hidden": "true" })
            ]
          }
        ),
        n ? /* @__PURE__ */ c.jsxs("div", { className: mN, children: [
          /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${hN}`, children: [
            te ? `${te.fileName} · ${te.width}×${te.height}` : n,
            !te && X?.dims ? ` · ${X.dims.width}×${X.dims.height}` : ""
          ] }),
          V ? /* @__PURE__ */ c.jsx(AN, { crop: V }) : null,
          /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.quiet, onClick: () => r(null, null), children: [
            /* @__PURE__ */ c.jsx(Ce, { name: "close" }),
            "Remove"
          ] })
        ] }) : null,
        V?.axis ? /* @__PURE__ */ c.jsx("p", { className: Pt, children: SN(V, s) }) : null,
        m,
        M ? /* @__PURE__ */ c.jsx(ra, { tone: "error", children: M }) : null
      ]
    }
  );
}
function AN({ crop: n }) {
  const s = n.percent > TN;
  return /* @__PURE__ */ c.jsxs("span", { className: os, children: [
    /* @__PURE__ */ c.jsx("span", { className: Rn[s ? "warn" : "ok"], "aria-hidden": "true" }),
    n.axis ? `crops ${n.percent}%` : "fills frame"
  ] });
}
function MN({ readiness: n, viewSwitch: s }) {
  return /* @__PURE__ */ c.jsxs("header", { className: o_, children: [
    /* @__PURE__ */ c.jsxs("div", { className: f_, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ba, children: "nexus.video.ltx23 · long image-to-video" }),
      s
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: d_, children: [
      /* @__PURE__ */ c.jsxs("h1", { className: m_, children: [
        "LTX-2.5 Long I2V ",
        /* @__PURE__ */ c.jsx("span", { className: h_, children: "Studio" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: g_, children: "One source frame, one direction, chained into a single shot. Each 5 s segment starts from the last frame of the one before it, rendered with the recommended LTX-2.5 recipe tuned for smooth long shots." })
    ] }),
    /* @__PURE__ */ c.jsx(T_, { readiness: n })
  ] });
}
const yv = "LTX studio", bv = "nexus.ltx23.studio.notify";
function vo() {
  return typeof Notification > "u" ? null : Notification;
}
function ON() {
  try {
    return globalThis.localStorage?.getItem(bv) === "1";
  } catch {
    return !1;
  }
}
function Eg(n) {
  try {
    globalThis.localStorage?.setItem(bv, n ? "1" : "0");
  } catch {
    return;
  }
}
function Tg(n) {
  const s = vo();
  return s ? s.permission === "denied" ? "blocked" : n && s.permission === "granted" ? "on" : "off" : "unsupported";
}
function DN(n) {
  const s = R.useRef(null);
  R.useEffect(() => {
    s.current === null && (s.current = document.title), document.title = n ? ov(n, yv) : s.current;
  }, [n]), R.useEffect(
    () => () => {
      s.current !== null && (document.title = s.current);
    },
    []
  );
}
function zN(n, s) {
  DN(n);
  const [r, o] = R.useState(ON), [, m] = R.useState(0), g = R.useRef(null);
  R.useEffect(() => {
    const y = g.current?.id === n?.id ? g.current?.status : void 0;
    if (g.current = n ? { id: n.id, status: n.status } : null, !n || !uS(y, n.status) || Tg(r) !== "on") return;
    const p = vo();
    p && new p(`${ov(n, yv)}`, { body: s, tag: `ltx25-${n.id}` });
  }, [n, r, s]);
  const h = R.useCallback(() => {
    const y = vo();
    if (y) {
      if (r && y.permission === "granted") {
        Eg(!1), o(!1);
        return;
      }
      y.requestPermission().then((p) => {
        const v = p === "granted";
        Eg(v), o(v), m((j) => j + 1);
      });
    }
  }, [r]);
  return { notify: Tg(r), toggleNotify: h };
}
const CN = "Rendered by the legacy LTX-2.3 path, so it is view only here.", UN = "This run did not record its settings, so the form was left as it was.";
function Sv(n) {
  return n.runtime_profile && !jo(n.runtime_profile) ? CN : n.request ? null : UN;
}
function wN(n, s, r, o) {
  const [m, g] = R.useState(null), [h, y] = R.useState(null);
  R.useEffect(() => {
    if (!m || !n || n.id !== m) return;
    g(null);
    const v = Sv(n), j = n.request?.prompt ?? "";
    if (v || !n.request) {
      y({ runId: n.id, prompt: j, previous: null, failure: v });
      return;
    }
    const M = { ...n.request, width: n.request.width ?? n.width, height: n.request.height ?? n.height };
    y({ runId: n.id, prompt: j, previous: { state: s, dims: r }, failure: null }), o(G1(M, s), null);
  }, [m, n, s, r, o]);
  const p = R.useCallback(() => {
    h?.previous && o(h.previous.state, h.previous.dims), y(null);
  }, [h, o]);
  return { notice: h, request: g, undo: p, dismiss: () => y(null) };
}
function HN() {
  const [n, s] = R.useState(() => ZS());
  R.useEffect(() => KS(n), [n]);
  const r = R.useCallback((g) => s((h) => XS(h, g)), []), o = R.useCallback(
    (g, h) => s((y) => VS(y, g, h)),
    []
  ), m = R.useCallback((g) => s((h) => QS(h, g)), []);
  return { list: n, record: r, patch: o, forget: m };
}
const BN = 15e3, qN = 96;
function LN() {
  const [n, s] = R.useState(cS), [r, o] = R.useState(!1), [m, g] = R.useState(!1), [h, y] = R.useState(null), p = R.useRef(!1), [v, j] = R.useState(null), [M, x] = R.useState(0), D = HN(), { data: B, error: k, mutate: Z } = Dl(
    Jb(n, M),
    () => dt.getRender(n ?? ""),
    { refreshInterval: Kb, revalidateOnFocus: !1, keepPreviousData: !0 }
  ), K = B && B.id === n ? B : void 0, q = K?.segment_count;
  R.useEffect(() => rS(n), [n]), R.useEffect(() => {
    if (h === null) return;
    if (K && !Tt(K.status)) {
      p.current = !1, y(null);
      return;
    }
    const ne = window.setTimeout(() => {
      p.current = !1, y(null);
    }, BN);
    return () => window.clearTimeout(ne);
  }, [K, h]);
  const { record: te, patch: X, list: I } = D;
  R.useEffect(() => {
    K && K.id === n && !I.some((ne) => ne.id === K.id) && te($S(K));
  }, [K, n, I, te]);
  const ae = R.useCallback(
    async (ne, He) => {
      o(!0), j(null);
      try {
        const Te = await dt.createRender(ne), { thumbSource: Ke, ...z } = He;
        return te({ ...z, prompt: Oo(z.prompt), id: Te.id, createdAt: (/* @__PURE__ */ new Date()).toISOString(), thumb: null }), s(Te.id), Ke && EN(Ke, qN).then((Y) => Y && X(Te.id, { thumb: Y })), !0;
      } catch (Te) {
        return j(`Could not start the render: ${Ua(Te)}`), !1;
      } finally {
        o(!1);
      }
    },
    [te, X]
  ), V = R.useCallback(async () => {
    if (n) {
      g(!0), j(null);
      try {
        await dt.cancel(n), await Z();
      } catch (ne) {
        j(`Cancel failed: ${Ua(ne)}`);
      } finally {
        g(!1);
      }
    }
  }, [n, Z]), P = R.useCallback(
    async (ne) => {
      if (!(!n || p.current)) {
        p.current = !0, y(ne), j(null);
        try {
          await dt.retrySegment(n, ne), x((He) => He + 1);
        } catch (He) {
          const Te = q !== void 0 && Es(ne, q);
          Te && Ua(He).startsWith("409") ? j(Wb) : j(`${Te ? "Finish" : `Resume from segment ${ne + 1}`} failed: ${Ua(He)}`), p.current = !1, y(null);
        }
      }
    },
    [n, q]
  ), L = R.useCallback((ne) => {
    p.current = !1, y(null), j(null), s(ne), x((He) => He + 1);
  }, []), fe = R.useCallback(() => {
    s(null), j(null);
  }, []), F = k && !K ? `Could not load render ${n}: ${Ua(k)}` : null;
  return {
    runId: n,
    run: K,
    current: I.find((ne) => ne.id === n) ?? null,
    recent: I,
    submitting: r,
    cancelling: m,
    resumingIndex: h,
    error: v ?? F,
    busy: r || n !== null && (K === void 0 ? !k : !Tt(K.status)),
    submit: ae,
    cancel: V,
    resume: P,
    attach: L,
    forget: D.forget,
    dismiss: fe
  };
}
const GN = 6e4;
function Co(n) {
  return (n.low + n.high) / 2 * GN;
}
function _v(n, s) {
  return n > 0 ? Co(s) / n : 0;
}
function YN(n, s) {
  const r = _s(n.durationSeconds), o = Gg(n.aspect, n.tier, s), m = No(n, o), g = n.upscale && fo(o, n.upscaleTarget), h = kg(r.segmentCount, {
    rife: n.rife,
    upscale: g,
    frame: o,
    outputFps: n.outputFps,
    upscaleTarget: n.upscaleTarget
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
    upscaleOn: g,
    segmentMs: _v(r.segmentCount, h.segments),
    finishingMs: Co(h.finishing),
    summary: y
  };
}
const kN = 2160;
function XN(n, s) {
  const r = s?.frame ?? { width: n.width, height: n.height }, o = s?.output ?? { width: n.width, height: n.height, fps: n.output_fps }, m = o.width !== r.width || o.height !== r.height, g = kg(n.segment_count, {
    rife: o.fps > Ha,
    upscale: m,
    frame: r,
    outputFps: o.fps,
    upscaleTarget: Math.min(o.width, o.height) >= kN ? "2160p" : "1080p"
  });
  return { segmentMs: _v(n.segment_count, g.segments), finishingMs: Co(g.finishing) };
}
function $N(n, s, r) {
  const o = [];
  return r ? ["Rendering · edits here apply to the next render"] : (n.imageArtifactId || o.push("Add a source frame"), n.prompt.trim() || o.push("Write a prompt"), s === "missing" && o.push("Install the runtime"), s === "installing" && o.push("Runtime is installing"), o);
}
function VN(n, s) {
  return n === "degraded" ? `Runtime reports: ${s || "unhealthy"}. The render may fail.` : n === "unknown" ? "Runtime status unavailable. The render may fail to start." : null;
}
function QN(n, s, r, o) {
  const m = aS(n);
  if (s || !n || m.kind !== "resume") return null;
  const g = r === "missing" ? "Install the runtime to resume" : r === "installing" ? "Runtime is installing" : null;
  return { index: m.index, finalize: Es(m.index, n.segment_count), finished: n.completed_segments, pending: o !== null, blocked: g };
}
const ZN = 3e4;
function KN(n) {
  const s = zo(n);
  return s ? { width: s.width, height: s.height } : null;
}
function JN({ viewSwitch: n }) {
  const [s, r] = R.useState(() => w1()), [o, m] = R.useState(() => KN(s.imageArtifactId)), g = N_(), h = LN(), y = zN(h.run, h.current?.prompt || "LTX-2.5 render"), p = R.useRef(null), v = Do(!0, ZN);
  R.useEffect(() => H1(s), [s]);
  const j = R.useCallback((L) => r((fe) => ({ ...fe, ...L })), []), M = R.useCallback((L, fe) => {
    r(L), m(fe);
  }, []), x = wN(h.run, s, o, M), { attach: D } = h, { request: B } = x, k = R.useCallback(
    (L) => {
      D(L.id), L.legacy || B(L.id);
    },
    [D, B]
  ), Z = h.run, K = Z && !Sv(Z) ? () => B(Z.id) : void 0, q = YN(s, o), te = $N(s, g.state, h.busy), X = QN(h.run, h.busy, g.state, h.resumingIndex), I = h.run ? XN(h.run, h.current) : { segmentMs: q.segmentMs, finishingMs: q.finishingMs }, ae = R.useCallback((L) => {
    const fe = p.current;
    fe && (fe.focus({ preventScroll: !0 }), L && fe.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, []), V = R.useCallback(async () => {
    if (te.length > 0 || h.submitting) return;
    const L = N1(s);
    L !== s.seed && j({ seed: L });
    const { frame: fe, spec: F, plan: ne } = q;
    await h.submit(z1({ ...s, seed: L }, o), {
      prompt: s.prompt,
      seconds: ne.actualSeconds,
      frame: { width: fe.width, height: fe.height },
      output: { width: F.width, height: F.height, fps: F.fps },
      seed: L,
      thumbSource: zo(s.imageArtifactId)?.dataUrl ?? null
    }) && ae(!1);
  }, [te.length, q, ae, j, o, s, h]), P = R.useCallback(() => {
    !X || X.pending || X.blocked || h.resume(X.index).then(() => ae(!1));
  }, [ae, X, h]);
  return /* @__PURE__ */ c.jsxs("div", { className: Fg, children: [
    /* @__PURE__ */ c.jsx(MN, { readiness: g, viewSwitch: n }),
    /* @__PURE__ */ c.jsx(aN, { run: h.run, estimate: I, onView: () => ae(!0) }),
    /* @__PURE__ */ c.jsxs("div", { className: k1, children: [
      /* @__PURE__ */ c.jsxs("div", { className: X1, children: [
        x.notice ? /* @__PURE__ */ c.jsx(FS, { notice: x.notice, onUndo: x.undo, onDismiss: x.dismiss }) : null,
        /* @__PURE__ */ c.jsx(
          RN,
          {
            artifactId: s.imageArtifactId,
            frame: q.frame,
            onChange: (L, fe) => {
              m(fe), j({ imageArtifactId: L });
            },
            onDims: m,
            children: /* @__PURE__ */ c.jsx(Ub, { frame: q.frame, source: o, onChange: j })
          }
        ),
        /* @__PURE__ */ c.jsx(
          $_,
          {
            prompt: s.prompt,
            overrides: s.overrides,
            segmentCount: q.plan.segmentCount,
            onPrompt: (L) => j({ prompt: L }),
            onOverrides: (L) => j({ overrides: L }),
            onSubmitShortcut: X ? P : () => void V()
          }
        ),
        /* @__PURE__ */ c.jsx(
          MS,
          {
            durationSeconds: s.durationSeconds,
            phases: q.phases,
            now: v,
            onDuration: (L) => j({ durationSeconds: L }),
            children: /* @__PURE__ */ c.jsx(uN, { value: s, onChange: j })
          }
        ),
        /* @__PURE__ */ c.jsx(
          c_,
          {
            value: s,
            frame: q.frame,
            segmentCount: q.plan.segmentCount,
            eta: lv(q.eta, q.phases.finishing),
            onChange: j
          }
        ),
        /* @__PURE__ */ c.jsx(Nb, { value: s, onChange: j }),
        /* @__PURE__ */ c.jsx(
          dS,
          {
            summary: q.summary,
            eta: av(q.eta, v, q.phases.finishing),
            blockers: te,
            warning: VN(g.state, g.summary?.status_message),
            submitting: h.submitting,
            resume: X,
            onGenerate: () => void V(),
            onResume: P
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: $1, children: [
        /* @__PURE__ */ c.jsx(
          Ix,
          {
            studioRun: h,
            plannedSegments: q.plan.segmentCount,
            estimate: I,
            signals: y,
            headingRef: p,
            onFocusMonitor: () => ae(!1),
            onReuseSeed: (L) => j({ seed: L, seedMode: "keep" }),
            onLoadSettings: K
          }
        ),
        /* @__PURE__ */ c.jsx(ox, { studioRun: h, onOpen: k })
      ] })
    ] })
  ] });
}
var FN = "ozy5by0", WN = "ozy5by1", IN = "ozy5by2", PN = "ozy5by3", ej = "ozy5by4";
function tj() {
  try {
    return globalThis.localStorage?.removeItem(Eo), !0;
  } catch {
    return !1;
  }
}
class lj extends R.Component {
  state = { error: null, resetFailed: !1 };
  static getDerivedStateFromError(s) {
    return { error: s instanceof Error ? s : new Error(String(s)) };
  }
  componentDidCatch(s, r) {
    console.error("LTX-2.5 studio crashed", s, r.componentStack);
  }
  reset = () => {
    tj() ? this.setState({ error: null, resetFailed: !1 }) : this.setState({ resetFailed: !0 });
  };
  render() {
    const { error: s, resetFailed: r } = this.state;
    return s ? /* @__PURE__ */ c.jsx("div", { className: Fg, children: /* @__PURE__ */ c.jsxs("section", { className: FN, role: "alert", "aria-labelledby": "ltx25-studio-crash-title", children: [
      /* @__PURE__ */ c.jsx("span", { className: Ba, children: "nexus.video.ltx23 · studio error" }),
      /* @__PURE__ */ c.jsx("h1", { id: "ltx25-studio-crash-title", className: WN, children: "The LTX-2.5 studio stopped rendering" }),
      /* @__PURE__ */ c.jsx("p", { className: IN, children: "Something in the studio view failed, often a saved setting from an older version. Renders already running on the host are unaffected. Resetting clears the studio settings kept in this browser (prompt, length, output and advanced knobs) and reopens the studio." }),
      /* @__PURE__ */ c.jsx("pre", { className: PN, children: s.message || s.name }),
      r ? /* @__PURE__ */ c.jsx("p", { className: Pt, children: "Browser storage is unavailable, so the settings could not be cleared." }) : null,
      /* @__PURE__ */ c.jsxs("div", { className: ej, children: [
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.accent, onClick: this.reset, children: [
          /* @__PURE__ */ c.jsx(Ce, { name: "restart_alt" }),
          "Reset studio settings"
        ] }),
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, onClick: this.props.onOpenLegacy, children: [
          /* @__PURE__ */ c.jsx(Ce, { name: "history" }),
          "Open legacy LTX-2.3 form"
        ] })
      ] })
    ] }) }) : this.props.children;
  }
}
const xv = "nexus.ltx23.view";
function aj() {
  try {
    return globalThis.localStorage?.getItem(xv) === "legacy" ? "legacy" : "studio";
  } catch {
    return "studio";
  }
}
function nj(n) {
  try {
    globalThis.localStorage?.setItem(xv, n);
  } catch {
  }
}
function ij({ view: n, onChange: s }) {
  const r = n === "legacy", o = /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      className: Ve.quiet,
      "aria-pressed": r,
      onClick: () => s(r ? "studio" : "legacy"),
      children: [
        /* @__PURE__ */ c.jsx(Ce, { name: r ? "movie" : "history" }),
        r ? "Back to LTX-2.5 studio" : "Legacy LTX-2.3"
      ]
    }
  );
  return r ? /* @__PURE__ */ c.jsxs("nav", { className: S_, "aria-label": "Generator view", children: [
    /* @__PURE__ */ c.jsx("span", { className: Ba, children: "legacy ltx-2.3 form" }),
    o
  ] }) : o;
}
const uj = {
  prompt: "a slow cinematic dolly shot over a futuristic city at dusk",
  duration_seconds: 6,
  runtime_profile: "auto",
  quality_preset: "balanced_16gb"
};
function sj() {
  const [n, s] = R.useState(aj), r = R.useCallback((m) => {
    nj(m), s(m);
  }, []), o = /* @__PURE__ */ c.jsx(ij, { view: n, onChange: r });
  return n === "studio" ? /* @__PURE__ */ c.jsx(lj, { onOpenLegacy: () => r("legacy"), children: /* @__PURE__ */ c.jsx(JN, { viewSwitch: o }) }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    o,
    /* @__PURE__ */ c.jsx(cj, {})
  ] });
}
function cj() {
  const [n, s] = R.useState(uj), [r, o] = R.useState(null), [m, g] = R.useState(null), [h, y] = R.useState(!1), [p, v] = R.useState(null), [j, M] = R.useState(null), [x, D] = R.useState(!1), [B, k] = R.useState(!1), [Z, K] = R.useState(
    null
  ), [q, te] = R.useState(null), { data: X } = Dl(
    "ltx:runtime-profiles",
    () => dt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: I, mutate: ae } = Dl(
    p ? `ltx:renders:${p}` : null,
    () => p ? dt.getRender(p) : Promise.resolve(null),
    {
      // Adaptive cadence — the original 600ms-always polling was wasteful
      // for renders that take 4+ min per segment. Poll fast on first
      // load (no data yet), slower while a segment is mid-flight,
      // stop entirely on terminal status.
      refreshInterval: (F) => F ? F.status === "completed" || F.status === "failed" || F.status === "cancelled" ? 0 : 2e3 : 1e3
    }
  ), V = R.useCallback(async () => {
    y(!0), g(null);
    try {
      const F = await dt.plan(n);
      o(F);
    } catch (F) {
      g(F instanceof Error ? F.message : String(F)), o(null);
    } finally {
      y(!1);
    }
  }, [n]), P = R.useCallback(async () => {
    D(!0), M(null);
    try {
      const F = await dt.createRender(n);
      v(F.id), ae();
    } catch (F) {
      M(F instanceof Error ? F.message : String(F));
    } finally {
      D(!1);
    }
  }, [n, ae]), L = R.useCallback(async () => {
    if (!(!p || B)) {
      k(!0), M(null);
      try {
        await dt.cancel(p), ae();
      } catch (F) {
        M(
          `Cancel failed: ${F instanceof Error ? F.message : String(F)}`
        );
      } finally {
        k(!1);
      }
    }
  }, [p, B, ae]), fe = R.useCallback(
    async (F) => {
      if (!(!p || Z !== null)) {
        K(F), te(null);
        try {
          await dt.retrySegment(p, F), ae();
        } catch (ne) {
          te(
            `Retry of segment ${F + 1} failed: ${ne instanceof Error ? ne.message : String(ne)}`
          );
        } finally {
          K(null);
        }
      }
    },
    [p, Z, ae]
  );
  return /* @__PURE__ */ c.jsxs("div", { className: wy, children: [
    /* @__PURE__ */ c.jsx("div", { className: Py, children: /* @__PURE__ */ c.jsx(
      rj,
      {
        draft: n,
        onChange: s,
        profiles: X ?? [],
        onPlan: V,
        onSubmit: P,
        planning: h,
        submitting: x,
        plan: r,
        planError: m,
        submitError: j
      }
    ) }),
    /* @__PURE__ */ c.jsx(
      yj,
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
function rj({
  draft: n,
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
  const j = R.useCallback(
    (x, D) => s({ ...n, [x]: D }),
    [n, s]
  ), M = R.useCallback(
    (x) => {
      x.preventDefault(), !(h || n.prompt.trim().length === 0) && m();
    },
    [h, n.prompt, m]
  );
  return /* @__PURE__ */ c.jsxs("form", { className: Ai, onSubmit: M, noValidate: !0, children: [
    /* @__PURE__ */ c.jsx("h2", { className: us, children: "LTX 2.3 Video Generator" }),
    /* @__PURE__ */ c.jsx("p", { className: Hy, children: "Prompt-driven video synthesis · external-segments mode · 16 GB safe defaults" }),
    /* @__PURE__ */ c.jsx("div", { className: Se, children: /* @__PURE__ */ c.jsx(
      u1,
      {
        artifactId: n.input_image_artifact_id,
        onChange: (x) => j("input_image_artifact_id", x)
      }
    ) }),
    /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
      /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-prompt", children: "Prompt" }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          id: "ltx-prompt",
          className: Bg,
          value: n.prompt,
          onChange: (x) => j("prompt", x.target.value),
          placeholder: "describe the scene…"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
      /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-neg", children: "Negative prompt (optional)" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          id: "ltx-neg",
          className: we,
          value: n.negative_prompt ?? "",
          onChange: (x) => j(
            "negative_prompt",
            x.target.value.length > 0 ? x.target.value : void 0
          ),
          placeholder: "flicker, watermark, distortion…"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
      /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-character", children: "Character anchor (optional)" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          id: "ltx-character",
          className: we,
          value: n.character_prompt ?? "",
          onChange: (x) => j(
            "character_prompt",
            x.target.value.length > 0 ? x.target.value : void 0
          ),
          placeholder: "a woman in a red coat, short black hair, brown eyes"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: ue, children: "Prepended to every scene's prompt; combined with image conditioning to keep characters consistent across cuts." })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
      /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-style", children: "Style anchor (optional)" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          id: "ltx-style",
          className: we,
          value: n.style_prompt ?? "",
          onChange: (x) => j(
            "style_prompt",
            x.target.value.length > 0 ? x.target.value : void 0
          ),
          placeholder: "moody noir, deep teal shadows, neon highlights, 35mm film grain"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: ue, children: "Appended to every scene's prompt; threads visual style across segment boundaries." })
    ] }),
    /* @__PURE__ */ c.jsx(hj, { draft: n, update: j }),
    /* @__PURE__ */ c.jsxs("div", { className: Mi, children: [
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-duration", children: "Duration (s)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-duration",
            className: we,
            type: "number",
            min: 1,
            max: 300,
            value: n.duration_seconds,
            onChange: (x) => {
              const D = Number(x.target.value);
              Number.isFinite(D) && j(
                "duration_seconds",
                Math.max(1, Math.min(300, D))
              );
            }
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-seed", children: "Seed (optional)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-seed",
            className: we,
            type: "number",
            value: n.seed ?? "",
            onChange: (x) => {
              const D = x.target.value;
              if (D === "") {
                j("seed", void 0);
                return;
              }
              const B = Number(D);
              Number.isFinite(B) && j("seed", B);
            },
            placeholder: "leave blank for random"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Mi, children: [
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-runtime", children: "Runtime" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-runtime",
            className: Fh,
            value: n.runtime_profile,
            onChange: (x) => j(
              "runtime_profile",
              x.target.value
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-quality", children: "Quality" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-quality",
            className: Fh,
            value: n.quality_preset,
            onChange: (x) => j("quality_preset", x.target.value),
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
    /* @__PURE__ */ c.jsx(mj, { profiles: r, selected: n.runtime_profile }),
    /* @__PURE__ */ c.jsx(oj, { selected: n.runtime_profile }),
    /* @__PURE__ */ c.jsx(gj, { draft: n, update: j }),
    /* @__PURE__ */ c.jsxs("div", { className: vs, children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: Lg,
          onClick: o,
          disabled: g || h || n.prompt.trim().length === 0,
          children: g ? "Planning…" : "Preview plan"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "submit",
          className: qg,
          disabled: h || n.prompt.trim().length === 0,
          "aria-busy": h,
          children: h ? "Submitting…" : "Generate video"
        }
      )
    ] }),
    p ? /* @__PURE__ */ c.jsx("div", { className: Di, role: "alert", children: p }) : null,
    v ? /* @__PURE__ */ c.jsx("div", { className: Di, role: "alert", children: v }) : null,
    y ? /* @__PURE__ */ c.jsx(pj, { plan: y }) : null
  ] });
}
function oj({
  selected: n
}) {
  const s = dj(n), [r, o] = R.useState(!1), [m, g] = R.useState(null), { data: h, mutate: y } = Dl(
    s ? `profile-install:${s}` : null,
    () => s ? is.status(s) : Promise.resolve(null),
    {
      refreshInterval: (x) => x && x.in_flight ? 2e3 : 0
    }
  ), p = R.useCallback(async () => {
    if (s) {
      o(!0), g(null);
      try {
        await is.start(s), y();
      } catch (x) {
        g(x instanceof Error ? x.message : String(x));
      } finally {
        o(!1);
      }
    }
  }, [s, y]);
  if (!s || !h) return null;
  if (h.installed)
    return /* @__PURE__ */ c.jsxs("div", { className: Oi, children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Runtime installed" }),
      " · ",
      h.repo
    ] });
  const v = h.in_flight || r, j = Nv(h.phase), M = v ? j ?? "Installing…" : "Install runtime & download weights";
  return /* @__PURE__ */ c.jsxs("div", { className: Oi, children: [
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
        className: qg,
        disabled: v,
        onClick: () => void p(),
        children: M
      }
    ) }),
    /* @__PURE__ */ c.jsx(
      fj,
      {
        phase: h.phase,
        recentProgress: h.recent_progress
      }
    )
  ] });
}
function Nv(n) {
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
function fj({
  phase: n,
  recentProgress: s
}) {
  if (!n && s.length === 0) return null;
  const r = Nv(n);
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
    s.length === 0 ? /* @__PURE__ */ c.jsx("p", { className: ue, style: { marginTop: 6 }, children: "No output captured yet." }) : /* @__PURE__ */ c.jsx("pre", { className: n1, children: s.join(`
`) })
  ] });
}
function dj(n) {
  return n === "auto" ? null : n;
}
function mj({
  profiles: n,
  selected: s
}) {
  if (n.length === 0) return null;
  const r = s === "auto" ? "nexus.video.ltx23.fake" : `nexus.video.ltx23.${s}`, o = n.find((g) => g.runtime_id === r);
  if (!o) return null;
  const m = o.healthy ? "ok" : "warn";
  return /* @__PURE__ */ c.jsxs("div", { className: Oi, children: [
    /* @__PURE__ */ c.jsx("strong", { children: o.display_name }),
    ": ",
    o.status_message,
    o.experimental ? " (experimental)" : null
  ] });
}
function hj({
  draft: n,
  update: s
}) {
  const r = n.scenes ?? [], o = R.useRef(0), [m, g] = R.useState(
    () => r.map(() => `scene-${o.current++}`)
  );
  if (m.length !== r.length) {
    const x = m.slice(0, r.length);
    for (; x.length < r.length; )
      x.push(`scene-${o.current++}`);
    g(x);
  }
  const h = R.useCallback(
    (x, D) => {
      s("scenes", x.length > 0 ? x : void 0), g(D);
    },
    [s]
  ), y = R.useCallback(() => {
    const x = r.length > 0 ? n.duration_seconds / (r.length + 1) : n.duration_seconds;
    h(
      [
        ...r,
        { prompt: "", duration_seconds: Math.max(1, Math.round(x)) }
      ],
      [...m, `scene-${o.current++}`]
    );
  }, [r, m, h, n.duration_seconds]), p = R.useCallback(
    (x, D) => {
      const B = r.map((k, Z) => {
        if (Z !== x) return k;
        const K = { ...k };
        return D.prompt !== void 0 && (K.prompt = D.prompt ?? ""), D.duration_seconds !== void 0 && (D.duration_seconds === null ? delete K.duration_seconds : K.duration_seconds = D.duration_seconds), D.seed !== void 0 && (D.seed === null ? delete K.seed : K.seed = D.seed), K;
      });
      h(B, m);
    },
    [r, m, h]
  ), v = R.useCallback(
    (x) => {
      h(
        r.filter((D, B) => B !== x),
        m.filter((D, B) => B !== x)
      );
    },
    [r, m, h]
  ), j = R.useCallback(
    (x, D) => {
      const B = x + D;
      if (B < 0 || B >= r.length) return;
      const k = r[x], Z = r[B], K = m[x], q = m[B];
      if (k === void 0 || Z === void 0 || K === void 0 || q === void 0)
        return;
      const te = [...r], X = [...m];
      te[x] = Z, te[B] = k, X[x] = q, X[B] = K, h(te, X);
    },
    [r, m, h]
  ), M = r.reduce(
    (x, D) => x + (D.duration_seconds ?? 0),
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
        n.duration_seconds,
        "s"
      ] }) : null
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: ue, style: { marginTop: 8 }, children: "Split the video into named scenes. Each scene's midpoint determines which prompt the corresponding segments use; scenes run consecutively in order. Leave empty to use the global prompt for the whole video." }),
    r.map((x, D) => {
      const B = m[D] ?? `scene-fallback-${D}`, k = (Z) => {
        if (Z === "") return null;
        const K = Number(Z);
        return Number.isFinite(K) ? K : null;
      };
      return /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: Ai,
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
                    D + 1
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        className: as,
                        onClick: () => j(D, -1),
                        disabled: D === 0,
                        "aria-label": `Move scene ${D + 1} up`,
                        title: "Move up",
                        children: "↑"
                      }
                    ),
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        className: as,
                        onClick: () => j(D, 1),
                        disabled: D === r.length - 1,
                        "aria-label": `Move scene ${D + 1} down`,
                        title: "Move down",
                        children: "↓"
                      }
                    ),
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        className: as,
                        onClick: () => v(D),
                        "aria-label": `Remove scene ${D + 1}`,
                        title: "Remove scene",
                        children: "✕"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
              /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: `ltx-${B}-prompt`, children: "Scene prompt" }),
              /* @__PURE__ */ c.jsx(
                "textarea",
                {
                  id: `ltx-${B}-prompt`,
                  className: Bg,
                  value: x.prompt,
                  onChange: (Z) => p(D, { prompt: Z.target.value }),
                  placeholder: "what happens in this scene…",
                  rows: 2
                }
              )
            ] }),
            /* @__PURE__ */ c.jsxs("div", { className: Mi, children: [
              /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
                /* @__PURE__ */ c.jsx(
                  "label",
                  {
                    className: _e,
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
                    value: x.duration_seconds ?? "",
                    onChange: (Z) => {
                      p(D, {
                        duration_seconds: k(Z.target.value)
                      });
                    },
                    placeholder: "auto"
                  }
                )
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
                /* @__PURE__ */ c.jsx(
                  "label",
                  {
                    className: _e,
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
                    value: x.seed ?? "",
                    onChange: (Z) => {
                      p(D, {
                        seed: k(Z.target.value)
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
        className: Lg,
        onClick: y,
        children: "+ Add scene"
      }
    ) })
  ] });
}
function gj({
  draft: n,
  update: s
}) {
  const r = n.advanced ?? {}, o = R.useCallback(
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
    /* @__PURE__ */ c.jsxs("div", { className: Mi, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-cfg", children: "Guidance scale (temperature)" }),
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-steps", children: "Inference steps" }),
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-offload-mode", children: "Offload strategy" }),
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-max-vram", children: "Max GPU VRAM (GiB)" }),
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-scheduler", children: "Scheduler" }),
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
      /* @__PURE__ */ c.jsx(vj, { advanced: r, setAdvanced: o })
    ] })
  ] });
}
function vj({
  advanced: n,
  setAdvanced: s
}) {
  const { data: r } = Dl(
    "ltx:models",
    () => dt.listModels(),
    { revalidateOnFocus: !1 }
  ), o = n.component_placement ?? {}, m = o.transformer && o.transformer !== "auto" || o.vae && o.vae !== "auto" || o.text_encoder && o.text_encoder !== "auto", g = (y, p) => {
    const v = { ...o };
    p === "auto" ? delete v[y] : v[y] = p;
    const j = Object.keys(v).length === 0 || Object.values(v).every((M) => M === "auto" || M === void 0);
    s("component_placement", j ? void 0 : v);
  }, h = [
    o.transformer && o.transformer !== "auto" ? `T:${o.transformer}` : null,
    o.vae && o.vae !== "auto" ? `V:${o.vae}` : null,
    o.text_encoder && o.text_encoder !== "auto" ? `E:${o.text_encoder}` : null,
    n.quantization && n.quantization !== "none" ? `quant:${n.quantization}` : null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ c.jsxs("details", { className: ps, style: { marginTop: 10 }, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: ys, children: [
      "Pipeline tuning ",
      m ? "·" : "",
      " ",
      h ? /* @__PURE__ */ c.jsx("span", { className: ue, children: h }) : null
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Mi, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("span", { className: _e, children: "Per-component placement" }),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Override where each pipeline component lives. Auto follows the offload preset; explicit values switch the worker away from offload hooks onto direct .to(device) placement." }),
        /* @__PURE__ */ c.jsx(
          Pr,
          {
            label: "Transformer",
            value: o.transformer ?? "auto",
            onChange: (y) => g("transformer", y)
          }
        ),
        /* @__PURE__ */ c.jsx(
          Pr,
          {
            label: "VAE",
            value: o.vae ?? "auto",
            onChange: (y) => g("vae", y)
          }
        ),
        /* @__PURE__ */ c.jsx(
          Pr,
          {
            label: "Text encoder",
            value: o.text_encoder ?? "auto",
            onChange: (y) => g("text_encoder", y)
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-quantization", children: "Weight quantisation" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-quantization",
            className: we,
            value: n.quantization ?? "none",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-decode-timestep", children: "Decode timestep" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-decode-timestep",
            className: we,
            type: "number",
            min: 0,
            max: 1,
            step: 0.01,
            value: n.decode_timestep ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-image-cond-noise", children: "Image-conditioning noise" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-image-cond-noise",
            className: we,
            type: "number",
            min: 0,
            max: 0.3,
            step: 5e-3,
            value: n.image_cond_noise_scale ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-guidance-rescale", children: "Guidance rescale" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-guidance-rescale",
            className: we,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: n.guidance_rescale ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-decode-noise-scale", children: "Decode noise scale" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-decode-noise-scale",
            className: we,
            type: "number",
            min: 0,
            max: 0.5,
            step: 5e-3,
            value: n.decode_noise_scale ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-condition-strength", children: "Condition strength" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-condition-strength",
            className: we,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: n.condition_strength ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-condition-tail-frames", children: "Condition tail frames" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-condition-tail-frames",
            className: we,
            type: "number",
            min: 1,
            max: 120,
            step: 1,
            value: n.condition_tail_frames ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-interpolation", children: "Seam interpolation" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-interpolation",
            className: we,
            value: n.interpolation ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-seam-overlap-frames", children: "Seam overlap frames" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-seam-overlap-frames",
            className: we,
            type: "number",
            min: 0,
            max: 48,
            step: 1,
            value: n.seam_overlap_frames ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-seam-blend-frames", children: "Seam blend frames" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-seam-blend-frames",
            className: we,
            type: "number",
            min: 0,
            max: 24,
            step: 1,
            value: n.seam_blend_frames ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-seam-color-match", children: "Seam colour match" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-seam-color-match",
            className: we,
            value: n.seam_color_match === void 0 ? "" : n.seam_color_match ? "on" : "off",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-upscale", children: "720p two-pass upscale" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-upscale",
            className: we,
            value: n.upscale === void 0 ? "" : n.upscale ? "on" : "off",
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
      n.upscale === !0 && /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-upscale-mode", children: "Upscale mode" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-upscale-mode",
            className: we,
            value: n.upscale_mode ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-model-id", children: "GGUF model" }),
        r && r.length === 0 ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
          "No LTX-Video GGUF model installed. Install one from the",
          " ",
          /* @__PURE__ */ c.jsx("a", { href: Dy, children: "Model Foundry" }),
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
              value: n.model_id ?? "",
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
      /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ c.jsx("label", { className: _e, htmlFor: "ltx-vae-tiling", children: "VAE tiling" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-vae-tiling",
            className: we,
            value: n.vae_tiling ?? "",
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
function Pr({
  label: n,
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
        /* @__PURE__ */ c.jsx("span", { style: { minWidth: 110, fontSize: 13 }, children: n }),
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
                  name: `placement-${n}`,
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
function pj({ plan: n }) {
  const s = n.vram_risk === "safe" ? qy : n.vram_risk === "moderate" ? Ly : n.vram_risk === "risky" ? Gy : Yy;
  return /* @__PURE__ */ c.jsxs("div", { className: Ai, style: { background: "transparent", padding: 0 }, children: [
    /* @__PURE__ */ c.jsx("h3", { className: us, style: { fontSize: "15px" }, children: "Render plan" }),
    /* @__PURE__ */ c.jsxs("div", { className: ia, children: [
      /* @__PURE__ */ c.jsx("span", { className: ua, children: "Mode" }),
      /* @__PURE__ */ c.jsx("span", { className: Da, children: n.mode })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: ia, children: [
      /* @__PURE__ */ c.jsx("span", { className: ua, children: "Segments" }),
      /* @__PURE__ */ c.jsx("span", { className: Da, children: n.segment_count })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: ia, children: [
      /* @__PURE__ */ c.jsx("span", { className: ua, children: "Resolution" }),
      /* @__PURE__ */ c.jsxs("span", { className: Da, children: [
        n.width,
        "×",
        n.height
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: ia, children: [
      /* @__PURE__ */ c.jsx("span", { className: ua, children: "FPS" }),
      /* @__PURE__ */ c.jsxs("span", { className: Da, children: [
        n.base_fps,
        " → ",
        n.output_fps,
        " (",
        n.interpolation,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: ia, children: [
      /* @__PURE__ */ c.jsx("span", { className: ua, children: "Duration" }),
      /* @__PURE__ */ c.jsxs("span", { className: Da, children: [
        n.requested_duration_seconds.toFixed(1),
        "s"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: ia, children: [
      /* @__PURE__ */ c.jsx("span", { className: ua, children: "VRAM budget" }),
      /* @__PURE__ */ c.jsxs("span", { className: Da, children: [
        n.gpu_memory_budget_mb,
        " MB"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: ia, children: [
      /* @__PURE__ */ c.jsx("span", { className: ua, children: "VRAM risk" }),
      /* @__PURE__ */ c.jsx("span", { className: s, children: n.vram_risk })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: ia, children: [
      /* @__PURE__ */ c.jsx("span", { className: ua, children: "Runtime" }),
      /* @__PURE__ */ c.jsx("span", { className: Da, children: n.runtime_profile })
    ] }),
    n.warnings.length > 0 ? /* @__PURE__ */ c.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: n.warnings.map((r) => /* @__PURE__ */ c.jsxs("div", { className: Oi, children: [
      /* @__PURE__ */ c.jsx("strong", { children: r.code }),
      ": ",
      r.message
    ] }, r.code)) }) : null
  ] });
}
function yj({
  run: n,
  onCancel: s,
  cancelling: r,
  onRetrySegment: o,
  retryingSegmentIndex: m,
  retryError: g
}) {
  if (!n)
    return /* @__PURE__ */ c.jsxs("section", { className: Ai, children: [
      /* @__PURE__ */ c.jsx("h2", { className: us, children: "Output" }),
      /* @__PURE__ */ c.jsx("p", { className: Iy, children: "No render in progress yet. Configure the form on the left and press “Generate video”." })
    ] });
  const h = n.status === "completed" || n.status === "failed" || n.status === "cancelled", y = n.status !== "completed" && n.status !== "cancelled";
  return /* @__PURE__ */ c.jsxs("section", { className: Ai, children: [
    /* @__PURE__ */ c.jsxs("h2", { className: us, children: [
      "Render ",
      Tj(n.id)
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: ue, children: [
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
    /* @__PURE__ */ c.jsx(bj, { run: n }),
    n.error_code ? /* @__PURE__ */ c.jsxs("div", { className: Di, role: "alert", "aria-live": "polite", children: [
      /* @__PURE__ */ c.jsx("strong", { children: n.error_code }),
      ":",
      " ",
      n.error_message ?? "unknown error"
    ] }) : null,
    g ? /* @__PURE__ */ c.jsx("div", { className: Di, role: "alert", "aria-live": "polite", children: g }) : null,
    /* @__PURE__ */ c.jsx(
      Sj,
      {
        segments: n.segments,
        onRetry: y ? o : null,
        retryingSegmentIndex: m
      }
    ),
    n.status === "completed" && n.final_artifact_id ? /* @__PURE__ */ c.jsx(Ej, { artifactId: n.final_artifact_id }) : null,
    h ? null : /* @__PURE__ */ c.jsx("div", { className: vs, children: /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        className: By,
        onClick: s,
        disabled: r,
        "aria-busy": r,
        children: r ? "Cancelling…" : "Cancel"
      }
    ) })
  ] });
}
function bj({ run: n }) {
  const s = _j(n), r = Nj(n);
  return /* @__PURE__ */ c.jsxs("div", { className: Se, children: [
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
            /* @__PURE__ */ c.jsx("strong", { children: n.status }),
            r,
            s ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
              " · ",
              s
            ] }) : null
          ] }),
          /* @__PURE__ */ c.jsxs("span", { children: [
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
    /* @__PURE__ */ c.jsx("div", { className: Zy, children: /* @__PURE__ */ c.jsx(
      "div",
      {
        className: Ky,
        style: { width: `${Math.max(2, n.progress_percent)}%` }
      }
    ) })
  ] });
}
function Sj({
  segments: n,
  onRetry: s,
  retryingSegmentIndex: r
}) {
  return /* @__PURE__ */ c.jsx("div", { className: ky, children: n.map((o) => {
    const m = r === o.index, g = s !== null && o.status === "failed";
    return /* @__PURE__ */ c.jsxs("div", { className: Xy, children: [
      /* @__PURE__ */ c.jsx("span", { className: jj(o.status) }),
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
          className: as,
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
function _j(n) {
  if (n.status === "completed" || n.status === "failed" || n.status === "cancelled" || n.segment_count <= 0)
    return null;
  const s = n.segments.filter(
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
  const o = r / s.length, m = n.segment_count - n.completed_segments;
  if (m <= 0)
    return null;
  const g = m * o;
  return `~${xj(g)} remaining`;
}
function xj(n) {
  const s = Math.round(n / 1e3);
  if (s < 60)
    return `${s}s`;
  const r = Math.floor(s / 60), o = s % 60;
  if (r < 60)
    return o === 0 ? `${r}m` : `${r}m ${o}s`;
  const m = Math.floor(r / 60), g = r % 60;
  return `${m}h ${g}m`;
}
function Nj(n) {
  if (!n.restart_count || n.restart_count <= 0)
    return null;
  const s = n.max_restart_count > 0 ? n.max_restart_count : n.restart_count, r = n.last_breach_reason?.trim(), o = r ? `VRAM supervisor breach: ${r}` : "VRAM supervisor halted this chain at least once";
  return /* @__PURE__ */ c.jsxs("span", { className: ue, "aria-live": "polite", title: o, children: [
    " · ",
    "restart ",
    n.restart_count,
    "/",
    s
  ] });
}
function jj(n) {
  switch (n) {
    case "queued":
      return Wh;
    case "rendering":
      return $y;
    case "completed":
      return Vy;
    case "failed":
      return Qy;
    default:
      return Wh;
  }
}
function Ej({ artifactId: n }) {
  const s = wg(n);
  return /* @__PURE__ */ c.jsxs("div", { className: Jy, children: [
    /* @__PURE__ */ c.jsx("video", { className: Fy, src: s, controls: !0, preload: "metadata" }),
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: Wy,
        href: s,
        download: `${n}.mp4`,
        children: "Download MP4"
      }
    ),
    /* @__PURE__ */ c.jsxs("p", { className: ue, children: [
      "artifact: ",
      n
    ] })
  ] });
}
function Tj(n) {
  return n.length > 12 ? `${n.slice(0, 6)}…${n.slice(-4)}` : n;
}
const ds = "ltx23-video-app", Rj = new URL("./ltx23-video.css", import.meta.url).href;
class jv extends HTMLElement {
  root = null;
  shadow = null;
  connectedCallback() {
    this.shadow || (this.shadow = this.attachShadow({ mode: "open" }), this.injectStylesheet(this.shadow)), this.root = W0.createRoot(this.shadow), this.paint();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null;
  }
  injectStylesheet(s) {
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = Rj, s.appendChild(r);
  }
  paint() {
    this.root && this.root.render(
      /* @__PURE__ */ c.jsx(R.StrictMode, { children: /* @__PURE__ */ c.jsx(sj, {}) })
    );
  }
}
customElements.get(ds) || customElements.define(ds, jv);
function Aj() {
  customElements.get(ds) || customElements.define(ds, jv);
}
export {
  Aj as register
};
//# sourceMappingURL=ltx23-video.js.map
