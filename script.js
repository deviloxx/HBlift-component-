var my = e => {
  throw TypeError(e)
};
var sf = (e, t, n) => t.has(e) || my("Cannot " + n);
var T = (e, t, n) => (sf(e, t, "read from private field"), n ? n.call(e) : t.get(e)),
  we = (e, t, n) => t.has(e) ? my("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n),
  se = (e, t, n, s) => (sf(e, t, "write to private field"), s ? s.call(e, n) : t.set(e, n), n),
  Te = (e, t, n) => (sf(e, t, "access private method"), n);
var Vl = (e, t, n, s) => ({
  set _(i) {
    se(e, t, i, n)
  },
  get _() {
    return T(e, t, s)
  }
});

function eN(e, t) {
  for (var n = 0; n < t.length; n++) {
    const s = t[n];
    if (typeof s != "string" && !Array.isArray(s)) {
      for (const i in s)
        if (i !== "default" && !(i in e)) {
          const c = Object.getOwnPropertyDescriptor(s, i);
          c && Object.defineProperty(e, i, c.get ? c : {
            enumerable: !0,
            get: () => s[i]
          })
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
    value: "Module"
  }))
}(function() {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) s(i);
  new MutationObserver(i => {
    for (const c of i)
      if (c.type === "childList")
        for (const u of c.addedNodes) u.tagName === "LINK" && u.rel === "modulepreload" && s(u)
  }).observe(document, {
    childList: !0,
    subtree: !0
  });

  function n(i) {
    const c = {};
    return i.integrity && (c.integrity = i.integrity), i.referrerPolicy && (c.referrerPolicy = i.referrerPolicy), i.crossOrigin === "use-credentials" ? c.credentials = "include" : i.crossOrigin === "anonymous" ? c.credentials = "omit" : c.credentials = "same-origin", c
  }

  function s(i) {
    if (i.ep) return;
    i.ep = !0;
    const c = n(i);
    fetch(i.href, c)
  }
})();

function Th(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var of = {
  exports: {}
}, Yi = {}, af = {
  exports: {}
}, Le = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gy;

function tN() {
  if (gy) return Le;
  gy = 1;
  var e = Symbol.for("react.element"),
    t = Symbol.for("react.portal"),
    n = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    i = Symbol.for("react.profiler"),
    c = Symbol.for("react.provider"),
    u = Symbol.for("react.context"),
    f = Symbol.for("react.forward_ref"),
    h = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    g = Symbol.for("react.lazy"),
    v = Symbol.iterator;

  function S(L) {
    return L === null || typeof L != "object" ? null : (L = v && L[v] || L["@@iterator"], typeof L == "function" ? L : null)
  }
  var _ = {
      isMounted: function() {
        return !1
      },
      enqueueForceUpdate: function() {},
      enqueueReplaceState: function() {},
      enqueueSetState: function() {}
    },
    C = Object.assign,
    b = {};

  function w(L, H, _e) {
    this.props = L, this.context = H, this.refs = b, this.updater = _e || _
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(L, H) {
    if (typeof L != "object" && typeof L != "function" && L != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, L, H, "setState")
  }, w.prototype.forceUpdate = function(L) {
    this.updater.enqueueForceUpdate(this, L, "forceUpdate")
  };

  function k() {}
  k.prototype = w.prototype;

  function P(L, H, _e) {
    this.props = L, this.context = H, this.refs = b, this.updater = _e || _
  }
  var E = P.prototype = new k;
  E.constructor = P, C(E, w.prototype), E.isPureReactComponent = !0;
  var j = Array.isArray,
    I = Object.prototype.hasOwnProperty,
    D = {
      current: null
    },
    A = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    };

  function F(L, H, _e) {
    var be, ge = {},
      xe = null,
      re = null;
    if (H != null)
      for (be in H.ref !== void 0 && (re = H.ref), H.key !== void 0 && (xe = "" + H.key), H) I.call(H, be) && !A.hasOwnProperty(be) && (ge[be] = H[be]);
    var ye = arguments.length - 2;
    if (ye === 1) ge.children = _e;
    else if (1 < ye) {
      for (var pe = Array(ye), Pe = 0; Pe < ye; Pe++) pe[Pe] = arguments[Pe + 2];
      ge.children = pe
    }
    if (L && L.defaultProps)
      for (be in ye = L.defaultProps, ye) ge[be] === void 0 && (ge[be] = ye[be]);
    return {
      $$typeof: e,
      type: L,
      key: xe,
      ref: re,
      props: ge,
      _owner: D.current
    }
  }

  function Q(L, H) {
    return {
      $$typeof: e,
      type: L.type,
      key: H,
      ref: L.ref,
      props: L.props,
      _owner: L._owner
    }
  }

  function te(L) {
    return typeof L == "object" && L !== null && L.$$typeof === e
  }

  function X(L) {
    var H = {
      "=": "=0",
      ":": "=2"
    };
    return "$" + L.replace(/[=:]/g, function(_e) {
      return H[_e]
    })
  }
  var ae = /\/+/g;

  function B(L, H) {
    return typeof L == "object" && L !== null && L.key != null ? X("" + L.key) : H.toString(36)
  }

  function Z(L, H, _e, be, ge) {
    var xe = typeof L;
    (xe === "undefined" || xe === "boolean") && (L = null);
    var re = !1;
    if (L === null) re = !0;
    else switch (xe) {
      case "string":
      case "number":
        re = !0;
        break;
      case "object":
        switch (L.$$typeof) {
          case e:
          case t:
            re = !0
        }
    }
    if (re) return re = L, ge = ge(re), L = be === "" ? "." + B(re, 0) : be, j(ge) ? (_e = "", L != null && (_e = L.replace(ae, "$&/") + "/"), Z(ge, H, _e, "", function(Pe) {
      return Pe
    })) : ge != null && (te(ge) && (ge = Q(ge, _e + (!ge.key || re && re.key === ge.key ? "" : ("" + ge.key).replace(ae, "$&/") + "/") + L)), H.push(ge)), 1;
    if (re = 0, be = be === "" ? "." : be + ":", j(L))
      for (var ye = 0; ye < L.length; ye++) {
        xe = L[ye];
        var pe = be + B(xe, ye);
        re += Z(xe, H, _e, pe, ge)
      } else if (pe = S(L), typeof pe == "function")
        for (L = pe.call(L), ye = 0; !(xe = L.next()).done;) xe = xe.value, pe = be + B(xe, ye++), re += Z(xe, H, _e, pe, ge);
      else if (xe === "object") throw H = String(L), Error("Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(L).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead.");
    return re
  }

  function ce(L, H, _e) {
    if (L == null) return L;
    var be = [],
      ge = 0;
    return Z(L, be, "", "", function(xe) {
      return H.call(_e, xe, ge++)
    }), be
  }

  function J(L) {
    if (L._status === -1) {
      var H = L._result;
      H = H(), H.then(function(_e) {
        (L._status === 0 || L._status === -1) && (L._status = 1, L._result = _e)
      }, function(_e) {
        (L._status === 0 || L._status === -1) && (L._status = 2, L._result = _e)
      }), L._status === -1 && (L._status = 0, L._result = H)
    }
    if (L._status === 1) return L._result.default;
    throw L._result
  }
  var oe = {
      current: null
    },
    V = {
      transition: null
    },
    ne = {
      ReactCurrentDispatcher: oe,
      ReactCurrentBatchConfig: V,
      ReactCurrentOwner: D
    };

  function W() {
    throw Error("act(...) is not supported in production builds of React.")
  }
  return Le.Children = {
    map: ce,
    forEach: function(L, H, _e) {
      ce(L, function() {
        H.apply(this, arguments)
      }, _e)
    },
    count: function(L) {
      var H = 0;
      return ce(L, function() {
        H++
      }), H
    },
    toArray: function(L) {
      return ce(L, function(H) {
        return H
      }) || []
    },
    only: function(L) {
      if (!te(L)) throw Error("React.Children.only expected to receive a single React element child.");
      return L
    }
  }, Le.Component = w, Le.Fragment = n, Le.Profiler = i, Le.PureComponent = P, Le.StrictMode = s, Le.Suspense = h, Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ne, Le.act = W, Le.cloneElement = function(L, H, _e) {
    if (L == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + L + ".");
    var be = C({}, L.props),
      ge = L.key,
      xe = L.ref,
      re = L._owner;
    if (H != null) {
      if (H.ref !== void 0 && (xe = H.ref, re = D.current), H.key !== void 0 && (ge = "" + H.key), L.type && L.type.defaultProps) var ye = L.type.defaultProps;
      for (pe in H) I.call(H, pe) && !A.hasOwnProperty(pe) && (be[pe] = H[pe] === void 0 && ye !== void 0 ? ye[pe] : H[pe])
    }
    var pe = arguments.length - 2;
    if (pe === 1) be.children = _e;
    else if (1 < pe) {
      ye = Array(pe);
      for (var Pe = 0; Pe < pe; Pe++) ye[Pe] = arguments[Pe + 2];
      be.children = ye
    }
    return {
      $$typeof: e,
      type: L.type,
      key: ge,
      ref: xe,
      props: be,
      _owner: re
    }
  }, Le.createContext = function(L) {
    return L = {
      $$typeof: u,
      _currentValue: L,
      _currentValue2: L,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null
    }, L.Provider = {
      $$typeof: c,
      _context: L
    }, L.Consumer = L
  }, Le.createElement = F, Le.createFactory = function(L) {
    var H = F.bind(null, L);
    return H.type = L, H
  }, Le.createRef = function() {
    return {
      current: null
    }
  }, Le.forwardRef = function(L) {
    return {
      $$typeof: f,
      render: L
    }
  }, Le.isValidElement = te, Le.lazy = function(L) {
    return {
      $$typeof: g,
      _payload: {
        _status: -1,
        _result: L
      },
      _init: J
    }
  }, Le.memo = function(L, H) {
    return {
      $$typeof: m,
      type: L,
      compare: H === void 0 ? null : H
    }
  }, Le.startTransition = function(L) {
    var H = V.transition;
    V.transition = {};
    try {
      L()
    } finally {
      V.transition = H
    }
  }, Le.unstable_act = W, Le.useCallback = function(L, H) {
    return oe.current.useCallback(L, H)
  }, Le.useContext = function(L) {
    return oe.current.useContext(L)
  }, Le.useDebugValue = function() {}, Le.useDeferredValue = function(L) {
    return oe.current.useDeferredValue(L)
  }, Le.useEffect = function(L, H) {
    return oe.current.useEffect(L, H)
  }, Le.useId = function() {
    return oe.current.useId()
  }, Le.useImperativeHandle = function(L, H, _e) {
    return oe.current.useImperativeHandle(L, H, _e)
  }, Le.useInsertionEffect = function(L, H) {
    return oe.current.useInsertionEffect(L, H)
  }, Le.useLayoutEffect = function(L, H) {
    return oe.current.useLayoutEffect(L, H)
  }, Le.useMemo = function(L, H) {
    return oe.current.useMemo(L, H)
  }, Le.useReducer = function(L, H, _e) {
    return oe.current.useReducer(L, H, _e)
  }, Le.useRef = function(L) {
    return oe.current.useRef(L)
  }, Le.useState = function(L) {
    return oe.current.useState(L)
  }, Le.useSyncExternalStore = function(L, H, _e) {
    return oe.current.useSyncExternalStore(L, H, _e)
  }, Le.useTransition = function() {
    return oe.current.useTransition()
  }, Le.version = "18.3.1", Le
}
var yy;

function Oh() {
  return yy || (yy = 1, af.exports = tN()), af.exports
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vy;

function nN() {
  if (vy) return Yi;
  vy = 1;
  var e = Oh(),
    t = Symbol.for("react.element"),
    n = Symbol.for("react.fragment"),
    s = Object.prototype.hasOwnProperty,
    i = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    c = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    };

  function u(f, h, m) {
    var g, v = {},
      S = null,
      _ = null;
    m !== void 0 && (S = "" + m), h.key !== void 0 && (S = "" + h.key), h.ref !== void 0 && (_ = h.ref);
    for (g in h) s.call(h, g) && !c.hasOwnProperty(g) && (v[g] = h[g]);
    if (f && f.defaultProps)
      for (g in h = f.defaultProps, h) v[g] === void 0 && (v[g] = h[g]);
    return {
      $$typeof: t,
      type: f,
      key: S,
      ref: _,
      props: v,
      _owner: i.current
    }
  }
  return Yi.Fragment = n, Yi.jsx = u, Yi.jsxs = u, Yi
}
var xy;

function rN() {
  return xy || (xy = 1, of.exports = nN()), of.exports
}
var l = rN(),
  x = Oh();
const Zt = Th(x),
  Ic = eN({
    __proto__: null,
    default: Zt
  }, [x]);
var Wl = {},
  lf = {
    exports: {}
  },
  Vt = {},
  cf = {
    exports: {}
  },
  uf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wy;

function sN() {
  return wy || (wy = 1, (function(e) {
    function t(V, ne) {
      var W = V.length;
      V.push(ne);
      e: for (; 0 < W;) {
        var L = W - 1 >>> 1,
          H = V[L];
        if (0 < i(H, ne)) V[L] = ne, V[W] = H, W = L;
        else break e
      }
    }

    function n(V) {
      return V.length === 0 ? null : V[0]
    }

    function s(V) {
      if (V.length === 0) return null;
      var ne = V[0],
        W = V.pop();
      if (W !== ne) {
        V[0] = W;
        e: for (var L = 0, H = V.length, _e = H >>> 1; L < _e;) {
          var be = 2 * (L + 1) - 1,
            ge = V[be],
            xe = be + 1,
            re = V[xe];
          if (0 > i(ge, W)) xe < H && 0 > i(re, ge) ? (V[L] = re, V[xe] = W, L = xe) : (V[L] = ge, V[be] = W, L = be);
          else if (xe < H && 0 > i(re, W)) V[L] = re, V[xe] = W, L = xe;
          else break e
        }
      }
      return ne
    }

    function i(V, ne) {
      var W = V.sortIndex - ne.sortIndex;
      return W !== 0 ? W : V.id - ne.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var c = performance;
      e.unstable_now = function() {
        return c.now()
      }
    } else {
      var u = Date,
        f = u.now();
      e.unstable_now = function() {
        return u.now() - f
      }
    }
    var h = [],
      m = [],
      g = 1,
      v = null,
      S = 3,
      _ = !1,
      C = !1,
      b = !1,
      w = typeof setTimeout == "function" ? setTimeout : null,
      k = typeof clearTimeout == "function" ? clearTimeout : null,
      P = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function E(V) {
      for (var ne = n(m); ne !== null;) {
        if (ne.callback === null) s(m);
        else if (ne.startTime <= V) s(m), ne.sortIndex = ne.expirationTime, t(h, ne);
        else break;
        ne = n(m)
      }
    }

    function j(V) {
      if (b = !1, E(V), !C)
        if (n(h) !== null) C = !0, J(I);
        else {
          var ne = n(m);
          ne !== null && oe(j, ne.startTime - V)
        }
    }

    function I(V, ne) {
      C = !1, b && (b = !1, k(F), F = -1), _ = !0;
      var W = S;
      try {
        for (E(ne), v = n(h); v !== null && (!(v.expirationTime > ne) || V && !X());) {
          var L = v.callback;
          if (typeof L == "function") {
            v.callback = null, S = v.priorityLevel;
            var H = L(v.expirationTime <= ne);
            ne = e.unstable_now(), typeof H == "function" ? v.callback = H : v === n(h) && s(h), E(ne)
          } else s(h);
          v = n(h)
        }
        if (v !== null) var _e = !0;
        else {
          var be = n(m);
          be !== null && oe(j, be.startTime - ne), _e = !1
        }
        return _e
      } finally {
        v = null, S = W, _ = !1
      }
    }
    var D = !1,
      A = null,
      F = -1,
      Q = 5,
      te = -1;

    function X() {
      return !(e.unstable_now() - te < Q)
    }

    function ae() {
      if (A !== null) {
        var V = e.unstable_now();
        te = V;
        var ne = !0;
        try {
          ne = A(!0, V)
        } finally {
          ne ? B() : (D = !1, A = null)
        }
      } else D = !1
    }
    var B;
    if (typeof P == "function") B = function() {
      P(ae)
    };
    else if (typeof MessageChannel < "u") {
      var Z = new MessageChannel,
        ce = Z.port2;
      Z.port1.onmessage = ae, B = function() {
        ce.postMessage(null)
      }
    } else B = function() {
      w(ae, 0)
    };

    function J(V) {
      A = V, D || (D = !0, B())
    }

    function oe(V, ne) {
      F = w(function() {
        V(e.unstable_now())
      }, ne)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(V) {
      V.callback = null
    }, e.unstable_continueExecution = function() {
      C || _ || (C = !0, J(I))
    }, e.unstable_forceFrameRate = function(V) {
      0 > V || 125 < V ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Q = 0 < V ? Math.floor(1e3 / V) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
      return S
    }, e.unstable_getFirstCallbackNode = function() {
      return n(h)
    }, e.unstable_next = function(V) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var ne = 3;
          break;
        default:
          ne = S
      }
      var W = S;
      S = ne;
      try {
        return V()
      } finally {
        S = W
      }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(V, ne) {
      switch (V) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          V = 3
      }
      var W = S;
      S = V;
      try {
        return ne()
      } finally {
        S = W
      }
    }, e.unstable_scheduleCallback = function(V, ne, W) {
      var L = e.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? L + W : L) : W = L, V) {
        case 1:
          var H = -1;
          break;
        case 2:
          H = 250;
          break;
        case 5:
          H = 1073741823;
          break;
        case 4:
          H = 1e4;
          break;
        default:
          H = 5e3
      }
      return H = W + H, V = {
        id: g++,
        callback: ne,
        priorityLevel: V,
        startTime: W,
        expirationTime: H,
        sortIndex: -1
      }, W > L ? (V.sortIndex = W, t(m, V), n(h) === null && V === n(m) && (b ? (k(F), F = -1) : b = !0, oe(j, W - L))) : (V.sortIndex = H, t(h, V), C || _ || (C = !0, J(I))), V
    }, e.unstable_shouldYield = X, e.unstable_wrapCallback = function(V) {
      var ne = S;
      return function() {
        var W = S;
        S = ne;
        try {
          return V.apply(this, arguments)
        } finally {
          S = W
        }
      }
    }
  })(uf)), uf
}
var by;

function oN() {
  return by || (by = 1, cf.exports = sN()), cf.exports
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sy;

function iN() {
  if (Sy) return Vt;
  Sy = 1;
  var e = Oh(),
    t = oN();

  function n(r) {
    for (var o = "https://reactjs.org/docs/error-decoder.html?invariant=" + r, a = 1; a < arguments.length; a++) o += "&args[]=" + encodeURIComponent(arguments[a]);
    return "Minified React error #" + r + "; visit " + o + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  }
  var s = new Set,
    i = {};

  function c(r, o) {
    u(r, o), u(r + "Capture", o)
  }

  function u(r, o) {
    for (i[r] = o, r = 0; r < o.length; r++) s.add(o[r])
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    h = Object.prototype.hasOwnProperty,
    m = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    g = {},
    v = {};

  function S(r) {
    return h.call(v, r) ? !0 : h.call(g, r) ? !1 : m.test(r) ? v[r] = !0 : (g[r] = !0, !1)
  }

  function _(r, o, a, d) {
    if (a !== null && a.type === 0) return !1;
    switch (typeof o) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return d ? !1 : a !== null ? !a.acceptsBooleans : (r = r.toLowerCase().slice(0, 5), r !== "data-" && r !== "aria-");
      default:
        return !1
    }
  }

  function C(r, o, a, d) {
    if (o === null || typeof o > "u" || _(r, o, a, d)) return !0;
    if (d) return !1;
    if (a !== null) switch (a.type) {
      case 3:
        return !o;
      case 4:
        return o === !1;
      case 5:
        return isNaN(o);
      case 6:
        return isNaN(o) || 1 > o
    }
    return !1
  }

  function b(r, o, a, d, p, y, N) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = p, this.mustUseProperty = a, this.propertyName = r, this.type = o, this.sanitizeURL = y, this.removeEmptyString = N
  }
  var w = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(r) {
    w[r] = new b(r, 0, !1, r, null, !1, !1)
  }), [
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"]
  ].forEach(function(r) {
    var o = r[0];
    w[o] = new b(o, 1, !1, r[1], null, !1, !1)
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(r) {
    w[r] = new b(r, 2, !1, r.toLowerCase(), null, !1, !1)
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(r) {
    w[r] = new b(r, 2, !1, r, null, !1, !1)
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(r) {
    w[r] = new b(r, 3, !1, r.toLowerCase(), null, !1, !1)
  }), ["checked", "multiple", "muted", "selected"].forEach(function(r) {
    w[r] = new b(r, 3, !0, r, null, !1, !1)
  }), ["capture", "download"].forEach(function(r) {
    w[r] = new b(r, 4, !1, r, null, !1, !1)
  }), ["cols", "rows", "size", "span"].forEach(function(r) {
    w[r] = new b(r, 6, !1, r, null, !1, !1)
  }), ["rowSpan", "start"].forEach(function(r) {
    w[r] = new b(r, 5, !1, r.toLowerCase(), null, !1, !1)
  });
  var k = /[\-:]([a-z])/g;

  function P(r) {
    return r[1].toUpperCase()
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(r) {
    var o = r.replace(k, P);
    w[o] = new b(o, 1, !1, r, null, !1, !1)
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(r) {
    var o = r.replace(k, P);
    w[o] = new b(o, 1, !1, r, "http://www.w3.org/1999/xlink", !1, !1)
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(r) {
    var o = r.replace(k, P);
    w[o] = new b(o, 1, !1, r, "http://www.w3.org/XML/1998/namespace", !1, !1)
  }), ["tabIndex", "crossOrigin"].forEach(function(r) {
    w[r] = new b(r, 1, !1, r.toLowerCase(), null, !1, !1)
  }), w.xlinkHref = new b("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(r) {
    w[r] = new b(r, 1, !1, r.toLowerCase(), null, !0, !0)
  });

  function E(r, o, a, d) {
    var p = w.hasOwnProperty(o) ? w[o] : null;
    (p !== null ? p.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (C(o, a, p, d) && (a = null), d || p === null ? S(o) && (a === null ? r.removeAttribute(o) : r.setAttribute(o, "" + a)) : p.mustUseProperty ? r[p.propertyName] = a === null ? p.type === 3 ? !1 : "" : a : (o = p.attributeName, d = p.attributeNamespace, a === null ? r.removeAttribute(o) : (p = p.type, a = p === 3 || p === 4 && a === !0 ? "" : "" + a, d ? r.setAttributeNS(d, o, a) : r.setAttribute(o, a))))
  }
  var j = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    I = Symbol.for("react.element"),
    D = Symbol.for("react.portal"),
    A = Symbol.for("react.fragment"),
    F = Symbol.for("react.strict_mode"),
    Q = Symbol.for("react.profiler"),
    te = Symbol.for("react.provider"),
    X = Symbol.for("react.context"),
    ae = Symbol.for("react.forward_ref"),
    B = Symbol.for("react.suspense"),
    Z = Symbol.for("react.suspense_list"),
    ce = Symbol.for("react.memo"),
    J = Symbol.for("react.lazy"),
    oe = Symbol.for("react.offscreen"),
    V = Symbol.iterator;

  function ne(r) {
    return r === null || typeof r != "object" ? null : (r = V && r[V] || r["@@iterator"], typeof r == "function" ? r : null)
  }
  var W = Object.assign,
    L;

  function H(r) {
    if (L === void 0) try {
      throw Error()
    } catch (a) {
      var o = a.stack.trim().match(/\n( *(at )?)/);
      L = o && o[1] || ""
    }
    return `
` + L + r
  }
  var _e = !1;

  function be(r, o) {
    if (!r || _e) return "";
    _e = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (o)
        if (o = function() {
            throw Error()
          }, Object.defineProperty(o.prototype, "props", {
            set: function() {
              throw Error()
            }
          }), typeof Reflect == "object" && Reflect.construct) {
          try {
            Reflect.construct(o, [])
          } catch (z) {
            var d = z
          }
          Reflect.construct(r, [], o)
        } else {
          try {
            o.call()
          } catch (z) {
            d = z
          }
          r.call(o.prototype)
        }
      else {
        try {
          throw Error()
        } catch (z) {
          d = z
        }
        r()
      }
    } catch (z) {
      if (z && d && typeof z.stack == "string") {
        for (var p = z.stack.split(`
`), y = d.stack.split(`
`), N = p.length - 1, R = y.length - 1; 1 <= N && 0 <= R && p[N] !== y[R];) R--;
        for (; 1 <= N && 0 <= R; N--, R--)
          if (p[N] !== y[R]) {
            if (N !== 1 || R !== 1)
              do
                if (N--, R--, 0 > R || p[N] !== y[R]) {
                  var O = `
` + p[N].replace(" at new ", " at ");
                  return r.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", r.displayName)), O
                } while (1 <= N && 0 <= R);
            break
          }
      }
    } finally {
      _e = !1, Error.prepareStackTrace = a
    }
    return (r = r ? r.displayName || r.name : "") ? H(r) : ""
  }

  function ge(r) {
    switch (r.tag) {
      case 5:
        return H(r.type);
      case 16:
        return H("Lazy");
      case 13:
        return H("Suspense");
      case 19:
        return H("SuspenseList");
      case 0:
      case 2:
      case 15:
        return r = be(r.type, !1), r;
      case 11:
        return r = be(r.type.render, !1), r;
      case 1:
        return r = be(r.type, !0), r;
      default:
        return ""
    }
  }

  function xe(r) {
    if (r == null) return null;
    if (typeof r == "function") return r.displayName || r.name || null;
    if (typeof r == "string") return r;
    switch (r) {
      case A:
        return "Fragment";
      case D:
        return "Portal";
      case Q:
        return "Profiler";
      case F:
        return "StrictMode";
      case B:
        return "Suspense";
      case Z:
        return "SuspenseList"
    }
    if (typeof r == "object") switch (r.$$typeof) {
      case X:
        return (r.displayName || "Context") + ".Consumer";
      case te:
        return (r._context.displayName || "Context") + ".Provider";
      case ae:
        var o = r.render;
        return r = r.displayName, r || (r = o.displayName || o.name || "", r = r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef"), r;
      case ce:
        return o = r.displayName || null, o !== null ? o : xe(r.type) || "Memo";
      case J:
        o = r._payload, r = r._init;
        try {
          return xe(r(o))
        } catch {}
    }
    return null
  }

  function re(r) {
    var o = r.type;
    switch (r.tag) {
      case 24:
        return "Cache";
      case 9:
        return (o.displayName || "Context") + ".Consumer";
      case 10:
        return (o._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return r = o.render, r = r.displayName || r.name || "", o.displayName || (r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return o;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return xe(o);
      case 8:
        return o === F ? "StrictMode" : "Mode";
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
        if (typeof o == "function") return o.displayName || o.name || null;
        if (typeof o == "string") return o
    }
    return null
  }

  function ye(r) {
    switch (typeof r) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return r;
      case "object":
        return r;
      default:
        return ""
    }
  }

  function pe(r) {
    var o = r.type;
    return (r = r.nodeName) && r.toLowerCase() === "input" && (o === "checkbox" || o === "radio")
  }

  function Pe(r) {
    var o = pe(r) ? "checked" : "value",
      a = Object.getOwnPropertyDescriptor(r.constructor.prototype, o),
      d = "" + r[o];
    if (!r.hasOwnProperty(o) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var p = a.get,
        y = a.set;
      return Object.defineProperty(r, o, {
        configurable: !0,
        get: function() {
          return p.call(this)
        },
        set: function(N) {
          d = "" + N, y.call(this, N)
        }
      }), Object.defineProperty(r, o, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return d
        },
        setValue: function(N) {
          d = "" + N
        },
        stopTracking: function() {
          r._valueTracker = null, delete r[o]
        }
      }
    }
  }

  function Me(r) {
    r._valueTracker || (r._valueTracker = Pe(r))
  }

  function Ie(r) {
    if (!r) return !1;
    var o = r._valueTracker;
    if (!o) return !0;
    var a = o.getValue(),
      d = "";
    return r && (d = pe(r) ? r.checked ? "true" : "false" : r.value), r = d, r !== a ? (o.setValue(r), !0) : !1
  }

  function ot(r) {
    if (r = r || (typeof document < "u" ? document : void 0), typeof r > "u") return null;
    try {
      return r.activeElement || r.body
    } catch {
      return r.body
    }
  }

  function mt(r, o) {
    var a = o.checked;
    return W({}, o, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: a ?? r._wrapperState.initialChecked
    })
  }

  function gr(r, o) {
    var a = o.defaultValue == null ? "" : o.defaultValue,
      d = o.checked != null ? o.checked : o.defaultChecked;
    a = ye(o.value != null ? o.value : a), r._wrapperState = {
      initialChecked: d,
      initialValue: a,
      controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null
    }
  }

  function yr(r, o) {
    o = o.checked, o != null && E(r, "checked", o, !1)
  }

  function Gn(r, o) {
    yr(r, o);
    var a = ye(o.value),
      d = o.type;
    if (a != null) d === "number" ? (a === 0 && r.value === "" || r.value != a) && (r.value = "" + a) : r.value !== "" + a && (r.value = "" + a);
    else if (d === "submit" || d === "reset") {
      r.removeAttribute("value");
      return
    }
    o.hasOwnProperty("value") ? vr(r, o.type, a) : o.hasOwnProperty("defaultValue") && vr(r, o.type, ye(o.defaultValue)), o.checked == null && o.defaultChecked != null && (r.defaultChecked = !!o.defaultChecked)
  }

  function La(r, o, a) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var d = o.type;
      if (!(d !== "submit" && d !== "reset" || o.value !== void 0 && o.value !== null)) return;
      o = "" + r._wrapperState.initialValue, a || o === r.value || (r.value = o), r.defaultValue = o
    }
    a = r.name, a !== "" && (r.name = ""), r.defaultChecked = !!r._wrapperState.initialChecked, a !== "" && (r.name = a)
  }

  function vr(r, o, a) {
    (o !== "number" || ot(r.ownerDocument) !== r) && (a == null ? r.defaultValue = "" + r._wrapperState.initialValue : r.defaultValue !== "" + a && (r.defaultValue = "" + a))
  }
  var ui = Array.isArray;

  function Xs(r, o, a, d) {
    if (r = r.options, o) {
      o = {};
      for (var p = 0; p < a.length; p++) o["$" + a[p]] = !0;
      for (a = 0; a < r.length; a++) p = o.hasOwnProperty("$" + r[a].value), r[a].selected !== p && (r[a].selected = p), p && d && (r[a].defaultSelected = !0)
    } else {
      for (a = "" + ye(a), o = null, p = 0; p < r.length; p++) {
        if (r[p].value === a) {
          r[p].selected = !0, d && (r[p].defaultSelected = !0);
          return
        }
        o !== null || r[p].disabled || (o = r[p])
      }
      o !== null && (o.selected = !0)
    }
  }

  function pu(r, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(n(91));
    return W({}, o, {
      value: void 0,
      defaultValue: void 0,
      children: "" + r._wrapperState.initialValue
    })
  }

  function Cp(r, o) {
    var a = o.value;
    if (a == null) {
      if (a = o.children, o = o.defaultValue, a != null) {
        if (o != null) throw Error(n(92));
        if (ui(a)) {
          if (1 < a.length) throw Error(n(93));
          a = a[0]
        }
        o = a
      }
      o == null && (o = ""), a = o
    }
    r._wrapperState = {
      initialValue: ye(a)
    }
  }

  function kp(r, o) {
    var a = ye(o.value),
      d = ye(o.defaultValue);
    a != null && (a = "" + a, a !== r.value && (r.value = a), o.defaultValue == null && r.defaultValue !== a && (r.defaultValue = a)), d != null && (r.defaultValue = "" + d)
  }

  function jp(r) {
    var o = r.textContent;
    o === r._wrapperState.initialValue && o !== "" && o !== null && (r.value = o)
  }

  function Ep(r) {
    switch (r) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml"
    }
  }

  function mu(r, o) {
    return r == null || r === "http://www.w3.org/1999/xhtml" ? Ep(o) : r === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : r
  }
  var Ia, Pp = (function(r) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, a, d, p) {
      MSApp.execUnsafeLocalFunction(function() {
        return r(o, a, d, p)
      })
    } : r
  })(function(r, o) {
    if (r.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in r) r.innerHTML = o;
    else {
      for (Ia = Ia || document.createElement("div"), Ia.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = Ia.firstChild; r.firstChild;) r.removeChild(r.firstChild);
      for (; o.firstChild;) r.appendChild(o.firstChild)
    }
  });

  function di(r, o) {
    if (o) {
      var a = r.firstChild;
      if (a && a === r.lastChild && a.nodeType === 3) {
        a.nodeValue = o;
        return
      }
    }
    r.textContent = o
  }
  var fi = {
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
    },
    sS = ["Webkit", "ms", "Moz", "O"];
  Object.keys(fi).forEach(function(r) {
    sS.forEach(function(o) {
      o = o + r.charAt(0).toUpperCase() + r.substring(1), fi[o] = fi[r]
    })
  });

  function Rp(r, o, a) {
    return o == null || typeof o == "boolean" || o === "" ? "" : a || typeof o != "number" || o === 0 || fi.hasOwnProperty(r) && fi[r] ? ("" + o).trim() : o + "px"
  }

  function Tp(r, o) {
    r = r.style;
    for (var a in o)
      if (o.hasOwnProperty(a)) {
        var d = a.indexOf("--") === 0,
          p = Rp(a, o[a], d);
        a === "float" && (a = "cssFloat"), d ? r.setProperty(a, p) : r[a] = p
      }
  }
  var oS = W({
    menuitem: !0
  }, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
  });

  function gu(r, o) {
    if (o) {
      if (oS[r] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(n(137, r));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(n(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(n(61))
      }
      if (o.style != null && typeof o.style != "object") throw Error(n(62))
    }
  }

  function yu(r, o) {
    if (r.indexOf("-") === -1) return typeof o.is == "string";
    switch (r) {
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
        return !0
    }
  }
  var vu = null;

  function xu(r) {
    return r = r.target || r.srcElement || window, r.correspondingUseElement && (r = r.correspondingUseElement), r.nodeType === 3 ? r.parentNode : r
  }
  var wu = null,
    Js = null,
    Zs = null;

  function Op(r) {
    if (r = Mi(r)) {
      if (typeof wu != "function") throw Error(n(280));
      var o = r.stateNode;
      o && (o = ol(o), wu(r.stateNode, r.type, o))
    }
  }

  function Ap(r) {
    Js ? Zs ? Zs.push(r) : Zs = [r] : Js = r
  }

  function Mp() {
    if (Js) {
      var r = Js,
        o = Zs;
      if (Zs = Js = null, Op(r), o)
        for (r = 0; r < o.length; r++) Op(o[r])
    }
  }

  function Lp(r, o) {
    return r(o)
  }

  function Ip() {}
  var bu = !1;

  function Dp(r, o, a) {
    if (bu) return r(o, a);
    bu = !0;
    try {
      return Lp(r, o, a)
    } finally {
      bu = !1, (Js !== null || Zs !== null) && (Ip(), Mp())
    }
  }

  function hi(r, o) {
    var a = r.stateNode;
    if (a === null) return null;
    var d = ol(a);
    if (d === null) return null;
    a = d[o];
    e: switch (o) {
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
        (d = !d.disabled) || (r = r.type, d = !(r === "button" || r === "input" || r === "select" || r === "textarea")), r = !d;
        break e;
      default:
        r = !1
    }
    if (r) return null;
    if (a && typeof a != "function") throw Error(n(231, o, typeof a));
    return a
  }
  var Su = !1;
  if (f) try {
    var pi = {};
    Object.defineProperty(pi, "passive", {
      get: function() {
        Su = !0
      }
    }), window.addEventListener("test", pi, pi), window.removeEventListener("test", pi, pi)
  } catch {
    Su = !1
  }

  function iS(r, o, a, d, p, y, N, R, O) {
    var z = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(a, z)
    } catch (Y) {
      this.onError(Y)
    }
  }
  var mi = !1,
    Da = null,
    Fa = !1,
    _u = null,
    aS = {
      onError: function(r) {
        mi = !0, Da = r
      }
    };

  function lS(r, o, a, d, p, y, N, R, O) {
    mi = !1, Da = null, iS.apply(aS, arguments)
  }

  function cS(r, o, a, d, p, y, N, R, O) {
    if (lS.apply(this, arguments), mi) {
      if (mi) {
        var z = Da;
        mi = !1, Da = null
      } else throw Error(n(198));
      Fa || (Fa = !0, _u = z)
    }
  }

  function cs(r) {
    var o = r,
      a = r;
    if (r.alternate)
      for (; o.return;) o = o.return;
    else {
      r = o;
      do o = r, (o.flags & 4098) !== 0 && (a = o.return), r = o.return; while (r)
    }
    return o.tag === 3 ? a : null
  }

  function Fp(r) {
    if (r.tag === 13) {
      var o = r.memoizedState;
      if (o === null && (r = r.alternate, r !== null && (o = r.memoizedState)), o !== null) return o.dehydrated
    }
    return null
  }

  function Bp(r) {
    if (cs(r) !== r) throw Error(n(188))
  }

  function uS(r) {
    var o = r.alternate;
    if (!o) {
      if (o = cs(r), o === null) throw Error(n(188));
      return o !== r ? null : r
    }
    for (var a = r, d = o;;) {
      var p = a.return;
      if (p === null) break;
      var y = p.alternate;
      if (y === null) {
        if (d = p.return, d !== null) {
          a = d;
          continue
        }
        break
      }
      if (p.child === y.child) {
        for (y = p.child; y;) {
          if (y === a) return Bp(p), r;
          if (y === d) return Bp(p), o;
          y = y.sibling
        }
        throw Error(n(188))
      }
      if (a.return !== d.return) a = p, d = y;
      else {
        for (var N = !1, R = p.child; R;) {
          if (R === a) {
            N = !0, a = p, d = y;
            break
          }
          if (R === d) {
            N = !0, d = p, a = y;
            break
          }
          R = R.sibling
        }
        if (!N) {
          for (R = y.child; R;) {
            if (R === a) {
              N = !0, a = y, d = p;
              break
            }
            if (R === d) {
              N = !0, d = y, a = p;
              break
            }
            R = R.sibling
          }
          if (!N) throw Error(n(189))
        }
      }
      if (a.alternate !== d) throw Error(n(190))
    }
    if (a.tag !== 3) throw Error(n(188));
    return a.stateNode.current === a ? r : o
  }

  function $p(r) {
    return r = uS(r), r !== null ? Up(r) : null
  }

  function Up(r) {
    if (r.tag === 5 || r.tag === 6) return r;
    for (r = r.child; r !== null;) {
      var o = Up(r);
      if (o !== null) return o;
      r = r.sibling
    }
    return null
  }
  var zp = t.unstable_scheduleCallback,
    qp = t.unstable_cancelCallback,
    dS = t.unstable_shouldYield,
    fS = t.unstable_requestPaint,
    lt = t.unstable_now,
    hS = t.unstable_getCurrentPriorityLevel,
    Nu = t.unstable_ImmediatePriority,
    Vp = t.unstable_UserBlockingPriority,
    Ba = t.unstable_NormalPriority,
    pS = t.unstable_LowPriority,
    Wp = t.unstable_IdlePriority,
    $a = null,
    Ln = null;

  function mS(r) {
    if (Ln && typeof Ln.onCommitFiberRoot == "function") try {
      Ln.onCommitFiberRoot($a, r, void 0, (r.current.flags & 128) === 128)
    } catch {}
  }
  var vn = Math.clz32 ? Math.clz32 : vS,
    gS = Math.log,
    yS = Math.LN2;

  function vS(r) {
    return r >>>= 0, r === 0 ? 32 : 31 - (gS(r) / yS | 0) | 0
  }
  var Ua = 64,
    za = 4194304;

  function gi(r) {
    switch (r & -r) {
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
        return r & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return r & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return r
    }
  }

  function qa(r, o) {
    var a = r.pendingLanes;
    if (a === 0) return 0;
    var d = 0,
      p = r.suspendedLanes,
      y = r.pingedLanes,
      N = a & 268435455;
    if (N !== 0) {
      var R = N & ~p;
      R !== 0 ? d = gi(R) : (y &= N, y !== 0 && (d = gi(y)))
    } else N = a & ~p, N !== 0 ? d = gi(N) : y !== 0 && (d = gi(y));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & p) === 0 && (p = d & -d, y = o & -o, p >= y || p === 16 && (y & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= a & 16), o = r.entangledLanes, o !== 0)
      for (r = r.entanglements, o &= d; 0 < o;) a = 31 - vn(o), p = 1 << a, d |= r[a], o &= ~p;
    return d
  }

  function xS(r, o) {
    switch (r) {
      case 1:
      case 2:
      case 4:
        return o + 250;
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
        return o + 5e3;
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
        return -1
    }
  }

  function wS(r, o) {
    for (var a = r.suspendedLanes, d = r.pingedLanes, p = r.expirationTimes, y = r.pendingLanes; 0 < y;) {
      var N = 31 - vn(y),
        R = 1 << N,
        O = p[N];
      O === -1 ? ((R & a) === 0 || (R & d) !== 0) && (p[N] = xS(R, o)) : O <= o && (r.expiredLanes |= R), y &= ~R
    }
  }

  function Cu(r) {
    return r = r.pendingLanes & -1073741825, r !== 0 ? r : r & 1073741824 ? 1073741824 : 0
  }

  function Hp() {
    var r = Ua;
    return Ua <<= 1, (Ua & 4194240) === 0 && (Ua = 64), r
  }

  function ku(r) {
    for (var o = [], a = 0; 31 > a; a++) o.push(r);
    return o
  }

  function yi(r, o, a) {
    r.pendingLanes |= o, o !== 536870912 && (r.suspendedLanes = 0, r.pingedLanes = 0), r = r.eventTimes, o = 31 - vn(o), r[o] = a
  }

  function bS(r, o) {
    var a = r.pendingLanes & ~o;
    r.pendingLanes = o, r.suspendedLanes = 0, r.pingedLanes = 0, r.expiredLanes &= o, r.mutableReadLanes &= o, r.entangledLanes &= o, o = r.entanglements;
    var d = r.eventTimes;
    for (r = r.expirationTimes; 0 < a;) {
      var p = 31 - vn(a),
        y = 1 << p;
      o[p] = 0, d[p] = -1, r[p] = -1, a &= ~y
    }
  }

  function ju(r, o) {
    var a = r.entangledLanes |= o;
    for (r = r.entanglements; a;) {
      var d = 31 - vn(a),
        p = 1 << d;
      p & o | r[d] & o && (r[d] |= o), a &= ~p
    }
  }
  var He = 0;

  function Kp(r) {
    return r &= -r, 1 < r ? 4 < r ? (r & 268435455) !== 0 ? 16 : 536870912 : 4 : 1
  }
  var Qp, Eu, Yp, Gp, Xp, Pu = !1,
    Va = [],
    xr = null,
    wr = null,
    br = null,
    vi = new Map,
    xi = new Map,
    Sr = [],
    SS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

  function Jp(r, o) {
    switch (r) {
      case "focusin":
      case "focusout":
        xr = null;
        break;
      case "dragenter":
      case "dragleave":
        wr = null;
        break;
      case "mouseover":
      case "mouseout":
        br = null;
        break;
      case "pointerover":
      case "pointerout":
        vi.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xi.delete(o.pointerId)
    }
  }

  function wi(r, o, a, d, p, y) {
    return r === null || r.nativeEvent !== y ? (r = {
      blockedOn: o,
      domEventName: a,
      eventSystemFlags: d,
      nativeEvent: y,
      targetContainers: [p]
    }, o !== null && (o = Mi(o), o !== null && Eu(o)), r) : (r.eventSystemFlags |= d, o = r.targetContainers, p !== null && o.indexOf(p) === -1 && o.push(p), r)
  }

  function _S(r, o, a, d, p) {
    switch (o) {
      case "focusin":
        return xr = wi(xr, r, o, a, d, p), !0;
      case "dragenter":
        return wr = wi(wr, r, o, a, d, p), !0;
      case "mouseover":
        return br = wi(br, r, o, a, d, p), !0;
      case "pointerover":
        var y = p.pointerId;
        return vi.set(y, wi(vi.get(y) || null, r, o, a, d, p)), !0;
      case "gotpointercapture":
        return y = p.pointerId, xi.set(y, wi(xi.get(y) || null, r, o, a, d, p)), !0
    }
    return !1
  }

  function Zp(r) {
    var o = us(r.target);
    if (o !== null) {
      var a = cs(o);
      if (a !== null) {
        if (o = a.tag, o === 13) {
          if (o = Fp(a), o !== null) {
            r.blockedOn = o, Xp(r.priority, function() {
              Yp(a)
            });
            return
          }
        } else if (o === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          r.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return
        }
      }
    }
    r.blockedOn = null
  }

  function Wa(r) {
    if (r.blockedOn !== null) return !1;
    for (var o = r.targetContainers; 0 < o.length;) {
      var a = Tu(r.domEventName, r.eventSystemFlags, o[0], r.nativeEvent);
      if (a === null) {
        a = r.nativeEvent;
        var d = new a.constructor(a.type, a);
        vu = d, a.target.dispatchEvent(d), vu = null
      } else return o = Mi(a), o !== null && Eu(o), r.blockedOn = a, !1;
      o.shift()
    }
    return !0
  }

  function em(r, o, a) {
    Wa(r) && a.delete(o)
  }

  function NS() {
    Pu = !1, xr !== null && Wa(xr) && (xr = null), wr !== null && Wa(wr) && (wr = null), br !== null && Wa(br) && (br = null), vi.forEach(em), xi.forEach(em)
  }

  function bi(r, o) {
    r.blockedOn === o && (r.blockedOn = null, Pu || (Pu = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, NS)))
  }

  function Si(r) {
    function o(p) {
      return bi(p, r)
    }
    if (0 < Va.length) {
      bi(Va[0], r);
      for (var a = 1; a < Va.length; a++) {
        var d = Va[a];
        d.blockedOn === r && (d.blockedOn = null)
      }
    }
    for (xr !== null && bi(xr, r), wr !== null && bi(wr, r), br !== null && bi(br, r), vi.forEach(o), xi.forEach(o), a = 0; a < Sr.length; a++) d = Sr[a], d.blockedOn === r && (d.blockedOn = null);
    for (; 0 < Sr.length && (a = Sr[0], a.blockedOn === null);) Zp(a), a.blockedOn === null && Sr.shift()
  }
  var eo = j.ReactCurrentBatchConfig,
    Ha = !0;

  function CS(r, o, a, d) {
    var p = He,
      y = eo.transition;
    eo.transition = null;
    try {
      He = 1, Ru(r, o, a, d)
    } finally {
      He = p, eo.transition = y
    }
  }

  function kS(r, o, a, d) {
    var p = He,
      y = eo.transition;
    eo.transition = null;
    try {
      He = 4, Ru(r, o, a, d)
    } finally {
      He = p, eo.transition = y
    }
  }

  function Ru(r, o, a, d) {
    if (Ha) {
      var p = Tu(r, o, a, d);
      if (p === null) Qu(r, o, d, Ka, a), Jp(r, d);
      else if (_S(p, r, o, a, d)) d.stopPropagation();
      else if (Jp(r, d), o & 4 && -1 < SS.indexOf(r)) {
        for (; p !== null;) {
          var y = Mi(p);
          if (y !== null && Qp(y), y = Tu(r, o, a, d), y === null && Qu(r, o, d, Ka, a), y === p) break;
          p = y
        }
        p !== null && d.stopPropagation()
      } else Qu(r, o, d, null, a)
    }
  }
  var Ka = null;

  function Tu(r, o, a, d) {
    if (Ka = null, r = xu(d), r = us(r), r !== null)
      if (o = cs(r), o === null) r = null;
      else if (a = o.tag, a === 13) {
      if (r = Fp(o), r !== null) return r;
      r = null
    } else if (a === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      r = null
    } else o !== r && (r = null);
    return Ka = r, null
  }

  function tm(r) {
    switch (r) {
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
        switch (hS()) {
          case Nu:
            return 1;
          case Vp:
            return 4;
          case Ba:
          case pS:
            return 16;
          case Wp:
            return 536870912;
          default:
            return 16
        }
      default:
        return 16
    }
  }
  var _r = null,
    Ou = null,
    Qa = null;

  function nm() {
    if (Qa) return Qa;
    var r, o = Ou,
      a = o.length,
      d, p = "value" in _r ? _r.value : _r.textContent,
      y = p.length;
    for (r = 0; r < a && o[r] === p[r]; r++);
    var N = a - r;
    for (d = 1; d <= N && o[a - d] === p[y - d]; d++);
    return Qa = p.slice(r, 1 < d ? 1 - d : void 0)
  }

  function Ya(r) {
    var o = r.keyCode;
    return "charCode" in r ? (r = r.charCode, r === 0 && o === 13 && (r = 13)) : r = o, r === 10 && (r = 13), 32 <= r || r === 13 ? r : 0
  }

  function Ga() {
    return !0
  }

  function rm() {
    return !1
  }

  function Yt(r) {
    function o(a, d, p, y, N) {
      this._reactName = a, this._targetInst = p, this.type = d, this.nativeEvent = y, this.target = N, this.currentTarget = null;
      for (var R in r) r.hasOwnProperty(R) && (a = r[R], this[R] = a ? a(y) : y[R]);
      return this.isDefaultPrevented = (y.defaultPrevented != null ? y.defaultPrevented : y.returnValue === !1) ? Ga : rm, this.isPropagationStopped = rm, this
    }
    return W(o.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ga)
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ga)
      },
      persist: function() {},
      isPersistent: Ga
    }), o
  }
  var to = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(r) {
        return r.timeStamp || Date.now()
      },
      defaultPrevented: 0,
      isTrusted: 0
    },
    Au = Yt(to),
    _i = W({}, to, {
      view: 0,
      detail: 0
    }),
    jS = Yt(_i),
    Mu, Lu, Ni, Xa = W({}, _i, {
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
      getModifierState: Du,
      button: 0,
      buttons: 0,
      relatedTarget: function(r) {
        return r.relatedTarget === void 0 ? r.fromElement === r.srcElement ? r.toElement : r.fromElement : r.relatedTarget
      },
      movementX: function(r) {
        return "movementX" in r ? r.movementX : (r !== Ni && (Ni && r.type === "mousemove" ? (Mu = r.screenX - Ni.screenX, Lu = r.screenY - Ni.screenY) : Lu = Mu = 0, Ni = r), Mu)
      },
      movementY: function(r) {
        return "movementY" in r ? r.movementY : Lu
      }
    }),
    sm = Yt(Xa),
    ES = W({}, Xa, {
      dataTransfer: 0
    }),
    PS = Yt(ES),
    RS = W({}, _i, {
      relatedTarget: 0
    }),
    Iu = Yt(RS),
    TS = W({}, to, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }),
    OS = Yt(TS),
    AS = W({}, to, {
      clipboardData: function(r) {
        return "clipboardData" in r ? r.clipboardData : window.clipboardData
      }
    }),
    MS = Yt(AS),
    LS = W({}, to, {
      data: 0
    }),
    om = Yt(LS),
    IS = {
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
    },
    DS = {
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
    },
    FS = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };

  function BS(r) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(r) : (r = FS[r]) ? !!o[r] : !1
  }

  function Du() {
    return BS
  }
  var $S = W({}, _i, {
      key: function(r) {
        if (r.key) {
          var o = IS[r.key] || r.key;
          if (o !== "Unidentified") return o
        }
        return r.type === "keypress" ? (r = Ya(r), r === 13 ? "Enter" : String.fromCharCode(r)) : r.type === "keydown" || r.type === "keyup" ? DS[r.keyCode] || "Unidentified" : ""
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Du,
      charCode: function(r) {
        return r.type === "keypress" ? Ya(r) : 0
      },
      keyCode: function(r) {
        return r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0
      },
      which: function(r) {
        return r.type === "keypress" ? Ya(r) : r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0
      }
    }),
    US = Yt($S),
    zS = W({}, Xa, {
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
    }),
    im = Yt(zS),
    qS = W({}, _i, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Du
    }),
    VS = Yt(qS),
    WS = W({}, to, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }),
    HS = Yt(WS),
    KS = W({}, Xa, {
      deltaX: function(r) {
        return "deltaX" in r ? r.deltaX : "wheelDeltaX" in r ? -r.wheelDeltaX : 0
      },
      deltaY: function(r) {
        return "deltaY" in r ? r.deltaY : "wheelDeltaY" in r ? -r.wheelDeltaY : "wheelDelta" in r ? -r.wheelDelta : 0
      },
      deltaZ: 0,
      deltaMode: 0
    }),
    QS = Yt(KS),
    YS = [9, 13, 27, 32],
    Fu = f && "CompositionEvent" in window,
    Ci = null;
  f && "documentMode" in document && (Ci = document.documentMode);
  var GS = f && "TextEvent" in window && !Ci,
    am = f && (!Fu || Ci && 8 < Ci && 11 >= Ci),
    lm = " ",
    cm = !1;

  function um(r, o) {
    switch (r) {
      case "keyup":
        return YS.indexOf(o.keyCode) !== -1;
      case "keydown":
        return o.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1
    }
  }

  function dm(r) {
    return r = r.detail, typeof r == "object" && "data" in r ? r.data : null
  }
  var no = !1;

  function XS(r, o) {
    switch (r) {
      case "compositionend":
        return dm(o);
      case "keypress":
        return o.which !== 32 ? null : (cm = !0, lm);
      case "textInput":
        return r = o.data, r === lm && cm ? null : r;
      default:
        return null
    }
  }

  function JS(r, o) {
    if (no) return r === "compositionend" || !Fu && um(r, o) ? (r = nm(), Qa = Ou = _r = null, no = !1, r) : null;
    switch (r) {
      case "paste":
        return null;
      case "keypress":
        if (!(o.ctrlKey || o.altKey || o.metaKey) || o.ctrlKey && o.altKey) {
          if (o.char && 1 < o.char.length) return o.char;
          if (o.which) return String.fromCharCode(o.which)
        }
        return null;
      case "compositionend":
        return am && o.locale !== "ko" ? null : o.data;
      default:
        return null
    }
  }
  var ZS = {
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

  function fm(r) {
    var o = r && r.nodeName && r.nodeName.toLowerCase();
    return o === "input" ? !!ZS[r.type] : o === "textarea"
  }

  function hm(r, o, a, d) {
    Ap(d), o = nl(o, "onChange"), 0 < o.length && (a = new Au("onChange", "change", null, a, d), r.push({
      event: a,
      listeners: o
    }))
  }
  var ki = null,
    ji = null;

  function e_(r) {
    Tm(r, 0)
  }

  function Ja(r) {
    var o = ao(r);
    if (Ie(o)) return r
  }

  function t_(r, o) {
    if (r === "change") return o
  }
  var pm = !1;
  if (f) {
    var Bu;
    if (f) {
      var $u = "oninput" in document;
      if (!$u) {
        var mm = document.createElement("div");
        mm.setAttribute("oninput", "return;"), $u = typeof mm.oninput == "function"
      }
      Bu = $u
    } else Bu = !1;
    pm = Bu && (!document.documentMode || 9 < document.documentMode)
  }

  function gm() {
    ki && (ki.detachEvent("onpropertychange", ym), ji = ki = null)
  }

  function ym(r) {
    if (r.propertyName === "value" && Ja(ji)) {
      var o = [];
      hm(o, ji, r, xu(r)), Dp(e_, o)
    }
  }

  function n_(r, o, a) {
    r === "focusin" ? (gm(), ki = o, ji = a, ki.attachEvent("onpropertychange", ym)) : r === "focusout" && gm()
  }

  function r_(r) {
    if (r === "selectionchange" || r === "keyup" || r === "keydown") return Ja(ji)
  }

  function s_(r, o) {
    if (r === "click") return Ja(o)
  }

  function o_(r, o) {
    if (r === "input" || r === "change") return Ja(o)
  }

  function i_(r, o) {
    return r === o && (r !== 0 || 1 / r === 1 / o) || r !== r && o !== o
  }
  var xn = typeof Object.is == "function" ? Object.is : i_;

  function Ei(r, o) {
    if (xn(r, o)) return !0;
    if (typeof r != "object" || r === null || typeof o != "object" || o === null) return !1;
    var a = Object.keys(r),
      d = Object.keys(o);
    if (a.length !== d.length) return !1;
    for (d = 0; d < a.length; d++) {
      var p = a[d];
      if (!h.call(o, p) || !xn(r[p], o[p])) return !1
    }
    return !0
  }

  function vm(r) {
    for (; r && r.firstChild;) r = r.firstChild;
    return r
  }

  function xm(r, o) {
    var a = vm(r);
    r = 0;
    for (var d; a;) {
      if (a.nodeType === 3) {
        if (d = r + a.textContent.length, r <= o && d >= o) return {
          node: a,
          offset: o - r
        };
        r = d
      }
      e: {
        for (; a;) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e
          }
          a = a.parentNode
        }
        a = void 0
      }
      a = vm(a)
    }
  }

  function wm(r, o) {
    return r && o ? r === o ? !0 : r && r.nodeType === 3 ? !1 : o && o.nodeType === 3 ? wm(r, o.parentNode) : "contains" in r ? r.contains(o) : r.compareDocumentPosition ? !!(r.compareDocumentPosition(o) & 16) : !1 : !1
  }

  function bm() {
    for (var r = window, o = ot(); o instanceof r.HTMLIFrameElement;) {
      try {
        var a = typeof o.contentWindow.location.href == "string"
      } catch {
        a = !1
      }
      if (a) r = o.contentWindow;
      else break;
      o = ot(r.document)
    }
    return o
  }

  function Uu(r) {
    var o = r && r.nodeName && r.nodeName.toLowerCase();
    return o && (o === "input" && (r.type === "text" || r.type === "search" || r.type === "tel" || r.type === "url" || r.type === "password") || o === "textarea" || r.contentEditable === "true")
  }

  function a_(r) {
    var o = bm(),
      a = r.focusedElem,
      d = r.selectionRange;
    if (o !== a && a && a.ownerDocument && wm(a.ownerDocument.documentElement, a)) {
      if (d !== null && Uu(a)) {
        if (o = d.start, r = d.end, r === void 0 && (r = o), "selectionStart" in a) a.selectionStart = o, a.selectionEnd = Math.min(r, a.value.length);
        else if (r = (o = a.ownerDocument || document) && o.defaultView || window, r.getSelection) {
          r = r.getSelection();
          var p = a.textContent.length,
            y = Math.min(d.start, p);
          d = d.end === void 0 ? y : Math.min(d.end, p), !r.extend && y > d && (p = d, d = y, y = p), p = xm(a, y);
          var N = xm(a, d);
          p && N && (r.rangeCount !== 1 || r.anchorNode !== p.node || r.anchorOffset !== p.offset || r.focusNode !== N.node || r.focusOffset !== N.offset) && (o = o.createRange(), o.setStart(p.node, p.offset), r.removeAllRanges(), y > d ? (r.addRange(o), r.extend(N.node, N.offset)) : (o.setEnd(N.node, N.offset), r.addRange(o)))
        }
      }
      for (o = [], r = a; r = r.parentNode;) r.nodeType === 1 && o.push({
        element: r,
        left: r.scrollLeft,
        top: r.scrollTop
      });
      for (typeof a.focus == "function" && a.focus(), a = 0; a < o.length; a++) r = o[a], r.element.scrollLeft = r.left, r.element.scrollTop = r.top
    }
  }
  var l_ = f && "documentMode" in document && 11 >= document.documentMode,
    ro = null,
    zu = null,
    Pi = null,
    qu = !1;

  function Sm(r, o, a) {
    var d = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    qu || ro == null || ro !== ot(d) || (d = ro, "selectionStart" in d && Uu(d) ? d = {
      start: d.selectionStart,
      end: d.selectionEnd
    } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = {
      anchorNode: d.anchorNode,
      anchorOffset: d.anchorOffset,
      focusNode: d.focusNode,
      focusOffset: d.focusOffset
    }), Pi && Ei(Pi, d) || (Pi = d, d = nl(zu, "onSelect"), 0 < d.length && (o = new Au("onSelect", "select", null, o, a), r.push({
      event: o,
      listeners: d
    }), o.target = ro)))
  }

  function Za(r, o) {
    var a = {};
    return a[r.toLowerCase()] = o.toLowerCase(), a["Webkit" + r] = "webkit" + o, a["Moz" + r] = "moz" + o, a
  }
  var so = {
      animationend: Za("Animation", "AnimationEnd"),
      animationiteration: Za("Animation", "AnimationIteration"),
      animationstart: Za("Animation", "AnimationStart"),
      transitionend: Za("Transition", "TransitionEnd")
    },
    Vu = {},
    _m = {};
  f && (_m = document.createElement("div").style, "AnimationEvent" in window || (delete so.animationend.animation, delete so.animationiteration.animation, delete so.animationstart.animation), "TransitionEvent" in window || delete so.transitionend.transition);

  function el(r) {
    if (Vu[r]) return Vu[r];
    if (!so[r]) return r;
    var o = so[r],
      a;
    for (a in o)
      if (o.hasOwnProperty(a) && a in _m) return Vu[r] = o[a];
    return r
  }
  var Nm = el("animationend"),
    Cm = el("animationiteration"),
    km = el("animationstart"),
    jm = el("transitionend"),
    Em = new Map,
    Pm = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

  function Nr(r, o) {
    Em.set(r, o), c(o, [r])
  }
  for (var Wu = 0; Wu < Pm.length; Wu++) {
    var Hu = Pm[Wu],
      c_ = Hu.toLowerCase(),
      u_ = Hu[0].toUpperCase() + Hu.slice(1);
    Nr(c_, "on" + u_)
  }
  Nr(Nm, "onAnimationEnd"), Nr(Cm, "onAnimationIteration"), Nr(km, "onAnimationStart"), Nr("dblclick", "onDoubleClick"), Nr("focusin", "onFocus"), Nr("focusout", "onBlur"), Nr(jm, "onTransitionEnd"), u("onMouseEnter", ["mouseout", "mouseover"]), u("onMouseLeave", ["mouseout", "mouseover"]), u("onPointerEnter", ["pointerout", "pointerover"]), u("onPointerLeave", ["pointerout", "pointerover"]), c("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), c("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), c("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), c("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), c("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), c("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ri = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    d_ = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ri));

  function Rm(r, o, a) {
    var d = r.type || "unknown-event";
    r.currentTarget = a, cS(d, o, void 0, r), r.currentTarget = null
  }

  function Tm(r, o) {
    o = (o & 4) !== 0;
    for (var a = 0; a < r.length; a++) {
      var d = r[a],
        p = d.event;
      d = d.listeners;
      e: {
        var y = void 0;
        if (o)
          for (var N = d.length - 1; 0 <= N; N--) {
            var R = d[N],
              O = R.instance,
              z = R.currentTarget;
            if (R = R.listener, O !== y && p.isPropagationStopped()) break e;
            Rm(p, R, z), y = O
          } else
            for (N = 0; N < d.length; N++) {
              if (R = d[N], O = R.instance, z = R.currentTarget, R = R.listener, O !== y && p.isPropagationStopped()) break e;
              Rm(p, R, z), y = O
            }
      }
    }
    if (Fa) throw r = _u, Fa = !1, _u = null, r
  }

  function Je(r, o) {
    var a = o[ed];
    a === void 0 && (a = o[ed] = new Set);
    var d = r + "__bubble";
    a.has(d) || (Om(o, r, 2, !1), a.add(d))
  }

  function Ku(r, o, a) {
    var d = 0;
    o && (d |= 4), Om(a, r, d, o)
  }
  var tl = "_reactListening" + Math.random().toString(36).slice(2);

  function Ti(r) {
    if (!r[tl]) {
      r[tl] = !0, s.forEach(function(a) {
        a !== "selectionchange" && (d_.has(a) || Ku(a, !1, r), Ku(a, !0, r))
      });
      var o = r.nodeType === 9 ? r : r.ownerDocument;
      o === null || o[tl] || (o[tl] = !0, Ku("selectionchange", !1, o))
    }
  }

  function Om(r, o, a, d) {
    switch (tm(o)) {
      case 1:
        var p = CS;
        break;
      case 4:
        p = kS;
        break;
      default:
        p = Ru
    }
    a = p.bind(null, o, a, r), p = void 0, !Su || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (p = !0), d ? p !== void 0 ? r.addEventListener(o, a, {
      capture: !0,
      passive: p
    }) : r.addEventListener(o, a, !0) : p !== void 0 ? r.addEventListener(o, a, {
      passive: p
    }) : r.addEventListener(o, a, !1)
  }

  function Qu(r, o, a, d, p) {
    var y = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null) e: for (;;) {
      if (d === null) return;
      var N = d.tag;
      if (N === 3 || N === 4) {
        var R = d.stateNode.containerInfo;
        if (R === p || R.nodeType === 8 && R.parentNode === p) break;
        if (N === 4)
          for (N = d.return; N !== null;) {
            var O = N.tag;
            if ((O === 3 || O === 4) && (O = N.stateNode.containerInfo, O === p || O.nodeType === 8 && O.parentNode === p)) return;
            N = N.return
          }
        for (; R !== null;) {
          if (N = us(R), N === null) return;
          if (O = N.tag, O === 5 || O === 6) {
            d = y = N;
            continue e
          }
          R = R.parentNode
        }
      }
      d = d.return
    }
    Dp(function() {
      var z = y,
        Y = xu(a),
        G = [];
      e: {
        var K = Em.get(r);
        if (K !== void 0) {
          var ie = Au,
            ue = r;
          switch (r) {
            case "keypress":
              if (Ya(a) === 0) break e;
            case "keydown":
            case "keyup":
              ie = US;
              break;
            case "focusin":
              ue = "focus", ie = Iu;
              break;
            case "focusout":
              ue = "blur", ie = Iu;
              break;
            case "beforeblur":
            case "afterblur":
              ie = Iu;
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
              ie = sm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ie = PS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ie = VS;
              break;
            case Nm:
            case Cm:
            case km:
              ie = OS;
              break;
            case jm:
              ie = HS;
              break;
            case "scroll":
              ie = jS;
              break;
            case "wheel":
              ie = QS;
              break;
            case "copy":
            case "cut":
            case "paste":
              ie = MS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ie = im
          }
          var he = (o & 4) !== 0,
            ct = !he && r === "scroll",
            $ = he ? K !== null ? K + "Capture" : null : K;
          he = [];
          for (var M = z, U; M !== null;) {
            U = M;
            var ee = U.stateNode;
            if (U.tag === 5 && ee !== null && (U = ee, $ !== null && (ee = hi(M, $), ee != null && he.push(Oi(M, ee, U)))), ct) break;
            M = M.return
          }
          0 < he.length && (K = new ie(K, ue, null, a, Y), G.push({
            event: K,
            listeners: he
          }))
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (K = r === "mouseover" || r === "pointerover", ie = r === "mouseout" || r === "pointerout", K && a !== vu && (ue = a.relatedTarget || a.fromElement) && (us(ue) || ue[Xn])) break e;
          if ((ie || K) && (K = Y.window === Y ? Y : (K = Y.ownerDocument) ? K.defaultView || K.parentWindow : window, ie ? (ue = a.relatedTarget || a.toElement, ie = z, ue = ue ? us(ue) : null, ue !== null && (ct = cs(ue), ue !== ct || ue.tag !== 5 && ue.tag !== 6) && (ue = null)) : (ie = null, ue = z), ie !== ue)) {
            if (he = sm, ee = "onMouseLeave", $ = "onMouseEnter", M = "mouse", (r === "pointerout" || r === "pointerover") && (he = im, ee = "onPointerLeave", $ = "onPointerEnter", M = "pointer"), ct = ie == null ? K : ao(ie), U = ue == null ? K : ao(ue), K = new he(ee, M + "leave", ie, a, Y), K.target = ct, K.relatedTarget = U, ee = null, us(Y) === z && (he = new he($, M + "enter", ue, a, Y), he.target = U, he.relatedTarget = ct, ee = he), ct = ee, ie && ue) t: {
              for (he = ie, $ = ue, M = 0, U = he; U; U = oo(U)) M++;
              for (U = 0, ee = $; ee; ee = oo(ee)) U++;
              for (; 0 < M - U;) he = oo(he),
              M--;
              for (; 0 < U - M;) $ = oo($),
              U--;
              for (; M--;) {
                if (he === $ || $ !== null && he === $.alternate) break t;
                he = oo(he), $ = oo($)
              }
              he = null
            }
            else he = null;
            ie !== null && Am(G, K, ie, he, !1), ue !== null && ct !== null && Am(G, ct, ue, he, !0)
          }
        }
        e: {
          if (K = z ? ao(z) : window, ie = K.nodeName && K.nodeName.toLowerCase(), ie === "select" || ie === "input" && K.type === "file") var me = t_;
          else if (fm(K))
            if (pm) me = o_;
            else {
              me = r_;
              var Ne = n_
            }
          else(ie = K.nodeName) && ie.toLowerCase() === "input" && (K.type === "checkbox" || K.type === "radio") && (me = s_);
          if (me && (me = me(r, z))) {
            hm(G, me, a, Y);
            break e
          }
          Ne && Ne(r, K, z),
          r === "focusout" && (Ne = K._wrapperState) && Ne.controlled && K.type === "number" && vr(K, "number", K.value)
        }
        switch (Ne = z ? ao(z) : window, r) {
          case "focusin":
            (fm(Ne) || Ne.contentEditable === "true") && (ro = Ne, zu = z, Pi = null);
            break;
          case "focusout":
            Pi = zu = ro = null;
            break;
          case "mousedown":
            qu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            qu = !1, Sm(G, a, Y);
            break;
          case "selectionchange":
            if (l_) break;
          case "keydown":
          case "keyup":
            Sm(G, a, Y)
        }
        var Ce;
        if (Fu) e: {
          switch (r) {
            case "compositionstart":
              var je = "onCompositionStart";
              break e;
            case "compositionend":
              je = "onCompositionEnd";
              break e;
            case "compositionupdate":
              je = "onCompositionUpdate";
              break e
          }
          je = void 0
        }
        else no ? um(r, a) && (je = "onCompositionEnd") : r === "keydown" && a.keyCode === 229 && (je = "onCompositionStart");je && (am && a.locale !== "ko" && (no || je !== "onCompositionStart" ? je === "onCompositionEnd" && no && (Ce = nm()) : (_r = Y, Ou = "value" in _r ? _r.value : _r.textContent, no = !0)), Ne = nl(z, je), 0 < Ne.length && (je = new om(je, r, null, a, Y), G.push({
          event: je,
          listeners: Ne
        }), Ce ? je.data = Ce : (Ce = dm(a), Ce !== null && (je.data = Ce)))),
        (Ce = GS ? XS(r, a) : JS(r, a)) && (z = nl(z, "onBeforeInput"), 0 < z.length && (Y = new om("onBeforeInput", "beforeinput", null, a, Y), G.push({
          event: Y,
          listeners: z
        }), Y.data = Ce))
      }
      Tm(G, o)
    })
  }

  function Oi(r, o, a) {
    return {
      instance: r,
      listener: o,
      currentTarget: a
    }
  }

  function nl(r, o) {
    for (var a = o + "Capture", d = []; r !== null;) {
      var p = r,
        y = p.stateNode;
      p.tag === 5 && y !== null && (p = y, y = hi(r, a), y != null && d.unshift(Oi(r, y, p)), y = hi(r, o), y != null && d.push(Oi(r, y, p))), r = r.return
    }
    return d
  }

  function oo(r) {
    if (r === null) return null;
    do r = r.return; while (r && r.tag !== 5);
    return r || null
  }

  function Am(r, o, a, d, p) {
    for (var y = o._reactName, N = []; a !== null && a !== d;) {
      var R = a,
        O = R.alternate,
        z = R.stateNode;
      if (O !== null && O === d) break;
      R.tag === 5 && z !== null && (R = z, p ? (O = hi(a, y), O != null && N.unshift(Oi(a, O, R))) : p || (O = hi(a, y), O != null && N.push(Oi(a, O, R)))), a = a.return
    }
    N.length !== 0 && r.push({
      event: o,
      listeners: N
    })
  }
  var f_ = /\r\n?/g,
    h_ = /\u0000|\uFFFD/g;

  function Mm(r) {
    return (typeof r == "string" ? r : "" + r).replace(f_, `
`).replace(h_, "")
  }

  function rl(r, o, a) {
    if (o = Mm(o), Mm(r) !== o && a) throw Error(n(425))
  }

  function sl() {}
  var Yu = null,
    Gu = null;

  function Xu(r, o) {
    return r === "textarea" || r === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null
  }
  var Ju = typeof setTimeout == "function" ? setTimeout : void 0,
    p_ = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Lm = typeof Promise == "function" ? Promise : void 0,
    m_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof Lm < "u" ? function(r) {
      return Lm.resolve(null).then(r).catch(g_)
    } : Ju;

  function g_(r) {
    setTimeout(function() {
      throw r
    })
  }

  function Zu(r, o) {
    var a = o,
      d = 0;
    do {
      var p = a.nextSibling;
      if (r.removeChild(a), p && p.nodeType === 8)
        if (a = p.data, a === "/$") {
          if (d === 0) {
            r.removeChild(p), Si(o);
            return
          }
          d--
        } else a !== "$" && a !== "$?" && a !== "$!" || d++;
      a = p
    } while (a);
    Si(o)
  }

  function Cr(r) {
    for (; r != null; r = r.nextSibling) {
      var o = r.nodeType;
      if (o === 1 || o === 3) break;
      if (o === 8) {
        if (o = r.data, o === "$" || o === "$!" || o === "$?") break;
        if (o === "/$") return null
      }
    }
    return r
  }

  function Im(r) {
    r = r.previousSibling;
    for (var o = 0; r;) {
      if (r.nodeType === 8) {
        var a = r.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (o === 0) return r;
          o--
        } else a === "/$" && o++
      }
      r = r.previousSibling
    }
    return null
  }
  var io = Math.random().toString(36).slice(2),
    In = "__reactFiber$" + io,
    Ai = "__reactProps$" + io,
    Xn = "__reactContainer$" + io,
    ed = "__reactEvents$" + io,
    y_ = "__reactListeners$" + io,
    v_ = "__reactHandles$" + io;

  function us(r) {
    var o = r[In];
    if (o) return o;
    for (var a = r.parentNode; a;) {
      if (o = a[Xn] || a[In]) {
        if (a = o.alternate, o.child !== null || a !== null && a.child !== null)
          for (r = Im(r); r !== null;) {
            if (a = r[In]) return a;
            r = Im(r)
          }
        return o
      }
      r = a, a = r.parentNode
    }
    return null
  }

  function Mi(r) {
    return r = r[In] || r[Xn], !r || r.tag !== 5 && r.tag !== 6 && r.tag !== 13 && r.tag !== 3 ? null : r
  }

  function ao(r) {
    if (r.tag === 5 || r.tag === 6) return r.stateNode;
    throw Error(n(33))
  }

  function ol(r) {
    return r[Ai] || null
  }
  var td = [],
    lo = -1;

  function kr(r) {
    return {
      current: r
    }
  }

  function Ze(r) {
    0 > lo || (r.current = td[lo], td[lo] = null, lo--)
  }

  function Xe(r, o) {
    lo++, td[lo] = r.current, r.current = o
  }
  var jr = {},
    Et = kr(jr),
    Bt = kr(!1),
    ds = jr;

  function co(r, o) {
    var a = r.type.contextTypes;
    if (!a) return jr;
    var d = r.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var p = {},
      y;
    for (y in a) p[y] = o[y];
    return d && (r = r.stateNode, r.__reactInternalMemoizedUnmaskedChildContext = o, r.__reactInternalMemoizedMaskedChildContext = p), p
  }

  function $t(r) {
    return r = r.childContextTypes, r != null
  }

  function il() {
    Ze(Bt), Ze(Et)
  }

  function Dm(r, o, a) {
    if (Et.current !== jr) throw Error(n(168));
    Xe(Et, o), Xe(Bt, a)
  }

  function Fm(r, o, a) {
    var d = r.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return a;
    d = d.getChildContext();
    for (var p in d)
      if (!(p in o)) throw Error(n(108, re(r) || "Unknown", p));
    return W({}, a, d)
  }

  function al(r) {
    return r = (r = r.stateNode) && r.__reactInternalMemoizedMergedChildContext || jr, ds = Et.current, Xe(Et, r), Xe(Bt, Bt.current), !0
  }

  function Bm(r, o, a) {
    var d = r.stateNode;
    if (!d) throw Error(n(169));
    a ? (r = Fm(r, o, ds), d.__reactInternalMemoizedMergedChildContext = r, Ze(Bt), Ze(Et), Xe(Et, r)) : Ze(Bt), Xe(Bt, a)
  }
  var Jn = null,
    ll = !1,
    nd = !1;

  function $m(r) {
    Jn === null ? Jn = [r] : Jn.push(r)
  }

  function x_(r) {
    ll = !0, $m(r)
  }

  function Er() {
    if (!nd && Jn !== null) {
      nd = !0;
      var r = 0,
        o = He;
      try {
        var a = Jn;
        for (He = 1; r < a.length; r++) {
          var d = a[r];
          do d = d(!0); while (d !== null)
        }
        Jn = null, ll = !1
      } catch (p) {
        throw Jn !== null && (Jn = Jn.slice(r + 1)), zp(Nu, Er), p
      } finally {
        He = o, nd = !1
      }
    }
    return null
  }
  var uo = [],
    fo = 0,
    cl = null,
    ul = 0,
    on = [],
    an = 0,
    fs = null,
    Zn = 1,
    er = "";

  function hs(r, o) {
    uo[fo++] = ul, uo[fo++] = cl, cl = r, ul = o
  }

  function Um(r, o, a) {
    on[an++] = Zn, on[an++] = er, on[an++] = fs, fs = r;
    var d = Zn;
    r = er;
    var p = 32 - vn(d) - 1;
    d &= ~(1 << p), a += 1;
    var y = 32 - vn(o) + p;
    if (30 < y) {
      var N = p - p % 5;
      y = (d & (1 << N) - 1).toString(32), d >>= N, p -= N, Zn = 1 << 32 - vn(o) + p | a << p | d, er = y + r
    } else Zn = 1 << y | a << p | d, er = r
  }

  function rd(r) {
    r.return !== null && (hs(r, 1), Um(r, 1, 0))
  }

  function sd(r) {
    for (; r === cl;) cl = uo[--fo], uo[fo] = null, ul = uo[--fo], uo[fo] = null;
    for (; r === fs;) fs = on[--an], on[an] = null, er = on[--an], on[an] = null, Zn = on[--an], on[an] = null
  }
  var Gt = null,
    Xt = null,
    et = !1,
    wn = null;

  function zm(r, o) {
    var a = dn(5, null, null, 0);
    a.elementType = "DELETED", a.stateNode = o, a.return = r, o = r.deletions, o === null ? (r.deletions = [a], r.flags |= 16) : o.push(a)
  }

  function qm(r, o) {
    switch (r.tag) {
      case 5:
        var a = r.type;
        return o = o.nodeType !== 1 || a.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (r.stateNode = o, Gt = r, Xt = Cr(o.firstChild), !0) : !1;
      case 6:
        return o = r.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (r.stateNode = o, Gt = r, Xt = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (a = fs !== null ? {
          id: Zn,
          overflow: er
        } : null, r.memoizedState = {
          dehydrated: o,
          treeContext: a,
          retryLane: 1073741824
        }, a = dn(18, null, null, 0), a.stateNode = o, a.return = r, r.child = a, Gt = r, Xt = null, !0) : !1;
      default:
        return !1
    }
  }

  function od(r) {
    return (r.mode & 1) !== 0 && (r.flags & 128) === 0
  }

  function id(r) {
    if (et) {
      var o = Xt;
      if (o) {
        var a = o;
        if (!qm(r, o)) {
          if (od(r)) throw Error(n(418));
          o = Cr(a.nextSibling);
          var d = Gt;
          o && qm(r, o) ? zm(d, a) : (r.flags = r.flags & -4097 | 2, et = !1, Gt = r)
        }
      } else {
        if (od(r)) throw Error(n(418));
        r.flags = r.flags & -4097 | 2, et = !1, Gt = r
      }
    }
  }

  function Vm(r) {
    for (r = r.return; r !== null && r.tag !== 5 && r.tag !== 3 && r.tag !== 13;) r = r.return;
    Gt = r
  }

  function dl(r) {
    if (r !== Gt) return !1;
    if (!et) return Vm(r), et = !0, !1;
    var o;
    if ((o = r.tag !== 3) && !(o = r.tag !== 5) && (o = r.type, o = o !== "head" && o !== "body" && !Xu(r.type, r.memoizedProps)), o && (o = Xt)) {
      if (od(r)) throw Wm(), Error(n(418));
      for (; o;) zm(r, o), o = Cr(o.nextSibling)
    }
    if (Vm(r), r.tag === 13) {
      if (r = r.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(n(317));
      e: {
        for (r = r.nextSibling, o = 0; r;) {
          if (r.nodeType === 8) {
            var a = r.data;
            if (a === "/$") {
              if (o === 0) {
                Xt = Cr(r.nextSibling);
                break e
              }
              o--
            } else a !== "$" && a !== "$!" && a !== "$?" || o++
          }
          r = r.nextSibling
        }
        Xt = null
      }
    } else Xt = Gt ? Cr(r.stateNode.nextSibling) : null;
    return !0
  }

  function Wm() {
    for (var r = Xt; r;) r = Cr(r.nextSibling)
  }

  function ho() {
    Xt = Gt = null, et = !1
  }

  function ad(r) {
    wn === null ? wn = [r] : wn.push(r)
  }
  var w_ = j.ReactCurrentBatchConfig;

  function Li(r, o, a) {
    if (r = a.ref, r !== null && typeof r != "function" && typeof r != "object") {
      if (a._owner) {
        if (a = a._owner, a) {
          if (a.tag !== 1) throw Error(n(309));
          var d = a.stateNode
        }
        if (!d) throw Error(n(147, r));
        var p = d,
          y = "" + r;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === y ? o.ref : (o = function(N) {
          var R = p.refs;
          N === null ? delete R[y] : R[y] = N
        }, o._stringRef = y, o)
      }
      if (typeof r != "string") throw Error(n(284));
      if (!a._owner) throw Error(n(290, r))
    }
    return r
  }

  function fl(r, o) {
    throw r = Object.prototype.toString.call(o), Error(n(31, r === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : r))
  }

  function Hm(r) {
    var o = r._init;
    return o(r._payload)
  }

  function Km(r) {
    function o($, M) {
      if (r) {
        var U = $.deletions;
        U === null ? ($.deletions = [M], $.flags |= 16) : U.push(M)
      }
    }

    function a($, M) {
      if (!r) return null;
      for (; M !== null;) o($, M), M = M.sibling;
      return null
    }

    function d($, M) {
      for ($ = new Map; M !== null;) M.key !== null ? $.set(M.key, M) : $.set(M.index, M), M = M.sibling;
      return $
    }

    function p($, M) {
      return $ = Ir($, M), $.index = 0, $.sibling = null, $
    }

    function y($, M, U) {
      return $.index = U, r ? (U = $.alternate, U !== null ? (U = U.index, U < M ? ($.flags |= 2, M) : U) : ($.flags |= 2, M)) : ($.flags |= 1048576, M)
    }

    function N($) {
      return r && $.alternate === null && ($.flags |= 2), $
    }

    function R($, M, U, ee) {
      return M === null || M.tag !== 6 ? (M = Jd(U, $.mode, ee), M.return = $, M) : (M = p(M, U), M.return = $, M)
    }

    function O($, M, U, ee) {
      var me = U.type;
      return me === A ? Y($, M, U.props.children, ee, U.key) : M !== null && (M.elementType === me || typeof me == "object" && me !== null && me.$$typeof === J && Hm(me) === M.type) ? (ee = p(M, U.props), ee.ref = Li($, M, U), ee.return = $, ee) : (ee = Il(U.type, U.key, U.props, null, $.mode, ee), ee.ref = Li($, M, U), ee.return = $, ee)
    }

    function z($, M, U, ee) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== U.containerInfo || M.stateNode.implementation !== U.implementation ? (M = Zd(U, $.mode, ee), M.return = $, M) : (M = p(M, U.children || []), M.return = $, M)
    }

    function Y($, M, U, ee, me) {
      return M === null || M.tag !== 7 ? (M = bs(U, $.mode, ee, me), M.return = $, M) : (M = p(M, U), M.return = $, M)
    }

    function G($, M, U) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = Jd("" + M, $.mode, U), M.return = $, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case I:
            return U = Il(M.type, M.key, M.props, null, $.mode, U), U.ref = Li($, null, M), U.return = $, U;
          case D:
            return M = Zd(M, $.mode, U), M.return = $, M;
          case J:
            var ee = M._init;
            return G($, ee(M._payload), U)
        }
        if (ui(M) || ne(M)) return M = bs(M, $.mode, U, null), M.return = $, M;
        fl($, M)
      }
      return null
    }

    function K($, M, U, ee) {
      var me = M !== null ? M.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number") return me !== null ? null : R($, M, "" + U, ee);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case I:
            return U.key === me ? O($, M, U, ee) : null;
          case D:
            return U.key === me ? z($, M, U, ee) : null;
          case J:
            return me = U._init, K($, M, me(U._payload), ee)
        }
        if (ui(U) || ne(U)) return me !== null ? null : Y($, M, U, ee, null);
        fl($, U)
      }
      return null
    }

    function ie($, M, U, ee, me) {
      if (typeof ee == "string" && ee !== "" || typeof ee == "number") return $ = $.get(U) || null, R(M, $, "" + ee, me);
      if (typeof ee == "object" && ee !== null) {
        switch (ee.$$typeof) {
          case I:
            return $ = $.get(ee.key === null ? U : ee.key) || null, O(M, $, ee, me);
          case D:
            return $ = $.get(ee.key === null ? U : ee.key) || null, z(M, $, ee, me);
          case J:
            var Ne = ee._init;
            return ie($, M, U, Ne(ee._payload), me)
        }
        if (ui(ee) || ne(ee)) return $ = $.get(U) || null, Y(M, $, ee, me, null);
        fl(M, ee)
      }
      return null
    }

    function ue($, M, U, ee) {
      for (var me = null, Ne = null, Ce = M, je = M = 0, _t = null; Ce !== null && je < U.length; je++) {
        Ce.index > je ? (_t = Ce, Ce = null) : _t = Ce.sibling;
        var qe = K($, Ce, U[je], ee);
        if (qe === null) {
          Ce === null && (Ce = _t);
          break
        }
        r && Ce && qe.alternate === null && o($, Ce), M = y(qe, M, je), Ne === null ? me = qe : Ne.sibling = qe, Ne = qe, Ce = _t
      }
      if (je === U.length) return a($, Ce), et && hs($, je), me;
      if (Ce === null) {
        for (; je < U.length; je++) Ce = G($, U[je], ee), Ce !== null && (M = y(Ce, M, je), Ne === null ? me = Ce : Ne.sibling = Ce, Ne = Ce);
        return et && hs($, je), me
      }
      for (Ce = d($, Ce); je < U.length; je++) _t = ie(Ce, $, je, U[je], ee), _t !== null && (r && _t.alternate !== null && Ce.delete(_t.key === null ? je : _t.key), M = y(_t, M, je), Ne === null ? me = _t : Ne.sibling = _t, Ne = _t);
      return r && Ce.forEach(function(Dr) {
        return o($, Dr)
      }), et && hs($, je), me
    }

    function he($, M, U, ee) {
      var me = ne(U);
      if (typeof me != "function") throw Error(n(150));
      if (U = me.call(U), U == null) throw Error(n(151));
      for (var Ne = me = null, Ce = M, je = M = 0, _t = null, qe = U.next(); Ce !== null && !qe.done; je++, qe = U.next()) {
        Ce.index > je ? (_t = Ce, Ce = null) : _t = Ce.sibling;
        var Dr = K($, Ce, qe.value, ee);
        if (Dr === null) {
          Ce === null && (Ce = _t);
          break
        }
        r && Ce && Dr.alternate === null && o($, Ce), M = y(Dr, M, je), Ne === null ? me = Dr : Ne.sibling = Dr, Ne = Dr, Ce = _t
      }
      if (qe.done) return a($, Ce), et && hs($, je), me;
      if (Ce === null) {
        for (; !qe.done; je++, qe = U.next()) qe = G($, qe.value, ee), qe !== null && (M = y(qe, M, je), Ne === null ? me = qe : Ne.sibling = qe, Ne = qe);
        return et && hs($, je), me
      }
      for (Ce = d($, Ce); !qe.done; je++, qe = U.next()) qe = ie(Ce, $, je, qe.value, ee), qe !== null && (r && qe.alternate !== null && Ce.delete(qe.key === null ? je : qe.key), M = y(qe, M, je), Ne === null ? me = qe : Ne.sibling = qe, Ne = qe);
      return r && Ce.forEach(function(Z_) {
        return o($, Z_)
      }), et && hs($, je), me
    }

    function ct($, M, U, ee) {
      if (typeof U == "object" && U !== null && U.type === A && U.key === null && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case I:
            e: {
              for (var me = U.key, Ne = M; Ne !== null;) {
                if (Ne.key === me) {
                  if (me = U.type, me === A) {
                    if (Ne.tag === 7) {
                      a($, Ne.sibling), M = p(Ne, U.props.children), M.return = $, $ = M;
                      break e
                    }
                  } else if (Ne.elementType === me || typeof me == "object" && me !== null && me.$$typeof === J && Hm(me) === Ne.type) {
                    a($, Ne.sibling), M = p(Ne, U.props), M.ref = Li($, Ne, U), M.return = $, $ = M;
                    break e
                  }
                  a($, Ne);
                  break
                } else o($, Ne);
                Ne = Ne.sibling
              }
              U.type === A ? (M = bs(U.props.children, $.mode, ee, U.key), M.return = $, $ = M) : (ee = Il(U.type, U.key, U.props, null, $.mode, ee), ee.ref = Li($, M, U), ee.return = $, $ = ee)
            }
            return N($);
          case D:
            e: {
              for (Ne = U.key; M !== null;) {
                if (M.key === Ne)
                  if (M.tag === 4 && M.stateNode.containerInfo === U.containerInfo && M.stateNode.implementation === U.implementation) {
                    a($, M.sibling), M = p(M, U.children || []), M.return = $, $ = M;
                    break e
                  } else {
                    a($, M);
                    break
                  }
                else o($, M);
                M = M.sibling
              }
              M = Zd(U, $.mode, ee),
              M.return = $,
              $ = M
            }
            return N($);
          case J:
            return Ne = U._init, ct($, M, Ne(U._payload), ee)
        }
        if (ui(U)) return ue($, M, U, ee);
        if (ne(U)) return he($, M, U, ee);
        fl($, U)
      }
      return typeof U == "string" && U !== "" || typeof U == "number" ? (U = "" + U, M !== null && M.tag === 6 ? (a($, M.sibling), M = p(M, U), M.return = $, $ = M) : (a($, M), M = Jd(U, $.mode, ee), M.return = $, $ = M), N($)) : a($, M)
    }
    return ct
  }
  var po = Km(!0),
    Qm = Km(!1),
    hl = kr(null),
    pl = null,
    mo = null,
    ld = null;

  function cd() {
    ld = mo = pl = null
  }

  function ud(r) {
    var o = hl.current;
    Ze(hl), r._currentValue = o
  }

  function dd(r, o, a) {
    for (; r !== null;) {
      var d = r.alternate;
      if ((r.childLanes & o) !== o ? (r.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), r === a) break;
      r = r.return
    }
  }

  function go(r, o) {
    pl = r, ld = mo = null, r = r.dependencies, r !== null && r.firstContext !== null && ((r.lanes & o) !== 0 && (Ut = !0), r.firstContext = null)
  }

  function ln(r) {
    var o = r._currentValue;
    if (ld !== r)
      if (r = {
          context: r,
          memoizedValue: o,
          next: null
        }, mo === null) {
        if (pl === null) throw Error(n(308));
        mo = r, pl.dependencies = {
          lanes: 0,
          firstContext: r
        }
      } else mo = mo.next = r;
    return o
  }
  var ps = null;

  function fd(r) {
    ps === null ? ps = [r] : ps.push(r)
  }

  function Ym(r, o, a, d) {
    var p = o.interleaved;
    return p === null ? (a.next = a, fd(o)) : (a.next = p.next, p.next = a), o.interleaved = a, tr(r, d)
  }

  function tr(r, o) {
    r.lanes |= o;
    var a = r.alternate;
    for (a !== null && (a.lanes |= o), a = r, r = r.return; r !== null;) r.childLanes |= o, a = r.alternate, a !== null && (a.childLanes |= o), a = r, r = r.return;
    return a.tag === 3 ? a.stateNode : null
  }
  var Pr = !1;

  function hd(r) {
    r.updateQueue = {
      baseState: r.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: {
        pending: null,
        interleaved: null,
        lanes: 0
      },
      effects: null
    }
  }

  function Gm(r, o) {
    r = r.updateQueue, o.updateQueue === r && (o.updateQueue = {
      baseState: r.baseState,
      firstBaseUpdate: r.firstBaseUpdate,
      lastBaseUpdate: r.lastBaseUpdate,
      shared: r.shared,
      effects: r.effects
    })
  }

  function nr(r, o) {
    return {
      eventTime: r,
      lane: o,
      tag: 0,
      payload: null,
      callback: null,
      next: null
    }
  }

  function Rr(r, o, a) {
    var d = r.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (ze & 2) !== 0) {
      var p = d.pending;
      return p === null ? o.next = o : (o.next = p.next, p.next = o), d.pending = o, tr(r, a)
    }
    return p = d.interleaved, p === null ? (o.next = o, fd(d)) : (o.next = p.next, p.next = o), d.interleaved = o, tr(r, a)
  }

  function ml(r, o, a) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (a & 4194240) !== 0)) {
      var d = o.lanes;
      d &= r.pendingLanes, a |= d, o.lanes = a, ju(r, a)
    }
  }

  function Xm(r, o) {
    var a = r.updateQueue,
      d = r.alternate;
    if (d !== null && (d = d.updateQueue, a === d)) {
      var p = null,
        y = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var N = {
            eventTime: a.eventTime,
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: a.callback,
            next: null
          };
          y === null ? p = y = N : y = y.next = N, a = a.next
        } while (a !== null);
        y === null ? p = y = o : y = y.next = o
      } else p = y = o;
      a = {
        baseState: d.baseState,
        firstBaseUpdate: p,
        lastBaseUpdate: y,
        shared: d.shared,
        effects: d.effects
      }, r.updateQueue = a;
      return
    }
    r = a.lastBaseUpdate, r === null ? a.firstBaseUpdate = o : r.next = o, a.lastBaseUpdate = o
  }

  function gl(r, o, a, d) {
    var p = r.updateQueue;
    Pr = !1;
    var y = p.firstBaseUpdate,
      N = p.lastBaseUpdate,
      R = p.shared.pending;
    if (R !== null) {
      p.shared.pending = null;
      var O = R,
        z = O.next;
      O.next = null, N === null ? y = z : N.next = z, N = O;
      var Y = r.alternate;
      Y !== null && (Y = Y.updateQueue, R = Y.lastBaseUpdate, R !== N && (R === null ? Y.firstBaseUpdate = z : R.next = z, Y.lastBaseUpdate = O))
    }
    if (y !== null) {
      var G = p.baseState;
      N = 0, Y = z = O = null, R = y;
      do {
        var K = R.lane,
          ie = R.eventTime;
        if ((d & K) === K) {
          Y !== null && (Y = Y.next = {
            eventTime: ie,
            lane: 0,
            tag: R.tag,
            payload: R.payload,
            callback: R.callback,
            next: null
          });
          e: {
            var ue = r,
              he = R;
            switch (K = o, ie = a, he.tag) {
              case 1:
                if (ue = he.payload, typeof ue == "function") {
                  G = ue.call(ie, G, K);
                  break e
                }
                G = ue;
                break e;
              case 3:
                ue.flags = ue.flags & -65537 | 128;
              case 0:
                if (ue = he.payload, K = typeof ue == "function" ? ue.call(ie, G, K) : ue, K == null) break e;
                G = W({}, G, K);
                break e;
              case 2:
                Pr = !0
            }
          }
          R.callback !== null && R.lane !== 0 && (r.flags |= 64, K = p.effects, K === null ? p.effects = [R] : K.push(R))
        } else ie = {
          eventTime: ie,
          lane: K,
          tag: R.tag,
          payload: R.payload,
          callback: R.callback,
          next: null
        }, Y === null ? (z = Y = ie, O = G) : Y = Y.next = ie, N |= K;
        if (R = R.next, R === null) {
          if (R = p.shared.pending, R === null) break;
          K = R, R = K.next, K.next = null, p.lastBaseUpdate = K, p.shared.pending = null
        }
      } while (!0);
      if (Y === null && (O = G), p.baseState = O, p.firstBaseUpdate = z, p.lastBaseUpdate = Y, o = p.shared.interleaved, o !== null) {
        p = o;
        do N |= p.lane, p = p.next; while (p !== o)
      } else y === null && (p.shared.lanes = 0);
      ys |= N, r.lanes = N, r.memoizedState = G
    }
  }

  function Jm(r, o, a) {
    if (r = o.effects, o.effects = null, r !== null)
      for (o = 0; o < r.length; o++) {
        var d = r[o],
          p = d.callback;
        if (p !== null) {
          if (d.callback = null, d = a, typeof p != "function") throw Error(n(191, p));
          p.call(d)
        }
      }
  }
  var Ii = {},
    Dn = kr(Ii),
    Di = kr(Ii),
    Fi = kr(Ii);

  function ms(r) {
    if (r === Ii) throw Error(n(174));
    return r
  }

  function pd(r, o) {
    switch (Xe(Fi, o), Xe(Di, r), Xe(Dn, Ii), r = o.nodeType, r) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : mu(null, "");
        break;
      default:
        r = r === 8 ? o.parentNode : o, o = r.namespaceURI || null, r = r.tagName, o = mu(o, r)
    }
    Ze(Dn), Xe(Dn, o)
  }

  function yo() {
    Ze(Dn), Ze(Di), Ze(Fi)
  }

  function Zm(r) {
    ms(Fi.current);
    var o = ms(Dn.current),
      a = mu(o, r.type);
    o !== a && (Xe(Di, r), Xe(Dn, a))
  }

  function md(r) {
    Di.current === r && (Ze(Dn), Ze(Di))
  }
  var rt = kr(0);

  function yl(r) {
    for (var o = r; o !== null;) {
      if (o.tag === 13) {
        var a = o.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || a.data === "$?" || a.data === "$!")) return o
      } else if (o.tag === 19 && o.memoizedProps.revealOrder !== void 0) {
        if ((o.flags & 128) !== 0) return o
      } else if (o.child !== null) {
        o.child.return = o, o = o.child;
        continue
      }
      if (o === r) break;
      for (; o.sibling === null;) {
        if (o.return === null || o.return === r) return null;
        o = o.return
      }
      o.sibling.return = o.return, o = o.sibling
    }
    return null
  }
  var gd = [];

  function yd() {
    for (var r = 0; r < gd.length; r++) gd[r]._workInProgressVersionPrimary = null;
    gd.length = 0
  }
  var vl = j.ReactCurrentDispatcher,
    vd = j.ReactCurrentBatchConfig,
    gs = 0,
    st = null,
    gt = null,
    bt = null,
    xl = !1,
    Bi = !1,
    $i = 0,
    b_ = 0;

  function Pt() {
    throw Error(n(321))
  }

  function xd(r, o) {
    if (o === null) return !1;
    for (var a = 0; a < o.length && a < r.length; a++)
      if (!xn(r[a], o[a])) return !1;
    return !0
  }

  function wd(r, o, a, d, p, y) {
    if (gs = y, st = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, vl.current = r === null || r.memoizedState === null ? C_ : k_, r = a(d, p), Bi) {
      y = 0;
      do {
        if (Bi = !1, $i = 0, 25 <= y) throw Error(n(301));
        y += 1, bt = gt = null, o.updateQueue = null, vl.current = j_, r = a(d, p)
      } while (Bi)
    }
    if (vl.current = Sl, o = gt !== null && gt.next !== null, gs = 0, bt = gt = st = null, xl = !1, o) throw Error(n(300));
    return r
  }

  function bd() {
    var r = $i !== 0;
    return $i = 0, r
  }

  function Fn() {
    var r = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return bt === null ? st.memoizedState = bt = r : bt = bt.next = r, bt
  }

  function cn() {
    if (gt === null) {
      var r = st.alternate;
      r = r !== null ? r.memoizedState : null
    } else r = gt.next;
    var o = bt === null ? st.memoizedState : bt.next;
    if (o !== null) bt = o, gt = r;
    else {
      if (r === null) throw Error(n(310));
      gt = r, r = {
        memoizedState: gt.memoizedState,
        baseState: gt.baseState,
        baseQueue: gt.baseQueue,
        queue: gt.queue,
        next: null
      }, bt === null ? st.memoizedState = bt = r : bt = bt.next = r
    }
    return bt
  }

  function Ui(r, o) {
    return typeof o == "function" ? o(r) : o
  }

  function Sd(r) {
    var o = cn(),
      a = o.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = r;
    var d = gt,
      p = d.baseQueue,
      y = a.pending;
    if (y !== null) {
      if (p !== null) {
        var N = p.next;
        p.next = y.next, y.next = N
      }
      d.baseQueue = p = y, a.pending = null
    }
    if (p !== null) {
      y = p.next, d = d.baseState;
      var R = N = null,
        O = null,
        z = y;
      do {
        var Y = z.lane;
        if ((gs & Y) === Y) O !== null && (O = O.next = {
          lane: 0,
          action: z.action,
          hasEagerState: z.hasEagerState,
          eagerState: z.eagerState,
          next: null
        }), d = z.hasEagerState ? z.eagerState : r(d, z.action);
        else {
          var G = {
            lane: Y,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          };
          O === null ? (R = O = G, N = d) : O = O.next = G, st.lanes |= Y, ys |= Y
        }
        z = z.next
      } while (z !== null && z !== y);
      O === null ? N = d : O.next = R, xn(d, o.memoizedState) || (Ut = !0), o.memoizedState = d, o.baseState = N, o.baseQueue = O, a.lastRenderedState = d
    }
    if (r = a.interleaved, r !== null) {
      p = r;
      do y = p.lane, st.lanes |= y, ys |= y, p = p.next; while (p !== r)
    } else p === null && (a.lanes = 0);
    return [o.memoizedState, a.dispatch]
  }

  function _d(r) {
    var o = cn(),
      a = o.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = r;
    var d = a.dispatch,
      p = a.pending,
      y = o.memoizedState;
    if (p !== null) {
      a.pending = null;
      var N = p = p.next;
      do y = r(y, N.action), N = N.next; while (N !== p);
      xn(y, o.memoizedState) || (Ut = !0), o.memoizedState = y, o.baseQueue === null && (o.baseState = y), a.lastRenderedState = y
    }
    return [y, d]
  }

  function eg() {}

  function tg(r, o) {
    var a = st,
      d = cn(),
      p = o(),
      y = !xn(d.memoizedState, p);
    if (y && (d.memoizedState = p, Ut = !0), d = d.queue, Nd(sg.bind(null, a, d, r), [r]), d.getSnapshot !== o || y || bt !== null && bt.memoizedState.tag & 1) {
      if (a.flags |= 2048, zi(9, rg.bind(null, a, d, p, o), void 0, null), St === null) throw Error(n(349));
      (gs & 30) !== 0 || ng(a, o, p)
    }
    return p
  }

  function ng(r, o, a) {
    r.flags |= 16384, r = {
      getSnapshot: o,
      value: a
    }, o = st.updateQueue, o === null ? (o = {
      lastEffect: null,
      stores: null
    }, st.updateQueue = o, o.stores = [r]) : (a = o.stores, a === null ? o.stores = [r] : a.push(r))
  }

  function rg(r, o, a, d) {
    o.value = a, o.getSnapshot = d, og(o) && ig(r)
  }

  function sg(r, o, a) {
    return a(function() {
      og(o) && ig(r)
    })
  }

  function og(r) {
    var o = r.getSnapshot;
    r = r.value;
    try {
      var a = o();
      return !xn(r, a)
    } catch {
      return !0
    }
  }

  function ig(r) {
    var o = tr(r, 1);
    o !== null && Nn(o, r, 1, -1)
  }

  function ag(r) {
    var o = Fn();
    return typeof r == "function" && (r = r()), o.memoizedState = o.baseState = r, r = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ui,
      lastRenderedState: r
    }, o.queue = r, r = r.dispatch = N_.bind(null, st, r), [o.memoizedState, r]
  }

  function zi(r, o, a, d) {
    return r = {
      tag: r,
      create: o,
      destroy: a,
      deps: d,
      next: null
    }, o = st.updateQueue, o === null ? (o = {
      lastEffect: null,
      stores: null
    }, st.updateQueue = o, o.lastEffect = r.next = r) : (a = o.lastEffect, a === null ? o.lastEffect = r.next = r : (d = a.next, a.next = r, r.next = d, o.lastEffect = r)), r
  }

  function lg() {
    return cn().memoizedState
  }

  function wl(r, o, a, d) {
    var p = Fn();
    st.flags |= r, p.memoizedState = zi(1 | o, a, void 0, d === void 0 ? null : d)
  }

  function bl(r, o, a, d) {
    var p = cn();
    d = d === void 0 ? null : d;
    var y = void 0;
    if (gt !== null) {
      var N = gt.memoizedState;
      if (y = N.destroy, d !== null && xd(d, N.deps)) {
        p.memoizedState = zi(o, a, y, d);
        return
      }
    }
    st.flags |= r, p.memoizedState = zi(1 | o, a, y, d)
  }

  function cg(r, o) {
    return wl(8390656, 8, r, o)
  }

  function Nd(r, o) {
    return bl(2048, 8, r, o)
  }

  function ug(r, o) {
    return bl(4, 2, r, o)
  }

  function dg(r, o) {
    return bl(4, 4, r, o)
  }

  function fg(r, o) {
    if (typeof o == "function") return r = r(), o(r),
      function() {
        o(null)
      };
    if (o != null) return r = r(), o.current = r,
      function() {
        o.current = null
      }
  }

  function hg(r, o, a) {
    return a = a != null ? a.concat([r]) : null, bl(4, 4, fg.bind(null, o, r), a)
  }

  function Cd() {}

  function pg(r, o) {
    var a = cn();
    o = o === void 0 ? null : o;
    var d = a.memoizedState;
    return d !== null && o !== null && xd(o, d[1]) ? d[0] : (a.memoizedState = [r, o], r)
  }

  function mg(r, o) {
    var a = cn();
    o = o === void 0 ? null : o;
    var d = a.memoizedState;
    return d !== null && o !== null && xd(o, d[1]) ? d[0] : (r = r(), a.memoizedState = [r, o], r)
  }

  function gg(r, o, a) {
    return (gs & 21) === 0 ? (r.baseState && (r.baseState = !1, Ut = !0), r.memoizedState = a) : (xn(a, o) || (a = Hp(), st.lanes |= a, ys |= a, r.baseState = !0), o)
  }

  function S_(r, o) {
    var a = He;
    He = a !== 0 && 4 > a ? a : 4, r(!0);
    var d = vd.transition;
    vd.transition = {};
    try {
      r(!1), o()
    } finally {
      He = a, vd.transition = d
    }
  }

  function yg() {
    return cn().memoizedState
  }

  function __(r, o, a) {
    var d = Mr(r);
    if (a = {
        lane: d,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, vg(r)) xg(o, a);
    else if (a = Ym(r, o, a, d), a !== null) {
      var p = It();
      Nn(a, r, d, p), wg(a, o, d)
    }
  }

  function N_(r, o, a) {
    var d = Mr(r),
      p = {
        lane: d,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
    if (vg(r)) xg(o, p);
    else {
      var y = r.alternate;
      if (r.lanes === 0 && (y === null || y.lanes === 0) && (y = o.lastRenderedReducer, y !== null)) try {
        var N = o.lastRenderedState,
          R = y(N, a);
        if (p.hasEagerState = !0, p.eagerState = R, xn(R, N)) {
          var O = o.interleaved;
          O === null ? (p.next = p, fd(o)) : (p.next = O.next, O.next = p), o.interleaved = p;
          return
        }
      } catch {} finally {}
      a = Ym(r, o, p, d), a !== null && (p = It(), Nn(a, r, d, p), wg(a, o, d))
    }
  }

  function vg(r) {
    var o = r.alternate;
    return r === st || o !== null && o === st
  }

  function xg(r, o) {
    Bi = xl = !0;
    var a = r.pending;
    a === null ? o.next = o : (o.next = a.next, a.next = o), r.pending = o
  }

  function wg(r, o, a) {
    if ((a & 4194240) !== 0) {
      var d = o.lanes;
      d &= r.pendingLanes, a |= d, o.lanes = a, ju(r, a)
    }
  }
  var Sl = {
      readContext: ln,
      useCallback: Pt,
      useContext: Pt,
      useEffect: Pt,
      useImperativeHandle: Pt,
      useInsertionEffect: Pt,
      useLayoutEffect: Pt,
      useMemo: Pt,
      useReducer: Pt,
      useRef: Pt,
      useState: Pt,
      useDebugValue: Pt,
      useDeferredValue: Pt,
      useTransition: Pt,
      useMutableSource: Pt,
      useSyncExternalStore: Pt,
      useId: Pt,
      unstable_isNewReconciler: !1
    },
    C_ = {
      readContext: ln,
      useCallback: function(r, o) {
        return Fn().memoizedState = [r, o === void 0 ? null : o], r
      },
      useContext: ln,
      useEffect: cg,
      useImperativeHandle: function(r, o, a) {
        return a = a != null ? a.concat([r]) : null, wl(4194308, 4, fg.bind(null, o, r), a)
      },
      useLayoutEffect: function(r, o) {
        return wl(4194308, 4, r, o)
      },
      useInsertionEffect: function(r, o) {
        return wl(4, 2, r, o)
      },
      useMemo: function(r, o) {
        var a = Fn();
        return o = o === void 0 ? null : o, r = r(), a.memoizedState = [r, o], r
      },
      useReducer: function(r, o, a) {
        var d = Fn();
        return o = a !== void 0 ? a(o) : o, d.memoizedState = d.baseState = o, r = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: r,
          lastRenderedState: o
        }, d.queue = r, r = r.dispatch = __.bind(null, st, r), [d.memoizedState, r]
      },
      useRef: function(r) {
        var o = Fn();
        return r = {
          current: r
        }, o.memoizedState = r
      },
      useState: ag,
      useDebugValue: Cd,
      useDeferredValue: function(r) {
        return Fn().memoizedState = r
      },
      useTransition: function() {
        var r = ag(!1),
          o = r[0];
        return r = S_.bind(null, r[1]), Fn().memoizedState = r, [o, r]
      },
      useMutableSource: function() {},
      useSyncExternalStore: function(r, o, a) {
        var d = st,
          p = Fn();
        if (et) {
          if (a === void 0) throw Error(n(407));
          a = a()
        } else {
          if (a = o(), St === null) throw Error(n(349));
          (gs & 30) !== 0 || ng(d, o, a)
        }
        p.memoizedState = a;
        var y = {
          value: a,
          getSnapshot: o
        };
        return p.queue = y, cg(sg.bind(null, d, y, r), [r]), d.flags |= 2048, zi(9, rg.bind(null, d, y, a, o), void 0, null), a
      },
      useId: function() {
        var r = Fn(),
          o = St.identifierPrefix;
        if (et) {
          var a = er,
            d = Zn;
          a = (d & ~(1 << 32 - vn(d) - 1)).toString(32) + a, o = ":" + o + "R" + a, a = $i++, 0 < a && (o += "H" + a.toString(32)), o += ":"
        } else a = b_++, o = ":" + o + "r" + a.toString(32) + ":";
        return r.memoizedState = o
      },
      unstable_isNewReconciler: !1
    },
    k_ = {
      readContext: ln,
      useCallback: pg,
      useContext: ln,
      useEffect: Nd,
      useImperativeHandle: hg,
      useInsertionEffect: ug,
      useLayoutEffect: dg,
      useMemo: mg,
      useReducer: Sd,
      useRef: lg,
      useState: function() {
        return Sd(Ui)
      },
      useDebugValue: Cd,
      useDeferredValue: function(r) {
        var o = cn();
        return gg(o, gt.memoizedState, r)
      },
      useTransition: function() {
        var r = Sd(Ui)[0],
          o = cn().memoizedState;
        return [r, o]
      },
      useMutableSource: eg,
      useSyncExternalStore: tg,
      useId: yg,
      unstable_isNewReconciler: !1
    },
    j_ = {
      readContext: ln,
      useCallback: pg,
      useContext: ln,
      useEffect: Nd,
      useImperativeHandle: hg,
      useInsertionEffect: ug,
      useLayoutEffect: dg,
      useMemo: mg,
      useReducer: _d,
      useRef: lg,
      useState: function() {
        return _d(Ui)
      },
      useDebugValue: Cd,
      useDeferredValue: function(r) {
        var o = cn();
        return gt === null ? o.memoizedState = r : gg(o, gt.memoizedState, r)
      },
      useTransition: function() {
        var r = _d(Ui)[0],
          o = cn().memoizedState;
        return [r, o]
      },
      useMutableSource: eg,
      useSyncExternalStore: tg,
      useId: yg,
      unstable_isNewReconciler: !1
    };

  function bn(r, o) {
    if (r && r.defaultProps) {
      o = W({}, o), r = r.defaultProps;
      for (var a in r) o[a] === void 0 && (o[a] = r[a]);
      return o
    }
    return o
  }

  function kd(r, o, a, d) {
    o = r.memoizedState, a = a(d, o), a = a == null ? o : W({}, o, a), r.memoizedState = a, r.lanes === 0 && (r.updateQueue.baseState = a)
  }
  var _l = {
    isMounted: function(r) {
      return (r = r._reactInternals) ? cs(r) === r : !1
    },
    enqueueSetState: function(r, o, a) {
      r = r._reactInternals;
      var d = It(),
        p = Mr(r),
        y = nr(d, p);
      y.payload = o, a != null && (y.callback = a), o = Rr(r, y, p), o !== null && (Nn(o, r, p, d), ml(o, r, p))
    },
    enqueueReplaceState: function(r, o, a) {
      r = r._reactInternals;
      var d = It(),
        p = Mr(r),
        y = nr(d, p);
      y.tag = 1, y.payload = o, a != null && (y.callback = a), o = Rr(r, y, p), o !== null && (Nn(o, r, p, d), ml(o, r, p))
    },
    enqueueForceUpdate: function(r, o) {
      r = r._reactInternals;
      var a = It(),
        d = Mr(r),
        p = nr(a, d);
      p.tag = 2, o != null && (p.callback = o), o = Rr(r, p, d), o !== null && (Nn(o, r, d, a), ml(o, r, d))
    }
  };

  function bg(r, o, a, d, p, y, N) {
    return r = r.stateNode, typeof r.shouldComponentUpdate == "function" ? r.shouldComponentUpdate(d, y, N) : o.prototype && o.prototype.isPureReactComponent ? !Ei(a, d) || !Ei(p, y) : !0
  }

  function Sg(r, o, a) {
    var d = !1,
      p = jr,
      y = o.contextType;
    return typeof y == "object" && y !== null ? y = ln(y) : (p = $t(o) ? ds : Et.current, d = o.contextTypes, y = (d = d != null) ? co(r, p) : jr), o = new o(a, y), r.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = _l, r.stateNode = o, o._reactInternals = r, d && (r = r.stateNode, r.__reactInternalMemoizedUnmaskedChildContext = p, r.__reactInternalMemoizedMaskedChildContext = y), o
  }

  function _g(r, o, a, d) {
    r = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(a, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(a, d), o.state !== r && _l.enqueueReplaceState(o, o.state, null)
  }

  function jd(r, o, a, d) {
    var p = r.stateNode;
    p.props = a, p.state = r.memoizedState, p.refs = {}, hd(r);
    var y = o.contextType;
    typeof y == "object" && y !== null ? p.context = ln(y) : (y = $t(o) ? ds : Et.current, p.context = co(r, y)), p.state = r.memoizedState, y = o.getDerivedStateFromProps, typeof y == "function" && (kd(r, o, y, a), p.state = r.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof p.getSnapshotBeforeUpdate == "function" || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (o = p.state, typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount(), o !== p.state && _l.enqueueReplaceState(p, p.state, null), gl(r, a, p, d), p.state = r.memoizedState), typeof p.componentDidMount == "function" && (r.flags |= 4194308)
  }

  function vo(r, o) {
    try {
      var a = "",
        d = o;
      do a += ge(d), d = d.return; while (d);
      var p = a
    } catch (y) {
      p = `
Error generating stack: ` + y.message + `
` + y.stack
    }
    return {
      value: r,
      source: o,
      stack: p,
      digest: null
    }
  }

  function Ed(r, o, a) {
    return {
      value: r,
      source: null,
      stack: a ?? null,
      digest: o ?? null
    }
  }

  function Pd(r, o) {
    try {
      console.error(o.value)
    } catch (a) {
      setTimeout(function() {
        throw a
      })
    }
  }
  var E_ = typeof WeakMap == "function" ? WeakMap : Map;

  function Ng(r, o, a) {
    a = nr(-1, a), a.tag = 3, a.payload = {
      element: null
    };
    var d = o.value;
    return a.callback = function() {
      Rl || (Rl = !0, Vd = d), Pd(r, o)
    }, a
  }

  function Cg(r, o, a) {
    a = nr(-1, a), a.tag = 3;
    var d = r.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var p = o.value;
      a.payload = function() {
        return d(p)
      }, a.callback = function() {
        Pd(r, o)
      }
    }
    var y = r.stateNode;
    return y !== null && typeof y.componentDidCatch == "function" && (a.callback = function() {
      Pd(r, o), typeof d != "function" && (Or === null ? Or = new Set([this]) : Or.add(this));
      var N = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: N !== null ? N : ""
      })
    }), a
  }

  function kg(r, o, a) {
    var d = r.pingCache;
    if (d === null) {
      d = r.pingCache = new E_;
      var p = new Set;
      d.set(o, p)
    } else p = d.get(o), p === void 0 && (p = new Set, d.set(o, p));
    p.has(a) || (p.add(a), r = z_.bind(null, r, o, a), o.then(r, r))
  }

  function jg(r) {
    do {
      var o;
      if ((o = r.tag === 13) && (o = r.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return r;
      r = r.return
    } while (r !== null);
    return null
  }

  function Eg(r, o, a, d, p) {
    return (r.mode & 1) === 0 ? (r === o ? r.flags |= 65536 : (r.flags |= 128, a.flags |= 131072, a.flags &= -52805, a.tag === 1 && (a.alternate === null ? a.tag = 17 : (o = nr(-1, 1), o.tag = 2, Rr(a, o, 1))), a.lanes |= 1), r) : (r.flags |= 65536, r.lanes = p, r)
  }
  var P_ = j.ReactCurrentOwner,
    Ut = !1;

  function Lt(r, o, a, d) {
    o.child = r === null ? Qm(o, null, a, d) : po(o, r.child, a, d)
  }

  function Pg(r, o, a, d, p) {
    a = a.render;
    var y = o.ref;
    return go(o, p), d = wd(r, o, a, d, y, p), a = bd(), r !== null && !Ut ? (o.updateQueue = r.updateQueue, o.flags &= -2053, r.lanes &= ~p, rr(r, o, p)) : (et && a && rd(o), o.flags |= 1, Lt(r, o, d, p), o.child)
  }

  function Rg(r, o, a, d, p) {
    if (r === null) {
      var y = a.type;
      return typeof y == "function" && !Xd(y) && y.defaultProps === void 0 && a.compare === null && a.defaultProps === void 0 ? (o.tag = 15, o.type = y, Tg(r, o, y, d, p)) : (r = Il(a.type, null, d, o, o.mode, p), r.ref = o.ref, r.return = o, o.child = r)
    }
    if (y = r.child, (r.lanes & p) === 0) {
      var N = y.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ei, a(N, d) && r.ref === o.ref) return rr(r, o, p)
    }
    return o.flags |= 1, r = Ir(y, d), r.ref = o.ref, r.return = o, o.child = r
  }

  function Tg(r, o, a, d, p) {
    if (r !== null) {
      var y = r.memoizedProps;
      if (Ei(y, d) && r.ref === o.ref)
        if (Ut = !1, o.pendingProps = d = y, (r.lanes & p) !== 0)(r.flags & 131072) !== 0 && (Ut = !0);
        else return o.lanes = r.lanes, rr(r, o, p)
    }
    return Rd(r, o, a, d, p)
  }

  function Og(r, o, a) {
    var d = o.pendingProps,
      p = d.children,
      y = r !== null ? r.memoizedState : null;
    if (d.mode === "hidden")
      if ((o.mode & 1) === 0) o.memoizedState = {
        baseLanes: 0,
        cachePool: null,
        transitions: null
      }, Xe(wo, Jt), Jt |= a;
      else {
        if ((a & 1073741824) === 0) return r = y !== null ? y.baseLanes | a : a, o.lanes = o.childLanes = 1073741824, o.memoizedState = {
          baseLanes: r,
          cachePool: null,
          transitions: null
        }, o.updateQueue = null, Xe(wo, Jt), Jt |= r, null;
        o.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null
        }, d = y !== null ? y.baseLanes : a, Xe(wo, Jt), Jt |= d
      }
    else y !== null ? (d = y.baseLanes | a, o.memoizedState = null) : d = a, Xe(wo, Jt), Jt |= d;
    return Lt(r, o, p, a), o.child
  }

  function Ag(r, o) {
    var a = o.ref;
    (r === null && a !== null || r !== null && r.ref !== a) && (o.flags |= 512, o.flags |= 2097152)
  }

  function Rd(r, o, a, d, p) {
    var y = $t(a) ? ds : Et.current;
    return y = co(o, y), go(o, p), a = wd(r, o, a, d, y, p), d = bd(), r !== null && !Ut ? (o.updateQueue = r.updateQueue, o.flags &= -2053, r.lanes &= ~p, rr(r, o, p)) : (et && d && rd(o), o.flags |= 1, Lt(r, o, a, p), o.child)
  }

  function Mg(r, o, a, d, p) {
    if ($t(a)) {
      var y = !0;
      al(o)
    } else y = !1;
    if (go(o, p), o.stateNode === null) Cl(r, o), Sg(o, a, d), jd(o, a, d, p), d = !0;
    else if (r === null) {
      var N = o.stateNode,
        R = o.memoizedProps;
      N.props = R;
      var O = N.context,
        z = a.contextType;
      typeof z == "object" && z !== null ? z = ln(z) : (z = $t(a) ? ds : Et.current, z = co(o, z));
      var Y = a.getDerivedStateFromProps,
        G = typeof Y == "function" || typeof N.getSnapshotBeforeUpdate == "function";
      G || typeof N.UNSAFE_componentWillReceiveProps != "function" && typeof N.componentWillReceiveProps != "function" || (R !== d || O !== z) && _g(o, N, d, z), Pr = !1;
      var K = o.memoizedState;
      N.state = K, gl(o, d, N, p), O = o.memoizedState, R !== d || K !== O || Bt.current || Pr ? (typeof Y == "function" && (kd(o, a, Y, d), O = o.memoizedState), (R = Pr || bg(o, a, R, d, K, O, z)) ? (G || typeof N.UNSAFE_componentWillMount != "function" && typeof N.componentWillMount != "function" || (typeof N.componentWillMount == "function" && N.componentWillMount(), typeof N.UNSAFE_componentWillMount == "function" && N.UNSAFE_componentWillMount()), typeof N.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof N.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = O), N.props = d, N.state = O, N.context = z, d = R) : (typeof N.componentDidMount == "function" && (o.flags |= 4194308), d = !1)
    } else {
      N = o.stateNode, Gm(r, o), R = o.memoizedProps, z = o.type === o.elementType ? R : bn(o.type, R), N.props = z, G = o.pendingProps, K = N.context, O = a.contextType, typeof O == "object" && O !== null ? O = ln(O) : (O = $t(a) ? ds : Et.current, O = co(o, O));
      var ie = a.getDerivedStateFromProps;
      (Y = typeof ie == "function" || typeof N.getSnapshotBeforeUpdate == "function") || typeof N.UNSAFE_componentWillReceiveProps != "function" && typeof N.componentWillReceiveProps != "function" || (R !== G || K !== O) && _g(o, N, d, O), Pr = !1, K = o.memoizedState, N.state = K, gl(o, d, N, p);
      var ue = o.memoizedState;
      R !== G || K !== ue || Bt.current || Pr ? (typeof ie == "function" && (kd(o, a, ie, d), ue = o.memoizedState), (z = Pr || bg(o, a, z, d, K, ue, O) || !1) ? (Y || typeof N.UNSAFE_componentWillUpdate != "function" && typeof N.componentWillUpdate != "function" || (typeof N.componentWillUpdate == "function" && N.componentWillUpdate(d, ue, O), typeof N.UNSAFE_componentWillUpdate == "function" && N.UNSAFE_componentWillUpdate(d, ue, O)), typeof N.componentDidUpdate == "function" && (o.flags |= 4), typeof N.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof N.componentDidUpdate != "function" || R === r.memoizedProps && K === r.memoizedState || (o.flags |= 4), typeof N.getSnapshotBeforeUpdate != "function" || R === r.memoizedProps && K === r.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = ue), N.props = d, N.state = ue, N.context = O, d = z) : (typeof N.componentDidUpdate != "function" || R === r.memoizedProps && K === r.memoizedState || (o.flags |= 4), typeof N.getSnapshotBeforeUpdate != "function" || R === r.memoizedProps && K === r.memoizedState || (o.flags |= 1024), d = !1)
    }
    return Td(r, o, a, d, y, p)
  }

  function Td(r, o, a, d, p, y) {
    Ag(r, o);
    var N = (o.flags & 128) !== 0;
    if (!d && !N) return p && Bm(o, a, !1), rr(r, o, y);
    d = o.stateNode, P_.current = o;
    var R = N && typeof a.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, r !== null && N ? (o.child = po(o, r.child, null, y), o.child = po(o, null, R, y)) : Lt(r, o, R, y), o.memoizedState = d.state, p && Bm(o, a, !0), o.child
  }

  function Lg(r) {
    var o = r.stateNode;
    o.pendingContext ? Dm(r, o.pendingContext, o.pendingContext !== o.context) : o.context && Dm(r, o.context, !1), pd(r, o.containerInfo)
  }

  function Ig(r, o, a, d, p) {
    return ho(), ad(p), o.flags |= 256, Lt(r, o, a, d), o.child
  }
  var Od = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
  };

  function Ad(r) {
    return {
      baseLanes: r,
      cachePool: null,
      transitions: null
    }
  }

  function Dg(r, o, a) {
    var d = o.pendingProps,
      p = rt.current,
      y = !1,
      N = (o.flags & 128) !== 0,
      R;
    if ((R = N) || (R = r !== null && r.memoizedState === null ? !1 : (p & 2) !== 0), R ? (y = !0, o.flags &= -129) : (r === null || r.memoizedState !== null) && (p |= 1), Xe(rt, p & 1), r === null) return id(o), r = o.memoizedState, r !== null && (r = r.dehydrated, r !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : r.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (N = d.children, r = d.fallback, y ? (d = o.mode, y = o.child, N = {
      mode: "hidden",
      children: N
    }, (d & 1) === 0 && y !== null ? (y.childLanes = 0, y.pendingProps = N) : y = Dl(N, d, 0, null), r = bs(r, d, a, null), y.return = o, r.return = o, y.sibling = r, o.child = y, o.child.memoizedState = Ad(a), o.memoizedState = Od, r) : Md(o, N));
    if (p = r.memoizedState, p !== null && (R = p.dehydrated, R !== null)) return R_(r, o, N, d, R, p, a);
    if (y) {
      y = d.fallback, N = o.mode, p = r.child, R = p.sibling;
      var O = {
        mode: "hidden",
        children: d.children
      };
      return (N & 1) === 0 && o.child !== p ? (d = o.child, d.childLanes = 0, d.pendingProps = O, o.deletions = null) : (d = Ir(p, O), d.subtreeFlags = p.subtreeFlags & 14680064), R !== null ? y = Ir(R, y) : (y = bs(y, N, a, null), y.flags |= 2), y.return = o, d.return = o, d.sibling = y, o.child = d, d = y, y = o.child, N = r.child.memoizedState, N = N === null ? Ad(a) : {
        baseLanes: N.baseLanes | a,
        cachePool: null,
        transitions: N.transitions
      }, y.memoizedState = N, y.childLanes = r.childLanes & ~a, o.memoizedState = Od, d
    }
    return y = r.child, r = y.sibling, d = Ir(y, {
      mode: "visible",
      children: d.children
    }), (o.mode & 1) === 0 && (d.lanes = a), d.return = o, d.sibling = null, r !== null && (a = o.deletions, a === null ? (o.deletions = [r], o.flags |= 16) : a.push(r)), o.child = d, o.memoizedState = null, d
  }

  function Md(r, o) {
    return o = Dl({
      mode: "visible",
      children: o
    }, r.mode, 0, null), o.return = r, r.child = o
  }

  function Nl(r, o, a, d) {
    return d !== null && ad(d), po(o, r.child, null, a), r = Md(o, o.pendingProps.children), r.flags |= 2, o.memoizedState = null, r
  }

  function R_(r, o, a, d, p, y, N) {
    if (a) return o.flags & 256 ? (o.flags &= -257, d = Ed(Error(n(422))), Nl(r, o, N, d)) : o.memoizedState !== null ? (o.child = r.child, o.flags |= 128, null) : (y = d.fallback, p = o.mode, d = Dl({
      mode: "visible",
      children: d.children
    }, p, 0, null), y = bs(y, p, N, null), y.flags |= 2, d.return = o, y.return = o, d.sibling = y, o.child = d, (o.mode & 1) !== 0 && po(o, r.child, null, N), o.child.memoizedState = Ad(N), o.memoizedState = Od, y);
    if ((o.mode & 1) === 0) return Nl(r, o, N, null);
    if (p.data === "$!") {
      if (d = p.nextSibling && p.nextSibling.dataset, d) var R = d.dgst;
      return d = R, y = Error(n(419)), d = Ed(y, d, void 0), Nl(r, o, N, d)
    }
    if (R = (N & r.childLanes) !== 0, Ut || R) {
      if (d = St, d !== null) {
        switch (N & -N) {
          case 4:
            p = 2;
            break;
          case 16:
            p = 8;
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
            p = 32;
            break;
          case 536870912:
            p = 268435456;
            break;
          default:
            p = 0
        }
        p = (p & (d.suspendedLanes | N)) !== 0 ? 0 : p, p !== 0 && p !== y.retryLane && (y.retryLane = p, tr(r, p), Nn(d, r, p, -1))
      }
      return Gd(), d = Ed(Error(n(421))), Nl(r, o, N, d)
    }
    return p.data === "$?" ? (o.flags |= 128, o.child = r.child, o = q_.bind(null, r), p._reactRetry = o, null) : (r = y.treeContext, Xt = Cr(p.nextSibling), Gt = o, et = !0, wn = null, r !== null && (on[an++] = Zn, on[an++] = er, on[an++] = fs, Zn = r.id, er = r.overflow, fs = o), o = Md(o, d.children), o.flags |= 4096, o)
  }

  function Fg(r, o, a) {
    r.lanes |= o;
    var d = r.alternate;
    d !== null && (d.lanes |= o), dd(r.return, o, a)
  }

  function Ld(r, o, a, d, p) {
    var y = r.memoizedState;
    y === null ? r.memoizedState = {
      isBackwards: o,
      rendering: null,
      renderingStartTime: 0,
      last: d,
      tail: a,
      tailMode: p
    } : (y.isBackwards = o, y.rendering = null, y.renderingStartTime = 0, y.last = d, y.tail = a, y.tailMode = p)
  }

  function Bg(r, o, a) {
    var d = o.pendingProps,
      p = d.revealOrder,
      y = d.tail;
    if (Lt(r, o, d.children, a), d = rt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (r !== null && (r.flags & 128) !== 0) e: for (r = o.child; r !== null;) {
        if (r.tag === 13) r.memoizedState !== null && Fg(r, a, o);
        else if (r.tag === 19) Fg(r, a, o);
        else if (r.child !== null) {
          r.child.return = r, r = r.child;
          continue
        }
        if (r === o) break e;
        for (; r.sibling === null;) {
          if (r.return === null || r.return === o) break e;
          r = r.return
        }
        r.sibling.return = r.return, r = r.sibling
      }
      d &= 1
    }
    if (Xe(rt, d), (o.mode & 1) === 0) o.memoizedState = null;
    else switch (p) {
      case "forwards":
        for (a = o.child, p = null; a !== null;) r = a.alternate, r !== null && yl(r) === null && (p = a), a = a.sibling;
        a = p, a === null ? (p = o.child, o.child = null) : (p = a.sibling, a.sibling = null), Ld(o, !1, p, a, y);
        break;
      case "backwards":
        for (a = null, p = o.child, o.child = null; p !== null;) {
          if (r = p.alternate, r !== null && yl(r) === null) {
            o.child = p;
            break
          }
          r = p.sibling, p.sibling = a, a = p, p = r
        }
        Ld(o, !0, a, null, y);
        break;
      case "together":
        Ld(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null
    }
    return o.child
  }

  function Cl(r, o) {
    (o.mode & 1) === 0 && r !== null && (r.alternate = null, o.alternate = null, o.flags |= 2)
  }

  function rr(r, o, a) {
    if (r !== null && (o.dependencies = r.dependencies), ys |= o.lanes, (a & o.childLanes) === 0) return null;
    if (r !== null && o.child !== r.child) throw Error(n(153));
    if (o.child !== null) {
      for (r = o.child, a = Ir(r, r.pendingProps), o.child = a, a.return = o; r.sibling !== null;) r = r.sibling, a = a.sibling = Ir(r, r.pendingProps), a.return = o;
      a.sibling = null
    }
    return o.child
  }

  function T_(r, o, a) {
    switch (o.tag) {
      case 3:
        Lg(o), ho();
        break;
      case 5:
        Zm(o);
        break;
      case 1:
        $t(o.type) && al(o);
        break;
      case 4:
        pd(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context,
          p = o.memoizedProps.value;
        Xe(hl, d._currentValue), d._currentValue = p;
        break;
      case 13:
        if (d = o.memoizedState, d !== null) return d.dehydrated !== null ? (Xe(rt, rt.current & 1), o.flags |= 128, null) : (a & o.child.childLanes) !== 0 ? Dg(r, o, a) : (Xe(rt, rt.current & 1), r = rr(r, o, a), r !== null ? r.sibling : null);
        Xe(rt, rt.current & 1);
        break;
      case 19:
        if (d = (a & o.childLanes) !== 0, (r.flags & 128) !== 0) {
          if (d) return Bg(r, o, a);
          o.flags |= 128
        }
        if (p = o.memoizedState, p !== null && (p.rendering = null, p.tail = null, p.lastEffect = null), Xe(rt, rt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, Og(r, o, a)
    }
    return rr(r, o, a)
  }
  var $g, Id, Ug, zg;
  $g = function(r, o) {
    for (var a = o.child; a !== null;) {
      if (a.tag === 5 || a.tag === 6) r.appendChild(a.stateNode);
      else if (a.tag !== 4 && a.child !== null) {
        a.child.return = a, a = a.child;
        continue
      }
      if (a === o) break;
      for (; a.sibling === null;) {
        if (a.return === null || a.return === o) return;
        a = a.return
      }
      a.sibling.return = a.return, a = a.sibling
    }
  }, Id = function() {}, Ug = function(r, o, a, d) {
    var p = r.memoizedProps;
    if (p !== d) {
      r = o.stateNode, ms(Dn.current);
      var y = null;
      switch (a) {
        case "input":
          p = mt(r, p), d = mt(r, d), y = [];
          break;
        case "select":
          p = W({}, p, {
            value: void 0
          }), d = W({}, d, {
            value: void 0
          }), y = [];
          break;
        case "textarea":
          p = pu(r, p), d = pu(r, d), y = [];
          break;
        default:
          typeof p.onClick != "function" && typeof d.onClick == "function" && (r.onclick = sl)
      }
      gu(a, d);
      var N;
      a = null;
      for (z in p)
        if (!d.hasOwnProperty(z) && p.hasOwnProperty(z) && p[z] != null)
          if (z === "style") {
            var R = p[z];
            for (N in R) R.hasOwnProperty(N) && (a || (a = {}), a[N] = "")
          } else z !== "dangerouslySetInnerHTML" && z !== "children" && z !== "suppressContentEditableWarning" && z !== "suppressHydrationWarning" && z !== "autoFocus" && (i.hasOwnProperty(z) ? y || (y = []) : (y = y || []).push(z, null));
      for (z in d) {
        var O = d[z];
        if (R = p != null ? p[z] : void 0, d.hasOwnProperty(z) && O !== R && (O != null || R != null))
          if (z === "style")
            if (R) {
              for (N in R) !R.hasOwnProperty(N) || O && O.hasOwnProperty(N) || (a || (a = {}), a[N] = "");
              for (N in O) O.hasOwnProperty(N) && R[N] !== O[N] && (a || (a = {}), a[N] = O[N])
            } else a || (y || (y = []), y.push(z, a)), a = O;
        else z === "dangerouslySetInnerHTML" ? (O = O ? O.__html : void 0, R = R ? R.__html : void 0, O != null && R !== O && (y = y || []).push(z, O)) : z === "children" ? typeof O != "string" && typeof O != "number" || (y = y || []).push(z, "" + O) : z !== "suppressContentEditableWarning" && z !== "suppressHydrationWarning" && (i.hasOwnProperty(z) ? (O != null && z === "onScroll" && Je("scroll", r), y || R === O || (y = [])) : (y = y || []).push(z, O))
      }
      a && (y = y || []).push("style", a);
      var z = y;
      (o.updateQueue = z) && (o.flags |= 4)
    }
  }, zg = function(r, o, a, d) {
    a !== d && (o.flags |= 4)
  };

  function qi(r, o) {
    if (!et) switch (r.tailMode) {
      case "hidden":
        o = r.tail;
        for (var a = null; o !== null;) o.alternate !== null && (a = o), o = o.sibling;
        a === null ? r.tail = null : a.sibling = null;
        break;
      case "collapsed":
        a = r.tail;
        for (var d = null; a !== null;) a.alternate !== null && (d = a), a = a.sibling;
        d === null ? o || r.tail === null ? r.tail = null : r.tail.sibling = null : d.sibling = null
    }
  }

  function Rt(r) {
    var o = r.alternate !== null && r.alternate.child === r.child,
      a = 0,
      d = 0;
    if (o)
      for (var p = r.child; p !== null;) a |= p.lanes | p.childLanes, d |= p.subtreeFlags & 14680064, d |= p.flags & 14680064, p.return = r, p = p.sibling;
    else
      for (p = r.child; p !== null;) a |= p.lanes | p.childLanes, d |= p.subtreeFlags, d |= p.flags, p.return = r, p = p.sibling;
    return r.subtreeFlags |= d, r.childLanes = a, o
  }

  function O_(r, o, a) {
    var d = o.pendingProps;
    switch (sd(o), o.tag) {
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
        return Rt(o), null;
      case 1:
        return $t(o.type) && il(), Rt(o), null;
      case 3:
        return d = o.stateNode, yo(), Ze(Bt), Ze(Et), yd(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (r === null || r.child === null) && (dl(o) ? o.flags |= 4 : r === null || r.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, wn !== null && (Kd(wn), wn = null))), Id(r, o), Rt(o), null;
      case 5:
        md(o);
        var p = ms(Fi.current);
        if (a = o.type, r !== null && o.stateNode != null) Ug(r, o, a, d, p), r.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(n(166));
            return Rt(o), null
          }
          if (r = ms(Dn.current), dl(o)) {
            d = o.stateNode, a = o.type;
            var y = o.memoizedProps;
            switch (d[In] = o, d[Ai] = y, r = (o.mode & 1) !== 0, a) {
              case "dialog":
                Je("cancel", d), Je("close", d);
                break;
              case "iframe":
              case "object":
              case "embed":
                Je("load", d);
                break;
              case "video":
              case "audio":
                for (p = 0; p < Ri.length; p++) Je(Ri[p], d);
                break;
              case "source":
                Je("error", d);
                break;
              case "img":
              case "image":
              case "link":
                Je("error", d), Je("load", d);
                break;
              case "details":
                Je("toggle", d);
                break;
              case "input":
                gr(d, y), Je("invalid", d);
                break;
              case "select":
                d._wrapperState = {
                  wasMultiple: !!y.multiple
                }, Je("invalid", d);
                break;
              case "textarea":
                Cp(d, y), Je("invalid", d)
            }
            gu(a, y), p = null;
            for (var N in y)
              if (y.hasOwnProperty(N)) {
                var R = y[N];
                N === "children" ? typeof R == "string" ? d.textContent !== R && (y.suppressHydrationWarning !== !0 && rl(d.textContent, R, r), p = ["children", R]) : typeof R == "number" && d.textContent !== "" + R && (y.suppressHydrationWarning !== !0 && rl(d.textContent, R, r), p = ["children", "" + R]) : i.hasOwnProperty(N) && R != null && N === "onScroll" && Je("scroll", d)
              } switch (a) {
              case "input":
                Me(d), La(d, y, !0);
                break;
              case "textarea":
                Me(d), jp(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof y.onClick == "function" && (d.onclick = sl)
            }
            d = p, o.updateQueue = d, d !== null && (o.flags |= 4)
          } else {
            N = p.nodeType === 9 ? p : p.ownerDocument, r === "http://www.w3.org/1999/xhtml" && (r = Ep(a)), r === "http://www.w3.org/1999/xhtml" ? a === "script" ? (r = N.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(r.firstChild)) : typeof d.is == "string" ? r = N.createElement(a, {
              is: d.is
            }) : (r = N.createElement(a), a === "select" && (N = r, d.multiple ? N.multiple = !0 : d.size && (N.size = d.size))) : r = N.createElementNS(r, a), r[In] = o, r[Ai] = d, $g(r, o, !1, !1), o.stateNode = r;
            e: {
              switch (N = yu(a, d), a) {
                case "dialog":
                  Je("cancel", r), Je("close", r), p = d;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Je("load", r), p = d;
                  break;
                case "video":
                case "audio":
                  for (p = 0; p < Ri.length; p++) Je(Ri[p], r);
                  p = d;
                  break;
                case "source":
                  Je("error", r), p = d;
                  break;
                case "img":
                case "image":
                case "link":
                  Je("error", r), Je("load", r), p = d;
                  break;
                case "details":
                  Je("toggle", r), p = d;
                  break;
                case "input":
                  gr(r, d), p = mt(r, d), Je("invalid", r);
                  break;
                case "option":
                  p = d;
                  break;
                case "select":
                  r._wrapperState = {
                    wasMultiple: !!d.multiple
                  }, p = W({}, d, {
                    value: void 0
                  }), Je("invalid", r);
                  break;
                case "textarea":
                  Cp(r, d), p = pu(r, d), Je("invalid", r);
                  break;
                default:
                  p = d
              }
              gu(a, p),
              R = p;
              for (y in R)
                if (R.hasOwnProperty(y)) {
                  var O = R[y];
                  y === "style" ? Tp(r, O) : y === "dangerouslySetInnerHTML" ? (O = O ? O.__html : void 0, O != null && Pp(r, O)) : y === "children" ? typeof O == "string" ? (a !== "textarea" || O !== "") && di(r, O) : typeof O == "number" && di(r, "" + O) : y !== "suppressContentEditableWarning" && y !== "suppressHydrationWarning" && y !== "autoFocus" && (i.hasOwnProperty(y) ? O != null && y === "onScroll" && Je("scroll", r) : O != null && E(r, y, O, N))
                } switch (a) {
                case "input":
                  Me(r), La(r, d, !1);
                  break;
                case "textarea":
                  Me(r), jp(r);
                  break;
                case "option":
                  d.value != null && r.setAttribute("value", "" + ye(d.value));
                  break;
                case "select":
                  r.multiple = !!d.multiple, y = d.value, y != null ? Xs(r, !!d.multiple, y, !1) : d.defaultValue != null && Xs(r, !!d.multiple, d.defaultValue, !0);
                  break;
                default:
                  typeof p.onClick == "function" && (r.onclick = sl)
              }
              switch (a) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  d = !!d.autoFocus;
                  break e;
                case "img":
                  d = !0;
                  break e;
                default:
                  d = !1
              }
            }
            d && (o.flags |= 4)
          }
          o.ref !== null && (o.flags |= 512, o.flags |= 2097152)
        }
        return Rt(o), null;
      case 6:
        if (r && o.stateNode != null) zg(r, o, r.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(n(166));
          if (a = ms(Fi.current), ms(Dn.current), dl(o)) {
            if (d = o.stateNode, a = o.memoizedProps, d[In] = o, (y = d.nodeValue !== a) && (r = Gt, r !== null)) switch (r.tag) {
              case 3:
                rl(d.nodeValue, a, (r.mode & 1) !== 0);
                break;
              case 5:
                r.memoizedProps.suppressHydrationWarning !== !0 && rl(d.nodeValue, a, (r.mode & 1) !== 0)
            }
            y && (o.flags |= 4)
          } else d = (a.nodeType === 9 ? a : a.ownerDocument).createTextNode(d), d[In] = o, o.stateNode = d
        }
        return Rt(o), null;
      case 13:
        if (Ze(rt), d = o.memoizedState, r === null || r.memoizedState !== null && r.memoizedState.dehydrated !== null) {
          if (et && Xt !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) Wm(), ho(), o.flags |= 98560, y = !1;
          else if (y = dl(o), d !== null && d.dehydrated !== null) {
            if (r === null) {
              if (!y) throw Error(n(318));
              if (y = o.memoizedState, y = y !== null ? y.dehydrated : null, !y) throw Error(n(317));
              y[In] = o
            } else ho(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            Rt(o), y = !1
          } else wn !== null && (Kd(wn), wn = null), y = !0;
          if (!y) return o.flags & 65536 ? o : null
        }
        return (o.flags & 128) !== 0 ? (o.lanes = a, o) : (d = d !== null, d !== (r !== null && r.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (r === null || (rt.current & 1) !== 0 ? yt === 0 && (yt = 3) : Gd())), o.updateQueue !== null && (o.flags |= 4), Rt(o), null);
      case 4:
        return yo(), Id(r, o), r === null && Ti(o.stateNode.containerInfo), Rt(o), null;
      case 10:
        return ud(o.type._context), Rt(o), null;
      case 17:
        return $t(o.type) && il(), Rt(o), null;
      case 19:
        if (Ze(rt), y = o.memoizedState, y === null) return Rt(o), null;
        if (d = (o.flags & 128) !== 0, N = y.rendering, N === null)
          if (d) qi(y, !1);
          else {
            if (yt !== 0 || r !== null && (r.flags & 128) !== 0)
              for (r = o.child; r !== null;) {
                if (N = yl(r), N !== null) {
                  for (o.flags |= 128, qi(y, !1), d = N.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = a, a = o.child; a !== null;) y = a, r = d, y.flags &= 14680066, N = y.alternate, N === null ? (y.childLanes = 0, y.lanes = r, y.child = null, y.subtreeFlags = 0, y.memoizedProps = null, y.memoizedState = null, y.updateQueue = null, y.dependencies = null, y.stateNode = null) : (y.childLanes = N.childLanes, y.lanes = N.lanes, y.child = N.child, y.subtreeFlags = 0, y.deletions = null, y.memoizedProps = N.memoizedProps, y.memoizedState = N.memoizedState, y.updateQueue = N.updateQueue, y.type = N.type, r = N.dependencies, y.dependencies = r === null ? null : {
                    lanes: r.lanes,
                    firstContext: r.firstContext
                  }), a = a.sibling;
                  return Xe(rt, rt.current & 1 | 2), o.child
                }
                r = r.sibling
              }
            y.tail !== null && lt() > bo && (o.flags |= 128, d = !0, qi(y, !1), o.lanes = 4194304)
          }
        else {
          if (!d)
            if (r = yl(N), r !== null) {
              if (o.flags |= 128, d = !0, a = r.updateQueue, a !== null && (o.updateQueue = a, o.flags |= 4), qi(y, !0), y.tail === null && y.tailMode === "hidden" && !N.alternate && !et) return Rt(o), null
            } else 2 * lt() - y.renderingStartTime > bo && a !== 1073741824 && (o.flags |= 128, d = !0, qi(y, !1), o.lanes = 4194304);
          y.isBackwards ? (N.sibling = o.child, o.child = N) : (a = y.last, a !== null ? a.sibling = N : o.child = N, y.last = N)
        }
        return y.tail !== null ? (o = y.tail, y.rendering = o, y.tail = o.sibling, y.renderingStartTime = lt(), o.sibling = null, a = rt.current, Xe(rt, d ? a & 1 | 2 : a & 1), o) : (Rt(o), null);
      case 22:
      case 23:
        return Yd(), d = o.memoizedState !== null, r !== null && r.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (Jt & 1073741824) !== 0 && (Rt(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : Rt(o), null;
      case 24:
        return null;
      case 25:
        return null
    }
    throw Error(n(156, o.tag))
  }

  function A_(r, o) {
    switch (sd(o), o.tag) {
      case 1:
        return $t(o.type) && il(), r = o.flags, r & 65536 ? (o.flags = r & -65537 | 128, o) : null;
      case 3:
        return yo(), Ze(Bt), Ze(Et), yd(), r = o.flags, (r & 65536) !== 0 && (r & 128) === 0 ? (o.flags = r & -65537 | 128, o) : null;
      case 5:
        return md(o), null;
      case 13:
        if (Ze(rt), r = o.memoizedState, r !== null && r.dehydrated !== null) {
          if (o.alternate === null) throw Error(n(340));
          ho()
        }
        return r = o.flags, r & 65536 ? (o.flags = r & -65537 | 128, o) : null;
      case 19:
        return Ze(rt), null;
      case 4:
        return yo(), null;
      case 10:
        return ud(o.type._context), null;
      case 22:
      case 23:
        return Yd(), null;
      case 24:
        return null;
      default:
        return null
    }
  }
  var kl = !1,
    Tt = !1,
    M_ = typeof WeakSet == "function" ? WeakSet : Set,
    le = null;

  function xo(r, o) {
    var a = r.ref;
    if (a !== null)
      if (typeof a == "function") try {
        a(null)
      } catch (d) {
        it(r, o, d)
      } else a.current = null
  }

  function Dd(r, o, a) {
    try {
      a()
    } catch (d) {
      it(r, o, d)
    }
  }
  var qg = !1;

  function L_(r, o) {
    if (Yu = Ha, r = bm(), Uu(r)) {
      if ("selectionStart" in r) var a = {
        start: r.selectionStart,
        end: r.selectionEnd
      };
      else e: {
        a = (a = r.ownerDocument) && a.defaultView || window;
        var d = a.getSelection && a.getSelection();
        if (d && d.rangeCount !== 0) {
          a = d.anchorNode;
          var p = d.anchorOffset,
            y = d.focusNode;
          d = d.focusOffset;
          try {
            a.nodeType, y.nodeType
          } catch {
            a = null;
            break e
          }
          var N = 0,
            R = -1,
            O = -1,
            z = 0,
            Y = 0,
            G = r,
            K = null;
          t: for (;;) {
            for (var ie; G !== a || p !== 0 && G.nodeType !== 3 || (R = N + p), G !== y || d !== 0 && G.nodeType !== 3 || (O = N + d), G.nodeType === 3 && (N += G.nodeValue.length), (ie = G.firstChild) !== null;) K = G, G = ie;
            for (;;) {
              if (G === r) break t;
              if (K === a && ++z === p && (R = N), K === y && ++Y === d && (O = N), (ie = G.nextSibling) !== null) break;
              G = K, K = G.parentNode
            }
            G = ie
          }
          a = R === -1 || O === -1 ? null : {
            start: R,
            end: O
          }
        } else a = null
      }
      a = a || {
        start: 0,
        end: 0
      }
    } else a = null;
    for (Gu = {
        focusedElem: r,
        selectionRange: a
      }, Ha = !1, le = o; le !== null;)
      if (o = le, r = o.child, (o.subtreeFlags & 1028) !== 0 && r !== null) r.return = o, le = r;
      else
        for (; le !== null;) {
          o = le;
          try {
            var ue = o.alternate;
            if ((o.flags & 1024) !== 0) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (ue !== null) {
                  var he = ue.memoizedProps,
                    ct = ue.memoizedState,
                    $ = o.stateNode,
                    M = $.getSnapshotBeforeUpdate(o.elementType === o.type ? he : bn(o.type, he), ct);
                  $.__reactInternalSnapshotBeforeUpdate = M
                }
                break;
              case 3:
                var U = o.stateNode.containerInfo;
                U.nodeType === 1 ? U.textContent = "" : U.nodeType === 9 && U.documentElement && U.removeChild(U.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(n(163))
            }
          } catch (ee) {
            it(o, o.return, ee)
          }
          if (r = o.sibling, r !== null) {
            r.return = o.return, le = r;
            break
          }
          le = o.return
        }
    return ue = qg, qg = !1, ue
  }

  function Vi(r, o, a) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var p = d = d.next;
      do {
        if ((p.tag & r) === r) {
          var y = p.destroy;
          p.destroy = void 0, y !== void 0 && Dd(o, a, y)
        }
        p = p.next
      } while (p !== d)
    }
  }

  function jl(r, o) {
    if (o = o.updateQueue, o = o !== null ? o.lastEffect : null, o !== null) {
      var a = o = o.next;
      do {
        if ((a.tag & r) === r) {
          var d = a.create;
          a.destroy = d()
        }
        a = a.next
      } while (a !== o)
    }
  }

  function Fd(r) {
    var o = r.ref;
    if (o !== null) {
      var a = r.stateNode;
      switch (r.tag) {
        case 5:
          r = a;
          break;
        default:
          r = a
      }
      typeof o == "function" ? o(r) : o.current = r
    }
  }

  function Vg(r) {
    var o = r.alternate;
    o !== null && (r.alternate = null, Vg(o)), r.child = null, r.deletions = null, r.sibling = null, r.tag === 5 && (o = r.stateNode, o !== null && (delete o[In], delete o[Ai], delete o[ed], delete o[y_], delete o[v_])), r.stateNode = null, r.return = null, r.dependencies = null, r.memoizedProps = null, r.memoizedState = null, r.pendingProps = null, r.stateNode = null, r.updateQueue = null
  }

  function Wg(r) {
    return r.tag === 5 || r.tag === 3 || r.tag === 4
  }

  function Hg(r) {
    e: for (;;) {
      for (; r.sibling === null;) {
        if (r.return === null || Wg(r.return)) return null;
        r = r.return
      }
      for (r.sibling.return = r.return, r = r.sibling; r.tag !== 5 && r.tag !== 6 && r.tag !== 18;) {
        if (r.flags & 2 || r.child === null || r.tag === 4) continue e;
        r.child.return = r, r = r.child
      }
      if (!(r.flags & 2)) return r.stateNode
    }
  }

  function Bd(r, o, a) {
    var d = r.tag;
    if (d === 5 || d === 6) r = r.stateNode, o ? a.nodeType === 8 ? a.parentNode.insertBefore(r, o) : a.insertBefore(r, o) : (a.nodeType === 8 ? (o = a.parentNode, o.insertBefore(r, a)) : (o = a, o.appendChild(r)), a = a._reactRootContainer, a != null || o.onclick !== null || (o.onclick = sl));
    else if (d !== 4 && (r = r.child, r !== null))
      for (Bd(r, o, a), r = r.sibling; r !== null;) Bd(r, o, a), r = r.sibling
  }

  function $d(r, o, a) {
    var d = r.tag;
    if (d === 5 || d === 6) r = r.stateNode, o ? a.insertBefore(r, o) : a.appendChild(r);
    else if (d !== 4 && (r = r.child, r !== null))
      for ($d(r, o, a), r = r.sibling; r !== null;) $d(r, o, a), r = r.sibling
  }
  var Ct = null,
    Sn = !1;

  function Tr(r, o, a) {
    for (a = a.child; a !== null;) Kg(r, o, a), a = a.sibling
  }

  function Kg(r, o, a) {
    if (Ln && typeof Ln.onCommitFiberUnmount == "function") try {
      Ln.onCommitFiberUnmount($a, a)
    } catch {}
    switch (a.tag) {
      case 5:
        Tt || xo(a, o);
      case 6:
        var d = Ct,
          p = Sn;
        Ct = null, Tr(r, o, a), Ct = d, Sn = p, Ct !== null && (Sn ? (r = Ct, a = a.stateNode, r.nodeType === 8 ? r.parentNode.removeChild(a) : r.removeChild(a)) : Ct.removeChild(a.stateNode));
        break;
      case 18:
        Ct !== null && (Sn ? (r = Ct, a = a.stateNode, r.nodeType === 8 ? Zu(r.parentNode, a) : r.nodeType === 1 && Zu(r, a), Si(r)) : Zu(Ct, a.stateNode));
        break;
      case 4:
        d = Ct, p = Sn, Ct = a.stateNode.containerInfo, Sn = !0, Tr(r, o, a), Ct = d, Sn = p;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Tt && (d = a.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          p = d = d.next;
          do {
            var y = p,
              N = y.destroy;
            y = y.tag, N !== void 0 && ((y & 2) !== 0 || (y & 4) !== 0) && Dd(a, o, N), p = p.next
          } while (p !== d)
        }
        Tr(r, o, a);
        break;
      case 1:
        if (!Tt && (xo(a, o), d = a.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = a.memoizedProps, d.state = a.memoizedState, d.componentWillUnmount()
        } catch (R) {
          it(a, o, R)
        }
        Tr(r, o, a);
        break;
      case 21:
        Tr(r, o, a);
        break;
      case 22:
        a.mode & 1 ? (Tt = (d = Tt) || a.memoizedState !== null, Tr(r, o, a), Tt = d) : Tr(r, o, a);
        break;
      default:
        Tr(r, o, a)
    }
  }

  function Qg(r) {
    var o = r.updateQueue;
    if (o !== null) {
      r.updateQueue = null;
      var a = r.stateNode;
      a === null && (a = r.stateNode = new M_), o.forEach(function(d) {
        var p = V_.bind(null, r, d);
        a.has(d) || (a.add(d), d.then(p, p))
      })
    }
  }

  function _n(r, o) {
    var a = o.deletions;
    if (a !== null)
      for (var d = 0; d < a.length; d++) {
        var p = a[d];
        try {
          var y = r,
            N = o,
            R = N;
          e: for (; R !== null;) {
            switch (R.tag) {
              case 5:
                Ct = R.stateNode, Sn = !1;
                break e;
              case 3:
                Ct = R.stateNode.containerInfo, Sn = !0;
                break e;
              case 4:
                Ct = R.stateNode.containerInfo, Sn = !0;
                break e
            }
            R = R.return
          }
          if (Ct === null) throw Error(n(160));
          Kg(y, N, p), Ct = null, Sn = !1;
          var O = p.alternate;
          O !== null && (O.return = null), p.return = null
        } catch (z) {
          it(p, o, z)
        }
      }
    if (o.subtreeFlags & 12854)
      for (o = o.child; o !== null;) Yg(o, r), o = o.sibling
  }

  function Yg(r, o) {
    var a = r.alternate,
      d = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_n(o, r), Bn(r), d & 4) {
          try {
            Vi(3, r, r.return), jl(3, r)
          } catch (he) {
            it(r, r.return, he)
          }
          try {
            Vi(5, r, r.return)
          } catch (he) {
            it(r, r.return, he)
          }
        }
        break;
      case 1:
        _n(o, r), Bn(r), d & 512 && a !== null && xo(a, a.return);
        break;
      case 5:
        if (_n(o, r), Bn(r), d & 512 && a !== null && xo(a, a.return), r.flags & 32) {
          var p = r.stateNode;
          try {
            di(p, "")
          } catch (he) {
            it(r, r.return, he)
          }
        }
        if (d & 4 && (p = r.stateNode, p != null)) {
          var y = r.memoizedProps,
            N = a !== null ? a.memoizedProps : y,
            R = r.type,
            O = r.updateQueue;
          if (r.updateQueue = null, O !== null) try {
            R === "input" && y.type === "radio" && y.name != null && yr(p, y), yu(R, N);
            var z = yu(R, y);
            for (N = 0; N < O.length; N += 2) {
              var Y = O[N],
                G = O[N + 1];
              Y === "style" ? Tp(p, G) : Y === "dangerouslySetInnerHTML" ? Pp(p, G) : Y === "children" ? di(p, G) : E(p, Y, G, z)
            }
            switch (R) {
              case "input":
                Gn(p, y);
                break;
              case "textarea":
                kp(p, y);
                break;
              case "select":
                var K = p._wrapperState.wasMultiple;
                p._wrapperState.wasMultiple = !!y.multiple;
                var ie = y.value;
                ie != null ? Xs(p, !!y.multiple, ie, !1) : K !== !!y.multiple && (y.defaultValue != null ? Xs(p, !!y.multiple, y.defaultValue, !0) : Xs(p, !!y.multiple, y.multiple ? [] : "", !1))
            }
            p[Ai] = y
          } catch (he) {
            it(r, r.return, he)
          }
        }
        break;
      case 6:
        if (_n(o, r), Bn(r), d & 4) {
          if (r.stateNode === null) throw Error(n(162));
          p = r.stateNode, y = r.memoizedProps;
          try {
            p.nodeValue = y
          } catch (he) {
            it(r, r.return, he)
          }
        }
        break;
      case 3:
        if (_n(o, r), Bn(r), d & 4 && a !== null && a.memoizedState.isDehydrated) try {
          Si(o.containerInfo)
        } catch (he) {
          it(r, r.return, he)
        }
        break;
      case 4:
        _n(o, r), Bn(r);
        break;
      case 13:
        _n(o, r), Bn(r), p = r.child, p.flags & 8192 && (y = p.memoizedState !== null, p.stateNode.isHidden = y, !y || p.alternate !== null && p.alternate.memoizedState !== null || (qd = lt())), d & 4 && Qg(r);
        break;
      case 22:
        if (Y = a !== null && a.memoizedState !== null, r.mode & 1 ? (Tt = (z = Tt) || Y, _n(o, r), Tt = z) : _n(o, r), Bn(r), d & 8192) {
          if (z = r.memoizedState !== null, (r.stateNode.isHidden = z) && !Y && (r.mode & 1) !== 0)
            for (le = r, Y = r.child; Y !== null;) {
              for (G = le = Y; le !== null;) {
                switch (K = le, ie = K.child, K.tag) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Vi(4, K, K.return);
                    break;
                  case 1:
                    xo(K, K.return);
                    var ue = K.stateNode;
                    if (typeof ue.componentWillUnmount == "function") {
                      d = K, a = K.return;
                      try {
                        o = d, ue.props = o.memoizedProps, ue.state = o.memoizedState, ue.componentWillUnmount()
                      } catch (he) {
                        it(d, a, he)
                      }
                    }
                    break;
                  case 5:
                    xo(K, K.return);
                    break;
                  case 22:
                    if (K.memoizedState !== null) {
                      Jg(G);
                      continue
                    }
                }
                ie !== null ? (ie.return = K, le = ie) : Jg(G)
              }
              Y = Y.sibling
            }
          e: for (Y = null, G = r;;) {
            if (G.tag === 5) {
              if (Y === null) {
                Y = G;
                try {
                  p = G.stateNode, z ? (y = p.style, typeof y.setProperty == "function" ? y.setProperty("display", "none", "important") : y.display = "none") : (R = G.stateNode, O = G.memoizedProps.style, N = O != null && O.hasOwnProperty("display") ? O.display : null, R.style.display = Rp("display", N))
                } catch (he) {
                  it(r, r.return, he)
                }
              }
            } else if (G.tag === 6) {
              if (Y === null) try {
                G.stateNode.nodeValue = z ? "" : G.memoizedProps
              } catch (he) {
                it(r, r.return, he)
              }
            } else if ((G.tag !== 22 && G.tag !== 23 || G.memoizedState === null || G === r) && G.child !== null) {
              G.child.return = G, G = G.child;
              continue
            }
            if (G === r) break e;
            for (; G.sibling === null;) {
              if (G.return === null || G.return === r) break e;
              Y === G && (Y = null), G = G.return
            }
            Y === G && (Y = null), G.sibling.return = G.return, G = G.sibling
          }
        }
        break;
      case 19:
        _n(o, r), Bn(r), d & 4 && Qg(r);
        break;
      case 21:
        break;
      default:
        _n(o, r), Bn(r)
    }
  }

  function Bn(r) {
    var o = r.flags;
    if (o & 2) {
      try {
        e: {
          for (var a = r.return; a !== null;) {
            if (Wg(a)) {
              var d = a;
              break e
            }
            a = a.return
          }
          throw Error(n(160))
        }
        switch (d.tag) {
          case 5:
            var p = d.stateNode;
            d.flags & 32 && (di(p, ""), d.flags &= -33);
            var y = Hg(r);
            $d(r, y, p);
            break;
          case 3:
          case 4:
            var N = d.stateNode.containerInfo,
              R = Hg(r);
            Bd(r, R, N);
            break;
          default:
            throw Error(n(161))
        }
      }
      catch (O) {
        it(r, r.return, O)
      }
      r.flags &= -3
    }
    o & 4096 && (r.flags &= -4097)
  }

  function I_(r, o, a) {
    le = r, Gg(r)
  }

  function Gg(r, o, a) {
    for (var d = (r.mode & 1) !== 0; le !== null;) {
      var p = le,
        y = p.child;
      if (p.tag === 22 && d) {
        var N = p.memoizedState !== null || kl;
        if (!N) {
          var R = p.alternate,
            O = R !== null && R.memoizedState !== null || Tt;
          R = kl;
          var z = Tt;
          if (kl = N, (Tt = O) && !z)
            for (le = p; le !== null;) N = le, O = N.child, N.tag === 22 && N.memoizedState !== null ? Zg(p) : O !== null ? (O.return = N, le = O) : Zg(p);
          for (; y !== null;) le = y, Gg(y), y = y.sibling;
          le = p, kl = R, Tt = z
        }
        Xg(r)
      } else(p.subtreeFlags & 8772) !== 0 && y !== null ? (y.return = p, le = y) : Xg(r)
    }
  }

  function Xg(r) {
    for (; le !== null;) {
      var o = le;
      if ((o.flags & 8772) !== 0) {
        var a = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              Tt || jl(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !Tt)
                if (a === null) d.componentDidMount();
                else {
                  var p = o.elementType === o.type ? a.memoizedProps : bn(o.type, a.memoizedProps);
                  d.componentDidUpdate(p, a.memoizedState, d.__reactInternalSnapshotBeforeUpdate)
                } var y = o.updateQueue;
              y !== null && Jm(o, y, d);
              break;
            case 3:
              var N = o.updateQueue;
              if (N !== null) {
                if (a = null, o.child !== null) switch (o.child.tag) {
                  case 5:
                    a = o.child.stateNode;
                    break;
                  case 1:
                    a = o.child.stateNode
                }
                Jm(o, N, a)
              }
              break;
            case 5:
              var R = o.stateNode;
              if (a === null && o.flags & 4) {
                a = R;
                var O = o.memoizedProps;
                switch (o.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    O.autoFocus && a.focus();
                    break;
                  case "img":
                    O.src && (a.src = O.src)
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
              if (o.memoizedState === null) {
                var z = o.alternate;
                if (z !== null) {
                  var Y = z.memoizedState;
                  if (Y !== null) {
                    var G = Y.dehydrated;
                    G !== null && Si(G)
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
              throw Error(n(163))
          }
          Tt || o.flags & 512 && Fd(o)
        } catch (K) {
          it(o, o.return, K)
        }
      }
      if (o === r) {
        le = null;
        break
      }
      if (a = o.sibling, a !== null) {
        a.return = o.return, le = a;
        break
      }
      le = o.return
    }
  }

  function Jg(r) {
    for (; le !== null;) {
      var o = le;
      if (o === r) {
        le = null;
        break
      }
      var a = o.sibling;
      if (a !== null) {
        a.return = o.return, le = a;
        break
      }
      le = o.return
    }
  }

  function Zg(r) {
    for (; le !== null;) {
      var o = le;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var a = o.return;
            try {
              jl(4, o)
            } catch (O) {
              it(o, a, O)
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var p = o.return;
              try {
                d.componentDidMount()
              } catch (O) {
                it(o, p, O)
              }
            }
            var y = o.return;
            try {
              Fd(o)
            } catch (O) {
              it(o, y, O)
            }
            break;
          case 5:
            var N = o.return;
            try {
              Fd(o)
            } catch (O) {
              it(o, N, O)
            }
        }
      } catch (O) {
        it(o, o.return, O)
      }
      if (o === r) {
        le = null;
        break
      }
      var R = o.sibling;
      if (R !== null) {
        R.return = o.return, le = R;
        break
      }
      le = o.return
    }
  }
  var D_ = Math.ceil,
    El = j.ReactCurrentDispatcher,
    Ud = j.ReactCurrentOwner,
    un = j.ReactCurrentBatchConfig,
    ze = 0,
    St = null,
    ft = null,
    kt = 0,
    Jt = 0,
    wo = kr(0),
    yt = 0,
    Wi = null,
    ys = 0,
    Pl = 0,
    zd = 0,
    Hi = null,
    zt = null,
    qd = 0,
    bo = 1 / 0,
    sr = null,
    Rl = !1,
    Vd = null,
    Or = null,
    Tl = !1,
    Ar = null,
    Ol = 0,
    Ki = 0,
    Wd = null,
    Al = -1,
    Ml = 0;

  function It() {
    return (ze & 6) !== 0 ? lt() : Al !== -1 ? Al : Al = lt()
  }

  function Mr(r) {
    return (r.mode & 1) === 0 ? 1 : (ze & 2) !== 0 && kt !== 0 ? kt & -kt : w_.transition !== null ? (Ml === 0 && (Ml = Hp()), Ml) : (r = He, r !== 0 || (r = window.event, r = r === void 0 ? 16 : tm(r.type)), r)
  }

  function Nn(r, o, a, d) {
    if (50 < Ki) throw Ki = 0, Wd = null, Error(n(185));
    yi(r, a, d), ((ze & 2) === 0 || r !== St) && (r === St && ((ze & 2) === 0 && (Pl |= a), yt === 4 && Lr(r, kt)), qt(r, d), a === 1 && ze === 0 && (o.mode & 1) === 0 && (bo = lt() + 500, ll && Er()))
  }

  function qt(r, o) {
    var a = r.callbackNode;
    wS(r, o);
    var d = qa(r, r === St ? kt : 0);
    if (d === 0) a !== null && qp(a), r.callbackNode = null, r.callbackPriority = 0;
    else if (o = d & -d, r.callbackPriority !== o) {
      if (a != null && qp(a), o === 1) r.tag === 0 ? x_(ty.bind(null, r)) : $m(ty.bind(null, r)), m_(function() {
        (ze & 6) === 0 && Er()
      }), a = null;
      else {
        switch (Kp(d)) {
          case 1:
            a = Nu;
            break;
          case 4:
            a = Vp;
            break;
          case 16:
            a = Ba;
            break;
          case 536870912:
            a = Wp;
            break;
          default:
            a = Ba
        }
        a = cy(a, ey.bind(null, r))
      }
      r.callbackPriority = o, r.callbackNode = a
    }
  }

  function ey(r, o) {
    if (Al = -1, Ml = 0, (ze & 6) !== 0) throw Error(n(327));
    var a = r.callbackNode;
    if (So() && r.callbackNode !== a) return null;
    var d = qa(r, r === St ? kt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & r.expiredLanes) !== 0 || o) o = Ll(r, d);
    else {
      o = d;
      var p = ze;
      ze |= 2;
      var y = ry();
      (St !== r || kt !== o) && (sr = null, bo = lt() + 500, xs(r, o));
      do try {
        $_();
        break
      } catch (R) {
        ny(r, R)
      }
      while (!0);
      cd(), El.current = y, ze = p, ft !== null ? o = 0 : (St = null, kt = 0, o = yt)
    }
    if (o !== 0) {
      if (o === 2 && (p = Cu(r), p !== 0 && (d = p, o = Hd(r, p))), o === 1) throw a = Wi, xs(r, 0), Lr(r, d), qt(r, lt()), a;
      if (o === 6) Lr(r, d);
      else {
        if (p = r.current.alternate, (d & 30) === 0 && !F_(p) && (o = Ll(r, d), o === 2 && (y = Cu(r), y !== 0 && (d = y, o = Hd(r, y))), o === 1)) throw a = Wi, xs(r, 0), Lr(r, d), qt(r, lt()), a;
        switch (r.finishedWork = p, r.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(n(345));
          case 2:
            ws(r, zt, sr);
            break;
          case 3:
            if (Lr(r, d), (d & 130023424) === d && (o = qd + 500 - lt(), 10 < o)) {
              if (qa(r, 0) !== 0) break;
              if (p = r.suspendedLanes, (p & d) !== d) {
                It(), r.pingedLanes |= r.suspendedLanes & p;
                break
              }
              r.timeoutHandle = Ju(ws.bind(null, r, zt, sr), o);
              break
            }
            ws(r, zt, sr);
            break;
          case 4:
            if (Lr(r, d), (d & 4194240) === d) break;
            for (o = r.eventTimes, p = -1; 0 < d;) {
              var N = 31 - vn(d);
              y = 1 << N, N = o[N], N > p && (p = N), d &= ~y
            }
            if (d = p, d = lt() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * D_(d / 1960)) - d, 10 < d) {
              r.timeoutHandle = Ju(ws.bind(null, r, zt, sr), d);
              break
            }
            ws(r, zt, sr);
            break;
          case 5:
            ws(r, zt, sr);
            break;
          default:
            throw Error(n(329))
        }
      }
    }
    return qt(r, lt()), r.callbackNode === a ? ey.bind(null, r) : null
  }

  function Hd(r, o) {
    var a = Hi;
    return r.current.memoizedState.isDehydrated && (xs(r, o).flags |= 256), r = Ll(r, o), r !== 2 && (o = zt, zt = a, o !== null && Kd(o)), r
  }

  function Kd(r) {
    zt === null ? zt = r : zt.push.apply(zt, r)
  }

  function F_(r) {
    for (var o = r;;) {
      if (o.flags & 16384) {
        var a = o.updateQueue;
        if (a !== null && (a = a.stores, a !== null))
          for (var d = 0; d < a.length; d++) {
            var p = a[d],
              y = p.getSnapshot;
            p = p.value;
            try {
              if (!xn(y(), p)) return !1
            } catch {
              return !1
            }
          }
      }
      if (a = o.child, o.subtreeFlags & 16384 && a !== null) a.return = o, o = a;
      else {
        if (o === r) break;
        for (; o.sibling === null;) {
          if (o.return === null || o.return === r) return !0;
          o = o.return
        }
        o.sibling.return = o.return, o = o.sibling
      }
    }
    return !0
  }

  function Lr(r, o) {
    for (o &= ~zd, o &= ~Pl, r.suspendedLanes |= o, r.pingedLanes &= ~o, r = r.expirationTimes; 0 < o;) {
      var a = 31 - vn(o),
        d = 1 << a;
      r[a] = -1, o &= ~d
    }
  }

  function ty(r) {
    if ((ze & 6) !== 0) throw Error(n(327));
    So();
    var o = qa(r, 0);
    if ((o & 1) === 0) return qt(r, lt()), null;
    var a = Ll(r, o);
    if (r.tag !== 0 && a === 2) {
      var d = Cu(r);
      d !== 0 && (o = d, a = Hd(r, d))
    }
    if (a === 1) throw a = Wi, xs(r, 0), Lr(r, o), qt(r, lt()), a;
    if (a === 6) throw Error(n(345));
    return r.finishedWork = r.current.alternate, r.finishedLanes = o, ws(r, zt, sr), qt(r, lt()), null
  }

  function Qd(r, o) {
    var a = ze;
    ze |= 1;
    try {
      return r(o)
    } finally {
      ze = a, ze === 0 && (bo = lt() + 500, ll && Er())
    }
  }

  function vs(r) {
    Ar !== null && Ar.tag === 0 && (ze & 6) === 0 && So();
    var o = ze;
    ze |= 1;
    var a = un.transition,
      d = He;
    try {
      if (un.transition = null, He = 1, r) return r()
    } finally {
      He = d, un.transition = a, ze = o, (ze & 6) === 0 && Er()
    }
  }

  function Yd() {
    Jt = wo.current, Ze(wo)
  }

  function xs(r, o) {
    r.finishedWork = null, r.finishedLanes = 0;
    var a = r.timeoutHandle;
    if (a !== -1 && (r.timeoutHandle = -1, p_(a)), ft !== null)
      for (a = ft.return; a !== null;) {
        var d = a;
        switch (sd(d), d.tag) {
          case 1:
            d = d.type.childContextTypes, d != null && il();
            break;
          case 3:
            yo(), Ze(Bt), Ze(Et), yd();
            break;
          case 5:
            md(d);
            break;
          case 4:
            yo();
            break;
          case 13:
            Ze(rt);
            break;
          case 19:
            Ze(rt);
            break;
          case 10:
            ud(d.type._context);
            break;
          case 22:
          case 23:
            Yd()
        }
        a = a.return
      }
    if (St = r, ft = r = Ir(r.current, null), kt = Jt = o, yt = 0, Wi = null, zd = Pl = ys = 0, zt = Hi = null, ps !== null) {
      for (o = 0; o < ps.length; o++)
        if (a = ps[o], d = a.interleaved, d !== null) {
          a.interleaved = null;
          var p = d.next,
            y = a.pending;
          if (y !== null) {
            var N = y.next;
            y.next = p, d.next = N
          }
          a.pending = d
        } ps = null
    }
    return r
  }

  function ny(r, o) {
    do {
      var a = ft;
      try {
        if (cd(), vl.current = Sl, xl) {
          for (var d = st.memoizedState; d !== null;) {
            var p = d.queue;
            p !== null && (p.pending = null), d = d.next
          }
          xl = !1
        }
        if (gs = 0, bt = gt = st = null, Bi = !1, $i = 0, Ud.current = null, a === null || a.return === null) {
          yt = 1, Wi = o, ft = null;
          break
        }
        e: {
          var y = r,
            N = a.return,
            R = a,
            O = o;
          if (o = kt, R.flags |= 32768, O !== null && typeof O == "object" && typeof O.then == "function") {
            var z = O,
              Y = R,
              G = Y.tag;
            if ((Y.mode & 1) === 0 && (G === 0 || G === 11 || G === 15)) {
              var K = Y.alternate;
              K ? (Y.updateQueue = K.updateQueue, Y.memoizedState = K.memoizedState, Y.lanes = K.lanes) : (Y.updateQueue = null, Y.memoizedState = null)
            }
            var ie = jg(N);
            if (ie !== null) {
              ie.flags &= -257, Eg(ie, N, R, y, o), ie.mode & 1 && kg(y, z, o), o = ie, O = z;
              var ue = o.updateQueue;
              if (ue === null) {
                var he = new Set;
                he.add(O), o.updateQueue = he
              } else ue.add(O);
              break e
            } else {
              if ((o & 1) === 0) {
                kg(y, z, o), Gd();
                break e
              }
              O = Error(n(426))
            }
          } else if (et && R.mode & 1) {
            var ct = jg(N);
            if (ct !== null) {
              (ct.flags & 65536) === 0 && (ct.flags |= 256), Eg(ct, N, R, y, o), ad(vo(O, R));
              break e
            }
          }
          y = O = vo(O, R),
          yt !== 4 && (yt = 2),
          Hi === null ? Hi = [y] : Hi.push(y),
          y = N;do {
            switch (y.tag) {
              case 3:
                y.flags |= 65536, o &= -o, y.lanes |= o;
                var $ = Ng(y, O, o);
                Xm(y, $);
                break e;
              case 1:
                R = O;
                var M = y.type,
                  U = y.stateNode;
                if ((y.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || U !== null && typeof U.componentDidCatch == "function" && (Or === null || !Or.has(U)))) {
                  y.flags |= 65536, o &= -o, y.lanes |= o;
                  var ee = Cg(y, R, o);
                  Xm(y, ee);
                  break e
                }
            }
            y = y.return
          } while (y !== null)
        }
        oy(a)
      } catch (me) {
        o = me, ft === a && a !== null && (ft = a = a.return);
        continue
      }
      break
    } while (!0)
  }

  function ry() {
    var r = El.current;
    return El.current = Sl, r === null ? Sl : r
  }

  function Gd() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), St === null || (ys & 268435455) === 0 && (Pl & 268435455) === 0 || Lr(St, kt)
  }

  function Ll(r, o) {
    var a = ze;
    ze |= 2;
    var d = ry();
    (St !== r || kt !== o) && (sr = null, xs(r, o));
    do try {
      B_();
      break
    } catch (p) {
      ny(r, p)
    }
    while (!0);
    if (cd(), ze = a, El.current = d, ft !== null) throw Error(n(261));
    return St = null, kt = 0, yt
  }

  function B_() {
    for (; ft !== null;) sy(ft)
  }

  function $_() {
    for (; ft !== null && !dS();) sy(ft)
  }

  function sy(r) {
    var o = ly(r.alternate, r, Jt);
    r.memoizedProps = r.pendingProps, o === null ? oy(r) : ft = o, Ud.current = null
  }

  function oy(r) {
    var o = r;
    do {
      var a = o.alternate;
      if (r = o.return, (o.flags & 32768) === 0) {
        if (a = O_(a, o, Jt), a !== null) {
          ft = a;
          return
        }
      } else {
        if (a = A_(a, o), a !== null) {
          a.flags &= 32767, ft = a;
          return
        }
        if (r !== null) r.flags |= 32768, r.subtreeFlags = 0, r.deletions = null;
        else {
          yt = 6, ft = null;
          return
        }
      }
      if (o = o.sibling, o !== null) {
        ft = o;
        return
      }
      ft = o = r
    } while (o !== null);
    yt === 0 && (yt = 5)
  }

  function ws(r, o, a) {
    var d = He,
      p = un.transition;
    try {
      un.transition = null, He = 1, U_(r, o, a, d)
    } finally {
      un.transition = p, He = d
    }
    return null
  }

  function U_(r, o, a, d) {
    do So(); while (Ar !== null);
    if ((ze & 6) !== 0) throw Error(n(327));
    a = r.finishedWork;
    var p = r.finishedLanes;
    if (a === null) return null;
    if (r.finishedWork = null, r.finishedLanes = 0, a === r.current) throw Error(n(177));
    r.callbackNode = null, r.callbackPriority = 0;
    var y = a.lanes | a.childLanes;
    if (bS(r, y), r === St && (ft = St = null, kt = 0), (a.subtreeFlags & 2064) === 0 && (a.flags & 2064) === 0 || Tl || (Tl = !0, cy(Ba, function() {
        return So(), null
      })), y = (a.flags & 15990) !== 0, (a.subtreeFlags & 15990) !== 0 || y) {
      y = un.transition, un.transition = null;
      var N = He;
      He = 1;
      var R = ze;
      ze |= 4, Ud.current = null, L_(r, a), Yg(a, r), a_(Gu), Ha = !!Yu, Gu = Yu = null, r.current = a, I_(a), fS(), ze = R, He = N, un.transition = y
    } else r.current = a;
    if (Tl && (Tl = !1, Ar = r, Ol = p), y = r.pendingLanes, y === 0 && (Or = null), mS(a.stateNode), qt(r, lt()), o !== null)
      for (d = r.onRecoverableError, a = 0; a < o.length; a++) p = o[a], d(p.value, {
        componentStack: p.stack,
        digest: p.digest
      });
    if (Rl) throw Rl = !1, r = Vd, Vd = null, r;
    return (Ol & 1) !== 0 && r.tag !== 0 && So(), y = r.pendingLanes, (y & 1) !== 0 ? r === Wd ? Ki++ : (Ki = 0, Wd = r) : Ki = 0, Er(), null
  }

  function So() {
    if (Ar !== null) {
      var r = Kp(Ol),
        o = un.transition,
        a = He;
      try {
        if (un.transition = null, He = 16 > r ? 16 : r, Ar === null) var d = !1;
        else {
          if (r = Ar, Ar = null, Ol = 0, (ze & 6) !== 0) throw Error(n(331));
          var p = ze;
          for (ze |= 4, le = r.current; le !== null;) {
            var y = le,
              N = y.child;
            if ((le.flags & 16) !== 0) {
              var R = y.deletions;
              if (R !== null) {
                for (var O = 0; O < R.length; O++) {
                  var z = R[O];
                  for (le = z; le !== null;) {
                    var Y = le;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Vi(8, Y, y)
                    }
                    var G = Y.child;
                    if (G !== null) G.return = Y, le = G;
                    else
                      for (; le !== null;) {
                        Y = le;
                        var K = Y.sibling,
                          ie = Y.return;
                        if (Vg(Y), Y === z) {
                          le = null;
                          break
                        }
                        if (K !== null) {
                          K.return = ie, le = K;
                          break
                        }
                        le = ie
                      }
                  }
                }
                var ue = y.alternate;
                if (ue !== null) {
                  var he = ue.child;
                  if (he !== null) {
                    ue.child = null;
                    do {
                      var ct = he.sibling;
                      he.sibling = null, he = ct
                    } while (he !== null)
                  }
                }
                le = y
              }
            }
            if ((y.subtreeFlags & 2064) !== 0 && N !== null) N.return = y, le = N;
            else e: for (; le !== null;) {
              if (y = le, (y.flags & 2048) !== 0) switch (y.tag) {
                case 0:
                case 11:
                case 15:
                  Vi(9, y, y.return)
              }
              var $ = y.sibling;
              if ($ !== null) {
                $.return = y.return, le = $;
                break e
              }
              le = y.return
            }
          }
          var M = r.current;
          for (le = M; le !== null;) {
            N = le;
            var U = N.child;
            if ((N.subtreeFlags & 2064) !== 0 && U !== null) U.return = N, le = U;
            else e: for (N = M; le !== null;) {
              if (R = le, (R.flags & 2048) !== 0) try {
                switch (R.tag) {
                  case 0:
                  case 11:
                  case 15:
                    jl(9, R)
                }
              } catch (me) {
                it(R, R.return, me)
              }
              if (R === N) {
                le = null;
                break e
              }
              var ee = R.sibling;
              if (ee !== null) {
                ee.return = R.return, le = ee;
                break e
              }
              le = R.return
            }
          }
          if (ze = p, Er(), Ln && typeof Ln.onPostCommitFiberRoot == "function") try {
            Ln.onPostCommitFiberRoot($a, r)
          } catch {}
          d = !0
        }
        return d
      } finally {
        He = a, un.transition = o
      }
    }
    return !1
  }

  function iy(r, o, a) {
    o = vo(a, o), o = Ng(r, o, 1), r = Rr(r, o, 1), o = It(), r !== null && (yi(r, 1, o), qt(r, o))
  }

  function it(r, o, a) {
    if (r.tag === 3) iy(r, r, a);
    else
      for (; o !== null;) {
        if (o.tag === 3) {
          iy(o, r, a);
          break
        } else if (o.tag === 1) {
          var d = o.stateNode;
          if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (Or === null || !Or.has(d))) {
            r = vo(a, r), r = Cg(o, r, 1), o = Rr(o, r, 1), r = It(), o !== null && (yi(o, 1, r), qt(o, r));
            break
          }
        }
        o = o.return
      }
  }

  function z_(r, o, a) {
    var d = r.pingCache;
    d !== null && d.delete(o), o = It(), r.pingedLanes |= r.suspendedLanes & a, St === r && (kt & a) === a && (yt === 4 || yt === 3 && (kt & 130023424) === kt && 500 > lt() - qd ? xs(r, 0) : zd |= a), qt(r, o)
  }

  function ay(r, o) {
    o === 0 && ((r.mode & 1) === 0 ? o = 1 : (o = za, za <<= 1, (za & 130023424) === 0 && (za = 4194304)));
    var a = It();
    r = tr(r, o), r !== null && (yi(r, o, a), qt(r, a))
  }

  function q_(r) {
    var o = r.memoizedState,
      a = 0;
    o !== null && (a = o.retryLane), ay(r, a)
  }

  function V_(r, o) {
    var a = 0;
    switch (r.tag) {
      case 13:
        var d = r.stateNode,
          p = r.memoizedState;
        p !== null && (a = p.retryLane);
        break;
      case 19:
        d = r.stateNode;
        break;
      default:
        throw Error(n(314))
    }
    d !== null && d.delete(o), ay(r, a)
  }
  var ly;
  ly = function(r, o, a) {
    if (r !== null)
      if (r.memoizedProps !== o.pendingProps || Bt.current) Ut = !0;
      else {
        if ((r.lanes & a) === 0 && (o.flags & 128) === 0) return Ut = !1, T_(r, o, a);
        Ut = (r.flags & 131072) !== 0
      }
    else Ut = !1, et && (o.flags & 1048576) !== 0 && Um(o, ul, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        Cl(r, o), r = o.pendingProps;
        var p = co(o, Et.current);
        go(o, a), p = wd(null, o, d, r, p, a);
        var y = bd();
        return o.flags |= 1, typeof p == "object" && p !== null && typeof p.render == "function" && p.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, $t(d) ? (y = !0, al(o)) : y = !1, o.memoizedState = p.state !== null && p.state !== void 0 ? p.state : null, hd(o), p.updater = _l, o.stateNode = p, p._reactInternals = o, jd(o, d, r, a), o = Td(null, o, d, !0, y, a)) : (o.tag = 0, et && y && rd(o), Lt(null, o, p, a), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (Cl(r, o), r = o.pendingProps, p = d._init, d = p(d._payload), o.type = d, p = o.tag = H_(d), r = bn(d, r), p) {
            case 0:
              o = Rd(null, o, d, r, a);
              break e;
            case 1:
              o = Mg(null, o, d, r, a);
              break e;
            case 11:
              o = Pg(null, o, d, r, a);
              break e;
            case 14:
              o = Rg(null, o, d, bn(d.type, r), a);
              break e
          }
          throw Error(n(306, d, ""))
        }
        return o;
      case 0:
        return d = o.type, p = o.pendingProps, p = o.elementType === d ? p : bn(d, p), Rd(r, o, d, p, a);
      case 1:
        return d = o.type, p = o.pendingProps, p = o.elementType === d ? p : bn(d, p), Mg(r, o, d, p, a);
      case 3:
        e: {
          if (Lg(o), r === null) throw Error(n(387));d = o.pendingProps,
          y = o.memoizedState,
          p = y.element,
          Gm(r, o),
          gl(o, d, null, a);
          var N = o.memoizedState;
          if (d = N.element, y.isDehydrated)
            if (y = {
                element: d,
                isDehydrated: !1,
                cache: N.cache,
                pendingSuspenseBoundaries: N.pendingSuspenseBoundaries,
                transitions: N.transitions
              }, o.updateQueue.baseState = y, o.memoizedState = y, o.flags & 256) {
              p = vo(Error(n(423)), o), o = Ig(r, o, d, a, p);
              break e
            } else if (d !== p) {
            p = vo(Error(n(424)), o), o = Ig(r, o, d, a, p);
            break e
          } else
            for (Xt = Cr(o.stateNode.containerInfo.firstChild), Gt = o, et = !0, wn = null, a = Qm(o, null, d, a), o.child = a; a;) a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (ho(), d === p) {
              o = rr(r, o, a);
              break e
            }
            Lt(r, o, d, a)
          }
          o = o.child
        }
        return o;
      case 5:
        return Zm(o), r === null && id(o), d = o.type, p = o.pendingProps, y = r !== null ? r.memoizedProps : null, N = p.children, Xu(d, p) ? N = null : y !== null && Xu(d, y) && (o.flags |= 32), Ag(r, o), Lt(r, o, N, a), o.child;
      case 6:
        return r === null && id(o), null;
      case 13:
        return Dg(r, o, a);
      case 4:
        return pd(o, o.stateNode.containerInfo), d = o.pendingProps, r === null ? o.child = po(o, null, d, a) : Lt(r, o, d, a), o.child;
      case 11:
        return d = o.type, p = o.pendingProps, p = o.elementType === d ? p : bn(d, p), Pg(r, o, d, p, a);
      case 7:
        return Lt(r, o, o.pendingProps, a), o.child;
      case 8:
        return Lt(r, o, o.pendingProps.children, a), o.child;
      case 12:
        return Lt(r, o, o.pendingProps.children, a), o.child;
      case 10:
        e: {
          if (d = o.type._context, p = o.pendingProps, y = o.memoizedProps, N = p.value, Xe(hl, d._currentValue), d._currentValue = N, y !== null)
            if (xn(y.value, N)) {
              if (y.children === p.children && !Bt.current) {
                o = rr(r, o, a);
                break e
              }
            } else
              for (y = o.child, y !== null && (y.return = o); y !== null;) {
                var R = y.dependencies;
                if (R !== null) {
                  N = y.child;
                  for (var O = R.firstContext; O !== null;) {
                    if (O.context === d) {
                      if (y.tag === 1) {
                        O = nr(-1, a & -a), O.tag = 2;
                        var z = y.updateQueue;
                        if (z !== null) {
                          z = z.shared;
                          var Y = z.pending;
                          Y === null ? O.next = O : (O.next = Y.next, Y.next = O), z.pending = O
                        }
                      }
                      y.lanes |= a, O = y.alternate, O !== null && (O.lanes |= a), dd(y.return, a, o), R.lanes |= a;
                      break
                    }
                    O = O.next
                  }
                } else if (y.tag === 10) N = y.type === o.type ? null : y.child;
                else if (y.tag === 18) {
                  if (N = y.return, N === null) throw Error(n(341));
                  N.lanes |= a, R = N.alternate, R !== null && (R.lanes |= a), dd(N, a, o), N = y.sibling
                } else N = y.child;
                if (N !== null) N.return = y;
                else
                  for (N = y; N !== null;) {
                    if (N === o) {
                      N = null;
                      break
                    }
                    if (y = N.sibling, y !== null) {
                      y.return = N.return, N = y;
                      break
                    }
                    N = N.return
                  }
                y = N
              }
          Lt(r, o, p.children, a),
          o = o.child
        }
        return o;
      case 9:
        return p = o.type, d = o.pendingProps.children, go(o, a), p = ln(p), d = d(p), o.flags |= 1, Lt(r, o, d, a), o.child;
      case 14:
        return d = o.type, p = bn(d, o.pendingProps), p = bn(d.type, p), Rg(r, o, d, p, a);
      case 15:
        return Tg(r, o, o.type, o.pendingProps, a);
      case 17:
        return d = o.type, p = o.pendingProps, p = o.elementType === d ? p : bn(d, p), Cl(r, o), o.tag = 1, $t(d) ? (r = !0, al(o)) : r = !1, go(o, a), Sg(o, d, p), jd(o, d, p, a), Td(null, o, d, !0, r, a);
      case 19:
        return Bg(r, o, a);
      case 22:
        return Og(r, o, a)
    }
    throw Error(n(156, o.tag))
  };

  function cy(r, o) {
    return zp(r, o)
  }

  function W_(r, o, a, d) {
    this.tag = r, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
  }

  function dn(r, o, a, d) {
    return new W_(r, o, a, d)
  }

  function Xd(r) {
    return r = r.prototype, !(!r || !r.isReactComponent)
  }

  function H_(r) {
    if (typeof r == "function") return Xd(r) ? 1 : 0;
    if (r != null) {
      if (r = r.$$typeof, r === ae) return 11;
      if (r === ce) return 14
    }
    return 2
  }

  function Ir(r, o) {
    var a = r.alternate;
    return a === null ? (a = dn(r.tag, o, r.key, r.mode), a.elementType = r.elementType, a.type = r.type, a.stateNode = r.stateNode, a.alternate = r, r.alternate = a) : (a.pendingProps = o, a.type = r.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = r.flags & 14680064, a.childLanes = r.childLanes, a.lanes = r.lanes, a.child = r.child, a.memoizedProps = r.memoizedProps, a.memoizedState = r.memoizedState, a.updateQueue = r.updateQueue, o = r.dependencies, a.dependencies = o === null ? null : {
      lanes: o.lanes,
      firstContext: o.firstContext
    }, a.sibling = r.sibling, a.index = r.index, a.ref = r.ref, a
  }

  function Il(r, o, a, d, p, y) {
    var N = 2;
    if (d = r, typeof r == "function") Xd(r) && (N = 1);
    else if (typeof r == "string") N = 5;
    else e: switch (r) {
      case A:
        return bs(a.children, p, y, o);
      case F:
        N = 8, p |= 8;
        break;
      case Q:
        return r = dn(12, a, o, p | 2), r.elementType = Q, r.lanes = y, r;
      case B:
        return r = dn(13, a, o, p), r.elementType = B, r.lanes = y, r;
      case Z:
        return r = dn(19, a, o, p), r.elementType = Z, r.lanes = y, r;
      case oe:
        return Dl(a, p, y, o);
      default:
        if (typeof r == "object" && r !== null) switch (r.$$typeof) {
          case te:
            N = 10;
            break e;
          case X:
            N = 9;
            break e;
          case ae:
            N = 11;
            break e;
          case ce:
            N = 14;
            break e;
          case J:
            N = 16, d = null;
            break e
        }
        throw Error(n(130, r == null ? r : typeof r, ""))
    }
    return o = dn(N, a, o, p), o.elementType = r, o.type = d, o.lanes = y, o
  }

  function bs(r, o, a, d) {
    return r = dn(7, r, d, o), r.lanes = a, r
  }

  function Dl(r, o, a, d) {
    return r = dn(22, r, d, o), r.elementType = oe, r.lanes = a, r.stateNode = {
      isHidden: !1
    }, r
  }

  function Jd(r, o, a) {
    return r = dn(6, r, null, o), r.lanes = a, r
  }

  function Zd(r, o, a) {
    return o = dn(4, r.children !== null ? r.children : [], r.key, o), o.lanes = a, o.stateNode = {
      containerInfo: r.containerInfo,
      pendingChildren: null,
      implementation: r.implementation
    }, o
  }

  function K_(r, o, a, d, p) {
    this.tag = o, this.containerInfo = r, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ku(0), this.expirationTimes = ku(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ku(0), this.identifierPrefix = d, this.onRecoverableError = p, this.mutableSourceEagerHydrationData = null
  }

  function ef(r, o, a, d, p, y, N, R, O) {
    return r = new K_(r, o, a, R, O), o === 1 ? (o = 1, y === !0 && (o |= 8)) : o = 0, y = dn(3, null, null, o), r.current = y, y.stateNode = r, y.memoizedState = {
      element: d,
      isDehydrated: a,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null
    }, hd(y), r
  }

  function Q_(r, o, a) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: D,
      key: d == null ? null : "" + d,
      children: r,
      containerInfo: o,
      implementation: a
    }
  }

  function uy(r) {
    if (!r) return jr;
    r = r._reactInternals;
    e: {
      if (cs(r) !== r || r.tag !== 1) throw Error(n(170));
      var o = r;do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if ($t(o.type)) {
              o = o.stateNode.__reactInternalMemoizedMergedChildContext;
              break e
            }
        }
        o = o.return
      } while (o !== null);
      throw Error(n(171))
    }
    if (r.tag === 1) {
      var a = r.type;
      if ($t(a)) return Fm(r, a, o)
    }
    return o
  }

  function dy(r, o, a, d, p, y, N, R, O) {
    return r = ef(a, d, !0, r, p, y, N, R, O), r.context = uy(null), a = r.current, d = It(), p = Mr(a), y = nr(d, p), y.callback = o ?? null, Rr(a, y, p), r.current.lanes = p, yi(r, p, d), qt(r, d), r
  }

  function Fl(r, o, a, d) {
    var p = o.current,
      y = It(),
      N = Mr(p);
    return a = uy(a), o.context === null ? o.context = a : o.pendingContext = a, o = nr(y, N), o.payload = {
      element: r
    }, d = d === void 0 ? null : d, d !== null && (o.callback = d), r = Rr(p, o, N), r !== null && (Nn(r, p, N, y), ml(r, p, N)), N
  }

  function Bl(r) {
    if (r = r.current, !r.child) return null;
    switch (r.child.tag) {
      case 5:
        return r.child.stateNode;
      default:
        return r.child.stateNode
    }
  }

  function fy(r, o) {
    if (r = r.memoizedState, r !== null && r.dehydrated !== null) {
      var a = r.retryLane;
      r.retryLane = a !== 0 && a < o ? a : o
    }
  }

  function tf(r, o) {
    fy(r, o), (r = r.alternate) && fy(r, o)
  }

  function Y_() {
    return null
  }
  var hy = typeof reportError == "function" ? reportError : function(r) {
    console.error(r)
  };

  function nf(r) {
    this._internalRoot = r
  }
  $l.prototype.render = nf.prototype.render = function(r) {
    var o = this._internalRoot;
    if (o === null) throw Error(n(409));
    Fl(r, o, null, null)
  }, $l.prototype.unmount = nf.prototype.unmount = function() {
    var r = this._internalRoot;
    if (r !== null) {
      this._internalRoot = null;
      var o = r.containerInfo;
      vs(function() {
        Fl(null, r, null, null)
      }), o[Xn] = null
    }
  };

  function $l(r) {
    this._internalRoot = r
  }
  $l.prototype.unstable_scheduleHydration = function(r) {
    if (r) {
      var o = Gp();
      r = {
        blockedOn: null,
        target: r,
        priority: o
      };
      for (var a = 0; a < Sr.length && o !== 0 && o < Sr[a].priority; a++);
      Sr.splice(a, 0, r), a === 0 && Zp(r)
    }
  };

  function rf(r) {
    return !(!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11)
  }

  function Ul(r) {
    return !(!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11 && (r.nodeType !== 8 || r.nodeValue !== " react-mount-point-unstable "))
  }

  function py() {}

  function G_(r, o, a, d, p) {
    if (p) {
      if (typeof d == "function") {
        var y = d;
        d = function() {
          var z = Bl(N);
          y.call(z)
        }
      }
      var N = dy(o, d, r, 0, null, !1, !1, "", py);
      return r._reactRootContainer = N, r[Xn] = N.current, Ti(r.nodeType === 8 ? r.parentNode : r), vs(), N
    }
    for (; p = r.lastChild;) r.removeChild(p);
    if (typeof d == "function") {
      var R = d;
      d = function() {
        var z = Bl(O);
        R.call(z)
      }
    }
    var O = ef(r, 0, !1, null, null, !1, !1, "", py);
    return r._reactRootContainer = O, r[Xn] = O.current, Ti(r.nodeType === 8 ? r.parentNode : r), vs(function() {
      Fl(o, O, a, d)
    }), O
  }

  function zl(r, o, a, d, p) {
    var y = a._reactRootContainer;
    if (y) {
      var N = y;
      if (typeof p == "function") {
        var R = p;
        p = function() {
          var O = Bl(N);
          R.call(O)
        }
      }
      Fl(o, N, r, p)
    } else N = G_(a, o, r, p, d);
    return Bl(N)
  }
  Qp = function(r) {
    switch (r.tag) {
      case 3:
        var o = r.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var a = gi(o.pendingLanes);
          a !== 0 && (ju(o, a | 1), qt(o, lt()), (ze & 6) === 0 && (bo = lt() + 500, Er()))
        }
        break;
      case 13:
        vs(function() {
          var d = tr(r, 1);
          if (d !== null) {
            var p = It();
            Nn(d, r, 1, p)
          }
        }), tf(r, 1)
    }
  }, Eu = function(r) {
    if (r.tag === 13) {
      var o = tr(r, 134217728);
      if (o !== null) {
        var a = It();
        Nn(o, r, 134217728, a)
      }
      tf(r, 134217728)
    }
  }, Yp = function(r) {
    if (r.tag === 13) {
      var o = Mr(r),
        a = tr(r, o);
      if (a !== null) {
        var d = It();
        Nn(a, r, o, d)
      }
      tf(r, o)
    }
  }, Gp = function() {
    return He
  }, Xp = function(r, o) {
    var a = He;
    try {
      return He = r, o()
    } finally {
      He = a
    }
  }, wu = function(r, o, a) {
    switch (o) {
      case "input":
        if (Gn(r, a), o = a.name, a.type === "radio" && o != null) {
          for (a = r; a.parentNode;) a = a.parentNode;
          for (a = a.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < a.length; o++) {
            var d = a[o];
            if (d !== r && d.form === r.form) {
              var p = ol(d);
              if (!p) throw Error(n(90));
              Ie(d), Gn(d, p)
            }
          }
        }
        break;
      case "textarea":
        kp(r, a);
        break;
      case "select":
        o = a.value, o != null && Xs(r, !!a.multiple, o, !1)
    }
  }, Lp = Qd, Ip = vs;
  var X_ = {
      usingClientEntryPoint: !1,
      Events: [Mi, ao, ol, Ap, Mp, Qd]
    },
    Qi = {
      findFiberByHostInstance: us,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom"
    },
    J_ = {
      bundleType: Qi.bundleType,
      version: Qi.version,
      rendererPackageName: Qi.rendererPackageName,
      rendererConfig: Qi.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: j.ReactCurrentDispatcher,
      findHostInstanceByFiber: function(r) {
        return r = $p(r), r === null ? null : r.stateNode
      },
      findFiberByHostInstance: Qi.findFiberByHostInstance || Y_,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ql = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ql.isDisabled && ql.supportsFiber) try {
      $a = ql.inject(J_), Ln = ql
    } catch {}
  }
  return Vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = X_, Vt.createPortal = function(r, o) {
    var a = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!rf(o)) throw Error(n(200));
    return Q_(r, o, null, a)
  }, Vt.createRoot = function(r, o) {
    if (!rf(r)) throw Error(n(299));
    var a = !1,
      d = "",
      p = hy;
    return o != null && (o.unstable_strictMode === !0 && (a = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (p = o.onRecoverableError)), o = ef(r, 1, !1, null, null, a, !1, d, p), r[Xn] = o.current, Ti(r.nodeType === 8 ? r.parentNode : r), new nf(o)
  }, Vt.findDOMNode = function(r) {
    if (r == null) return null;
    if (r.nodeType === 1) return r;
    var o = r._reactInternals;
    if (o === void 0) throw typeof r.render == "function" ? Error(n(188)) : (r = Object.keys(r).join(","), Error(n(268, r)));
    return r = $p(o), r = r === null ? null : r.stateNode, r
  }, Vt.flushSync = function(r) {
    return vs(r)
  }, Vt.hydrate = function(r, o, a) {
    if (!Ul(o)) throw Error(n(200));
    return zl(null, r, o, !0, a)
  }, Vt.hydrateRoot = function(r, o, a) {
    if (!rf(r)) throw Error(n(405));
    var d = a != null && a.hydratedSources || null,
      p = !1,
      y = "",
      N = hy;
    if (a != null && (a.unstable_strictMode === !0 && (p = !0), a.identifierPrefix !== void 0 && (y = a.identifierPrefix), a.onRecoverableError !== void 0 && (N = a.onRecoverableError)), o = dy(o, null, r, 1, a ?? null, p, !1, y, N), r[Xn] = o.current, Ti(r), d)
      for (r = 0; r < d.length; r++) a = d[r], p = a._getVersion, p = p(a._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [a, p] : o.mutableSourceEagerHydrationData.push(a, p);
    return new $l(o)
  }, Vt.render = function(r, o, a) {
    if (!Ul(o)) throw Error(n(200));
    return zl(null, r, o, !1, a)
  }, Vt.unmountComponentAtNode = function(r) {
    if (!Ul(r)) throw Error(n(40));
    return r._reactRootContainer ? (vs(function() {
      zl(null, null, r, !1, function() {
        r._reactRootContainer = null, r[Xn] = null
      })
    }), !0) : !1
  }, Vt.unstable_batchedUpdates = Qd, Vt.unstable_renderSubtreeIntoContainer = function(r, o, a, d) {
    if (!Ul(a)) throw Error(n(200));
    if (r == null || r._reactInternals === void 0) throw Error(n(38));
    return zl(r, o, a, !1, d)
  }, Vt.version = "18.3.1-next-f1338f8080-20240426", Vt
}
var _y;

function Ax() {
  if (_y) return lf.exports;
  _y = 1;

  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
    } catch (t) {
      console.error(t)
    }
  }
  return e(), lf.exports = iN(), lf.exports
}
var Ny;

function aN() {
  if (Ny) return Wl;
  Ny = 1;
  var e = Ax();
  return Wl.createRoot = e.createRoot, Wl.hydrateRoot = e.hydrateRoot, Wl
}
var lN = aN();
const cN = Th(lN),
  uN = 20,
  dN = 1e6,
  dr = {
    ADD_TOAST: "ADD_TOAST",
    UPDATE_TOAST: "UPDATE_TOAST",
    DISMISS_TOAST: "DISMISS_TOAST",
    REMOVE_TOAST: "REMOVE_TOAST"
  };
let df = 0;

function fN() {
  return df = (df + 1) % Number.MAX_VALUE, df.toString()
}
const ff = new Map,
  Cy = e => {
    if (ff.has(e)) return;
    const t = setTimeout(() => {
      ff.delete(e), aa({
        type: dr.REMOVE_TOAST,
        toastId: e
      })
    }, dN);
    ff.set(e, t)
  },
  hN = (e, t) => {
    switch (t.type) {
      case dr.ADD_TOAST:
        return {
          ...e, toasts: [t.toast, ...e.toasts].slice(0, uN)
        };
      case dr.UPDATE_TOAST:
        return {
          ...e, toasts: e.toasts.map(n => n.id === t.toast.id ? {
            ...n,
            ...t.toast
          } : n)
        };
      case dr.DISMISS_TOAST: {
        const {
          toastId: n
        } = t;
        return n ? Cy(n) : e.toasts.forEach(s => {
          Cy(s.id)
        }), {
          ...e,
          toasts: e.toasts.map(s => s.id === n || n === void 0 ? {
            ...s,
            open: !1
          } : s)
        }
      }
      case dr.REMOVE_TOAST:
        return t.toastId === void 0 ? {
          ...e,
          toasts: []
        } : {
          ...e,
          toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
  },
  ic = [];
let ac = {
  toasts: []
};

function aa(e) {
  ac = hN(ac, e), ic.forEach(t => {
    t(ac)
  })
}

function pN({
  ...e
}) {
  const t = fN(),
    n = i => aa({
      type: dr.UPDATE_TOAST,
      toast: {
        ...i,
        id: t
      }
    }),
    s = () => aa({
      type: dr.DISMISS_TOAST,
      toastId: t
    });
  return aa({
    type: dr.ADD_TOAST,
    toast: {
      ...e,
      id: t,
      open: !0,
      onOpenChange: i => {
        i || s()
      }
    }
  }), {
    id: t,
    dismiss: s,
    update: n
  }
}

function Mx() {
  const [e, t] = x.useState(ac);
  return x.useEffect(() => (ic.push(t), () => {
    const n = ic.indexOf(t);
    n > -1 && ic.splice(n, 1)
  }), [e]), {
    ...e,
    toast: pN,
    dismiss: n => aa({
      type: dr.DISMISS_TOAST,
      toastId: n
    })
  }
}

function Lx(e) {
  var t, n, s = "";
  if (typeof e == "string" || typeof e == "number") s += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++) e[t] && (n = Lx(e[t])) && (s && (s += " "), s += n)
    } else
      for (n in e) e[n] && (s && (s += " "), s += n);
  return s
}

function Ix() {
  for (var e, t, n = 0, s = "", i = arguments.length; n < i; n++)(e = arguments[n]) && (t = Lx(e)) && (s && (s += " "), s += t);
  return s
}
const ky = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e,
  jy = Ix,
  Dc = (e, t) => n => {
    var s;
    if ((t == null ? void 0 : t.variants) == null) return jy(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {
      variants: i,
      defaultVariants: c
    } = t, u = Object.keys(i).map(m => {
      const g = n == null ? void 0 : n[m],
        v = c == null ? void 0 : c[m];
      if (g === null) return null;
      const S = ky(g) || ky(v);
      return i[m][S]
    }), f = n && Object.entries(n).reduce((m, g) => {
      let [v, S] = g;
      return S === void 0 || (m[v] = S), m
    }, {}), h = t == null || (s = t.compoundVariants) === null || s === void 0 ? void 0 : s.reduce((m, g) => {
      let {
        class: v,
        className: S,
        ..._
      } = g;
      return Object.entries(_).every(C => {
        let [b, w] = C;
        return Array.isArray(w) ? w.includes({
          ...c,
          ...f
        } [b]) : {
          ...c,
          ...f
        } [b] === w
      }) ? [...m, v, S] : m
    }, []);
    return jy(e, u, h, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
  };
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mN = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  Dx = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var gN = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yN = x.forwardRef(({
  color: e = "currentColor",
  size: t = 24,
  strokeWidth: n = 2,
  absoluteStrokeWidth: s,
  className: i = "",
  children: c,
  iconNode: u,
  ...f
}, h) => x.createElement("svg", {
  ref: h,
  ...gN,
  width: t,
  height: t,
  stroke: e,
  strokeWidth: s ? Number(n) * 24 / Number(t) : n,
  className: Dx("lucide", i),
  ...f
}, [...u.map(([m, g]) => x.createElement(m, g)), ...Array.isArray(c) ? c : [c]]));
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Se = (e, t) => {
  const n = x.forwardRef(({
    className: s,
    ...i
  }, c) => x.createElement(yN, {
    ref: c,
    iconNode: t,
    className: Dx(`lucide-${mN(e)}`, s),
    ...i
  }));
  return n.displayName = `${e}`, n
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vN = [
    ["path", {
      d: "m12 19-7-7 7-7",
      key: "1l729n"
    }],
    ["path", {
      d: "M19 12H5",
      key: "x3x0zl"
    }]
  ],
  xN = Se("ArrowLeft", vN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wN = [
    ["path", {
      d: "M5 12h14",
      key: "1ays0h"
    }],
    ["path", {
      d: "m12 5 7 7-7 7",
      key: "xquz4c"
    }]
  ],
  Go = Se("ArrowRight", wN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bN = [
    ["path", {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }],
    ["path", {
      d: "m9 12 2 2 4-4",
      key: "dzmm74"
    }]
  ],
  Ey = Se("BadgeCheck", bN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SN = [
    ["path", {
      d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",
      key: "1b4qmf"
    }],
    ["path", {
      d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
      key: "i71pzd"
    }],
    ["path", {
      d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
      key: "10jefs"
    }],
    ["path", {
      d: "M10 6h4",
      key: "1itunk"
    }],
    ["path", {
      d: "M10 10h4",
      key: "tcdvrf"
    }],
    ["path", {
      d: "M10 14h4",
      key: "kelpxr"
    }],
    ["path", {
      d: "M10 18h4",
      key: "1ulq68"
    }]
  ],
  _N = Se("Building2", SN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const NN = [
    ["path", {
      d: "M20 6 9 17l-5-5",
      key: "1gmf2c"
    }]
  ],
  Fx = Se("Check", NN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CN = [
    ["path", {
      d: "m6 9 6 6 6-6",
      key: "qrunsl"
    }]
  ],
  Ds = Se("ChevronDown", CN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kN = [
    ["path", {
      d: "m15 18-6-6 6-6",
      key: "1wnfg3"
    }]
  ],
  jN = Se("ChevronLeft", kN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const EN = [
    ["path", {
      d: "m9 18 6-6-6-6",
      key: "mthhwq"
    }]
  ],
  PN = Se("ChevronRight", EN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const RN = [
    ["path", {
      d: "m18 15-6-6-6 6",
      key: "153udz"
    }]
  ],
  TN = Se("ChevronUp", RN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ON = [
    ["path", {
      d: "M21.801 10A10 10 0 1 1 17 3.335",
      key: "yps3ct"
    }],
    ["path", {
      d: "m9 11 3 3L22 4",
      key: "1pflzl"
    }]
  ],
  AN = Se("CircleCheckBig", ON);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const MN = [
    ["line", {
      x1: "12",
      x2: "12",
      y1: "2",
      y2: "22",
      key: "7eqyqh"
    }],
    ["path", {
      d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
      key: "1b0p4s"
    }]
  ],
  LN = Se("DollarSign", MN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const IN = [
    ["path", {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }],
    ["circle", {
      cx: "12",
      cy: "12",
      r: "3",
      key: "1v7zrd"
    }]
  ],
  DN = Se("Eye", IN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const FN = [
    ["path", {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }]
  ],
  Ah = Se("FolderOpen", FN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const BN = [
    ["path", {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }]
  ],
  $N = Se("Folder", BN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const UN = [
    ["circle", {
      cx: "12",
      cy: "12",
      r: "10",
      key: "1mglay"
    }],
    ["path", {
      d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
      key: "13o1zl"
    }],
    ["path", {
      d: "M2 12h20",
      key: "9i4pu4"
    }]
  ],
  ua = Se("Globe", UN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zN = [
    ["path", {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }]
  ],
  wc = Se("Heart", zN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qN = [
    ["rect", {
      width: "18",
      height: "18",
      x: "3",
      y: "3",
      rx: "2",
      ry: "2",
      key: "1m3agn"
    }],
    ["circle", {
      cx: "9",
      cy: "9",
      r: "2",
      key: "af1f0g"
    }],
    ["path", {
      d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
      key: "1xmnt7"
    }]
  ],
  Df = Se("Image", qN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const VN = [
    ["path", {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }],
    ["path", {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }],
    ["path", {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }]
  ],
  Bx = Se("Layers", VN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const WN = [
    ["rect", {
      width: "7",
      height: "9",
      x: "3",
      y: "3",
      rx: "1",
      key: "10lvy0"
    }],
    ["rect", {
      width: "7",
      height: "5",
      x: "14",
      y: "3",
      rx: "1",
      key: "16une8"
    }],
    ["rect", {
      width: "7",
      height: "9",
      x: "14",
      y: "12",
      rx: "1",
      key: "1hutg5"
    }],
    ["rect", {
      width: "7",
      height: "5",
      x: "3",
      y: "16",
      rx: "1",
      key: "ldoo1y"
    }]
  ],
  HN = Se("LayoutDashboard", WN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const KN = [
    ["path", {
      d: "M21 12a9 9 0 1 1-6.219-8.56",
      key: "13zald"
    }]
  ],
  QN = Se("LoaderCircle", KN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const YN = [
    ["path", {
      d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
      key: "1uf3rs"
    }],
    ["polyline", {
      points: "16 17 21 12 16 7",
      key: "1gabdz"
    }],
    ["line", {
      x1: "21",
      x2: "9",
      y1: "12",
      y2: "12",
      key: "1uyos4"
    }]
  ],
  GN = Se("LogOut", YN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const XN = [
    ["rect", {
      width: "20",
      height: "16",
      x: "2",
      y: "4",
      rx: "2",
      key: "18n3k1"
    }],
    ["path", {
      d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
      key: "1ocrg3"
    }]
  ],
  $x = Se("Mail", XN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const JN = [
    ["path", {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }],
    ["circle", {
      cx: "12",
      cy: "10",
      r: "3",
      key: "ilqhr7"
    }]
  ],
  Ux = Se("MapPin", JN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ZN = [
    ["polyline", {
      points: "15 3 21 3 21 9",
      key: "mznyad"
    }],
    ["polyline", {
      points: "9 21 3 21 3 15",
      key: "1avn1i"
    }],
    ["line", {
      x1: "21",
      x2: "14",
      y1: "3",
      y2: "10",
      key: "ota7mn"
    }],
    ["line", {
      x1: "3",
      x2: "10",
      y1: "21",
      y2: "14",
      key: "1atl0r"
    }]
  ],
  eC = Se("Maximize2", ZN);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tC = [
    ["line", {
      x1: "4",
      x2: "20",
      y1: "12",
      y2: "12",
      key: "1e0a9i"
    }],
    ["line", {
      x1: "4",
      x2: "20",
      y1: "6",
      y2: "6",
      key: "1owob3"
    }],
    ["line", {
      x1: "4",
      x2: "20",
      y1: "18",
      y2: "18",
      key: "yk5zj1"
    }]
  ],
  zx = Se("Menu", tC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nC = [
    ["path", {
      d: "M5 12h14",
      key: "1ays0h"
    }]
  ],
  qx = Se("Minus", nC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rC = [
    ["rect", {
      width: "20",
      height: "14",
      x: "2",
      y: "3",
      rx: "2",
      key: "48i651"
    }],
    ["line", {
      x1: "8",
      x2: "16",
      y1: "21",
      y2: "21",
      key: "1svkeh"
    }],
    ["line", {
      x1: "12",
      x2: "12",
      y1: "17",
      y2: "21",
      key: "vw1qmm"
    }]
  ],
  sC = Se("Monitor", rC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oC = [
    ["path", {
      d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      key: "1a0edw"
    }],
    ["path", {
      d: "M12 22V12",
      key: "d0xqtd"
    }],
    ["polyline", {
      points: "3.29 7 12 12 20.71 7",
      key: "ousv84"
    }],
    ["path", {
      d: "m7.5 4.27 9 5.15",
      key: "1c824w"
    }]
  ],
  Fc = Se("Package", oC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iC = [
    ["path", {
      d: "m14.622 17.897-10.68-2.913",
      key: "vj2p1u"
    }],
    ["path", {
      d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",
      key: "18tc5c"
    }],
    ["path", {
      d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",
      key: "ytzfxy"
    }]
  ],
  Vx = Se("Paintbrush", iC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const aC = [
    ["circle", {
      cx: "13.5",
      cy: "6.5",
      r: ".5",
      fill: "currentColor",
      key: "1okk4w"
    }],
    ["circle", {
      cx: "17.5",
      cy: "10.5",
      r: ".5",
      fill: "currentColor",
      key: "f64h9f"
    }],
    ["circle", {
      cx: "8.5",
      cy: "7.5",
      r: ".5",
      fill: "currentColor",
      key: "fotxhn"
    }],
    ["circle", {
      cx: "6.5",
      cy: "12.5",
      r: ".5",
      fill: "currentColor",
      key: "qy21gx"
    }],
    ["path", {
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
      key: "12rzf8"
    }]
  ],
  lC = Se("Palette", aC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cC = [
    ["rect", {
      width: "18",
      height: "18",
      x: "3",
      y: "3",
      rx: "2",
      key: "afitv7"
    }],
    ["path", {
      d: "M3 9h18",
      key: "1pudct"
    }],
    ["path", {
      d: "M9 21V9",
      key: "1oto5p"
    }]
  ],
  Wx = Se("PanelsTopLeft", cC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uC = [
    ["path", {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }],
    ["path", {
      d: "m15 5 4 4",
      key: "1mk7zo"
    }]
  ],
  Hx = Se("Pencil", uC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dC = [
    ["path", {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5"
    }]
  ],
  Kx = Se("Phone", dC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fC = [
    ["path", {
      d: "M5 12h14",
      key: "1ays0h"
    }],
    ["path", {
      d: "M12 5v14",
      key: "s699le"
    }]
  ],
  Bc = Se("Plus", fC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hC = [
    ["path", {
      d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
      key: "v9h5vc"
    }],
    ["path", {
      d: "M21 3v5h-5",
      key: "1q7to0"
    }],
    ["path", {
      d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
      key: "3uifl3"
    }],
    ["path", {
      d: "M8 16H3v5",
      key: "1cv678"
    }]
  ],
  pC = Se("RefreshCw", hC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mC = [
    ["path", {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }],
    ["path", {
      d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
      key: "1ydtos"
    }],
    ["path", {
      d: "M7 3v4a1 1 0 0 0 1 1h7",
      key: "t51u73"
    }]
  ],
  gC = Se("Save", mC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yC = [
    ["circle", {
      cx: "11",
      cy: "11",
      r: "8",
      key: "4ej97u"
    }],
    ["path", {
      d: "m21 21-4.3-4.3",
      key: "1qie3q"
    }]
  ],
  Qx = Se("Search", yC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vC = [
    ["path", {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }],
    ["circle", {
      cx: "12",
      cy: "12",
      r: "3",
      key: "1v7zrd"
    }]
  ],
  xC = Se("Settings", vC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wC = [
    ["path", {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }]
  ],
  bc = Se("Shield", wC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bC = [
    ["path", {
      d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",
      key: "hou9p0"
    }],
    ["path", {
      d: "M3 6h18",
      key: "d0wm0j"
    }],
    ["path", {
      d: "M16 10a4 4 0 0 1-8 0",
      key: "1ltviw"
    }]
  ],
  Yx = Se("ShoppingBag", bC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SC = [
    ["circle", {
      cx: "8",
      cy: "21",
      r: "1",
      key: "jimo8o"
    }],
    ["circle", {
      cx: "19",
      cy: "21",
      r: "1",
      key: "13723u"
    }],
    ["path", {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }]
  ],
  Xo = Se("ShoppingCart", SC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _C = [
    ["line", {
      x1: "21",
      x2: "14",
      y1: "4",
      y2: "4",
      key: "obuewd"
    }],
    ["line", {
      x1: "10",
      x2: "3",
      y1: "4",
      y2: "4",
      key: "1q6298"
    }],
    ["line", {
      x1: "21",
      x2: "12",
      y1: "12",
      y2: "12",
      key: "1iu8h1"
    }],
    ["line", {
      x1: "8",
      x2: "3",
      y1: "12",
      y2: "12",
      key: "ntss68"
    }],
    ["line", {
      x1: "21",
      x2: "16",
      y1: "20",
      y2: "20",
      key: "14d8ph"
    }],
    ["line", {
      x1: "12",
      x2: "3",
      y1: "20",
      y2: "20",
      key: "m0wm8r"
    }],
    ["line", {
      x1: "14",
      x2: "14",
      y1: "2",
      y2: "6",
      key: "14e1ph"
    }],
    ["line", {
      x1: "8",
      x2: "8",
      y1: "10",
      y2: "14",
      key: "1i6ji0"
    }],
    ["line", {
      x1: "16",
      x2: "16",
      y1: "18",
      y2: "22",
      key: "1lctlv"
    }]
  ],
  NC = Se("SlidersHorizontal", _C);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CC = [
    ["path", {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }],
    ["path", {
      d: "M20 3v4",
      key: "1olli1"
    }],
    ["path", {
      d: "M22 5h-4",
      key: "1gvqau"
    }],
    ["path", {
      d: "M4 17v2",
      key: "vumght"
    }],
    ["path", {
      d: "M5 18H3",
      key: "zchphs"
    }]
  ],
  kC = Se("Sparkles", CC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jC = [
    ["rect", {
      width: "18",
      height: "18",
      x: "3",
      y: "3",
      rx: "2",
      key: "afitv7"
    }]
  ],
  EC = Se("Square", jC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const PC = [
    ["path", {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }]
  ],
  RC = Se("Star", PC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TC = [
    ["path", {
      d: "M3 6h18",
      key: "d0wm0j"
    }],
    ["path", {
      d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
      key: "4alrt4"
    }],
    ["path", {
      d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
      key: "v07s0e"
    }],
    ["line", {
      x1: "10",
      x2: "10",
      y1: "11",
      y2: "17",
      key: "1uufr5"
    }],
    ["line", {
      x1: "14",
      x2: "14",
      y1: "11",
      y2: "17",
      key: "xtxkd"
    }]
  ],
  Eo = Se("Trash2", TC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const OC = [
    ["polyline", {
      points: "22 7 13.5 15.5 8.5 10.5 2 17",
      key: "126l90"
    }],
    ["polyline", {
      points: "16 7 22 7 22 13",
      key: "kwv8wd"
    }]
  ],
  Gx = Se("TrendingUp", OC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AC = [
    ["path", {
      d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
      key: "wrbu53"
    }],
    ["path", {
      d: "M15 18H9",
      key: "1lyqi6"
    }],
    ["path", {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }],
    ["circle", {
      cx: "17",
      cy: "18",
      r: "2",
      key: "332jqn"
    }],
    ["circle", {
      cx: "7",
      cy: "18",
      r: "2",
      key: "19iecd"
    }]
  ],
  MC = Se("Truck", AC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const LC = [
    ["polyline", {
      points: "4 7 4 4 20 4 20 7",
      key: "1nosan"
    }],
    ["line", {
      x1: "9",
      x2: "15",
      y1: "20",
      y2: "20",
      key: "swin9y"
    }],
    ["line", {
      x1: "12",
      x2: "12",
      y1: "4",
      y2: "20",
      key: "1tx1rr"
    }]
  ],
  IC = Se("Type", LC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const DC = [
    ["path", {
      d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
      key: "ih7n3h"
    }],
    ["polyline", {
      points: "17 8 12 3 7 8",
      key: "t8dd8p"
    }],
    ["line", {
      x1: "12",
      x2: "12",
      y1: "3",
      y2: "15",
      key: "widbto"
    }]
  ],
  Mh = Se("Upload", DC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const FC = [
    ["path", {
      d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
      key: "975kel"
    }],
    ["circle", {
      cx: "12",
      cy: "7",
      r: "4",
      key: "17ys0d"
    }]
  ],
  BC = Se("User", FC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $C = [
    ["path", {
      d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
      key: "1yyitq"
    }],
    ["circle", {
      cx: "9",
      cy: "7",
      r: "4",
      key: "nufk8"
    }],
    ["path", {
      d: "M22 21v-2a4 4 0 0 0-3-3.87",
      key: "kshegd"
    }],
    ["path", {
      d: "M16 3.13a4 4 0 0 1 0 7.75",
      key: "1da9ce"
    }]
  ],
  Xx = Se("Users", $C);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const UC = [
    ["path", {
      d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
      key: "ul74o6"
    }],
    ["path", {
      d: "m14 7 3 3",
      key: "1r5n42"
    }],
    ["path", {
      d: "M5 6v4",
      key: "ilb8ba"
    }],
    ["path", {
      d: "M19 14v4",
      key: "blhpug"
    }],
    ["path", {
      d: "M10 2v2",
      key: "7u0qdc"
    }],
    ["path", {
      d: "M7 8H3",
      key: "zfb6yr"
    }],
    ["path", {
      d: "M21 16h-4",
      key: "1cnmox"
    }],
    ["path", {
      d: "M11 3H9",
      key: "1obp7u"
    }]
  ],
  zC = Se("WandSparkles", UC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qC = [
    ["path", {
      d: "M18 6 6 18",
      key: "1bl5f8"
    }],
    ["path", {
      d: "m6 6 12 12",
      key: "d8bk6v"
    }]
  ],
  Jo = Se("X", qC);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const VC = [
    ["path", {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }]
  ],
  Jx = Se("Zap", VC),
  WC = (e, t) => {
    const n = new Array(e.length + t.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s];
    for (let s = 0; s < t.length; s++) n[e.length + s] = t[s];
    return n
  },
  HC = (e, t) => ({
    classGroupId: e,
    validator: t
  }),
  Zx = (e = new Map, t = null, n) => ({
    nextPart: e,
    validators: t,
    classGroupId: n
  }),
  Sc = "-",
  Py = [],
  KC = "arbitrary..",
  QC = e => {
    const t = GC(e),
      {
        conflictingClassGroups: n,
        conflictingClassGroupModifiers: s
      } = e;
    return {
      getClassGroupId: u => {
        if (u.startsWith("[") && u.endsWith("]")) return YC(u);
        const f = u.split(Sc),
          h = f[0] === "" && f.length > 1 ? 1 : 0;
        return e0(f, h, t)
      },
      getConflictingClassGroupIds: (u, f) => {
        if (f) {
          const h = s[u],
            m = n[u];
          return h ? m ? WC(m, h) : h : m || Py
        }
        return n[u] || Py
      }
    }
  },
  e0 = (e, t, n) => {
    if (e.length - t === 0) return n.classGroupId;
    const i = e[t],
      c = n.nextPart.get(i);
    if (c) {
      const m = e0(e, t + 1, c);
      if (m) return m
    }
    const u = n.validators;
    if (u === null) return;
    const f = t === 0 ? e.join(Sc) : e.slice(t).join(Sc),
      h = u.length;
    for (let m = 0; m < h; m++) {
      const g = u[m];
      if (g.validator(f)) return g.classGroupId
    }
  },
  YC = e => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
    const t = e.slice(1, -1),
      n = t.indexOf(":"),
      s = t.slice(0, n);
    return s ? KC + s : void 0
  })(),
  GC = e => {
    const {
      theme: t,
      classGroups: n
    } = e;
    return XC(n, t)
  },
  XC = (e, t) => {
    const n = Zx();
    for (const s in e) {
      const i = e[s];
      Lh(i, n, s, t)
    }
    return n
  },
  Lh = (e, t, n, s) => {
    const i = e.length;
    for (let c = 0; c < i; c++) {
      const u = e[c];
      JC(u, t, n, s)
    }
  },
  JC = (e, t, n, s) => {
    if (typeof e == "string") {
      ZC(e, t, n);
      return
    }
    if (typeof e == "function") {
      ek(e, t, n, s);
      return
    }
    tk(e, t, n, s)
  },
  ZC = (e, t, n) => {
    const s = e === "" ? t : t0(t, e);
    s.classGroupId = n
  },
  ek = (e, t, n, s) => {
    if (nk(e)) {
      Lh(e(s), t, n, s);
      return
    }
    t.validators === null && (t.validators = []), t.validators.push(HC(n, e))
  },
  tk = (e, t, n, s) => {
    const i = Object.entries(e),
      c = i.length;
    for (let u = 0; u < c; u++) {
      const [f, h] = i[u];
      Lh(h, t0(t, f), n, s)
    }
  },
  t0 = (e, t) => {
    let n = e;
    const s = t.split(Sc),
      i = s.length;
    for (let c = 0; c < i; c++) {
      const u = s[c];
      let f = n.nextPart.get(u);
      f || (f = Zx(), n.nextPart.set(u, f)), n = f
    }
    return n
  },
  nk = e => "isThemeGetter" in e && e.isThemeGetter === !0,
  rk = e => {
    if (e < 1) return {
      get: () => {},
      set: () => {}
    };
    let t = 0,
      n = Object.create(null),
      s = Object.create(null);
    const i = (c, u) => {
      n[c] = u, t++, t > e && (t = 0, s = n, n = Object.create(null))
    };
    return {
      get(c) {
        let u = n[c];
        if (u !== void 0) return u;
        if ((u = s[c]) !== void 0) return i(c, u), u
      },
      set(c, u) {
        c in n ? n[c] = u : i(c, u)
      }
    }
  },
  Ff = "!",
  Ry = ":",
  sk = [],
  Ty = (e, t, n, s, i) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: n,
    maybePostfixModifierPosition: s,
    isExternal: i
  }),
  ok = e => {
    const {
      prefix: t,
      experimentalParseClassName: n
    } = e;
    let s = i => {
      const c = [];
      let u = 0,
        f = 0,
        h = 0,
        m;
      const g = i.length;
      for (let b = 0; b < g; b++) {
        const w = i[b];
        if (u === 0 && f === 0) {
          if (w === Ry) {
            c.push(i.slice(h, b)), h = b + 1;
            continue
          }
          if (w === "/") {
            m = b;
            continue
          }
        }
        w === "[" ? u++ : w === "]" ? u-- : w === "(" ? f++ : w === ")" && f--
      }
      const v = c.length === 0 ? i : i.slice(h);
      let S = v,
        _ = !1;
      v.endsWith(Ff) ? (S = v.slice(0, -1), _ = !0) : v.startsWith(Ff) && (S = v.slice(1), _ = !0);
      const C = m && m > h ? m - h : void 0;
      return Ty(c, _, S, C)
    };
    if (t) {
      const i = t + Ry,
        c = s;
      s = u => u.startsWith(i) ? c(u.slice(i.length)) : Ty(sk, !1, u, void 0, !0)
    }
    if (n) {
      const i = s;
      s = c => n({
        className: c,
        parseClassName: i
      })
    }
    return s
  },
  ik = e => {
    const t = new Map;
    return e.orderSensitiveModifiers.forEach((n, s) => {
      t.set(n, 1e6 + s)
    }), n => {
      const s = [];
      let i = [];
      for (let c = 0; c < n.length; c++) {
        const u = n[c],
          f = u[0] === "[",
          h = t.has(u);
        f || h ? (i.length > 0 && (i.sort(), s.push(...i), i = []), s.push(u)) : i.push(u)
      }
      return i.length > 0 && (i.sort(), s.push(...i)), s
    }
  },
  ak = e => ({
    cache: rk(e.cacheSize),
    parseClassName: ok(e),
    sortModifiers: ik(e),
    ...QC(e)
  }),
  lk = /\s+/,
  ck = (e, t) => {
    const {
      parseClassName: n,
      getClassGroupId: s,
      getConflictingClassGroupIds: i,
      sortModifiers: c
    } = t, u = [], f = e.trim().split(lk);
    let h = "";
    for (let m = f.length - 1; m >= 0; m -= 1) {
      const g = f[m],
        {
          isExternal: v,
          modifiers: S,
          hasImportantModifier: _,
          baseClassName: C,
          maybePostfixModifierPosition: b
        } = n(g);
      if (v) {
        h = g + (h.length > 0 ? " " + h : h);
        continue
      }
      let w = !!b,
        k = s(w ? C.substring(0, b) : C);
      if (!k) {
        if (!w) {
          h = g + (h.length > 0 ? " " + h : h);
          continue
        }
        if (k = s(C), !k) {
          h = g + (h.length > 0 ? " " + h : h);
          continue
        }
        w = !1
      }
      const P = S.length === 0 ? "" : S.length === 1 ? S[0] : c(S).join(":"),
        E = _ ? P + Ff : P,
        j = E + k;
      if (u.indexOf(j) > -1) continue;
      u.push(j);
      const I = i(k, w);
      for (let D = 0; D < I.length; ++D) {
        const A = I[D];
        u.push(E + A)
      }
      h = g + (h.length > 0 ? " " + h : h)
    }
    return h
  },
  uk = (...e) => {
    let t = 0,
      n, s, i = "";
    for (; t < e.length;)(n = e[t++]) && (s = n0(n)) && (i && (i += " "), i += s);
    return i
  },
  n0 = e => {
    if (typeof e == "string") return e;
    let t, n = "";
    for (let s = 0; s < e.length; s++) e[s] && (t = n0(e[s])) && (n && (n += " "), n += t);
    return n
  },
  dk = (e, ...t) => {
    let n, s, i, c;
    const u = h => {
        const m = t.reduce((g, v) => v(g), e());
        return n = ak(m), s = n.cache.get, i = n.cache.set, c = f, f(h)
      },
      f = h => {
        const m = s(h);
        if (m) return m;
        const g = ck(h, n);
        return i(h, g), g
      };
    return c = u, (...h) => c(uk(...h))
  },
  fk = [],
  vt = e => {
    const t = n => n[e] || fk;
    return t.isThemeGetter = !0, t
  },
  r0 = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  s0 = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  hk = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  pk = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  mk = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  gk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  yk = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  vk = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  Fr = e => hk.test(e),
  Oe = e => !!e && !Number.isNaN(Number(e)),
  Br = e => !!e && Number.isInteger(Number(e)),
  hf = e => e.endsWith("%") && Oe(e.slice(0, -1)),
  or = e => pk.test(e),
  o0 = () => !0,
  xk = e => mk.test(e) && !gk.test(e),
  Ih = () => !1,
  wk = e => yk.test(e),
  bk = e => vk.test(e),
  Sk = e => !de(e) && !fe(e),
  _k = e => os(e, l0, Ih),
  de = e => r0.test(e),
  Ss = e => os(e, c0, xk),
  Oy = e => os(e, Tk, Oe),
  Nk = e => os(e, d0, o0),
  Ck = e => os(e, u0, Ih),
  Ay = e => os(e, i0, Ih),
  kk = e => os(e, a0, bk),
  Hl = e => os(e, f0, wk),
  fe = e => s0.test(e),
  Gi = e => Qs(e, c0),
  jk = e => Qs(e, u0),
  My = e => Qs(e, i0),
  Ek = e => Qs(e, l0),
  Pk = e => Qs(e, a0),
  Kl = e => Qs(e, f0, !0),
  Rk = e => Qs(e, d0, !0),
  os = (e, t, n) => {
    const s = r0.exec(e);
    return s ? s[1] ? t(s[1]) : n(s[2]) : !1
  },
  Qs = (e, t, n = !1) => {
    const s = s0.exec(e);
    return s ? s[1] ? t(s[1]) : n : !1
  },
  i0 = e => e === "position" || e === "percentage",
  a0 = e => e === "image" || e === "url",
  l0 = e => e === "length" || e === "size" || e === "bg-size",
  c0 = e => e === "length",
  Tk = e => e === "number",
  u0 = e => e === "family-name",
  d0 = e => e === "number" || e === "weight",
  f0 = e => e === "shadow",
  Ok = () => {
    const e = vt("color"),
      t = vt("font"),
      n = vt("text"),
      s = vt("font-weight"),
      i = vt("tracking"),
      c = vt("leading"),
      u = vt("breakpoint"),
      f = vt("container"),
      h = vt("spacing"),
      m = vt("radius"),
      g = vt("shadow"),
      v = vt("inset-shadow"),
      S = vt("text-shadow"),
      _ = vt("drop-shadow"),
      C = vt("blur"),
      b = vt("perspective"),
      w = vt("aspect"),
      k = vt("ease"),
      P = vt("animate"),
      E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
      j = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"],
      I = () => [...j(), fe, de],
      D = () => ["auto", "hidden", "clip", "visible", "scroll"],
      A = () => ["auto", "contain", "none"],
      F = () => [fe, de, h],
      Q = () => [Fr, "full", "auto", ...F()],
      te = () => [Br, "none", "subgrid", fe, de],
      X = () => ["auto", {
        span: ["full", Br, fe, de]
      }, Br, fe, de],
      ae = () => [Br, "auto", fe, de],
      B = () => ["auto", "min", "max", "fr", fe, de],
      Z = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"],
      ce = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"],
      J = () => ["auto", ...F()],
      oe = () => [Fr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...F()],
      V = () => [Fr, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...F()],
      ne = () => [Fr, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...F()],
      W = () => [e, fe, de],
      L = () => [...j(), My, Ay, {
        position: [fe, de]
      }],
      H = () => ["no-repeat", {
        repeat: ["", "x", "y", "space", "round"]
      }],
      _e = () => ["auto", "cover", "contain", Ek, _k, {
        size: [fe, de]
      }],
      be = () => [hf, Gi, Ss],
      ge = () => ["", "none", "full", m, fe, de],
      xe = () => ["", Oe, Gi, Ss],
      re = () => ["solid", "dashed", "dotted", "double"],
      ye = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
      pe = () => [Oe, hf, My, Ay],
      Pe = () => ["", "none", C, fe, de],
      Me = () => ["none", Oe, fe, de],
      Ie = () => ["none", Oe, fe, de],
      ot = () => [Oe, fe, de],
      mt = () => [Fr, "full", ...F()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [or],
        breakpoint: [or],
        color: [o0],
        container: [or],
        "drop-shadow": [or],
        ease: ["in", "out", "in-out"],
        font: [Sk],
        "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
        "inset-shadow": [or],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
        radius: [or],
        shadow: [or],
        spacing: ["px", Oe],
        text: [or],
        "text-shadow": [or],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
      },
      classGroups: {
        aspect: [{
          aspect: ["auto", "square", Fr, de, fe, w]
        }],
        container: ["container"],
        columns: [{
          columns: [Oe, de, fe, f]
        }],
        "break-after": [{
          "break-after": E()
        }],
        "break-before": [{
          "break-before": E()
        }],
        "break-inside": [{
          "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
        }],
        "box-decoration": [{
          "box-decoration": ["slice", "clone"]
        }],
        box: [{
          box: ["border", "content"]
        }],
        display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
        sr: ["sr-only", "not-sr-only"],
        float: [{
          float: ["right", "left", "none", "start", "end"]
        }],
        clear: [{
          clear: ["left", "right", "both", "none", "start", "end"]
        }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [{
          object: ["contain", "cover", "fill", "none", "scale-down"]
        }],
        "object-position": [{
          object: I()
        }],
        overflow: [{
          overflow: D()
        }],
        "overflow-x": [{
          "overflow-x": D()
        }],
        "overflow-y": [{
          "overflow-y": D()
        }],
        overscroll: [{
          overscroll: A()
        }],
        "overscroll-x": [{
          "overscroll-x": A()
        }],
        "overscroll-y": [{
          "overscroll-y": A()
        }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{
          inset: Q()
        }],
        "inset-x": [{
          "inset-x": Q()
        }],
        "inset-y": [{
          "inset-y": Q()
        }],
        start: [{
          "inset-s": Q(),
          start: Q()
        }],
        end: [{
          "inset-e": Q(),
          end: Q()
        }],
        "inset-bs": [{
          "inset-bs": Q()
        }],
        "inset-be": [{
          "inset-be": Q()
        }],
        top: [{
          top: Q()
        }],
        right: [{
          right: Q()
        }],
        bottom: [{
          bottom: Q()
        }],
        left: [{
          left: Q()
        }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{
          z: [Br, "auto", fe, de]
        }],
        basis: [{
          basis: [Fr, "full", "auto", f, ...F()]
        }],
        "flex-direction": [{
          flex: ["row", "row-reverse", "col", "col-reverse"]
        }],
        "flex-wrap": [{
          flex: ["nowrap", "wrap", "wrap-reverse"]
        }],
        flex: [{
          flex: [Oe, Fr, "auto", "initial", "none", de]
        }],
        grow: [{
          grow: ["", Oe, fe, de]
        }],
        shrink: [{
          shrink: ["", Oe, fe, de]
        }],
        order: [{
          order: [Br, "first", "last", "none", fe, de]
        }],
        "grid-cols": [{
          "grid-cols": te()
        }],
        "col-start-end": [{
          col: X()
        }],
        "col-start": [{
          "col-start": ae()
        }],
        "col-end": [{
          "col-end": ae()
        }],
        "grid-rows": [{
          "grid-rows": te()
        }],
        "row-start-end": [{
          row: X()
        }],
        "row-start": [{
          "row-start": ae()
        }],
        "row-end": [{
          "row-end": ae()
        }],
        "grid-flow": [{
          "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
        }],
        "auto-cols": [{
          "auto-cols": B()
        }],
        "auto-rows": [{
          "auto-rows": B()
        }],
        gap: [{
          gap: F()
        }],
        "gap-x": [{
          "gap-x": F()
        }],
        "gap-y": [{
          "gap-y": F()
        }],
        "justify-content": [{
          justify: [...Z(), "normal"]
        }],
        "justify-items": [{
          "justify-items": [...ce(), "normal"]
        }],
        "justify-self": [{
          "justify-self": ["auto", ...ce()]
        }],
        "align-content": [{
          content: ["normal", ...Z()]
        }],
        "align-items": [{
          items: [...ce(), {
            baseline: ["", "last"]
          }]
        }],
        "align-self": [{
          self: ["auto", ...ce(), {
            baseline: ["", "last"]
          }]
        }],
        "place-content": [{
          "place-content": Z()
        }],
        "place-items": [{
          "place-items": [...ce(), "baseline"]
        }],
        "place-self": [{
          "place-self": ["auto", ...ce()]
        }],
        p: [{
          p: F()
        }],
        px: [{
          px: F()
        }],
        py: [{
          py: F()
        }],
        ps: [{
          ps: F()
        }],
        pe: [{
          pe: F()
        }],
        pbs: [{
          pbs: F()
        }],
        pbe: [{
          pbe: F()
        }],
        pt: [{
          pt: F()
        }],
        pr: [{
          pr: F()
        }],
        pb: [{
          pb: F()
        }],
        pl: [{
          pl: F()
        }],
        m: [{
          m: J()
        }],
        mx: [{
          mx: J()
        }],
        my: [{
          my: J()
        }],
        ms: [{
          ms: J()
        }],
        me: [{
          me: J()
        }],
        mbs: [{
          mbs: J()
        }],
        mbe: [{
          mbe: J()
        }],
        mt: [{
          mt: J()
        }],
        mr: [{
          mr: J()
        }],
        mb: [{
          mb: J()
        }],
        ml: [{
          ml: J()
        }],
        "space-x": [{
          "space-x": F()
        }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{
          "space-y": F()
        }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{
          size: oe()
        }],
        "inline-size": [{
          inline: ["auto", ...V()]
        }],
        "min-inline-size": [{
          "min-inline": ["auto", ...V()]
        }],
        "max-inline-size": [{
          "max-inline": ["none", ...V()]
        }],
        "block-size": [{
          block: ["auto", ...ne()]
        }],
        "min-block-size": [{
          "min-block": ["auto", ...ne()]
        }],
        "max-block-size": [{
          "max-block": ["none", ...ne()]
        }],
        w: [{
          w: [f, "screen", ...oe()]
        }],
        "min-w": [{
          "min-w": [f, "screen", "none", ...oe()]
        }],
        "max-w": [{
          "max-w": [f, "screen", "none", "prose", {
            screen: [u]
          }, ...oe()]
        }],
        h: [{
          h: ["screen", "lh", ...oe()]
        }],
        "min-h": [{
          "min-h": ["screen", "lh", "none", ...oe()]
        }],
        "max-h": [{
          "max-h": ["screen", "lh", ...oe()]
        }],
        "font-size": [{
          text: ["base", n, Gi, Ss]
        }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{
          font: [s, Rk, Nk]
        }],
        "font-stretch": [{
          "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", hf, de]
        }],
        "font-family": [{
          font: [jk, Ck, t]
        }],
        "font-features": [{
          "font-features": [de]
        }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{
          tracking: [i, fe, de]
        }],
        "line-clamp": [{
          "line-clamp": [Oe, "none", fe, Oy]
        }],
        leading: [{
          leading: [c, ...F()]
        }],
        "list-image": [{
          "list-image": ["none", fe, de]
        }],
        "list-style-position": [{
          list: ["inside", "outside"]
        }],
        "list-style-type": [{
          list: ["disc", "decimal", "none", fe, de]
        }],
        "text-alignment": [{
          text: ["left", "center", "right", "justify", "start", "end"]
        }],
        "placeholder-color": [{
          placeholder: W()
        }],
        "text-color": [{
          text: W()
        }],
        "text-decoration": ["underline", "overline", "line-through", "no-underline"],
        "text-decoration-style": [{
          decoration: [...re(), "wavy"]
        }],
        "text-decoration-thickness": [{
          decoration: [Oe, "from-font", "auto", fe, Ss]
        }],
        "text-decoration-color": [{
          decoration: W()
        }],
        "underline-offset": [{
          "underline-offset": [Oe, "auto", fe, de]
        }],
        "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{
          text: ["wrap", "nowrap", "balance", "pretty"]
        }],
        indent: [{
          indent: F()
        }],
        "vertical-align": [{
          align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", fe, de]
        }],
        whitespace: [{
          whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
        }],
        break: [{
          break: ["normal", "words", "all", "keep"]
        }],
        wrap: [{
          wrap: ["break-word", "anywhere", "normal"]
        }],
        hyphens: [{
          hyphens: ["none", "manual", "auto"]
        }],
        content: [{
          content: ["none", fe, de]
        }],
        "bg-attachment": [{
          bg: ["fixed", "local", "scroll"]
        }],
        "bg-clip": [{
          "bg-clip": ["border", "padding", "content", "text"]
        }],
        "bg-origin": [{
          "bg-origin": ["border", "padding", "content"]
        }],
        "bg-position": [{
          bg: L()
        }],
        "bg-repeat": [{
          bg: H()
        }],
        "bg-size": [{
          bg: _e()
        }],
        "bg-image": [{
          bg: ["none", {
            linear: [{
              to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
            }, Br, fe, de],
            radial: ["", fe, de],
            conic: [Br, fe, de]
          }, Pk, kk]
        }],
        "bg-color": [{
          bg: W()
        }],
        "gradient-from-pos": [{
          from: be()
        }],
        "gradient-via-pos": [{
          via: be()
        }],
        "gradient-to-pos": [{
          to: be()
        }],
        "gradient-from": [{
          from: W()
        }],
        "gradient-via": [{
          via: W()
        }],
        "gradient-to": [{
          to: W()
        }],
        rounded: [{
          rounded: ge()
        }],
        "rounded-s": [{
          "rounded-s": ge()
        }],
        "rounded-e": [{
          "rounded-e": ge()
        }],
        "rounded-t": [{
          "rounded-t": ge()
        }],
        "rounded-r": [{
          "rounded-r": ge()
        }],
        "rounded-b": [{
          "rounded-b": ge()
        }],
        "rounded-l": [{
          "rounded-l": ge()
        }],
        "rounded-ss": [{
          "rounded-ss": ge()
        }],
        "rounded-se": [{
          "rounded-se": ge()
        }],
        "rounded-ee": [{
          "rounded-ee": ge()
        }],
        "rounded-es": [{
          "rounded-es": ge()
        }],
        "rounded-tl": [{
          "rounded-tl": ge()
        }],
        "rounded-tr": [{
          "rounded-tr": ge()
        }],
        "rounded-br": [{
          "rounded-br": ge()
        }],
        "rounded-bl": [{
          "rounded-bl": ge()
        }],
        "border-w": [{
          border: xe()
        }],
        "border-w-x": [{
          "border-x": xe()
        }],
        "border-w-y": [{
          "border-y": xe()
        }],
        "border-w-s": [{
          "border-s": xe()
        }],
        "border-w-e": [{
          "border-e": xe()
        }],
        "border-w-bs": [{
          "border-bs": xe()
        }],
        "border-w-be": [{
          "border-be": xe()
        }],
        "border-w-t": [{
          "border-t": xe()
        }],
        "border-w-r": [{
          "border-r": xe()
        }],
        "border-w-b": [{
          "border-b": xe()
        }],
        "border-w-l": [{
          "border-l": xe()
        }],
        "divide-x": [{
          "divide-x": xe()
        }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{
          "divide-y": xe()
        }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{
          border: [...re(), "hidden", "none"]
        }],
        "divide-style": [{
          divide: [...re(), "hidden", "none"]
        }],
        "border-color": [{
          border: W()
        }],
        "border-color-x": [{
          "border-x": W()
        }],
        "border-color-y": [{
          "border-y": W()
        }],
        "border-color-s": [{
          "border-s": W()
        }],
        "border-color-e": [{
          "border-e": W()
        }],
        "border-color-bs": [{
          "border-bs": W()
        }],
        "border-color-be": [{
          "border-be": W()
        }],
        "border-color-t": [{
          "border-t": W()
        }],
        "border-color-r": [{
          "border-r": W()
        }],
        "border-color-b": [{
          "border-b": W()
        }],
        "border-color-l": [{
          "border-l": W()
        }],
        "divide-color": [{
          divide: W()
        }],
        "outline-style": [{
          outline: [...re(), "none", "hidden"]
        }],
        "outline-offset": [{
          "outline-offset": [Oe, fe, de]
        }],
        "outline-w": [{
          outline: ["", Oe, Gi, Ss]
        }],
        "outline-color": [{
          outline: W()
        }],
        shadow: [{
          shadow: ["", "none", g, Kl, Hl]
        }],
        "shadow-color": [{
          shadow: W()
        }],
        "inset-shadow": [{
          "inset-shadow": ["none", v, Kl, Hl]
        }],
        "inset-shadow-color": [{
          "inset-shadow": W()
        }],
        "ring-w": [{
          ring: xe()
        }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{
          ring: W()
        }],
        "ring-offset-w": [{
          "ring-offset": [Oe, Ss]
        }],
        "ring-offset-color": [{
          "ring-offset": W()
        }],
        "inset-ring-w": [{
          "inset-ring": xe()
        }],
        "inset-ring-color": [{
          "inset-ring": W()
        }],
        "text-shadow": [{
          "text-shadow": ["none", S, Kl, Hl]
        }],
        "text-shadow-color": [{
          "text-shadow": W()
        }],
        opacity: [{
          opacity: [Oe, fe, de]
        }],
        "mix-blend": [{
          "mix-blend": [...ye(), "plus-darker", "plus-lighter"]
        }],
        "bg-blend": [{
          "bg-blend": ye()
        }],
        "mask-clip": [{
          "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
        }, "mask-no-clip"],
        "mask-composite": [{
          mask: ["add", "subtract", "intersect", "exclude"]
        }],
        "mask-image-linear-pos": [{
          "mask-linear": [Oe]
        }],
        "mask-image-linear-from-pos": [{
          "mask-linear-from": pe()
        }],
        "mask-image-linear-to-pos": [{
          "mask-linear-to": pe()
        }],
        "mask-image-linear-from-color": [{
          "mask-linear-from": W()
        }],
        "mask-image-linear-to-color": [{
          "mask-linear-to": W()
        }],
        "mask-image-t-from-pos": [{
          "mask-t-from": pe()
        }],
        "mask-image-t-to-pos": [{
          "mask-t-to": pe()
        }],
        "mask-image-t-from-color": [{
          "mask-t-from": W()
        }],
        "mask-image-t-to-color": [{
          "mask-t-to": W()
        }],
        "mask-image-r-from-pos": [{
          "mask-r-from": pe()
        }],
        "mask-image-r-to-pos": [{
          "mask-r-to": pe()
        }],
        "mask-image-r-from-color": [{
          "mask-r-from": W()
        }],
        "mask-image-r-to-color": [{
          "mask-r-to": W()
        }],
        "mask-image-b-from-pos": [{
          "mask-b-from": pe()
        }],
        "mask-image-b-to-pos": [{
          "mask-b-to": pe()
        }],
        "mask-image-b-from-color": [{
          "mask-b-from": W()
        }],
        "mask-image-b-to-color": [{
          "mask-b-to": W()
        }],
        "mask-image-l-from-pos": [{
          "mask-l-from": pe()
        }],
        "mask-image-l-to-pos": [{
          "mask-l-to": pe()
        }],
        "mask-image-l-from-color": [{
          "mask-l-from": W()
        }],
        "mask-image-l-to-color": [{
          "mask-l-to": W()
        }],
        "mask-image-x-from-pos": [{
          "mask-x-from": pe()
        }],
        "mask-image-x-to-pos": [{
          "mask-x-to": pe()
        }],
        "mask-image-x-from-color": [{
          "mask-x-from": W()
        }],
        "mask-image-x-to-color": [{
          "mask-x-to": W()
        }],
        "mask-image-y-from-pos": [{
          "mask-y-from": pe()
        }],
        "mask-image-y-to-pos": [{
          "mask-y-to": pe()
        }],
        "mask-image-y-from-color": [{
          "mask-y-from": W()
        }],
        "mask-image-y-to-color": [{
          "mask-y-to": W()
        }],
        "mask-image-radial": [{
          "mask-radial": [fe, de]
        }],
        "mask-image-radial-from-pos": [{
          "mask-radial-from": pe()
        }],
        "mask-image-radial-to-pos": [{
          "mask-radial-to": pe()
        }],
        "mask-image-radial-from-color": [{
          "mask-radial-from": W()
        }],
        "mask-image-radial-to-color": [{
          "mask-radial-to": W()
        }],
        "mask-image-radial-shape": [{
          "mask-radial": ["circle", "ellipse"]
        }],
        "mask-image-radial-size": [{
          "mask-radial": [{
            closest: ["side", "corner"],
            farthest: ["side", "corner"]
          }]
        }],
        "mask-image-radial-pos": [{
          "mask-radial-at": j()
        }],
        "mask-image-conic-pos": [{
          "mask-conic": [Oe]
        }],
        "mask-image-conic-from-pos": [{
          "mask-conic-from": pe()
        }],
        "mask-image-conic-to-pos": [{
          "mask-conic-to": pe()
        }],
        "mask-image-conic-from-color": [{
          "mask-conic-from": W()
        }],
        "mask-image-conic-to-color": [{
          "mask-conic-to": W()
        }],
        "mask-mode": [{
          mask: ["alpha", "luminance", "match"]
        }],
        "mask-origin": [{
          "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
        }],
        "mask-position": [{
          mask: L()
        }],
        "mask-repeat": [{
          mask: H()
        }],
        "mask-size": [{
          mask: _e()
        }],
        "mask-type": [{
          "mask-type": ["alpha", "luminance"]
        }],
        "mask-image": [{
          mask: ["none", fe, de]
        }],
        filter: [{
          filter: ["", "none", fe, de]
        }],
        blur: [{
          blur: Pe()
        }],
        brightness: [{
          brightness: [Oe, fe, de]
        }],
        contrast: [{
          contrast: [Oe, fe, de]
        }],
        "drop-shadow": [{
          "drop-shadow": ["", "none", _, Kl, Hl]
        }],
        "drop-shadow-color": [{
          "drop-shadow": W()
        }],
        grayscale: [{
          grayscale: ["", Oe, fe, de]
        }],
        "hue-rotate": [{
          "hue-rotate": [Oe, fe, de]
        }],
        invert: [{
          invert: ["", Oe, fe, de]
        }],
        saturate: [{
          saturate: [Oe, fe, de]
        }],
        sepia: [{
          sepia: ["", Oe, fe, de]
        }],
        "backdrop-filter": [{
          "backdrop-filter": ["", "none", fe, de]
        }],
        "backdrop-blur": [{
          "backdrop-blur": Pe()
        }],
        "backdrop-brightness": [{
          "backdrop-brightness": [Oe, fe, de]
        }],
        "backdrop-contrast": [{
          "backdrop-contrast": [Oe, fe, de]
        }],
        "backdrop-grayscale": [{
          "backdrop-grayscale": ["", Oe, fe, de]
        }],
        "backdrop-hue-rotate": [{
          "backdrop-hue-rotate": [Oe, fe, de]
        }],
        "backdrop-invert": [{
          "backdrop-invert": ["", Oe, fe, de]
        }],
        "backdrop-opacity": [{
          "backdrop-opacity": [Oe, fe, de]
        }],
        "backdrop-saturate": [{
          "backdrop-saturate": [Oe, fe, de]
        }],
        "backdrop-sepia": [{
          "backdrop-sepia": ["", Oe, fe, de]
        }],
        "border-collapse": [{
          border: ["collapse", "separate"]
        }],
        "border-spacing": [{
          "border-spacing": F()
        }],
        "border-spacing-x": [{
          "border-spacing-x": F()
        }],
        "border-spacing-y": [{
          "border-spacing-y": F()
        }],
        "table-layout": [{
          table: ["auto", "fixed"]
        }],
        caption: [{
          caption: ["top", "bottom"]
        }],
        transition: [{
          transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", fe, de]
        }],
        "transition-behavior": [{
          transition: ["normal", "discrete"]
        }],
        duration: [{
          duration: [Oe, "initial", fe, de]
        }],
        ease: [{
          ease: ["linear", "initial", k, fe, de]
        }],
        delay: [{
          delay: [Oe, fe, de]
        }],
        animate: [{
          animate: ["none", P, fe, de]
        }],
        backface: [{
          backface: ["hidden", "visible"]
        }],
        perspective: [{
          perspective: [b, fe, de]
        }],
        "perspective-origin": [{
          "perspective-origin": I()
        }],
        rotate: [{
          rotate: Me()
        }],
        "rotate-x": [{
          "rotate-x": Me()
        }],
        "rotate-y": [{
          "rotate-y": Me()
        }],
        "rotate-z": [{
          "rotate-z": Me()
        }],
        scale: [{
          scale: Ie()
        }],
        "scale-x": [{
          "scale-x": Ie()
        }],
        "scale-y": [{
          "scale-y": Ie()
        }],
        "scale-z": [{
          "scale-z": Ie()
        }],
        "scale-3d": ["scale-3d"],
        skew: [{
          skew: ot()
        }],
        "skew-x": [{
          "skew-x": ot()
        }],
        "skew-y": [{
          "skew-y": ot()
        }],
        transform: [{
          transform: [fe, de, "", "none", "gpu", "cpu"]
        }],
        "transform-origin": [{
          origin: I()
        }],
        "transform-style": [{
          transform: ["3d", "flat"]
        }],
        translate: [{
          translate: mt()
        }],
        "translate-x": [{
          "translate-x": mt()
        }],
        "translate-y": [{
          "translate-y": mt()
        }],
        "translate-z": [{
          "translate-z": mt()
        }],
        "translate-none": ["translate-none"],
        accent: [{
          accent: W()
        }],
        appearance: [{
          appearance: ["none", "auto"]
        }],
        "caret-color": [{
          caret: W()
        }],
        "color-scheme": [{
          scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
        }],
        cursor: [{
          cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", fe, de]
        }],
        "field-sizing": [{
          "field-sizing": ["fixed", "content"]
        }],
        "pointer-events": [{
          "pointer-events": ["auto", "none"]
        }],
        resize: [{
          resize: ["none", "", "y", "x"]
        }],
        "scroll-behavior": [{
          scroll: ["auto", "smooth"]
        }],
        "scroll-m": [{
          "scroll-m": F()
        }],
        "scroll-mx": [{
          "scroll-mx": F()
        }],
        "scroll-my": [{
          "scroll-my": F()
        }],
        "scroll-ms": [{
          "scroll-ms": F()
        }],
        "scroll-me": [{
          "scroll-me": F()
        }],
        "scroll-mbs": [{
          "scroll-mbs": F()
        }],
        "scroll-mbe": [{
          "scroll-mbe": F()
        }],
        "scroll-mt": [{
          "scroll-mt": F()
        }],
        "scroll-mr": [{
          "scroll-mr": F()
        }],
        "scroll-mb": [{
          "scroll-mb": F()
        }],
        "scroll-ml": [{
          "scroll-ml": F()
        }],
        "scroll-p": [{
          "scroll-p": F()
        }],
        "scroll-px": [{
          "scroll-px": F()
        }],
        "scroll-py": [{
          "scroll-py": F()
        }],
        "scroll-ps": [{
          "scroll-ps": F()
        }],
        "scroll-pe": [{
          "scroll-pe": F()
        }],
        "scroll-pbs": [{
          "scroll-pbs": F()
        }],
        "scroll-pbe": [{
          "scroll-pbe": F()
        }],
        "scroll-pt": [{
          "scroll-pt": F()
        }],
        "scroll-pr": [{
          "scroll-pr": F()
        }],
        "scroll-pb": [{
          "scroll-pb": F()
        }],
        "scroll-pl": [{
          "scroll-pl": F()
        }],
        "snap-align": [{
          snap: ["start", "end", "center", "align-none"]
        }],
        "snap-stop": [{
          snap: ["normal", "always"]
        }],
        "snap-type": [{
          snap: ["none", "x", "y", "both"]
        }],
        "snap-strictness": [{
          snap: ["mandatory", "proximity"]
        }],
        touch: [{
          touch: ["auto", "none", "manipulation"]
        }],
        "touch-x": [{
          "touch-pan": ["x", "left", "right"]
        }],
        "touch-y": [{
          "touch-pan": ["y", "up", "down"]
        }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{
          select: ["none", "text", "all", "auto"]
        }],
        "will-change": [{
          "will-change": ["auto", "scroll", "contents", "transform", fe, de]
        }],
        fill: [{
          fill: ["none", ...W()]
        }],
        "stroke-w": [{
          stroke: [Oe, Gi, Ss, Oy]
        }],
        stroke: [{
          stroke: ["none", ...W()]
        }],
        "forced-color-adjust": [{
          "forced-color-adjust": ["auto", "none"]
        }]
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
        "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"]
      },
      conflictingClassGroupModifiers: {
        "font-size": ["leading"]
      },
      orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
    }
  },
  Ak = dk(Ok);

function Ee(...e) {
  return Ak(Ix(e))
}
const h0 = x.forwardRef(({
  ...e
}, t) => l.jsx("div", {
  ref: t,
  className: "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
  ...e
}));
h0.displayName = "ToastProvider";
const p0 = x.forwardRef(({
  ...e
}, t) => l.jsx("div", {
  ref: t,
  className: "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
  ...e
}));
p0.displayName = "ToastViewport";
const Mk = Dc("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }),
  m0 = x.forwardRef(({
    className: e,
    variant: t,
    ...n
  }, s) => l.jsx("div", {
    ref: s,
    className: Ee(Mk({
      variant: t
    }), e),
    ...n
  }));
m0.displayName = "Toast";
const Lk = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", e),
  ...t
}));
Lk.displayName = "ToastAction";
const g0 = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("button", {
  ref: n,
  className: Ee("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
  "toast-close": "",
  ...t,
  children: l.jsx(Jo, {
    className: "h-4 w-4"
  })
}));
g0.displayName = "ToastClose";
const y0 = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("text-sm font-semibold", e),
  ...t
}));
y0.displayName = "ToastTitle";
const v0 = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("text-sm opacity-90", e),
  ...t
}));
v0.displayName = "ToastDescription";

function Ik() {
  const {
    toasts: e
  } = Mx();
  return l.jsxs(h0, {
    children: [e.map(function({
      id: t,
      title: n,
      description: s,
      action: i,
      ...c
    }) {
      return l.jsxs(m0, {
        ...c,
        children: [l.jsxs("div", {
          className: "grid gap-1",
          children: [n && l.jsx(y0, {
            children: n
          }), s && l.jsx(v0, {
            children: s
          })]
        }), i, l.jsx(g0, {})]
      }, t)
    }), l.jsx(p0, {})]
  })
}
var Zo = class {
    constructor() {
      this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
      return this.listeners.add(e), this.onSubscribe(), () => {
        this.listeners.delete(e), this.onUnsubscribe()
      }
    }
    hasListeners() {
      return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  Dk = {
    setTimeout: (e, t) => setTimeout(e, t),
    clearTimeout: e => clearTimeout(e),
    setInterval: (e, t) => setInterval(e, t),
    clearInterval: e => clearInterval(e)
  },
  qr, Rh, Sx, Fk = (Sx = class {
    constructor() {
      we(this, qr, Dk);
      we(this, Rh, !1)
    }
    setTimeoutProvider(e) {
      se(this, qr, e)
    }
    setTimeout(e, t) {
      return T(this, qr).setTimeout(e, t)
    }
    clearTimeout(e) {
      T(this, qr).clearTimeout(e)
    }
    setInterval(e, t) {
      return T(this, qr).setInterval(e, t)
    }
    clearInterval(e) {
      T(this, qr).clearInterval(e)
    }
  }, qr = new WeakMap, Rh = new WeakMap, Sx),
  Ns = new Fk;

function Bk(e) {
  setTimeout(e, 0)
}
var Fs = typeof window > "u" || "Deno" in globalThis;

function Ft() {}

function $k(e, t) {
  return typeof e == "function" ? e(t) : e
}

function Bf(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0
}

function x0(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0)
}

function Zr(e, t) {
  return typeof e == "function" ? e(t) : e
}

function gn(e, t) {
  return typeof e == "function" ? e(t) : e
}

function Ly(e, t) {
  const {
    type: n = "all",
    exact: s,
    fetchStatus: i,
    predicate: c,
    queryKey: u,
    stale: f
  } = e;
  if (u) {
    if (s) {
      if (t.queryHash !== Dh(u, t.options)) return !1
    } else if (!da(t.queryKey, u)) return !1
  }
  if (n !== "all") {
    const h = t.isActive();
    if (n === "active" && !h || n === "inactive" && h) return !1
  }
  return !(typeof f == "boolean" && t.isStale() !== f || i && i !== t.state.fetchStatus || c && !c(t))
}

function Iy(e, t) {
  const {
    exact: n,
    status: s,
    predicate: i,
    mutationKey: c
  } = e;
  if (c) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (Bs(t.options.mutationKey) !== Bs(c)) return !1
    } else if (!da(t.options.mutationKey, c)) return !1
  }
  return !(s && t.state.status !== s || i && !i(t))
}

function Dh(e, t) {
  return ((t == null ? void 0 : t.queryKeyHashFn) || Bs)(e)
}

function Bs(e) {
  return JSON.stringify(e, (t, n) => $f(n) ? Object.keys(n).sort().reduce((s, i) => (s[i] = n[i], s), {}) : n)
}

function da(e, t) {
  return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => da(e[n], t[n])) : !1
}
var Uk = Object.prototype.hasOwnProperty;

function w0(e, t, n = 0) {
  if (e === t) return e;
  if (n > 500) return t;
  const s = Dy(e) && Dy(t);
  if (!s && !($f(e) && $f(t))) return t;
  const c = (s ? e : Object.keys(e)).length,
    u = s ? t : Object.keys(t),
    f = u.length,
    h = s ? new Array(f) : {};
  let m = 0;
  for (let g = 0; g < f; g++) {
    const v = s ? g : u[g],
      S = e[v],
      _ = t[v];
    if (S === _) {
      h[v] = S, (s ? g < c : Uk.call(e, v)) && m++;
      continue
    }
    if (S === null || _ === null || typeof S != "object" || typeof _ != "object") {
      h[v] = _;
      continue
    }
    const C = w0(S, _, n + 1);
    h[v] = C, C === S && m++
  }
  return c === f && m === c ? e : h
}

function _c(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (const n in e)
    if (e[n] !== t[n]) return !1;
  return !0
}

function Dy(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length
}

function $f(e) {
  if (!Fy(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const n = t.prototype;
  return !(!Fy(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}

function Fy(e) {
  return Object.prototype.toString.call(e) === "[object Object]"
}

function zk(e) {
  return new Promise(t => {
    Ns.setTimeout(t, e)
  })
}

function Uf(e, t, n) {
  return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? w0(e, t) : t
}

function qk(e, t, n = 0) {
  const s = [...e, t];
  return n && s.length > n ? s.slice(1) : s
}

function Vk(e, t, n = 0) {
  const s = [t, ...e];
  return n && s.length > n ? s.slice(0, -1) : s
}
var Fh = Symbol();

function b0(e, t) {
  return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === Fh ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}

function Bh(e, t) {
  return typeof e == "function" ? e(...t) : !!e
}

function Wk(e, t, n) {
  let s = !1,
    i;
  return Object.defineProperty(e, "signal", {
    enumerable: !0,
    get: () => (i ?? (i = t()), s || (s = !0, i.aborted ? n() : i.addEventListener("abort", n, {
      once: !0
    })), i)
  }), e
}
var ks, Vr, Mo, _x, Hk = (_x = class extends Zo {
    constructor() {
      super();
      we(this, ks);
      we(this, Vr);
      we(this, Mo);
      se(this, Mo, t => {
        if (!Fs && window.addEventListener) {
          const n = () => t();
          return window.addEventListener("visibilitychange", n, !1), () => {
            window.removeEventListener("visibilitychange", n)
          }
        }
      })
    }
    onSubscribe() {
      T(this, Vr) || this.setEventListener(T(this, Mo))
    }
    onUnsubscribe() {
      var t;
      this.hasListeners() || ((t = T(this, Vr)) == null || t.call(this), se(this, Vr, void 0))
    }
    setEventListener(t) {
      var n;
      se(this, Mo, t), (n = T(this, Vr)) == null || n.call(this), se(this, Vr, t(s => {
        typeof s == "boolean" ? this.setFocused(s) : this.onFocus()
      }))
    }
    setFocused(t) {
      T(this, ks) !== t && (se(this, ks, t), this.onFocus())
    }
    onFocus() {
      const t = this.isFocused();
      this.listeners.forEach(n => {
        n(t)
      })
    }
    isFocused() {
      var t;
      return typeof T(this, ks) == "boolean" ? T(this, ks) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
  }, ks = new WeakMap, Vr = new WeakMap, Mo = new WeakMap, _x),
  $h = new Hk;

function zf() {
  let e, t;
  const n = new Promise((i, c) => {
    e = i, t = c
  });
  n.status = "pending", n.catch(() => {});

  function s(i) {
    Object.assign(n, i), delete n.resolve, delete n.reject
  }
  return n.resolve = i => {
    s({
      status: "fulfilled",
      value: i
    }), e(i)
  }, n.reject = i => {
    s({
      status: "rejected",
      reason: i
    }), t(i)
  }, n
}
var Kk = Bk;

function Qk() {
  let e = [],
    t = 0,
    n = f => {
      f()
    },
    s = f => {
      f()
    },
    i = Kk;
  const c = f => {
      t ? e.push(f) : i(() => {
        n(f)
      })
    },
    u = () => {
      const f = e;
      e = [], f.length && i(() => {
        s(() => {
          f.forEach(h => {
            n(h)
          })
        })
      })
    };
  return {
    batch: f => {
      let h;
      t++;
      try {
        h = f()
      } finally {
        t--, t || u()
      }
      return h
    },
    batchCalls: f => (...h) => {
      c(() => {
        f(...h)
      })
    },
    schedule: c,
    setNotifyFunction: f => {
      n = f
    },
    setBatchNotifyFunction: f => {
      s = f
    },
    setScheduler: f => {
      i = f
    }
  }
}
var wt = Qk(),
  Lo, Wr, Io, Nx, Yk = (Nx = class extends Zo {
    constructor() {
      super();
      we(this, Lo, !0);
      we(this, Wr);
      we(this, Io);
      se(this, Io, t => {
        if (!Fs && window.addEventListener) {
          const n = () => t(!0),
            s = () => t(!1);
          return window.addEventListener("online", n, !1), window.addEventListener("offline", s, !1), () => {
            window.removeEventListener("online", n), window.removeEventListener("offline", s)
          }
        }
      })
    }
    onSubscribe() {
      T(this, Wr) || this.setEventListener(T(this, Io))
    }
    onUnsubscribe() {
      var t;
      this.hasListeners() || ((t = T(this, Wr)) == null || t.call(this), se(this, Wr, void 0))
    }
    setEventListener(t) {
      var n;
      se(this, Io, t), (n = T(this, Wr)) == null || n.call(this), se(this, Wr, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
      T(this, Lo) !== t && (se(this, Lo, t), this.listeners.forEach(s => {
        s(t)
      }))
    }
    isOnline() {
      return T(this, Lo)
    }
  }, Lo = new WeakMap, Wr = new WeakMap, Io = new WeakMap, Nx),
  Nc = new Yk;

function Gk(e) {
  return Math.min(1e3 * 2 ** e, 3e4)
}

function S0(e) {
  return (e ?? "online") === "online" ? Nc.isOnline() : !0
}
var qf = class extends Error {
  constructor(e) {
    super("CancelledError"), this.revert = e == null ? void 0 : e.revert, this.silent = e == null ? void 0 : e.silent
  }
};

function _0(e) {
  let t = !1,
    n = 0,
    s;
  const i = zf(),
    c = () => i.status !== "pending",
    u = b => {
      var w;
      if (!c()) {
        const k = new qf(b);
        S(k), (w = e.onCancel) == null || w.call(e, k)
      }
    },
    f = () => {
      t = !0
    },
    h = () => {
      t = !1
    },
    m = () => $h.isFocused() && (e.networkMode === "always" || Nc.isOnline()) && e.canRun(),
    g = () => S0(e.networkMode) && e.canRun(),
    v = b => {
      c() || (s == null || s(), i.resolve(b))
    },
    S = b => {
      c() || (s == null || s(), i.reject(b))
    },
    _ = () => new Promise(b => {
      var w;
      s = k => {
        (c() || m()) && b(k)
      }, (w = e.onPause) == null || w.call(e)
    }).then(() => {
      var b;
      s = void 0, c() || (b = e.onContinue) == null || b.call(e)
    }),
    C = () => {
      if (c()) return;
      let b;
      const w = n === 0 ? e.initialPromise : void 0;
      try {
        b = w ?? e.fn()
      } catch (k) {
        b = Promise.reject(k)
      }
      Promise.resolve(b).then(v).catch(k => {
        var D;
        if (c()) return;
        const P = e.retry ?? (Fs ? 0 : 3),
          E = e.retryDelay ?? Gk,
          j = typeof E == "function" ? E(n, k) : E,
          I = P === !0 || typeof P == "number" && n < P || typeof P == "function" && P(n, k);
        if (t || !I) {
          S(k);
          return
        }
        n++, (D = e.onFail) == null || D.call(e, n, k), zk(j).then(() => m() ? void 0 : _()).then(() => {
          t ? S(k) : C()
        })
      })
    };
  return {
    promise: i,
    status: () => i.status,
    cancel: u,
    continue: () => (s == null || s(), i),
    cancelRetry: f,
    continueRetry: h,
    canStart: g,
    start: () => (g() ? C() : _().then(C), i)
  }
}
var js, Cx, N0 = (Cx = class {
    constructor() {
      we(this, js)
    }
    destroy() {
      this.clearGcTimeout()
    }
    scheduleGc() {
      this.clearGcTimeout(), Bf(this.gcTime) && se(this, js, Ns.setTimeout(() => {
        this.optionalRemove()
      }, this.gcTime))
    }
    updateGcTime(e) {
      this.gcTime = Math.max(this.gcTime || 0, e ?? (Fs ? 1 / 0 : 300 * 1e3))
    }
    clearGcTimeout() {
      T(this, js) && (Ns.clearTimeout(T(this, js)), se(this, js, void 0))
    }
  }, js = new WeakMap, Cx),
  Es, Do, mn, Ps, Nt, ya, Rs, kn, ir, kx, Xk = (kx = class extends N0 {
    constructor(t) {
      super();
      we(this, kn);
      we(this, Es);
      we(this, Do);
      we(this, mn);
      we(this, Ps);
      we(this, Nt);
      we(this, ya);
      we(this, Rs);
      se(this, Rs, !1), se(this, ya, t.defaultOptions), this.setOptions(t.options), this.observers = [], se(this, Ps, t.client), se(this, mn, T(this, Ps).getQueryCache()), this.queryKey = t.queryKey, this.queryHash = t.queryHash, se(this, Es, $y(this.options)), this.state = t.state ?? T(this, Es), this.scheduleGc()
    }
    get meta() {
      return this.options.meta
    }
    get promise() {
      var t;
      return (t = T(this, Nt)) == null ? void 0 : t.promise
    }
    setOptions(t) {
      if (this.options = {
          ...T(this, ya),
          ...t
        }, this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
        const n = $y(this.options);
        n.data !== void 0 && (this.setState(By(n.data, n.dataUpdatedAt)), se(this, Es, n))
      }
    }
    optionalRemove() {
      !this.observers.length && this.state.fetchStatus === "idle" && T(this, mn).remove(this)
    }
    setData(t, n) {
      const s = Uf(this.state.data, t, this.options);
      return Te(this, kn, ir).call(this, {
        data: s,
        type: "success",
        dataUpdatedAt: n == null ? void 0 : n.updatedAt,
        manual: n == null ? void 0 : n.manual
      }), s
    }
    setState(t, n) {
      Te(this, kn, ir).call(this, {
        type: "setState",
        state: t,
        setStateOptions: n
      })
    }
    cancel(t) {
      var s, i;
      const n = (s = T(this, Nt)) == null ? void 0 : s.promise;
      return (i = T(this, Nt)) == null || i.cancel(t), n ? n.then(Ft).catch(Ft) : Promise.resolve()
    }
    destroy() {
      super.destroy(), this.cancel({
        silent: !0
      })
    }
    reset() {
      this.destroy(), this.setState(T(this, Es))
    }
    isActive() {
      return this.observers.some(t => gn(t.options.enabled, this) !== !1)
    }
    isDisabled() {
      return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Fh || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
      return this.getObserversCount() > 0 ? this.observers.some(t => Zr(t.options.staleTime, this) === "static") : !1
    }
    isStale() {
      return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(t = 0) {
      return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !x0(this.state.dataUpdatedAt, t)
    }
    onFocus() {
      var n;
      const t = this.observers.find(s => s.shouldFetchOnWindowFocus());
      t == null || t.refetch({
        cancelRefetch: !1
      }), (n = T(this, Nt)) == null || n.continue()
    }
    onOnline() {
      var n;
      const t = this.observers.find(s => s.shouldFetchOnReconnect());
      t == null || t.refetch({
        cancelRefetch: !1
      }), (n = T(this, Nt)) == null || n.continue()
    }
    addObserver(t) {
      this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), T(this, mn).notify({
        type: "observerAdded",
        query: this,
        observer: t
      }))
    }
    removeObserver(t) {
      this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t), this.observers.length || (T(this, Nt) && (T(this, Rs) ? T(this, Nt).cancel({
        revert: !0
      }) : T(this, Nt).cancelRetry()), this.scheduleGc()), T(this, mn).notify({
        type: "observerRemoved",
        query: this,
        observer: t
      }))
    }
    getObserversCount() {
      return this.observers.length
    }
    invalidate() {
      this.state.isInvalidated || Te(this, kn, ir).call(this, {
        type: "invalidate"
      })
    }
    async fetch(t, n) {
      var h, m, g, v, S, _, C, b, w, k, P, E;
      if (this.state.fetchStatus !== "idle" && ((h = T(this, Nt)) == null ? void 0 : h.status()) !== "rejected") {
        if (this.state.data !== void 0 && (n != null && n.cancelRefetch)) this.cancel({
          silent: !0
        });
        else if (T(this, Nt)) return T(this, Nt).continueRetry(), T(this, Nt).promise
      }
      if (t && this.setOptions(t), !this.options.queryFn) {
        const j = this.observers.find(I => I.options.queryFn);
        j && this.setOptions(j.options)
      }
      const s = new AbortController,
        i = j => {
          Object.defineProperty(j, "signal", {
            enumerable: !0,
            get: () => (se(this, Rs, !0), s.signal)
          })
        },
        c = () => {
          const j = b0(this.options, n),
            D = (() => {
              const A = {
                client: T(this, Ps),
                queryKey: this.queryKey,
                meta: this.meta
              };
              return i(A), A
            })();
          return se(this, Rs, !1), this.options.persister ? this.options.persister(j, D, this) : j(D)
        },
        f = (() => {
          const j = {
            fetchOptions: n,
            options: this.options,
            queryKey: this.queryKey,
            client: T(this, Ps),
            state: this.state,
            fetchFn: c
          };
          return i(j), j
        })();
      (m = this.options.behavior) == null || m.onFetch(f, this), se(this, Do, this.state), (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((g = f.fetchOptions) == null ? void 0 : g.meta)) && Te(this, kn, ir).call(this, {
        type: "fetch",
        meta: (v = f.fetchOptions) == null ? void 0 : v.meta
      }), se(this, Nt, _0({
        initialPromise: n == null ? void 0 : n.initialPromise,
        fn: f.fetchFn,
        onCancel: j => {
          j instanceof qf && j.revert && this.setState({
            ...T(this, Do),
            fetchStatus: "idle"
          }), s.abort()
        },
        onFail: (j, I) => {
          Te(this, kn, ir).call(this, {
            type: "failed",
            failureCount: j,
            error: I
          })
        },
        onPause: () => {
          Te(this, kn, ir).call(this, {
            type: "pause"
          })
        },
        onContinue: () => {
          Te(this, kn, ir).call(this, {
            type: "continue"
          })
        },
        retry: f.options.retry,
        retryDelay: f.options.retryDelay,
        networkMode: f.options.networkMode,
        canRun: () => !0
      }));
      try {
        const j = await T(this, Nt).start();
        if (j === void 0) throw new Error(`${this.queryHash} data is undefined`);
        return this.setData(j), (_ = (S = T(this, mn).config).onSuccess) == null || _.call(S, j, this), (b = (C = T(this, mn).config).onSettled) == null || b.call(C, j, this.state.error, this), j
      } catch (j) {
        if (j instanceof qf) {
          if (j.silent) return T(this, Nt).promise;
          if (j.revert) {
            if (this.state.data === void 0) throw j;
            return this.state.data
          }
        }
        throw Te(this, kn, ir).call(this, {
          type: "error",
          error: j
        }), (k = (w = T(this, mn).config).onError) == null || k.call(w, j, this), (E = (P = T(this, mn).config).onSettled) == null || E.call(P, this.state.data, j, this), j
      } finally {
        this.scheduleGc()
      }
    }
  }, Es = new WeakMap, Do = new WeakMap, mn = new WeakMap, Ps = new WeakMap, Nt = new WeakMap, ya = new WeakMap, Rs = new WeakMap, kn = new WeakSet, ir = function(t) {
    const n = s => {
      switch (t.type) {
        case "failed":
          return {
            ...s, fetchFailureCount: t.failureCount, fetchFailureReason: t.error
          };
        case "pause":
          return {
            ...s, fetchStatus: "paused"
          };
        case "continue":
          return {
            ...s, fetchStatus: "fetching"
          };
        case "fetch":
          return {
            ...s, ...C0(s.data, this.options), fetchMeta: t.meta ?? null
          };
        case "success":
          const i = {
            ...s,
            ...By(t.data, t.dataUpdatedAt),
            dataUpdateCount: s.dataUpdateCount + 1,
            ...!t.manual && {
              fetchStatus: "idle",
              fetchFailureCount: 0,
              fetchFailureReason: null
            }
          };
          return se(this, Do, t.manual ? i : void 0), i;
        case "error":
          const c = t.error;
          return {
            ...s, error: c, errorUpdateCount: s.errorUpdateCount + 1, errorUpdatedAt: Date.now(), fetchFailureCount: s.fetchFailureCount + 1, fetchFailureReason: c, fetchStatus: "idle", status: "error", isInvalidated: !0
          };
        case "invalidate":
          return {
            ...s, isInvalidated: !0
          };
        case "setState":
          return {
            ...s, ...t.state
          }
      }
    };
    this.state = n(this.state), wt.batch(() => {
      this.observers.forEach(s => {
        s.onQueryUpdate()
      }), T(this, mn).notify({
        query: this,
        type: "updated",
        action: t
      })
    })
  }, kx);

function C0(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: S0(t.networkMode) ? "fetching" : "paused",
    ...e === void 0 && {
      error: null,
      status: "pending"
    }
  }
}

function By(e, t) {
  return {
    data: e,
    dataUpdatedAt: t ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success"
  }
}

function $y(e) {
  const t = typeof e.initialData == "function" ? e.initialData() : e.initialData,
    n = t !== void 0,
    s = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? s ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle"
  }
}
var Wt, Fe, va, Dt, Ts, Fo, ar, Hr, xa, Bo, $o, Os, As, Kr, Uo, We, na, Vf, Wf, Hf, Kf, Qf, Yf, Gf, k0, jx, Jk = (jx = class extends Zo {
  constructor(t, n) {
    super();
    we(this, We);
    we(this, Wt);
    we(this, Fe);
    we(this, va);
    we(this, Dt);
    we(this, Ts);
    we(this, Fo);
    we(this, ar);
    we(this, Hr);
    we(this, xa);
    we(this, Bo);
    we(this, $o);
    we(this, Os);
    we(this, As);
    we(this, Kr);
    we(this, Uo, new Set);
    this.options = n, se(this, Wt, t), se(this, Hr, null), se(this, ar, zf()), this.bindMethods(), this.setOptions(n)
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this)
  }
  onSubscribe() {
    this.listeners.size === 1 && (T(this, Fe).addObserver(this), Uy(T(this, Fe), this.options) ? Te(this, We, na).call(this) : this.updateResult(), Te(this, We, Kf).call(this))
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy()
  }
  shouldFetchOnReconnect() {
    return Xf(T(this, Fe), this.options, this.options.refetchOnReconnect)
  }
  shouldFetchOnWindowFocus() {
    return Xf(T(this, Fe), this.options, this.options.refetchOnWindowFocus)
  }
  destroy() {
    this.listeners = new Set, Te(this, We, Qf).call(this), Te(this, We, Yf).call(this), T(this, Fe).removeObserver(this)
  }
  setOptions(t) {
    const n = this.options,
      s = T(this, Fe);
    if (this.options = T(this, Wt).defaultQueryOptions(t), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof gn(this.options.enabled, T(this, Fe)) != "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
    Te(this, We, Gf).call(this), T(this, Fe).setOptions(this.options), n._defaulted && !_c(this.options, n) && T(this, Wt).getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: T(this, Fe),
      observer: this
    });
    const i = this.hasListeners();
    i && zy(T(this, Fe), s, this.options, n) && Te(this, We, na).call(this), this.updateResult(), i && (T(this, Fe) !== s || gn(this.options.enabled, T(this, Fe)) !== gn(n.enabled, T(this, Fe)) || Zr(this.options.staleTime, T(this, Fe)) !== Zr(n.staleTime, T(this, Fe))) && Te(this, We, Vf).call(this);
    const c = Te(this, We, Wf).call(this);
    i && (T(this, Fe) !== s || gn(this.options.enabled, T(this, Fe)) !== gn(n.enabled, T(this, Fe)) || c !== T(this, Kr)) && Te(this, We, Hf).call(this, c)
  }
  getOptimisticResult(t) {
    const n = T(this, Wt).getQueryCache().build(T(this, Wt), t),
      s = this.createResult(n, t);
    return e2(this, s) && (se(this, Dt, s), se(this, Fo, this.options), se(this, Ts, T(this, Fe).state)), s
  }
  getCurrentResult() {
    return T(this, Dt)
  }
  trackResult(t, n) {
    return new Proxy(t, {
      get: (s, i) => (this.trackProp(i), n == null || n(i), i === "promise" && (this.trackProp("data"), !this.options.experimental_prefetchInRender && T(this, ar).status === "pending" && T(this, ar).reject(new Error("experimental_prefetchInRender feature flag is not enabled"))), Reflect.get(s, i))
    })
  }
  trackProp(t) {
    T(this, Uo).add(t)
  }
  getCurrentQuery() {
    return T(this, Fe)
  }
  refetch({
    ...t
  } = {}) {
    return this.fetch({
      ...t
    })
  }
  fetchOptimistic(t) {
    const n = T(this, Wt).defaultQueryOptions(t),
      s = T(this, Wt).getQueryCache().build(T(this, Wt), n);
    return s.fetch().then(() => this.createResult(s, n))
  }
  fetch(t) {
    return Te(this, We, na).call(this, {
      ...t,
      cancelRefetch: t.cancelRefetch ?? !0
    }).then(() => (this.updateResult(), T(this, Dt)))
  }
  createResult(t, n) {
    var Q;
    const s = T(this, Fe),
      i = this.options,
      c = T(this, Dt),
      u = T(this, Ts),
      f = T(this, Fo),
      m = t !== s ? t.state : T(this, va),
      {
        state: g
      } = t;
    let v = {
        ...g
      },
      S = !1,
      _;
    if (n._optimisticResults) {
      const te = this.hasListeners(),
        X = !te && Uy(t, n),
        ae = te && zy(t, s, n, i);
      (X || ae) && (v = {
        ...v,
        ...C0(g.data, t.options)
      }), n._optimisticResults === "isRestoring" && (v.fetchStatus = "idle")
    }
    let {
      error: C,
      errorUpdatedAt: b,
      status: w
    } = v;
    _ = v.data;
    let k = !1;
    if (n.placeholderData !== void 0 && _ === void 0 && w === "pending") {
      let te;
      c != null && c.isPlaceholderData && n.placeholderData === (f == null ? void 0 : f.placeholderData) ? (te = c.data, k = !0) : te = typeof n.placeholderData == "function" ? n.placeholderData((Q = T(this, $o)) == null ? void 0 : Q.state.data, T(this, $o)) : n.placeholderData, te !== void 0 && (w = "success", _ = Uf(c == null ? void 0 : c.data, te, n), S = !0)
    }
    if (n.select && _ !== void 0 && !k)
      if (c && _ === (u == null ? void 0 : u.data) && n.select === T(this, xa)) _ = T(this, Bo);
      else try {
        se(this, xa, n.select), _ = n.select(_), _ = Uf(c == null ? void 0 : c.data, _, n), se(this, Bo, _), se(this, Hr, null)
      } catch (te) {
        se(this, Hr, te)
      }
    T(this, Hr) && (C = T(this, Hr), _ = T(this, Bo), b = Date.now(), w = "error");
    const P = v.fetchStatus === "fetching",
      E = w === "pending",
      j = w === "error",
      I = E && P,
      D = _ !== void 0,
      F = {
        status: w,
        fetchStatus: v.fetchStatus,
        isPending: E,
        isSuccess: w === "success",
        isError: j,
        isInitialLoading: I,
        isLoading: I,
        data: _,
        dataUpdatedAt: v.dataUpdatedAt,
        error: C,
        errorUpdatedAt: b,
        failureCount: v.fetchFailureCount,
        failureReason: v.fetchFailureReason,
        errorUpdateCount: v.errorUpdateCount,
        isFetched: v.dataUpdateCount > 0 || v.errorUpdateCount > 0,
        isFetchedAfterMount: v.dataUpdateCount > m.dataUpdateCount || v.errorUpdateCount > m.errorUpdateCount,
        isFetching: P,
        isRefetching: P && !E,
        isLoadingError: j && !D,
        isPaused: v.fetchStatus === "paused",
        isPlaceholderData: S,
        isRefetchError: j && D,
        isStale: Uh(t, n),
        refetch: this.refetch,
        promise: T(this, ar),
        isEnabled: gn(n.enabled, t) !== !1
      };
    if (this.options.experimental_prefetchInRender) {
      const te = F.data !== void 0,
        X = F.status === "error" && !te,
        ae = ce => {
          X ? ce.reject(F.error) : te && ce.resolve(F.data)
        },
        B = () => {
          const ce = se(this, ar, F.promise = zf());
          ae(ce)
        },
        Z = T(this, ar);
      switch (Z.status) {
        case "pending":
          t.queryHash === s.queryHash && ae(Z);
          break;
        case "fulfilled":
          (X || F.data !== Z.value) && B();
          break;
        case "rejected":
          (!X || F.error !== Z.reason) && B();
          break
      }
    }
    return F
  }
  updateResult() {
    const t = T(this, Dt),
      n = this.createResult(T(this, Fe), this.options);
    if (se(this, Ts, T(this, Fe).state), se(this, Fo, this.options), T(this, Ts).data !== void 0 && se(this, $o, T(this, Fe)), _c(n, t)) return;
    se(this, Dt, n);
    const s = () => {
      if (!t) return !0;
      const {
        notifyOnChangeProps: i
      } = this.options, c = typeof i == "function" ? i() : i;
      if (c === "all" || !c && !T(this, Uo).size) return !0;
      const u = new Set(c ?? T(this, Uo));
      return this.options.throwOnError && u.add("error"), Object.keys(T(this, Dt)).some(f => {
        const h = f;
        return T(this, Dt)[h] !== t[h] && u.has(h)
      })
    };
    Te(this, We, k0).call(this, {
      listeners: s()
    })
  }
  onQueryUpdate() {
    this.updateResult(), this.hasListeners() && Te(this, We, Kf).call(this)
  }
}, Wt = new WeakMap, Fe = new WeakMap, va = new WeakMap, Dt = new WeakMap, Ts = new WeakMap, Fo = new WeakMap, ar = new WeakMap, Hr = new WeakMap, xa = new WeakMap, Bo = new WeakMap, $o = new WeakMap, Os = new WeakMap, As = new WeakMap, Kr = new WeakMap, Uo = new WeakMap, We = new WeakSet, na = function(t) {
  Te(this, We, Gf).call(this);
  let n = T(this, Fe).fetch(this.options, t);
  return t != null && t.throwOnError || (n = n.catch(Ft)), n
}, Vf = function() {
  Te(this, We, Qf).call(this);
  const t = Zr(this.options.staleTime, T(this, Fe));
  if (Fs || T(this, Dt).isStale || !Bf(t)) return;
  const s = x0(T(this, Dt).dataUpdatedAt, t) + 1;
  se(this, Os, Ns.setTimeout(() => {
    T(this, Dt).isStale || this.updateResult()
  }, s))
}, Wf = function() {
  return (typeof this.options.refetchInterval == "function" ? this.options.refetchInterval(T(this, Fe)) : this.options.refetchInterval) ?? !1
}, Hf = function(t) {
  Te(this, We, Yf).call(this), se(this, Kr, t), !(Fs || gn(this.options.enabled, T(this, Fe)) === !1 || !Bf(T(this, Kr)) || T(this, Kr) === 0) && se(this, As, Ns.setInterval(() => {
    (this.options.refetchIntervalInBackground || $h.isFocused()) && Te(this, We, na).call(this)
  }, T(this, Kr)))
}, Kf = function() {
  Te(this, We, Vf).call(this), Te(this, We, Hf).call(this, Te(this, We, Wf).call(this))
}, Qf = function() {
  T(this, Os) && (Ns.clearTimeout(T(this, Os)), se(this, Os, void 0))
}, Yf = function() {
  T(this, As) && (Ns.clearInterval(T(this, As)), se(this, As, void 0))
}, Gf = function() {
  const t = T(this, Wt).getQueryCache().build(T(this, Wt), this.options);
  if (t === T(this, Fe)) return;
  const n = T(this, Fe);
  se(this, Fe, t), se(this, va, t.state), this.hasListeners() && (n == null || n.removeObserver(this), t.addObserver(this))
}, k0 = function(t) {
  wt.batch(() => {
    t.listeners && this.listeners.forEach(n => {
      n(T(this, Dt))
    }), T(this, Wt).getQueryCache().notify({
      query: T(this, Fe),
      type: "observerResultsUpdated"
    })
  })
}, jx);

function Zk(e, t) {
  return gn(t.enabled, e) !== !1 && e.state.data === void 0 && !(e.state.status === "error" && t.retryOnMount === !1)
}

function Uy(e, t) {
  return Zk(e, t) || e.state.data !== void 0 && Xf(e, t, t.refetchOnMount)
}

function Xf(e, t, n) {
  if (gn(t.enabled, e) !== !1 && Zr(t.staleTime, e) !== "static") {
    const s = typeof n == "function" ? n(e) : n;
    return s === "always" || s !== !1 && Uh(e, t)
  }
  return !1
}

function zy(e, t, n, s) {
  return (e !== t || gn(s.enabled, e) === !1) && (!n.suspense || e.state.status !== "error") && Uh(e, n)
}

function Uh(e, t) {
  return gn(t.enabled, e) !== !1 && e.isStaleByTime(Zr(t.staleTime, e))
}

function e2(e, t) {
  return !_c(e.getCurrentResult(), t)
}

function qy(e) {
  return {
    onFetch: (t, n) => {
      var g, v, S, _, C;
      const s = t.options,
        i = (S = (v = (g = t.fetchOptions) == null ? void 0 : g.meta) == null ? void 0 : v.fetchMore) == null ? void 0 : S.direction,
        c = ((_ = t.state.data) == null ? void 0 : _.pages) || [],
        u = ((C = t.state.data) == null ? void 0 : C.pageParams) || [];
      let f = {
          pages: [],
          pageParams: []
        },
        h = 0;
      const m = async () => {
        let b = !1;
        const w = E => {
            Wk(E, () => t.signal, () => b = !0)
          },
          k = b0(t.options, t.fetchOptions),
          P = async (E, j, I) => {
            if (b) return Promise.reject();
            if (j == null && E.pages.length) return Promise.resolve(E);
            const A = (() => {
                const X = {
                  client: t.client,
                  queryKey: t.queryKey,
                  pageParam: j,
                  direction: I ? "backward" : "forward",
                  meta: t.options.meta
                };
                return w(X), X
              })(),
              F = await k(A),
              {
                maxPages: Q
              } = t.options,
              te = I ? Vk : qk;
            return {
              pages: te(E.pages, F, Q),
              pageParams: te(E.pageParams, j, Q)
            }
          };
        if (i && c.length) {
          const E = i === "backward",
            j = E ? t2 : Vy,
            I = {
              pages: c,
              pageParams: u
            },
            D = j(s, I);
          f = await P(I, D, E)
        } else {
          const E = e ?? c.length;
          do {
            const j = h === 0 ? u[0] ?? s.initialPageParam : Vy(s, f);
            if (h > 0 && j == null) break;
            f = await P(f, j), h++
          } while (h < E)
        }
        return f
      };
      t.options.persister ? t.fetchFn = () => {
        var b, w;
        return (w = (b = t.options).persister) == null ? void 0 : w.call(b, m, {
          client: t.client,
          queryKey: t.queryKey,
          meta: t.options.meta,
          signal: t.signal
        }, n)
      } : t.fetchFn = m
    }
  }
}

function Vy(e, {
  pages: t,
  pageParams: n
}) {
  const s = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[s], t, n[s], n) : void 0
}

function t2(e, {
  pages: t,
  pageParams: n
}) {
  var s;
  return t.length > 0 ? (s = e.getPreviousPageParam) == null ? void 0 : s.call(e, t[0], t, n[0], n) : void 0
}
var wa, $n, Ot, Ms, Un, Ur, Ex, n2 = (Ex = class extends N0 {
  constructor(t) {
    super();
    we(this, Un);
    we(this, wa);
    we(this, $n);
    we(this, Ot);
    we(this, Ms);
    se(this, wa, t.client), this.mutationId = t.mutationId, se(this, Ot, t.mutationCache), se(this, $n, []), this.state = t.state || j0(), this.setOptions(t.options), this.scheduleGc()
  }
  setOptions(t) {
    this.options = t, this.updateGcTime(this.options.gcTime)
  }
  get meta() {
    return this.options.meta
  }
  addObserver(t) {
    T(this, $n).includes(t) || (T(this, $n).push(t), this.clearGcTimeout(), T(this, Ot).notify({
      type: "observerAdded",
      mutation: this,
      observer: t
    }))
  }
  removeObserver(t) {
    se(this, $n, T(this, $n).filter(n => n !== t)), this.scheduleGc(), T(this, Ot).notify({
      type: "observerRemoved",
      mutation: this,
      observer: t
    })
  }
  optionalRemove() {
    T(this, $n).length || (this.state.status === "pending" ? this.scheduleGc() : T(this, Ot).remove(this))
  }
  continue () {
    var t;
    return ((t = T(this, Ms)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
  }
  async execute(t) {
    var u, f, h, m, g, v, S, _, C, b, w, k, P, E, j, I, D, A;
    const n = () => {
        Te(this, Un, Ur).call(this, {
          type: "continue"
        })
      },
      s = {
        client: T(this, wa),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
    se(this, Ms, _0({
      fn: () => this.options.mutationFn ? this.options.mutationFn(t, s) : Promise.reject(new Error("No mutationFn found")),
      onFail: (F, Q) => {
        Te(this, Un, Ur).call(this, {
          type: "failed",
          failureCount: F,
          error: Q
        })
      },
      onPause: () => {
        Te(this, Un, Ur).call(this, {
          type: "pause"
        })
      },
      onContinue: n,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => T(this, Ot).canRun(this)
    }));
    const i = this.state.status === "pending",
      c = !T(this, Ms).canStart();
    try {
      if (i) n();
      else {
        Te(this, Un, Ur).call(this, {
          type: "pending",
          variables: t,
          isPaused: c
        }), T(this, Ot).config.onMutate && await T(this, Ot).config.onMutate(t, this, s);
        const Q = await ((f = (u = this.options).onMutate) == null ? void 0 : f.call(u, t, s));
        Q !== this.state.context && Te(this, Un, Ur).call(this, {
          type: "pending",
          context: Q,
          variables: t,
          isPaused: c
        })
      }
      const F = await T(this, Ms).start();
      return await ((m = (h = T(this, Ot).config).onSuccess) == null ? void 0 : m.call(h, F, t, this.state.context, this, s)), await ((v = (g = this.options).onSuccess) == null ? void 0 : v.call(g, F, t, this.state.context, s)), await ((_ = (S = T(this, Ot).config).onSettled) == null ? void 0 : _.call(S, F, null, this.state.variables, this.state.context, this, s)), await ((b = (C = this.options).onSettled) == null ? void 0 : b.call(C, F, null, t, this.state.context, s)), Te(this, Un, Ur).call(this, {
        type: "success",
        data: F
      }), F
    } catch (F) {
      try {
        await ((k = (w = T(this, Ot).config).onError) == null ? void 0 : k.call(w, F, t, this.state.context, this, s))
      } catch (Q) {
        Promise.reject(Q)
      }
      try {
        await ((E = (P = this.options).onError) == null ? void 0 : E.call(P, F, t, this.state.context, s))
      } catch (Q) {
        Promise.reject(Q)
      }
      try {
        await ((I = (j = T(this, Ot).config).onSettled) == null ? void 0 : I.call(j, void 0, F, this.state.variables, this.state.context, this, s))
      } catch (Q) {
        Promise.reject(Q)
      }
      try {
        await ((A = (D = this.options).onSettled) == null ? void 0 : A.call(D, void 0, F, t, this.state.context, s))
      } catch (Q) {
        Promise.reject(Q)
      }
      throw Te(this, Un, Ur).call(this, {
        type: "error",
        error: F
      }), F
    } finally {
      T(this, Ot).runNext(this)
    }
  }
}, wa = new WeakMap, $n = new WeakMap, Ot = new WeakMap, Ms = new WeakMap, Un = new WeakSet, Ur = function(t) {
  const n = s => {
    switch (t.type) {
      case "failed":
        return {
          ...s, failureCount: t.failureCount, failureReason: t.error
        };
      case "pause":
        return {
          ...s, isPaused: !0
        };
      case "continue":
        return {
          ...s, isPaused: !1
        };
      case "pending":
        return {
          ...s, context: t.context, data: void 0, failureCount: 0, failureReason: null, error: null, isPaused: t.isPaused, status: "pending", variables: t.variables, submittedAt: Date.now()
        };
      case "success":
        return {
          ...s, data: t.data, failureCount: 0, failureReason: null, error: null, status: "success", isPaused: !1
        };
      case "error":
        return {
          ...s, data: void 0, error: t.error, failureCount: s.failureCount + 1, failureReason: t.error, isPaused: !1, status: "error"
        }
    }
  };
  this.state = n(this.state), wt.batch(() => {
    T(this, $n).forEach(s => {
      s.onMutationUpdate(t)
    }), T(this, Ot).notify({
      mutation: this,
      type: "updated",
      action: t
    })
  })
}, Ex);

function j0() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0
  }
}
var lr, jn, ba, Px, r2 = (Px = class extends Zo {
  constructor(t = {}) {
    super();
    we(this, lr);
    we(this, jn);
    we(this, ba);
    this.config = t, se(this, lr, new Set), se(this, jn, new Map), se(this, ba, 0)
  }
  build(t, n, s) {
    const i = new n2({
      client: t,
      mutationCache: this,
      mutationId: ++Vl(this, ba)._,
      options: t.defaultMutationOptions(n),
      state: s
    });
    return this.add(i), i
  }
  add(t) {
    T(this, lr).add(t);
    const n = Ql(t);
    if (typeof n == "string") {
      const s = T(this, jn).get(n);
      s ? s.push(t) : T(this, jn).set(n, [t])
    }
    this.notify({
      type: "added",
      mutation: t
    })
  }
  remove(t) {
    if (T(this, lr).delete(t)) {
      const n = Ql(t);
      if (typeof n == "string") {
        const s = T(this, jn).get(n);
        if (s)
          if (s.length > 1) {
            const i = s.indexOf(t);
            i !== -1 && s.splice(i, 1)
          } else s[0] === t && T(this, jn).delete(n)
      }
    }
    this.notify({
      type: "removed",
      mutation: t
    })
  }
  canRun(t) {
    const n = Ql(t);
    if (typeof n == "string") {
      const s = T(this, jn).get(n),
        i = s == null ? void 0 : s.find(c => c.state.status === "pending");
      return !i || i === t
    } else return !0
  }
  runNext(t) {
    var s;
    const n = Ql(t);
    if (typeof n == "string") {
      const i = (s = T(this, jn).get(n)) == null ? void 0 : s.find(c => c !== t && c.state.isPaused);
      return (i == null ? void 0 : i.continue()) ?? Promise.resolve()
    } else return Promise.resolve()
  }
  clear() {
    wt.batch(() => {
      T(this, lr).forEach(t => {
        this.notify({
          type: "removed",
          mutation: t
        })
      }), T(this, lr).clear(), T(this, jn).clear()
    })
  }
  getAll() {
    return Array.from(T(this, lr))
  }
  find(t) {
    const n = {
      exact: !0,
      ...t
    };
    return this.getAll().find(s => Iy(n, s))
  }
  findAll(t = {}) {
    return this.getAll().filter(n => Iy(t, n))
  }
  notify(t) {
    wt.batch(() => {
      this.listeners.forEach(n => {
        n(t)
      })
    })
  }
  resumePausedMutations() {
    const t = this.getAll().filter(n => n.state.isPaused);
    return wt.batch(() => Promise.all(t.map(n => n.continue().catch(Ft))))
  }
}, lr = new WeakMap, jn = new WeakMap, ba = new WeakMap, Px);

function Ql(e) {
  var t;
  return (t = e.options.scope) == null ? void 0 : t.id
}
var cr, Qr, Ht, ur, fr, lc, Jf, Rx, s2 = (Rx = class extends Zo {
    constructor(n, s) {
      super();
      we(this, fr);
      we(this, cr);
      we(this, Qr);
      we(this, Ht);
      we(this, ur);
      se(this, cr, n), this.setOptions(s), this.bindMethods(), Te(this, fr, lc).call(this)
    }
    bindMethods() {
      this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this)
    }
    setOptions(n) {
      var i;
      const s = this.options;
      this.options = T(this, cr).defaultMutationOptions(n), _c(this.options, s) || T(this, cr).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: T(this, Ht),
        observer: this
      }), s != null && s.mutationKey && this.options.mutationKey && Bs(s.mutationKey) !== Bs(this.options.mutationKey) ? this.reset() : ((i = T(this, Ht)) == null ? void 0 : i.state.status) === "pending" && T(this, Ht).setOptions(this.options)
    }
    onUnsubscribe() {
      var n;
      this.hasListeners() || (n = T(this, Ht)) == null || n.removeObserver(this)
    }
    onMutationUpdate(n) {
      Te(this, fr, lc).call(this), Te(this, fr, Jf).call(this, n)
    }
    getCurrentResult() {
      return T(this, Qr)
    }
    reset() {
      var n;
      (n = T(this, Ht)) == null || n.removeObserver(this), se(this, Ht, void 0), Te(this, fr, lc).call(this), Te(this, fr, Jf).call(this)
    }
    mutate(n, s) {
      var i;
      return se(this, ur, s), (i = T(this, Ht)) == null || i.removeObserver(this), se(this, Ht, T(this, cr).getMutationCache().build(T(this, cr), this.options)), T(this, Ht).addObserver(this), T(this, Ht).execute(n)
    }
  }, cr = new WeakMap, Qr = new WeakMap, Ht = new WeakMap, ur = new WeakMap, fr = new WeakSet, lc = function() {
    var s;
    const n = ((s = T(this, Ht)) == null ? void 0 : s.state) ?? j0();
    se(this, Qr, {
      ...n,
      isPending: n.status === "pending",
      isSuccess: n.status === "success",
      isError: n.status === "error",
      isIdle: n.status === "idle",
      mutate: this.mutate,
      reset: this.reset
    })
  }, Jf = function(n) {
    wt.batch(() => {
      var s, i, c, u, f, h, m, g;
      if (T(this, ur) && this.hasListeners()) {
        const v = T(this, Qr).variables,
          S = T(this, Qr).context,
          _ = {
            client: T(this, cr),
            meta: this.options.meta,
            mutationKey: this.options.mutationKey
          };
        if ((n == null ? void 0 : n.type) === "success") {
          try {
            (i = (s = T(this, ur)).onSuccess) == null || i.call(s, n.data, v, S, _)
          } catch (C) {
            Promise.reject(C)
          }
          try {
            (u = (c = T(this, ur)).onSettled) == null || u.call(c, n.data, null, v, S, _)
          } catch (C) {
            Promise.reject(C)
          }
        } else if ((n == null ? void 0 : n.type) === "error") {
          try {
            (h = (f = T(this, ur)).onError) == null || h.call(f, n.error, v, S, _)
          } catch (C) {
            Promise.reject(C)
          }
          try {
            (g = (m = T(this, ur)).onSettled) == null || g.call(m, void 0, n.error, v, S, _)
          } catch (C) {
            Promise.reject(C)
          }
        }
      }
      this.listeners.forEach(v => {
        v(T(this, Qr))
      })
    })
  }, Rx),
  zn, Tx, o2 = (Tx = class extends Zo {
    constructor(t = {}) {
      super();
      we(this, zn);
      this.config = t, se(this, zn, new Map)
    }
    build(t, n, s) {
      const i = n.queryKey,
        c = n.queryHash ?? Dh(i, n);
      let u = this.get(c);
      return u || (u = new Xk({
        client: t,
        queryKey: i,
        queryHash: c,
        options: t.defaultQueryOptions(n),
        state: s,
        defaultOptions: t.getQueryDefaults(i)
      }), this.add(u)), u
    }
    add(t) {
      T(this, zn).has(t.queryHash) || (T(this, zn).set(t.queryHash, t), this.notify({
        type: "added",
        query: t
      }))
    }
    remove(t) {
      const n = T(this, zn).get(t.queryHash);
      n && (t.destroy(), n === t && T(this, zn).delete(t.queryHash), this.notify({
        type: "removed",
        query: t
      }))
    }
    clear() {
      wt.batch(() => {
        this.getAll().forEach(t => {
          this.remove(t)
        })
      })
    }
    get(t) {
      return T(this, zn).get(t)
    }
    getAll() {
      return [...T(this, zn).values()]
    }
    find(t) {
      const n = {
        exact: !0,
        ...t
      };
      return this.getAll().find(s => Ly(n, s))
    }
    findAll(t = {}) {
      const n = this.getAll();
      return Object.keys(t).length > 0 ? n.filter(s => Ly(t, s)) : n
    }
    notify(t) {
      wt.batch(() => {
        this.listeners.forEach(n => {
          n(t)
        })
      })
    }
    onFocus() {
      wt.batch(() => {
        this.getAll().forEach(t => {
          t.onFocus()
        })
      })
    }
    onOnline() {
      wt.batch(() => {
        this.getAll().forEach(t => {
          t.onOnline()
        })
      })
    }
  }, zn = new WeakMap, Tx),
  at, Yr, Gr, zo, qo, Xr, Vo, Wo, Ox, i2 = (Ox = class {
    constructor(e = {}) {
      we(this, at);
      we(this, Yr);
      we(this, Gr);
      we(this, zo);
      we(this, qo);
      we(this, Xr);
      we(this, Vo);
      we(this, Wo);
      se(this, at, e.queryCache || new o2), se(this, Yr, e.mutationCache || new r2), se(this, Gr, e.defaultOptions || {}), se(this, zo, new Map), se(this, qo, new Map), se(this, Xr, 0)
    }
    mount() {
      Vl(this, Xr)._++, T(this, Xr) === 1 && (se(this, Vo, $h.subscribe(async e => {
        e && (await this.resumePausedMutations(), T(this, at).onFocus())
      })), se(this, Wo, Nc.subscribe(async e => {
        e && (await this.resumePausedMutations(), T(this, at).onOnline())
      })))
    }
    unmount() {
      var e, t;
      Vl(this, Xr)._--, T(this, Xr) === 0 && ((e = T(this, Vo)) == null || e.call(this), se(this, Vo, void 0), (t = T(this, Wo)) == null || t.call(this), se(this, Wo, void 0))
    }
    isFetching(e) {
      return T(this, at).findAll({
        ...e,
        fetchStatus: "fetching"
      }).length
    }
    isMutating(e) {
      return T(this, Yr).findAll({
        ...e,
        status: "pending"
      }).length
    }
    getQueryData(e) {
      var n;
      const t = this.defaultQueryOptions({
        queryKey: e
      });
      return (n = T(this, at).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
      const t = this.defaultQueryOptions(e),
        n = T(this, at).build(this, t),
        s = n.state.data;
      return s === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(Zr(t.staleTime, n)) && this.prefetchQuery(t), Promise.resolve(s))
    }
    getQueriesData(e) {
      return T(this, at).findAll(e).map(({
        queryKey: t,
        state: n
      }) => {
        const s = n.data;
        return [t, s]
      })
    }
    setQueryData(e, t, n) {
      const s = this.defaultQueryOptions({
          queryKey: e
        }),
        i = T(this, at).get(s.queryHash),
        c = i == null ? void 0 : i.state.data,
        u = $k(t, c);
      if (u !== void 0) return T(this, at).build(this, s).setData(u, {
        ...n,
        manual: !0
      })
    }
    setQueriesData(e, t, n) {
      return wt.batch(() => T(this, at).findAll(e).map(({
        queryKey: s
      }) => [s, this.setQueryData(s, t, n)]))
    }
    getQueryState(e) {
      var n;
      const t = this.defaultQueryOptions({
        queryKey: e
      });
      return (n = T(this, at).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
      const t = T(this, at);
      wt.batch(() => {
        t.findAll(e).forEach(n => {
          t.remove(n)
        })
      })
    }
    resetQueries(e, t) {
      const n = T(this, at);
      return wt.batch(() => (n.findAll(e).forEach(s => {
        s.reset()
      }), this.refetchQueries({
        type: "active",
        ...e
      }, t)))
    }
    cancelQueries(e, t = {}) {
      const n = {
          revert: !0,
          ...t
        },
        s = wt.batch(() => T(this, at).findAll(e).map(i => i.cancel(n)));
      return Promise.all(s).then(Ft).catch(Ft)
    }
    invalidateQueries(e, t = {}) {
      return wt.batch(() => (T(this, at).findAll(e).forEach(n => {
        n.invalidate()
      }), (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
        ...e,
        type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
      }, t)))
    }
    refetchQueries(e, t = {}) {
      const n = {
          ...t,
          cancelRefetch: t.cancelRefetch ?? !0
        },
        s = wt.batch(() => T(this, at).findAll(e).filter(i => !i.isDisabled() && !i.isStatic()).map(i => {
          let c = i.fetch(void 0, n);
          return n.throwOnError || (c = c.catch(Ft)), i.state.fetchStatus === "paused" ? Promise.resolve() : c
        }));
      return Promise.all(s).then(Ft)
    }
    fetchQuery(e) {
      const t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      const n = T(this, at).build(this, t);
      return n.isStaleByTime(Zr(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(Ft).catch(Ft)
    }
    fetchInfiniteQuery(e) {
      return e.behavior = qy(e.pages), this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(Ft).catch(Ft)
    }
    ensureInfiniteQueryData(e) {
      return e.behavior = qy(e.pages), this.ensureQueryData(e)
    }
    resumePausedMutations() {
      return Nc.isOnline() ? T(this, Yr).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
      return T(this, at)
    }
    getMutationCache() {
      return T(this, Yr)
    }
    getDefaultOptions() {
      return T(this, Gr)
    }
    setDefaultOptions(e) {
      se(this, Gr, e)
    }
    setQueryDefaults(e, t) {
      T(this, zo).set(Bs(e), {
        queryKey: e,
        defaultOptions: t
      })
    }
    getQueryDefaults(e) {
      const t = [...T(this, zo).values()],
        n = {};
      return t.forEach(s => {
        da(e, s.queryKey) && Object.assign(n, s.defaultOptions)
      }), n
    }
    setMutationDefaults(e, t) {
      T(this, qo).set(Bs(e), {
        mutationKey: e,
        defaultOptions: t
      })
    }
    getMutationDefaults(e) {
      const t = [...T(this, qo).values()],
        n = {};
      return t.forEach(s => {
        da(e, s.mutationKey) && Object.assign(n, s.defaultOptions)
      }), n
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      const t = {
        ...T(this, Gr).queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: !0
      };
      return t.queryHash || (t.queryHash = Dh(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === Fh && (t.enabled = !1), t
    }
    defaultMutationOptions(e) {
      return e != null && e._defaulted ? e : {
        ...T(this, Gr).mutations,
        ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
        ...e,
        _defaulted: !0
      }
    }
    clear() {
      T(this, at).clear(), T(this, Yr).clear()
    }
  }, at = new WeakMap, Yr = new WeakMap, Gr = new WeakMap, zo = new WeakMap, qo = new WeakMap, Xr = new WeakMap, Vo = new WeakMap, Wo = new WeakMap, Ox),
  E0 = x.createContext(void 0),
  Tn = e => {
    const t = x.useContext(E0);
    if (!t) throw new Error("No QueryClient set, use QueryClientProvider to set one");
    return t
  },
  a2 = ({
    client: e,
    children: t
  }) => (x.useEffect(() => (e.mount(), () => {
    e.unmount()
  }), [e]), l.jsx(E0.Provider, {
    value: e,
    children: t
  })),
  P0 = x.createContext(!1),
  l2 = () => x.useContext(P0);
P0.Provider;

function c2() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1
    },
    reset: () => {
      e = !0
    },
    isReset: () => e
  }
}
var u2 = x.createContext(c2()),
  d2 = () => x.useContext(u2),
  f2 = (e, t, n) => {
    const s = n != null && n.state.error && typeof e.throwOnError == "function" ? Bh(e.throwOnError, [n.state.error, n]) : e.throwOnError;
    (e.suspense || e.experimental_prefetchInRender || s) && (t.isReset() || (e.retryOnMount = !1))
  },
  h2 = e => {
    x.useEffect(() => {
      e.clearReset()
    }, [e])
  },
  p2 = ({
    result: e,
    errorResetBoundary: t,
    throwOnError: n,
    query: s,
    suspense: i
  }) => e.isError && !t.isReset() && !e.isFetching && s && (i && e.data === void 0 || Bh(n, [e.error, s])),
  m2 = e => {
    if (e.suspense) {
      const n = i => i === "static" ? i : Math.max(i ?? 1e3, 1e3),
        s = e.staleTime;
      e.staleTime = typeof s == "function" ? (...i) => n(s(...i)) : n(s), typeof e.gcTime == "number" && (e.gcTime = Math.max(e.gcTime, 1e3))
    }
  },
  g2 = (e, t) => e.isLoading && e.isFetching && !t,
  y2 = (e, t) => (e == null ? void 0 : e.suspense) && t.isPending,
  Wy = (e, t, n) => t.fetchOptimistic(e).catch(() => {
    n.clearReset()
  });

function v2(e, t, n) {
  var S, _, C, b;
  const s = l2(),
    i = d2(),
    c = Tn(),
    u = c.defaultQueryOptions(e);
  (_ = (S = c.getDefaultOptions().queries) == null ? void 0 : S._experimental_beforeQuery) == null || _.call(S, u);
  const f = c.getQueryCache().get(u.queryHash);
  u._optimisticResults = s ? "isRestoring" : "optimistic", m2(u), f2(u, i, f), h2(i);
  const h = !c.getQueryCache().get(u.queryHash),
    [m] = x.useState(() => new t(c, u)),
    g = m.getOptimisticResult(u),
    v = !s && e.subscribed !== !1;
  if (x.useSyncExternalStore(x.useCallback(w => {
      const k = v ? m.subscribe(wt.batchCalls(w)) : Ft;
      return m.updateResult(), k
    }, [m, v]), () => m.getCurrentResult(), () => m.getCurrentResult()), x.useEffect(() => {
      m.setOptions(u)
    }, [u, m]), y2(u, g)) throw Wy(u, m, i);
  if (p2({
      result: g,
      errorResetBoundary: i,
      throwOnError: u.throwOnError,
      query: f,
      suspense: u.suspense
    })) throw g.error;
  if ((b = (C = c.getDefaultOptions().queries) == null ? void 0 : C._experimental_afterQuery) == null || b.call(C, u, g), u.experimental_prefetchInRender && !Fs && g2(g, s)) {
    const w = h ? Wy(u, m, i) : f == null ? void 0 : f.promise;
    w == null || w.catch(Ft).finally(() => {
      m.updateResult()
    })
  }
  return u.notifyOnChangeProps ? g : m.trackResult(g)
}

function nt(e, t) {
  return v2(e, Jk)
}

function hr(e, t) {
  const n = Tn(),
    [s] = x.useState(() => new s2(n, e));
  x.useEffect(() => {
    s.setOptions(e)
  }, [s, e]);
  const i = x.useSyncExternalStore(x.useCallback(u => s.subscribe(wt.batchCalls(u)), [s]), () => s.getCurrentResult(), () => s.getCurrentResult()),
    c = x.useCallback((u, f) => {
      s.mutate(u, f).catch(Ft)
    }, [s]);
  if (i.error && Bh(s.options.throwOnError, [i.error])) throw i.error;
  return {
    ...i,
    mutate: c,
    mutateAsync: i.mutate
  }
}
const x2 = new i2({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: !1,
      retry: 1
    }
  }
});
var Sa = Ax();
const w2 = Th(Sa);
/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function fa() {
  return fa = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (e[s] = n[s])
    }
    return e
  }, fa.apply(this, arguments)
}
var Jr;
(function(e) {
  e.Pop = "POP", e.Push = "PUSH", e.Replace = "REPLACE"
})(Jr || (Jr = {}));
const Hy = "popstate";

function b2(e) {
  e === void 0 && (e = {});

  function t(s, i) {
    let {
      pathname: c,
      search: u,
      hash: f
    } = s.location;
    return Zf("", {
      pathname: c,
      search: u,
      hash: f
    }, i.state && i.state.usr || null, i.state && i.state.key || "default")
  }

  function n(s, i) {
    return typeof i == "string" ? i : Cc(i)
  }
  return _2(t, n, null, e)
}

function pt(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function zh(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t)
    } catch {}
  }
}

function S2() {
  return Math.random().toString(36).substr(2, 8)
}

function Ky(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t
  }
}

function Zf(e, t, n, s) {
  return n === void 0 && (n = null), fa({
    pathname: typeof e == "string" ? e : e.pathname,
    search: "",
    hash: ""
  }, typeof t == "string" ? ei(t) : t, {
    state: n,
    key: t && t.key || s || S2()
  })
}

function Cc(e) {
  let {
    pathname: t = "/",
    search: n = "",
    hash: s = ""
  } = e;
  return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n), s && s !== "#" && (t += s.charAt(0) === "#" ? s : "#" + s), t
}

function ei(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && (t.hash = e.substr(n), e = e.substr(0, n));
    let s = e.indexOf("?");
    s >= 0 && (t.search = e.substr(s), e = e.substr(0, s)), e && (t.pathname = e)
  }
  return t
}

function _2(e, t, n, s) {
  s === void 0 && (s = {});
  let {
    window: i = document.defaultView,
    v5Compat: c = !1
  } = s, u = i.history, f = Jr.Pop, h = null, m = g();
  m == null && (m = 0, u.replaceState(fa({}, u.state, {
    idx: m
  }), ""));

  function g() {
    return (u.state || {
      idx: null
    }).idx
  }

  function v() {
    f = Jr.Pop;
    let w = g(),
      k = w == null ? null : w - m;
    m = w, h && h({
      action: f,
      location: b.location,
      delta: k
    })
  }

  function S(w, k) {
    f = Jr.Push;
    let P = Zf(b.location, w, k);
    m = g() + 1;
    let E = Ky(P, m),
      j = b.createHref(P);
    try {
      u.pushState(E, "", j)
    } catch (I) {
      if (I instanceof DOMException && I.name === "DataCloneError") throw I;
      i.location.assign(j)
    }
    c && h && h({
      action: f,
      location: b.location,
      delta: 1
    })
  }

  function _(w, k) {
    f = Jr.Replace;
    let P = Zf(b.location, w, k);
    m = g();
    let E = Ky(P, m),
      j = b.createHref(P);
    u.replaceState(E, "", j), c && h && h({
      action: f,
      location: b.location,
      delta: 0
    })
  }

  function C(w) {
    let k = i.location.origin !== "null" ? i.location.origin : i.location.href,
      P = typeof w == "string" ? w : Cc(w);
    return P = P.replace(/ $/, "%20"), pt(k, "No window.location.(origin|href) available to create URL for href: " + P), new URL(P, k)
  }
  let b = {
    get action() {
      return f
    },
    get location() {
      return e(i, u)
    },
    listen(w) {
      if (h) throw new Error("A history only accepts one active listener");
      return i.addEventListener(Hy, v), h = w, () => {
        i.removeEventListener(Hy, v), h = null
      }
    },
    createHref(w) {
      return t(i, w)
    },
    createURL: C,
    encodeLocation(w) {
      let k = C(w);
      return {
        pathname: k.pathname,
        search: k.search,
        hash: k.hash
      }
    },
    push: S,
    replace: _,
    go(w) {
      return u.go(w)
    }
  };
  return b
}
var Qy;
(function(e) {
  e.data = "data", e.deferred = "deferred", e.redirect = "redirect", e.error = "error"
})(Qy || (Qy = {}));

function N2(e, t, n) {
  return n === void 0 && (n = "/"), C2(e, t, n)
}

function C2(e, t, n, s) {
  let i = typeof t == "string" ? ei(t) : t,
    c = qh(i.pathname || "/", n);
  if (c == null) return null;
  let u = R0(e);
  k2(u);
  let f = null;
  for (let h = 0; f == null && h < u.length; ++h) {
    let m = F2(c);
    f = L2(u[h], m)
  }
  return f
}

function R0(e, t, n, s) {
  t === void 0 && (t = []), n === void 0 && (n = []), s === void 0 && (s = "");
  let i = (c, u, f) => {
    let h = {
      relativePath: f === void 0 ? c.path || "" : f,
      caseSensitive: c.caseSensitive === !0,
      childrenIndex: u,
      route: c
    };
    h.relativePath.startsWith("/") && (pt(h.relativePath.startsWith(s), 'Absolute route path "' + h.relativePath + '" nested under path ' + ('"' + s + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."), h.relativePath = h.relativePath.slice(s.length));
    let m = es([s, h.relativePath]),
      g = n.concat(h);
    c.children && c.children.length > 0 && (pt(c.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + m + '".')), R0(c.children, t, g, m)), !(c.path == null && !c.index) && t.push({
      path: m,
      score: A2(m, c.index),
      routesMeta: g
    })
  };
  return e.forEach((c, u) => {
    var f;
    if (c.path === "" || !((f = c.path) != null && f.includes("?"))) i(c, u);
    else
      for (let h of T0(c.path)) i(c, u, h)
  }), t
}

function T0(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...s] = t, i = n.endsWith("?"), c = n.replace(/\?$/, "");
  if (s.length === 0) return i ? [c, ""] : [c];
  let u = T0(s.join("/")),
    f = [];
  return f.push(...u.map(h => h === "" ? c : [c, h].join("/"))), i && f.push(...u), f.map(h => e.startsWith("/") && h === "" ? "/" : h)
}

function k2(e) {
  e.sort((t, n) => t.score !== n.score ? n.score - t.score : M2(t.routesMeta.map(s => s.childrenIndex), n.routesMeta.map(s => s.childrenIndex)))
}
const j2 = /^:[\w-]+$/,
  E2 = 3,
  P2 = 2,
  R2 = 1,
  T2 = 10,
  O2 = -2,
  Yy = e => e === "*";

function A2(e, t) {
  let n = e.split("/"),
    s = n.length;
  return n.some(Yy) && (s += O2), t && (s += P2), n.filter(i => !Yy(i)).reduce((i, c) => i + (j2.test(c) ? E2 : c === "" ? R2 : T2), s)
}

function M2(e, t) {
  return e.length === t.length && e.slice(0, -1).every((s, i) => s === t[i]) ? e[e.length - 1] - t[t.length - 1] : 0
}

function L2(e, t, n) {
  let {
    routesMeta: s
  } = e, i = {}, c = "/", u = [];
  for (let f = 0; f < s.length; ++f) {
    let h = s[f],
      m = f === s.length - 1,
      g = c === "/" ? t : t.slice(c.length) || "/",
      v = I2({
        path: h.relativePath,
        caseSensitive: h.caseSensitive,
        end: m
      }, g),
      S = h.route;
    if (!v) return null;
    Object.assign(i, v.params), u.push({
      params: i,
      pathname: es([c, v.pathname]),
      pathnameBase: q2(es([c, v.pathnameBase])),
      route: S
    }), v.pathnameBase !== "/" && (c = es([c, v.pathnameBase]))
  }
  return u
}

function I2(e, t) {
  typeof e == "string" && (e = {
    path: e,
    caseSensitive: !1,
    end: !0
  });
  let [n, s] = D2(e.path, e.caseSensitive, e.end), i = t.match(n);
  if (!i) return null;
  let c = i[0],
    u = c.replace(/(.)\/+$/, "$1"),
    f = i.slice(1);
  return {
    params: s.reduce((m, g, v) => {
      let {
        paramName: S,
        isOptional: _
      } = g;
      if (S === "*") {
        let b = f[v] || "";
        u = c.slice(0, c.length - b.length).replace(/(.)\/+$/, "$1")
      }
      const C = f[v];
      return _ && !C ? m[S] = void 0 : m[S] = (C || "").replace(/%2F/g, "/"), m
    }, {}),
    pathname: c,
    pathnameBase: u,
    pattern: e
  }
}

function D2(e, t, n) {
  t === void 0 && (t = !1), n === void 0 && (n = !0), zh(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
  let s = [],
    i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (u, f, h) => (s.push({
      paramName: f,
      isOptional: h != null
    }), h ? "/?([^\\/]+)?" : "/([^\\/]+)"));
  return e.endsWith("*") ? (s.push({
    paramName: "*"
  }), i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"), [new RegExp(i, t ? void 0 : "i"), s]
}

function F2(e) {
  try {
    return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
  } catch (t) {
    return zh(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")), e
  }
}

function qh(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    s = e.charAt(n);
  return s && s !== "/" ? null : e.slice(n) || "/"
}
const B2 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  $2 = e => B2.test(e);

function U2(e, t) {
  t === void 0 && (t = "/");
  let {
    pathname: n,
    search: s = "",
    hash: i = ""
  } = typeof e == "string" ? ei(e) : e, c;
  if (n)
    if ($2(n)) c = n;
    else {
      if (n.includes("//")) {
        let u = n;
        n = n.replace(/\/\/+/g, "/"), zh(!1, "Pathnames cannot have embedded double slashes - normalizing " + (u + " -> " + n))
      }
      n.startsWith("/") ? c = Gy(n.substring(1), "/") : c = Gy(n, t)
    }
  else c = t;
  return {
    pathname: c,
    search: V2(s),
    hash: W2(i)
  }
}

function Gy(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return e.split("/").forEach(i => {
    i === ".." ? n.length > 1 && n.pop() : i !== "." && n.push(i)
  }), n.length > 1 ? n.join("/") : "/"
}

function pf(e, t, n, s) {
  return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(s) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}

function z2(e) {
  return e.filter((t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}

function O0(e, t) {
  let n = z2(e);
  return t ? n.map((s, i) => i === n.length - 1 ? s.pathname : s.pathnameBase) : n.map(s => s.pathnameBase)
}

function A0(e, t, n, s) {
  s === void 0 && (s = !1);
  let i;
  typeof e == "string" ? i = ei(e) : (i = fa({}, e), pt(!i.pathname || !i.pathname.includes("?"), pf("?", "pathname", "search", i)), pt(!i.pathname || !i.pathname.includes("#"), pf("#", "pathname", "hash", i)), pt(!i.search || !i.search.includes("#"), pf("#", "search", "hash", i)));
  let c = e === "" || i.pathname === "",
    u = c ? "/" : i.pathname,
    f;
  if (u == null) f = n;
  else {
    let v = t.length - 1;
    if (!s && u.startsWith("..")) {
      let S = u.split("/");
      for (; S[0] === "..";) S.shift(), v -= 1;
      i.pathname = S.join("/")
    }
    f = v >= 0 ? t[v] : "/"
  }
  let h = U2(i, f),
    m = u && u !== "/" && u.endsWith("/"),
    g = (c || u === ".") && n.endsWith("/");
  return !h.pathname.endsWith("/") && (m || g) && (h.pathname += "/"), h
}
const es = e => e.join("/").replace(/\/\/+/g, "/"),
  q2 = e => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  V2 = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e,
  W2 = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;

function H2(e) {
  return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
const M0 = ["post", "put", "patch", "delete"];
new Set(M0);
const K2 = ["get", ...M0];
new Set(K2);
/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function ha() {
  return ha = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (e[s] = n[s])
    }
    return e
  }, ha.apply(this, arguments)
}
const Vh = x.createContext(null),
  Q2 = x.createContext(null),
  Ys = x.createContext(null),
  $c = x.createContext(null),
  is = x.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
  }),
  L0 = x.createContext(null);

function Y2(e, t) {
  let {
    relative: n
  } = t === void 0 ? {} : t;
  _a() || pt(!1);
  let {
    basename: s,
    navigator: i
  } = x.useContext(Ys), {
    hash: c,
    pathname: u,
    search: f
  } = F0(e, {
    relative: n
  }), h = u;
  return s !== "/" && (h = u === "/" ? s : es([s, u])), i.createHref({
    pathname: h,
    search: f,
    hash: c
  })
}

function _a() {
  return x.useContext($c) != null
}

function ti() {
  return _a() || pt(!1), x.useContext($c).location
}

function I0(e) {
  x.useContext(Ys).static || x.useLayoutEffect(e)
}

function D0() {
  let {
    isDataRoute: e
  } = x.useContext(is);
  return e ? uj() : G2()
}

function G2() {
  _a() || pt(!1);
  let e = x.useContext(Vh),
    {
      basename: t,
      future: n,
      navigator: s
    } = x.useContext(Ys),
    {
      matches: i
    } = x.useContext(is),
    {
      pathname: c
    } = ti(),
    u = JSON.stringify(O0(i, n.v7_relativeSplatPath)),
    f = x.useRef(!1);
  return I0(() => {
    f.current = !0
  }), x.useCallback(function(m, g) {
    if (g === void 0 && (g = {}), !f.current) return;
    if (typeof m == "number") {
      s.go(m);
      return
    }
    let v = A0(m, JSON.parse(u), c, g.relative === "path");
    e == null && t !== "/" && (v.pathname = v.pathname === "/" ? t : es([t, v.pathname])), (g.replace ? s.replace : s.push)(v, g.state, g)
  }, [t, s, u, c, e])
}
const X2 = x.createContext(null);

function J2(e) {
  let t = x.useContext(is).outlet;
  return t && x.createElement(X2.Provider, {
    value: e
  }, t)
}

function F0(e, t) {
  let {
    relative: n
  } = t === void 0 ? {} : t, {
    future: s
  } = x.useContext(Ys), {
    matches: i
  } = x.useContext(is), {
    pathname: c
  } = ti(), u = JSON.stringify(O0(i, s.v7_relativeSplatPath));
  return x.useMemo(() => A0(e, JSON.parse(u), c, n === "path"), [e, u, c, n])
}

function Z2(e, t) {
  return ej(e, t)
}

function ej(e, t, n, s) {
  _a() || pt(!1);
  let {
    navigator: i
  } = x.useContext(Ys), {
    matches: c
  } = x.useContext(is), u = c[c.length - 1], f = u ? u.params : {};
  u && u.pathname;
  let h = u ? u.pathnameBase : "/";
  u && u.route;
  let m = ti(),
    g;
  if (t) {
    var v;
    let w = typeof t == "string" ? ei(t) : t;
    h === "/" || (v = w.pathname) != null && v.startsWith(h) || pt(!1), g = w
  } else g = m;
  let S = g.pathname || "/",
    _ = S;
  if (h !== "/") {
    let w = h.replace(/^\//, "").split("/");
    _ = "/" + S.replace(/^\//, "").split("/").slice(w.length).join("/")
  }
  let C = N2(e, {
      pathname: _
    }),
    b = oj(C && C.map(w => Object.assign({}, w, {
      params: Object.assign({}, f, w.params),
      pathname: es([h, i.encodeLocation ? i.encodeLocation(w.pathname).pathname : w.pathname]),
      pathnameBase: w.pathnameBase === "/" ? h : es([h, i.encodeLocation ? i.encodeLocation(w.pathnameBase).pathname : w.pathnameBase])
    })), c, n, s);
  return t && b ? x.createElement($c.Provider, {
    value: {
      location: ha({
        pathname: "/",
        search: "",
        hash: "",
        state: null,
        key: "default"
      }, g),
      navigationType: Jr.Pop
    }
  }, b) : b
}

function tj() {
  let e = cj(),
    t = H2(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    i = {
      padding: "0.5rem",
      backgroundColor: "rgba(200,200,200, 0.5)"
    };
  return x.createElement(x.Fragment, null, x.createElement("h2", null, "Unexpected Application Error!"), x.createElement("h3", {
    style: {
      fontStyle: "italic"
    }
  }, t), n ? x.createElement("pre", {
    style: i
  }, n) : null, null)
}
const nj = x.createElement(tj, null);
class rj extends x.Component {
  constructor(t) {
    super(t), this.state = {
      location: t.location,
      revalidation: t.revalidation,
      error: t.error
    }
  }
  static getDerivedStateFromError(t) {
    return {
      error: t
    }
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
      error: t.error,
      location: t.location,
      revalidation: t.revalidation
    } : {
      error: t.error !== void 0 ? t.error : n.error,
      location: n.location,
      revalidation: t.revalidation || n.revalidation
    }
  }
  componentDidCatch(t, n) {
    console.error("React Router caught the following error during render", t, n)
  }
  render() {
    return this.state.error !== void 0 ? x.createElement(is.Provider, {
      value: this.props.routeContext
    }, x.createElement(L0.Provider, {
      value: this.state.error,
      children: this.props.component
    })) : this.props.children
  }
}

function sj(e) {
  let {
    routeContext: t,
    match: n,
    children: s
  } = e, i = x.useContext(Vh);
  return i && i.static && i.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = n.route.id), x.createElement(is.Provider, {
    value: t
  }, s)
}

function oj(e, t, n, s) {
  var i;
  if (t === void 0 && (t = []), n === void 0 && (n = null), s === void 0 && (s = null), e == null) {
    var c;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if ((c = s) != null && c.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0) e = n.matches;
    else return null
  }
  let u = e,
    f = (i = n) == null ? void 0 : i.errors;
  if (f != null) {
    let g = u.findIndex(v => v.route.id && (f == null ? void 0 : f[v.route.id]) !== void 0);
    g >= 0 || pt(!1), u = u.slice(0, Math.min(u.length, g + 1))
  }
  let h = !1,
    m = -1;
  if (n && s && s.v7_partialHydration)
    for (let g = 0; g < u.length; g++) {
      let v = u[g];
      if ((v.route.HydrateFallback || v.route.hydrateFallbackElement) && (m = g), v.route.id) {
        let {
          loaderData: S,
          errors: _
        } = n, C = v.route.loader && S[v.route.id] === void 0 && (!_ || _[v.route.id] === void 0);
        if (v.route.lazy || C) {
          h = !0, m >= 0 ? u = u.slice(0, m + 1) : u = [u[0]];
          break
        }
      }
    }
  return u.reduceRight((g, v, S) => {
    let _, C = !1,
      b = null,
      w = null;
    n && (_ = f && v.route.id ? f[v.route.id] : void 0, b = v.route.errorElement || nj, h && (m < 0 && S === 0 ? (dj("route-fallback"), C = !0, w = null) : m === S && (C = !0, w = v.route.hydrateFallbackElement || null)));
    let k = t.concat(u.slice(0, S + 1)),
      P = () => {
        let E;
        return _ ? E = b : C ? E = w : v.route.Component ? E = x.createElement(v.route.Component, null) : v.route.element ? E = v.route.element : E = g, x.createElement(sj, {
          match: v,
          routeContext: {
            outlet: g,
            matches: k,
            isDataRoute: n != null
          },
          children: E
        })
      };
    return n && (v.route.ErrorBoundary || v.route.errorElement || S === 0) ? x.createElement(rj, {
      location: n.location,
      revalidation: n.revalidation,
      component: b,
      error: _,
      children: P(),
      routeContext: {
        outlet: null,
        matches: k,
        isDataRoute: !0
      }
    }) : P()
  }, null)
}
var B0 = (function(e) {
    return e.UseBlocker = "useBlocker", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e
  })(B0 || {}),
  $0 = (function(e) {
    return e.UseBlocker = "useBlocker", e.UseLoaderData = "useLoaderData", e.UseActionData = "useActionData", e.UseRouteError = "useRouteError", e.UseNavigation = "useNavigation", e.UseRouteLoaderData = "useRouteLoaderData", e.UseMatches = "useMatches", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e.UseRouteId = "useRouteId", e
  })($0 || {});

function ij(e) {
  let t = x.useContext(Vh);
  return t || pt(!1), t
}

function aj(e) {
  let t = x.useContext(Q2);
  return t || pt(!1), t
}

function lj(e) {
  let t = x.useContext(is);
  return t || pt(!1), t
}

function U0(e) {
  let t = lj(),
    n = t.matches[t.matches.length - 1];
  return n.route.id || pt(!1), n.route.id
}

function cj() {
  var e;
  let t = x.useContext(L0),
    n = aj(),
    s = U0();
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[s]
}

function uj() {
  let {
    router: e
  } = ij(B0.UseNavigateStable), t = U0($0.UseNavigateStable), n = x.useRef(!1);
  return I0(() => {
    n.current = !0
  }), x.useCallback(function(i, c) {
    c === void 0 && (c = {}), n.current && (typeof i == "number" ? e.navigate(i) : e.navigate(i, ha({
      fromRouteId: t
    }, c)))
  }, [e, t])
}
const Xy = {};

function dj(e, t, n) {
  Xy[e] || (Xy[e] = !0)
}

function fj(e, t) {
  e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath
}

function z0(e) {
  return J2(e.context)
}

function xt(e) {
  pt(!1)
}

function hj(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: s,
    navigationType: i = Jr.Pop,
    navigator: c,
    static: u = !1,
    future: f
  } = e;
  _a() && pt(!1);
  let h = t.replace(/^\/*/, "/"),
    m = x.useMemo(() => ({
      basename: h,
      navigator: c,
      static: u,
      future: ha({
        v7_relativeSplatPath: !1
      }, f)
    }), [h, f, c, u]);
  typeof s == "string" && (s = ei(s));
  let {
    pathname: g = "/",
    search: v = "",
    hash: S = "",
    state: _ = null,
    key: C = "default"
  } = s, b = x.useMemo(() => {
    let w = qh(g, h);
    return w == null ? null : {
      location: {
        pathname: w,
        search: v,
        hash: S,
        state: _,
        key: C
      },
      navigationType: i
    }
  }, [h, g, v, S, _, C, i]);
  return b == null ? null : x.createElement(Ys.Provider, {
    value: m
  }, x.createElement($c.Provider, {
    children: n,
    value: b
  }))
}

function pj(e) {
  let {
    children: t,
    location: n
  } = e;
  return Z2(eh(t), n)
}
new Promise(() => {});

function eh(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return x.Children.forEach(e, (s, i) => {
    if (!x.isValidElement(s)) return;
    let c = [...t, i];
    if (s.type === x.Fragment) {
      n.push.apply(n, eh(s.props.children, c));
      return
    }
    s.type !== xt && pt(!1), !s.props.index || !s.props.children || pt(!1);
    let u = {
      id: s.props.id || c.join("-"),
      caseSensitive: s.props.caseSensitive,
      element: s.props.element,
      Component: s.props.Component,
      index: s.props.index,
      path: s.props.path,
      loader: s.props.loader,
      action: s.props.action,
      errorElement: s.props.errorElement,
      ErrorBoundary: s.props.ErrorBoundary,
      hasErrorBoundary: s.props.ErrorBoundary != null || s.props.errorElement != null,
      shouldRevalidate: s.props.shouldRevalidate,
      handle: s.props.handle,
      lazy: s.props.lazy
    };
    s.props.children && (u.children = eh(s.props.children, c)), n.push(u)
  }), n
}
/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function th() {
  return th = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (e[s] = n[s])
    }
    return e
  }, th.apply(this, arguments)
}

function mj(e, t) {
  if (e == null) return {};
  var n = {},
    s = Object.keys(e),
    i, c;
  for (c = 0; c < s.length; c++) i = s[c], !(t.indexOf(i) >= 0) && (n[i] = e[i]);
  return n
}

function gj(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}

function yj(e, t) {
  return e.button === 0 && (!t || t === "_self") && !gj(e)
}
const vj = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"],
  xj = "6";
try {
  window.__reactRouterVersion = xj
} catch {}
const wj = "startTransition",
  Jy = Ic[wj];

function bj(e) {
  let {
    basename: t,
    children: n,
    future: s,
    window: i
  } = e, c = x.useRef();
  c.current == null && (c.current = b2({
    window: i,
    v5Compat: !0
  }));
  let u = c.current,
    [f, h] = x.useState({
      action: u.action,
      location: u.location
    }),
    {
      v7_startTransition: m
    } = s || {},
    g = x.useCallback(v => {
      m && Jy ? Jy(() => h(v)) : h(v)
    }, [h, m]);
  return x.useLayoutEffect(() => u.listen(g), [u, g]), x.useEffect(() => fj(s), [s]), x.createElement(hj, {
    basename: t,
    children: n,
    location: f.location,
    navigationType: f.action,
    navigator: u,
    future: s
  })
}
const Sj = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u",
  _j = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Ae = x.forwardRef(function(t, n) {
    let {
      onClick: s,
      relative: i,
      reloadDocument: c,
      replace: u,
      state: f,
      target: h,
      to: m,
      preventScrollReset: g,
      viewTransition: v
    } = t, S = mj(t, vj), {
      basename: _
    } = x.useContext(Ys), C, b = !1;
    if (typeof m == "string" && _j.test(m) && (C = m, Sj)) try {
      let E = new URL(window.location.href),
        j = m.startsWith("//") ? new URL(E.protocol + m) : new URL(m),
        I = qh(j.pathname, _);
      j.origin === E.origin && I != null ? m = I + j.search + j.hash : b = !0
    } catch {}
    let w = Y2(m, {
        relative: i
      }),
      k = Nj(m, {
        replace: u,
        state: f,
        target: h,
        preventScrollReset: g,
        relative: i,
        viewTransition: v
      });

    function P(E) {
      s && s(E), E.defaultPrevented || k(E)
    }
    return x.createElement("a", th({}, S, {
      href: C || w,
      onClick: b || c ? s : P,
      ref: n,
      target: h
    }))
  });
var Zy;
(function(e) {
  e.UseScrollRestoration = "useScrollRestoration", e.UseSubmit = "useSubmit", e.UseSubmitFetcher = "useSubmitFetcher", e.UseFetcher = "useFetcher", e.useViewTransitionState = "useViewTransitionState"
})(Zy || (Zy = {}));
var ev;
(function(e) {
  e.UseFetcher = "useFetcher", e.UseFetchers = "useFetchers", e.UseScrollRestoration = "useScrollRestoration"
})(ev || (ev = {}));

function Nj(e, t) {
  let {
    target: n,
    replace: s,
    state: i,
    preventScrollReset: c,
    relative: u,
    viewTransition: f
  } = t === void 0 ? {} : t, h = D0(), m = ti(), g = F0(e, {
    relative: u
  });
  return x.useCallback(v => {
    if (yj(v, n)) {
      v.preventDefault();
      let S = s !== void 0 ? s : Cc(m) === Cc(g);
      h(e, {
        replace: S,
        state: i,
        preventScrollReset: c,
        relative: u,
        viewTransition: f
      })
    }
  }, [m, h, g, s, i, n, e, c, u, f])
}

function q0(e, t) {
  return function() {
    return e.apply(t, arguments)
  }
}
const {
  toString: Cj
} = Object.prototype, {
  getPrototypeOf: Wh
} = Object, {
  iterator: Uc,
  toStringTag: V0
} = Symbol, zc = (e => t => {
  const n = Cj.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase())
})(Object.create(null)), On = e => (e = e.toLowerCase(), t => zc(t) === e), qc = e => t => typeof t === e, {
  isArray: ni
} = Array, Ho = qc("undefined");

function Na(e) {
  return e !== null && !Ho(e) && e.constructor !== null && !Ho(e.constructor) && Kt(e.constructor.isBuffer) && e.constructor.isBuffer(e)
}
const W0 = On("ArrayBuffer");

function kj(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && W0(e.buffer), t
}
const jj = qc("string"),
  Kt = qc("function"),
  H0 = qc("number"),
  Ca = e => e !== null && typeof e == "object",
  Ej = e => e === !0 || e === !1,
  cc = e => {
    if (zc(e) !== "object") return !1;
    const t = Wh(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(V0 in e) && !(Uc in e)
  },
  Pj = e => {
    if (!Ca(e) || Na(e)) return !1;
    try {
      return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype
    } catch {
      return !1
    }
  },
  Rj = On("Date"),
  Tj = On("File"),
  Oj = On("Blob"),
  Aj = On("FileList"),
  Mj = e => Ca(e) && Kt(e.pipe),
  Lj = e => {
    let t;
    return e && (typeof FormData == "function" && e instanceof FormData || Kt(e.append) && ((t = zc(e)) === "formdata" || t === "object" && Kt(e.toString) && e.toString() === "[object FormData]"))
  },
  Ij = On("URLSearchParams"),
  [Dj, Fj, Bj, $j] = ["ReadableStream", "Request", "Response", "Headers"].map(On),
  Uj = e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");

function ka(e, t, {
  allOwnKeys: n = !1
} = {}) {
  if (e === null || typeof e > "u") return;
  let s, i;
  if (typeof e != "object" && (e = [e]), ni(e))
    for (s = 0, i = e.length; s < i; s++) t.call(null, e[s], s, e);
  else {
    if (Na(e)) return;
    const c = n ? Object.getOwnPropertyNames(e) : Object.keys(e),
      u = c.length;
    let f;
    for (s = 0; s < u; s++) f = c[s], t.call(null, e[f], f, e)
  }
}

function K0(e, t) {
  if (Na(e)) return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let s = n.length,
    i;
  for (; s-- > 0;)
    if (i = n[s], t === i.toLowerCase()) return i;
  return null
}
const Cs = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global,
  Q0 = e => !Ho(e) && e !== Cs;

function nh() {
  const {
    caseless: e,
    skipUndefined: t
  } = Q0(this) && this || {}, n = {}, s = (i, c) => {
    if (c === "__proto__" || c === "constructor" || c === "prototype") return;
    const u = e && K0(n, c) || c;
    cc(n[u]) && cc(i) ? n[u] = nh(n[u], i) : cc(i) ? n[u] = nh({}, i) : ni(i) ? n[u] = i.slice() : (!t || !Ho(i)) && (n[u] = i)
  };
  for (let i = 0, c = arguments.length; i < c; i++) arguments[i] && ka(arguments[i], s);
  return n
}
const zj = (e, t, n, {
    allOwnKeys: s
  } = {}) => (ka(t, (i, c) => {
    n && Kt(i) ? Object.defineProperty(e, c, {
      value: q0(i, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, c, {
      value: i,
      writable: !0,
      enumerable: !0,
      configurable: !0
    })
  }, {
    allOwnKeys: s
  }), e),
  qj = e => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e),
  Vj = (e, t, n, s) => {
    e.prototype = Object.create(t.prototype, s), Object.defineProperty(e.prototype, "constructor", {
      value: e,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(e, "super", {
      value: t.prototype
    }), n && Object.assign(e.prototype, n)
  },
  Wj = (e, t, n, s) => {
    let i, c, u;
    const f = {};
    if (t = t || {}, e == null) return t;
    do {
      for (i = Object.getOwnPropertyNames(e), c = i.length; c-- > 0;) u = i[c], (!s || s(u, e, t)) && !f[u] && (t[u] = e[u], f[u] = !0);
      e = n !== !1 && Wh(e)
    } while (e && (!n || n(e, t)) && e !== Object.prototype);
    return t
  },
  Hj = (e, t, n) => {
    e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
    const s = e.indexOf(t, n);
    return s !== -1 && s === n
  },
  Kj = e => {
    if (!e) return null;
    if (ni(e)) return e;
    let t = e.length;
    if (!H0(t)) return null;
    const n = new Array(t);
    for (; t-- > 0;) n[t] = e[t];
    return n
  },
  Qj = (e => t => e && t instanceof e)(typeof Uint8Array < "u" && Wh(Uint8Array)),
  Yj = (e, t) => {
    const s = (e && e[Uc]).call(e);
    let i;
    for (;
      (i = s.next()) && !i.done;) {
      const c = i.value;
      t.call(e, c[0], c[1])
    }
  },
  Gj = (e, t) => {
    let n;
    const s = [];
    for (;
      (n = e.exec(t)) !== null;) s.push(n);
    return s
  },
  Xj = On("HTMLFormElement"),
  Jj = e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, s, i) {
    return s.toUpperCase() + i
  }),
  tv = (({
    hasOwnProperty: e
  }) => (t, n) => e.call(t, n))(Object.prototype),
  Zj = On("RegExp"),
  Y0 = (e, t) => {
    const n = Object.getOwnPropertyDescriptors(e),
      s = {};
    ka(n, (i, c) => {
      let u;
      (u = t(i, c, e)) !== !1 && (s[c] = u || i)
    }), Object.defineProperties(e, s)
  },
  eE = e => {
    Y0(e, (t, n) => {
      if (Kt(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1) return !1;
      const s = e[n];
      if (Kt(s)) {
        if (t.enumerable = !1, "writable" in t) {
          t.writable = !1;
          return
        }
        t.set || (t.set = () => {
          throw Error("Can not rewrite read-only method '" + n + "'")
        })
      }
    })
  },
  tE = (e, t) => {
    const n = {},
      s = i => {
        i.forEach(c => {
          n[c] = !0
        })
      };
    return ni(e) ? s(e) : s(String(e).split(t)), n
  },
  nE = () => {},
  rE = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;

function sE(e) {
  return !!(e && Kt(e.append) && e[V0] === "FormData" && e[Uc])
}
const oE = e => {
    const t = new Array(10),
      n = (s, i) => {
        if (Ca(s)) {
          if (t.indexOf(s) >= 0) return;
          if (Na(s)) return s;
          if (!("toJSON" in s)) {
            t[i] = s;
            const c = ni(s) ? [] : {};
            return ka(s, (u, f) => {
              const h = n(u, i + 1);
              !Ho(h) && (c[f] = h)
            }), t[i] = void 0, c
          }
        }
        return s
      };
    return n(e, 0)
  },
  iE = On("AsyncFunction"),
  aE = e => e && (Ca(e) || Kt(e)) && Kt(e.then) && Kt(e.catch),
  G0 = ((e, t) => e ? setImmediate : t ? ((n, s) => (Cs.addEventListener("message", ({
    source: i,
    data: c
  }) => {
    i === Cs && c === n && s.length && s.shift()()
  }, !1), i => {
    s.push(i), Cs.postMessage(n, "*")
  }))(`axios@${Math.random()}`, []) : n => setTimeout(n))(typeof setImmediate == "function", Kt(Cs.postMessage)),
  lE = typeof queueMicrotask < "u" ? queueMicrotask.bind(Cs) : typeof process < "u" && process.nextTick || G0,
  cE = e => e != null && Kt(e[Uc]),
  q = {
    isArray: ni,
    isArrayBuffer: W0,
    isBuffer: Na,
    isFormData: Lj,
    isArrayBufferView: kj,
    isString: jj,
    isNumber: H0,
    isBoolean: Ej,
    isObject: Ca,
    isPlainObject: cc,
    isEmptyObject: Pj,
    isReadableStream: Dj,
    isRequest: Fj,
    isResponse: Bj,
    isHeaders: $j,
    isUndefined: Ho,
    isDate: Rj,
    isFile: Tj,
    isBlob: Oj,
    isRegExp: Zj,
    isFunction: Kt,
    isStream: Mj,
    isURLSearchParams: Ij,
    isTypedArray: Qj,
    isFileList: Aj,
    forEach: ka,
    merge: nh,
    extend: zj,
    trim: Uj,
    stripBOM: qj,
    inherits: Vj,
    toFlatObject: Wj,
    kindOf: zc,
    kindOfTest: On,
    endsWith: Hj,
    toArray: Kj,
    forEachEntry: Yj,
    matchAll: Gj,
    isHTMLForm: Xj,
    hasOwnProperty: tv,
    hasOwnProp: tv,
    reduceDescriptors: Y0,
    freezeMethods: eE,
    toObjectSet: tE,
    toCamelCase: Jj,
    noop: nE,
    toFiniteNumber: rE,
    findKey: K0,
    global: Cs,
    isContextDefined: Q0,
    isSpecCompliantForm: sE,
    toJSONObject: oE,
    isAsyncFn: iE,
    isThenable: aE,
    setImmediate: G0,
    asap: lE,
    isIterable: cE
  };
let ke = class X0 extends Error {
  static from(t, n, s, i, c, u) {
    const f = new X0(t.message, n || t.code, s, i, c);
    return f.cause = t, f.name = t.name, u && Object.assign(f, u), f
  }
  constructor(t, n, s, i, c) {
    super(t), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), s && (this.config = s), i && (this.request = i), c && (this.response = c, this.status = c.status)
  }
  toJSON() {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: q.toJSONObject(this.config),
      code: this.code,
      status: this.status
    }
  }
};
ke.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
ke.ERR_BAD_OPTION = "ERR_BAD_OPTION";
ke.ECONNABORTED = "ECONNABORTED";
ke.ETIMEDOUT = "ETIMEDOUT";
ke.ERR_NETWORK = "ERR_NETWORK";
ke.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
ke.ERR_DEPRECATED = "ERR_DEPRECATED";
ke.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
ke.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
ke.ERR_CANCELED = "ERR_CANCELED";
ke.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
ke.ERR_INVALID_URL = "ERR_INVALID_URL";
const uE = null;

function rh(e) {
  return q.isPlainObject(e) || q.isArray(e)
}

function J0(e) {
  return q.endsWith(e, "[]") ? e.slice(0, -2) : e
}

function nv(e, t, n) {
  return e ? e.concat(t).map(function(i, c) {
    return i = J0(i), !n && c ? "[" + i + "]" : i
  }).join(n ? "." : "") : t
}

function dE(e) {
  return q.isArray(e) && !e.some(rh)
}
const fE = q.toFlatObject(q, {}, null, function(t) {
  return /^is[A-Z]/.test(t)
});

function Vc(e, t, n) {
  if (!q.isObject(e)) throw new TypeError("target must be an object");
  t = t || new FormData, n = q.toFlatObject(n, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(b, w) {
    return !q.isUndefined(w[b])
  });
  const s = n.metaTokens,
    i = n.visitor || g,
    c = n.dots,
    u = n.indexes,
    h = (n.Blob || typeof Blob < "u" && Blob) && q.isSpecCompliantForm(t);
  if (!q.isFunction(i)) throw new TypeError("visitor must be a function");

  function m(C) {
    if (C === null) return "";
    if (q.isDate(C)) return C.toISOString();
    if (q.isBoolean(C)) return C.toString();
    if (!h && q.isBlob(C)) throw new ke("Blob is not supported. Use a Buffer instead.");
    return q.isArrayBuffer(C) || q.isTypedArray(C) ? h && typeof Blob == "function" ? new Blob([C]) : Buffer.from(C) : C
  }

  function g(C, b, w) {
    let k = C;
    if (C && !w && typeof C == "object") {
      if (q.endsWith(b, "{}")) b = s ? b : b.slice(0, -2), C = JSON.stringify(C);
      else if (q.isArray(C) && dE(C) || (q.isFileList(C) || q.endsWith(b, "[]")) && (k = q.toArray(C))) return b = J0(b), k.forEach(function(E, j) {
        !(q.isUndefined(E) || E === null) && t.append(u === !0 ? nv([b], j, c) : u === null ? b : b + "[]", m(E))
      }), !1
    }
    return rh(C) ? !0 : (t.append(nv(w, b, c), m(C)), !1)
  }
  const v = [],
    S = Object.assign(fE, {
      defaultVisitor: g,
      convertValue: m,
      isVisitable: rh
    });

  function _(C, b) {
    if (!q.isUndefined(C)) {
      if (v.indexOf(C) !== -1) throw Error("Circular reference detected in " + b.join("."));
      v.push(C), q.forEach(C, function(k, P) {
        (!(q.isUndefined(k) || k === null) && i.call(t, k, q.isString(P) ? P.trim() : P, b, S)) === !0 && _(k, b ? b.concat(P) : [P])
      }), v.pop()
    }
  }
  if (!q.isObject(e)) throw new TypeError("data must be an object");
  return _(e), t
}

function rv(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function(s) {
    return t[s]
  })
}

function Hh(e, t) {
  this._pairs = [], e && Vc(e, this, t)
}
const Z0 = Hh.prototype;
Z0.append = function(t, n) {
  this._pairs.push([t, n])
};
Z0.toString = function(t) {
  const n = t ? function(s) {
    return t.call(this, s, rv)
  } : rv;
  return this._pairs.map(function(i) {
    return n(i[0]) + "=" + n(i[1])
  }, "").join("&")
};

function hE(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+")
}

function ew(e, t, n) {
  if (!t) return e;
  const s = n && n.encode || hE,
    i = q.isFunction(n) ? {
      serialize: n
    } : n,
    c = i && i.serialize;
  let u;
  if (c ? u = c(t, i) : u = q.isURLSearchParams(t) ? t.toString() : new Hh(t, i).toString(s), u) {
    const f = e.indexOf("#");
    f !== -1 && (e = e.slice(0, f)), e += (e.indexOf("?") === -1 ? "?" : "&") + u
  }
  return e
}
class sv {
  constructor() {
    this.handlers = []
  }
  use(t, n, s) {
    return this.handlers.push({
      fulfilled: t,
      rejected: n,
      synchronous: s ? s.synchronous : !1,
      runWhen: s ? s.runWhen : null
    }), this.handlers.length - 1
  }
  eject(t) {
    this.handlers[t] && (this.handlers[t] = null)
  }
  clear() {
    this.handlers && (this.handlers = [])
  }
  forEach(t) {
    q.forEach(this.handlers, function(s) {
      s !== null && t(s)
    })
  }
}
const Kh = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0
  },
  pE = typeof URLSearchParams < "u" ? URLSearchParams : Hh,
  mE = typeof FormData < "u" ? FormData : null,
  gE = typeof Blob < "u" ? Blob : null,
  yE = {
    isBrowser: !0,
    classes: {
      URLSearchParams: pE,
      FormData: mE,
      Blob: gE
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
  },
  Qh = typeof window < "u" && typeof document < "u",
  sh = typeof navigator == "object" && navigator || void 0,
  vE = Qh && (!sh || ["ReactNative", "NativeScript", "NS"].indexOf(sh.product) < 0),
  xE = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function",
  wE = Qh && window.location.href || "http://localhost",
  bE = Object.freeze(Object.defineProperty({
    __proto__: null,
    hasBrowserEnv: Qh,
    hasStandardBrowserEnv: vE,
    hasStandardBrowserWebWorkerEnv: xE,
    navigator: sh,
    origin: wE
  }, Symbol.toStringTag, {
    value: "Module"
  })),
  At = {
    ...bE,
    ...yE
  };

function SE(e, t) {
  return Vc(e, new At.classes.URLSearchParams, {
    visitor: function(n, s, i, c) {
      return At.isNode && q.isBuffer(n) ? (this.append(s, n.toString("base64")), !1) : c.defaultVisitor.apply(this, arguments)
    },
    ...t
  })
}

function _E(e) {
  return q.matchAll(/\w+|\[(\w*)]/g, e).map(t => t[0] === "[]" ? "" : t[1] || t[0])
}

function NE(e) {
  const t = {},
    n = Object.keys(e);
  let s;
  const i = n.length;
  let c;
  for (s = 0; s < i; s++) c = n[s], t[c] = e[c];
  return t
}

function tw(e) {
  function t(n, s, i, c) {
    let u = n[c++];
    if (u === "__proto__") return !0;
    const f = Number.isFinite(+u),
      h = c >= n.length;
    return u = !u && q.isArray(i) ? i.length : u, h ? (q.hasOwnProp(i, u) ? i[u] = [i[u], s] : i[u] = s, !f) : ((!i[u] || !q.isObject(i[u])) && (i[u] = []), t(n, s, i[u], c) && q.isArray(i[u]) && (i[u] = NE(i[u])), !f)
  }
  if (q.isFormData(e) && q.isFunction(e.entries)) {
    const n = {};
    return q.forEachEntry(e, (s, i) => {
      t(_E(s), i, n, 0)
    }), n
  }
  return null
}

function CE(e, t, n) {
  if (q.isString(e)) try {
    return (t || JSON.parse)(e), q.trim(e)
  } catch (s) {
    if (s.name !== "SyntaxError") throw s
  }
  return (n || JSON.stringify)(e)
}
const ja = {
  transitional: Kh,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, n) {
    const s = n.getContentType() || "",
      i = s.indexOf("application/json") > -1,
      c = q.isObject(t);
    if (c && q.isHTMLForm(t) && (t = new FormData(t)), q.isFormData(t)) return i ? JSON.stringify(tw(t)) : t;
    if (q.isArrayBuffer(t) || q.isBuffer(t) || q.isStream(t) || q.isFile(t) || q.isBlob(t) || q.isReadableStream(t)) return t;
    if (q.isArrayBufferView(t)) return t.buffer;
    if (q.isURLSearchParams(t)) return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let f;
    if (c) {
      if (s.indexOf("application/x-www-form-urlencoded") > -1) return SE(t, this.formSerializer).toString();
      if ((f = q.isFileList(t)) || s.indexOf("multipart/form-data") > -1) {
        const h = this.env && this.env.FormData;
        return Vc(f ? {
          "files[]": t
        } : t, h && new h, this.formSerializer)
      }
    }
    return c || i ? (n.setContentType("application/json", !1), CE(t)) : t
  }],
  transformResponse: [function(t) {
    const n = this.transitional || ja.transitional,
      s = n && n.forcedJSONParsing,
      i = this.responseType === "json";
    if (q.isResponse(t) || q.isReadableStream(t)) return t;
    if (t && q.isString(t) && (s && !this.responseType || i)) {
      const u = !(n && n.silentJSONParsing) && i;
      try {
        return JSON.parse(t, this.parseReviver)
      } catch (f) {
        if (u) throw f.name === "SyntaxError" ? ke.from(f, ke.ERR_BAD_RESPONSE, this, null, this.response) : f
      }
    }
    return t
  }],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: At.classes.FormData,
    Blob: At.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
q.forEach(["delete", "get", "head", "post", "put", "patch"], e => {
  ja.headers[e] = {}
});
const kE = q.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"]),
  jE = e => {
    const t = {};
    let n, s, i;
    return e && e.split(`
`).forEach(function(u) {
      i = u.indexOf(":"), n = u.substring(0, i).trim().toLowerCase(), s = u.substring(i + 1).trim(), !(!n || t[n] && kE[n]) && (n === "set-cookie" ? t[n] ? t[n].push(s) : t[n] = [s] : t[n] = t[n] ? t[n] + ", " + s : s)
    }), t
  },
  ov = Symbol("internals");

function Xi(e) {
  return e && String(e).trim().toLowerCase()
}

function uc(e) {
  return e === !1 || e == null ? e : q.isArray(e) ? e.map(uc) : String(e)
}

function EE(e) {
  const t = Object.create(null),
    n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let s;
  for (; s = n.exec(e);) t[s[1]] = s[2];
  return t
}
const PE = e => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());

function mf(e, t, n, s, i) {
  if (q.isFunction(s)) return s.call(this, t, n);
  if (i && (t = n), !!q.isString(t)) {
    if (q.isString(s)) return t.indexOf(s) !== -1;
    if (q.isRegExp(s)) return s.test(t)
  }
}

function RE(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, s) => n.toUpperCase() + s)
}

function TE(e, t) {
  const n = q.toCamelCase(" " + t);
  ["get", "set", "has"].forEach(s => {
    Object.defineProperty(e, s + n, {
      value: function(i, c, u) {
        return this[s].call(this, t, i, c, u)
      },
      configurable: !0
    })
  })
}
let Qt = class {
  constructor(t) {
    t && this.set(t)
  }
  set(t, n, s) {
    const i = this;

    function c(f, h, m) {
      const g = Xi(h);
      if (!g) throw new Error("header name must be a non-empty string");
      const v = q.findKey(i, g);
      (!v || i[v] === void 0 || m === !0 || m === void 0 && i[v] !== !1) && (i[v || h] = uc(f))
    }
    const u = (f, h) => q.forEach(f, (m, g) => c(m, g, h));
    if (q.isPlainObject(t) || t instanceof this.constructor) u(t, n);
    else if (q.isString(t) && (t = t.trim()) && !PE(t)) u(jE(t), n);
    else if (q.isObject(t) && q.isIterable(t)) {
      let f = {},
        h, m;
      for (const g of t) {
        if (!q.isArray(g)) throw TypeError("Object iterator must return a key-value pair");
        f[m = g[0]] = (h = f[m]) ? q.isArray(h) ? [...h, g[1]] : [h, g[1]] : g[1]
      }
      u(f, n)
    } else t != null && c(n, t, s);
    return this
  }
  get(t, n) {
    if (t = Xi(t), t) {
      const s = q.findKey(this, t);
      if (s) {
        const i = this[s];
        if (!n) return i;
        if (n === !0) return EE(i);
        if (q.isFunction(n)) return n.call(this, i, s);
        if (q.isRegExp(n)) return n.exec(i);
        throw new TypeError("parser must be boolean|regexp|function")
      }
    }
  }
  has(t, n) {
    if (t = Xi(t), t) {
      const s = q.findKey(this, t);
      return !!(s && this[s] !== void 0 && (!n || mf(this, this[s], s, n)))
    }
    return !1
  }
  delete(t, n) {
    const s = this;
    let i = !1;

    function c(u) {
      if (u = Xi(u), u) {
        const f = q.findKey(s, u);
        f && (!n || mf(s, s[f], f, n)) && (delete s[f], i = !0)
      }
    }
    return q.isArray(t) ? t.forEach(c) : c(t), i
  }
  clear(t) {
    const n = Object.keys(this);
    let s = n.length,
      i = !1;
    for (; s--;) {
      const c = n[s];
      (!t || mf(this, this[c], c, t, !0)) && (delete this[c], i = !0)
    }
    return i
  }
  normalize(t) {
    const n = this,
      s = {};
    return q.forEach(this, (i, c) => {
      const u = q.findKey(s, c);
      if (u) {
        n[u] = uc(i), delete n[c];
        return
      }
      const f = t ? RE(c) : String(c).trim();
      f !== c && delete n[c], n[f] = uc(i), s[f] = !0
    }), this
  }
  concat(...t) {
    return this.constructor.concat(this, ...t)
  }
  toJSON(t) {
    const n = Object.create(null);
    return q.forEach(this, (s, i) => {
      s != null && s !== !1 && (n[i] = t && q.isArray(s) ? s.join(", ") : s)
    }), n
  } [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]()
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
`)
  }
  getSetCookie() {
    return this.get("set-cookie") || []
  }
  get[Symbol.toStringTag]() {
    return "AxiosHeaders"
  }
  static from(t) {
    return t instanceof this ? t : new this(t)
  }
  static concat(t, ...n) {
    const s = new this(t);
    return n.forEach(i => s.set(i)), s
  }
  static accessor(t) {
    const s = (this[ov] = this[ov] = {
        accessors: {}
      }).accessors,
      i = this.prototype;

    function c(u) {
      const f = Xi(u);
      s[f] || (TE(i, u), s[f] = !0)
    }
    return q.isArray(t) ? t.forEach(c) : c(t), this
  }
};
Qt.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
q.reduceDescriptors(Qt.prototype, ({
  value: e
}, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(s) {
      this[n] = s
    }
  }
});
q.freezeMethods(Qt);

function gf(e, t) {
  const n = this || ja,
    s = t || n,
    i = Qt.from(s.headers);
  let c = s.data;
  return q.forEach(e, function(f) {
    c = f.call(n, c, i.normalize(), t ? t.status : void 0)
  }), i.normalize(), c
}

function nw(e) {
  return !!(e && e.__CANCEL__)
}
let Ea = class extends ke {
  constructor(t, n, s) {
    super(t ?? "canceled", ke.ERR_CANCELED, n, s), this.name = "CanceledError", this.__CANCEL__ = !0
  }
};

function rw(e, t, n) {
  const s = n.config.validateStatus;
  !n.status || !s || s(n.status) ? e(n) : t(new ke("Request failed with status code " + n.status, [ke.ERR_BAD_REQUEST, ke.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4], n.config, n.request, n))
}

function OE(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || ""
}

function AE(e, t) {
  e = e || 10;
  const n = new Array(e),
    s = new Array(e);
  let i = 0,
    c = 0,
    u;
  return t = t !== void 0 ? t : 1e3,
    function(h) {
      const m = Date.now(),
        g = s[c];
      u || (u = m), n[i] = h, s[i] = m;
      let v = c,
        S = 0;
      for (; v !== i;) S += n[v++], v = v % e;
      if (i = (i + 1) % e, i === c && (c = (c + 1) % e), m - u < t) return;
      const _ = g && m - g;
      return _ ? Math.round(S * 1e3 / _) : void 0
    }
}

function ME(e, t) {
  let n = 0,
    s = 1e3 / t,
    i, c;
  const u = (m, g = Date.now()) => {
    n = g, i = null, c && (clearTimeout(c), c = null), e(...m)
  };
  return [(...m) => {
    const g = Date.now(),
      v = g - n;
    v >= s ? u(m, g) : (i = m, c || (c = setTimeout(() => {
      c = null, u(i)
    }, s - v)))
  }, () => i && u(i)]
}
const kc = (e, t, n = 3) => {
    let s = 0;
    const i = AE(50, 250);
    return ME(c => {
      const u = c.loaded,
        f = c.lengthComputable ? c.total : void 0,
        h = u - s,
        m = i(h),
        g = u <= f;
      s = u;
      const v = {
        loaded: u,
        total: f,
        progress: f ? u / f : void 0,
        bytes: h,
        rate: m || void 0,
        estimated: m && f && g ? (f - u) / m : void 0,
        event: c,
        lengthComputable: f != null,
        [t ? "download" : "upload"]: !0
      };
      e(v)
    }, n)
  },
  iv = (e, t) => {
    const n = e != null;
    return [s => t[0]({
      lengthComputable: n,
      total: e,
      loaded: s
    }), t[1]]
  },
  av = e => (...t) => q.asap(() => e(...t)),
  LE = At.hasStandardBrowserEnv ? ((e, t) => n => (n = new URL(n, At.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(At.origin), At.navigator && /(msie|trident)/i.test(At.navigator.userAgent)) : () => !0,
  IE = At.hasStandardBrowserEnv ? {
    write(e, t, n, s, i, c, u) {
      if (typeof document > "u") return;
      const f = [`${e}=${encodeURIComponent(t)}`];
      q.isNumber(n) && f.push(`expires=${new Date(n).toUTCString()}`), q.isString(s) && f.push(`path=${s}`), q.isString(i) && f.push(`domain=${i}`), c === !0 && f.push("secure"), q.isString(u) && f.push(`SameSite=${u}`), document.cookie = f.join("; ")
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie.match(new RegExp("(?:^|; )" + e + "=([^;]*)"));
      return t ? decodeURIComponent(t[1]) : null
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5, "/")
    }
  } : {
    write() {},
    read() {
      return null
    },
    remove() {}
  };

function DE(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)
}

function FE(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e
}

function sw(e, t, n) {
  let s = !DE(t);
  return e && (s || n == !1) ? FE(e, t) : t
}
const lv = e => e instanceof Qt ? {
  ...e
} : e;

function $s(e, t) {
  t = t || {};
  const n = {};

  function s(m, g, v, S) {
    return q.isPlainObject(m) && q.isPlainObject(g) ? q.merge.call({
      caseless: S
    }, m, g) : q.isPlainObject(g) ? q.merge({}, g) : q.isArray(g) ? g.slice() : g
  }

  function i(m, g, v, S) {
    if (q.isUndefined(g)) {
      if (!q.isUndefined(m)) return s(void 0, m, v, S)
    } else return s(m, g, v, S)
  }

  function c(m, g) {
    if (!q.isUndefined(g)) return s(void 0, g)
  }

  function u(m, g) {
    if (q.isUndefined(g)) {
      if (!q.isUndefined(m)) return s(void 0, m)
    } else return s(void 0, g)
  }

  function f(m, g, v) {
    if (v in t) return s(m, g);
    if (v in e) return s(void 0, m)
  }
  const h = {
    url: c,
    method: c,
    data: c,
    baseURL: u,
    transformRequest: u,
    transformResponse: u,
    paramsSerializer: u,
    timeout: u,
    timeoutMessage: u,
    withCredentials: u,
    withXSRFToken: u,
    adapter: u,
    responseType: u,
    xsrfCookieName: u,
    xsrfHeaderName: u,
    onUploadProgress: u,
    onDownloadProgress: u,
    decompress: u,
    maxContentLength: u,
    maxBodyLength: u,
    beforeRedirect: u,
    transport: u,
    httpAgent: u,
    httpsAgent: u,
    cancelToken: u,
    socketPath: u,
    responseEncoding: u,
    validateStatus: f,
    headers: (m, g, v) => i(lv(m), lv(g), v, !0)
  };
  return q.forEach(Object.keys({
    ...e,
    ...t
  }), function(g) {
    if (g === "__proto__" || g === "constructor" || g === "prototype") return;
    const v = q.hasOwnProp(h, g) ? h[g] : i,
      S = v(e[g], t[g], g);
    q.isUndefined(S) && v !== f || (n[g] = S)
  }), n
}
const ow = e => {
    const t = $s({}, e);
    let {
      data: n,
      withXSRFToken: s,
      xsrfHeaderName: i,
      xsrfCookieName: c,
      headers: u,
      auth: f
    } = t;
    if (t.headers = u = Qt.from(u), t.url = ew(sw(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), f && u.set("Authorization", "Basic " + btoa((f.username || "") + ":" + (f.password ? unescape(encodeURIComponent(f.password)) : ""))), q.isFormData(n)) {
      if (At.hasStandardBrowserEnv || At.hasStandardBrowserWebWorkerEnv) u.setContentType(void 0);
      else if (q.isFunction(n.getHeaders)) {
        const h = n.getHeaders(),
          m = ["content-type", "content-length"];
        Object.entries(h).forEach(([g, v]) => {
          m.includes(g.toLowerCase()) && u.set(g, v)
        })
      }
    }
    if (At.hasStandardBrowserEnv && (s && q.isFunction(s) && (s = s(t)), s || s !== !1 && LE(t.url))) {
      const h = i && c && IE.read(c);
      h && u.set(i, h)
    }
    return t
  },
  BE = typeof XMLHttpRequest < "u",
  $E = BE && function(e) {
    return new Promise(function(n, s) {
      const i = ow(e);
      let c = i.data;
      const u = Qt.from(i.headers).normalize();
      let {
        responseType: f,
        onUploadProgress: h,
        onDownloadProgress: m
      } = i, g, v, S, _, C;

      function b() {
        _ && _(), C && C(), i.cancelToken && i.cancelToken.unsubscribe(g), i.signal && i.signal.removeEventListener("abort", g)
      }
      let w = new XMLHttpRequest;
      w.open(i.method.toUpperCase(), i.url, !0), w.timeout = i.timeout;

      function k() {
        if (!w) return;
        const E = Qt.from("getAllResponseHeaders" in w && w.getAllResponseHeaders()),
          I = {
            data: !f || f === "text" || f === "json" ? w.responseText : w.response,
            status: w.status,
            statusText: w.statusText,
            headers: E,
            config: e,
            request: w
          };
        rw(function(A) {
          n(A), b()
        }, function(A) {
          s(A), b()
        }, I), w = null
      }
      "onloadend" in w ? w.onloadend = k : w.onreadystatechange = function() {
        !w || w.readyState !== 4 || w.status === 0 && !(w.responseURL && w.responseURL.indexOf("file:") === 0) || setTimeout(k)
      }, w.onabort = function() {
        w && (s(new ke("Request aborted", ke.ECONNABORTED, e, w)), w = null)
      }, w.onerror = function(j) {
        const I = j && j.message ? j.message : "Network Error",
          D = new ke(I, ke.ERR_NETWORK, e, w);
        D.event = j || null, s(D), w = null
      }, w.ontimeout = function() {
        let j = i.timeout ? "timeout of " + i.timeout + "ms exceeded" : "timeout exceeded";
        const I = i.transitional || Kh;
        i.timeoutErrorMessage && (j = i.timeoutErrorMessage), s(new ke(j, I.clarifyTimeoutError ? ke.ETIMEDOUT : ke.ECONNABORTED, e, w)), w = null
      }, c === void 0 && u.setContentType(null), "setRequestHeader" in w && q.forEach(u.toJSON(), function(j, I) {
        w.setRequestHeader(I, j)
      }), q.isUndefined(i.withCredentials) || (w.withCredentials = !!i.withCredentials), f && f !== "json" && (w.responseType = i.responseType), m && ([S, C] = kc(m, !0), w.addEventListener("progress", S)), h && w.upload && ([v, _] = kc(h), w.upload.addEventListener("progress", v), w.upload.addEventListener("loadend", _)), (i.cancelToken || i.signal) && (g = E => {
        w && (s(!E || E.type ? new Ea(null, e, w) : E), w.abort(), w = null)
      }, i.cancelToken && i.cancelToken.subscribe(g), i.signal && (i.signal.aborted ? g() : i.signal.addEventListener("abort", g)));
      const P = OE(i.url);
      if (P && At.protocols.indexOf(P) === -1) {
        s(new ke("Unsupported protocol " + P + ":", ke.ERR_BAD_REQUEST, e));
        return
      }
      w.send(c || null)
    })
  },
  UE = (e, t) => {
    const {
      length: n
    } = e = e ? e.filter(Boolean) : [];
    if (t || n) {
      let s = new AbortController,
        i;
      const c = function(m) {
        if (!i) {
          i = !0, f();
          const g = m instanceof Error ? m : this.reason;
          s.abort(g instanceof ke ? g : new Ea(g instanceof Error ? g.message : g))
        }
      };
      let u = t && setTimeout(() => {
        u = null, c(new ke(`timeout of ${t}ms exceeded`, ke.ETIMEDOUT))
      }, t);
      const f = () => {
        e && (u && clearTimeout(u), u = null, e.forEach(m => {
          m.unsubscribe ? m.unsubscribe(c) : m.removeEventListener("abort", c)
        }), e = null)
      };
      e.forEach(m => m.addEventListener("abort", c));
      const {
        signal: h
      } = s;
      return h.unsubscribe = () => q.asap(f), h
    }
  },
  zE = function*(e, t) {
    let n = e.byteLength;
    if (n < t) {
      yield e;
      return
    }
    let s = 0,
      i;
    for (; s < n;) i = s + t, yield e.slice(s, i), s = i
  },
  qE = async function*(e, t) {
    for await (const n of VE(e)) yield* zE(n, t)
  }, VE = async function*(e) {
    if (e[Symbol.asyncIterator]) {
      yield* e;
      return
    }
    const t = e.getReader();
    try {
      for (;;) {
        const {
          done: n,
          value: s
        } = await t.read();
        if (n) break;
        yield s
      }
    } finally {
      await t.cancel()
    }
  }, cv = (e, t, n, s) => {
    const i = qE(e, t);
    let c = 0,
      u, f = h => {
        u || (u = !0, s && s(h))
      };
    return new ReadableStream({
      async pull(h) {
        try {
          const {
            done: m,
            value: g
          } = await i.next();
          if (m) {
            f(), h.close();
            return
          }
          let v = g.byteLength;
          if (n) {
            let S = c += v;
            n(S)
          }
          h.enqueue(new Uint8Array(g))
        } catch (m) {
          throw f(m), m
        }
      },
      cancel(h) {
        return f(h), i.return()
      }
    }, {
      highWaterMark: 2
    })
  }, uv = 64 * 1024, {
    isFunction: Yl
  } = q, WE = (({
    Request: e,
    Response: t
  }) => ({
    Request: e,
    Response: t
  }))(q.global), {
    ReadableStream: dv,
    TextEncoder: fv
  } = q.global, hv = (e, ...t) => {
    try {
      return !!e(...t)
    } catch {
      return !1
    }
  }, HE = e => {
    e = q.merge.call({
      skipUndefined: !0
    }, WE, e);
    const {
      fetch: t,
      Request: n,
      Response: s
    } = e, i = t ? Yl(t) : typeof fetch == "function", c = Yl(n), u = Yl(s);
    if (!i) return !1;
    const f = i && Yl(dv),
      h = i && (typeof fv == "function" ? (C => b => C.encode(b))(new fv) : async C => new Uint8Array(await new n(C).arrayBuffer())),
      m = c && f && hv(() => {
        let C = !1;
        const b = new n(At.origin, {
          body: new dv,
          method: "POST",
          get duplex() {
            return C = !0, "half"
          }
        }).headers.has("Content-Type");
        return C && !b
      }),
      g = u && f && hv(() => q.isReadableStream(new s("").body)),
      v = {
        stream: g && (C => C.body)
      };
    i && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(C => {
      !v[C] && (v[C] = (b, w) => {
        let k = b && b[C];
        if (k) return k.call(b);
        throw new ke(`Response type '${C}' is not supported`, ke.ERR_NOT_SUPPORT, w)
      })
    });
    const S = async C => {
      if (C == null) return 0;
      if (q.isBlob(C)) return C.size;
      if (q.isSpecCompliantForm(C)) return (await new n(At.origin, {
        method: "POST",
        body: C
      }).arrayBuffer()).byteLength;
      if (q.isArrayBufferView(C) || q.isArrayBuffer(C)) return C.byteLength;
      if (q.isURLSearchParams(C) && (C = C + ""), q.isString(C)) return (await h(C)).byteLength
    }, _ = async (C, b) => {
      const w = q.toFiniteNumber(C.getContentLength());
      return w ?? S(b)
    };
    return async C => {
      let {
        url: b,
        method: w,
        data: k,
        signal: P,
        cancelToken: E,
        timeout: j,
        onDownloadProgress: I,
        onUploadProgress: D,
        responseType: A,
        headers: F,
        withCredentials: Q = "same-origin",
        fetchOptions: te
      } = ow(C), X = t || fetch;
      A = A ? (A + "").toLowerCase() : "text";
      let ae = UE([P, E && E.toAbortSignal()], j),
        B = null;
      const Z = ae && ae.unsubscribe && (() => {
        ae.unsubscribe()
      });
      let ce;
      try {
        if (D && m && w !== "get" && w !== "head" && (ce = await _(F, k)) !== 0) {
          let L = new n(b, {
              method: "POST",
              body: k,
              duplex: "half"
            }),
            H;
          if (q.isFormData(k) && (H = L.headers.get("content-type")) && F.setContentType(H), L.body) {
            const [_e, be] = iv(ce, kc(av(D)));
            k = cv(L.body, uv, _e, be)
          }
        }
        q.isString(Q) || (Q = Q ? "include" : "omit");
        const J = c && "credentials" in n.prototype,
          oe = {
            ...te,
            signal: ae,
            method: w.toUpperCase(),
            headers: F.normalize().toJSON(),
            body: k,
            duplex: "half",
            credentials: J ? Q : void 0
          };
        B = c && new n(b, oe);
        let V = await (c ? X(B, te) : X(b, oe));
        const ne = g && (A === "stream" || A === "response");
        if (g && (I || ne && Z)) {
          const L = {};
          ["status", "statusText", "headers"].forEach(ge => {
            L[ge] = V[ge]
          });
          const H = q.toFiniteNumber(V.headers.get("content-length")),
            [_e, be] = I && iv(H, kc(av(I), !0)) || [];
          V = new s(cv(V.body, uv, _e, () => {
            be && be(), Z && Z()
          }), L)
        }
        A = A || "text";
        let W = await v[q.findKey(v, A) || "text"](V, C);
        return !ne && Z && Z(), await new Promise((L, H) => {
          rw(L, H, {
            data: W,
            headers: Qt.from(V.headers),
            status: V.status,
            statusText: V.statusText,
            config: C,
            request: B
          })
        })
      } catch (J) {
        throw Z && Z(), J && J.name === "TypeError" && /Load failed|fetch/i.test(J.message) ? Object.assign(new ke("Network Error", ke.ERR_NETWORK, C, B, J && J.response), {
          cause: J.cause || J
        }) : ke.from(J, J && J.code, C, B, J && J.response)
      }
    }
  }, KE = new Map, iw = e => {
    let t = e && e.env || {};
    const {
      fetch: n,
      Request: s,
      Response: i
    } = t, c = [s, i, n];
    let u = c.length,
      f = u,
      h, m, g = KE;
    for (; f--;) h = c[f], m = g.get(h), m === void 0 && g.set(h, m = f ? new Map : HE(t)), g = m;
    return m
  };
iw();
const Yh = {
  http: uE,
  xhr: $E,
  fetch: {
    get: iw
  }
};
q.forEach(Yh, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", {
        value: t
      })
    } catch {}
    Object.defineProperty(e, "adapterName", {
      value: t
    })
  }
});
const pv = e => `- ${e}`,
  QE = e => q.isFunction(e) || e === null || e === !1;

function YE(e, t) {
  e = q.isArray(e) ? e : [e];
  const {
    length: n
  } = e;
  let s, i;
  const c = {};
  for (let u = 0; u < n; u++) {
    s = e[u];
    let f;
    if (i = s, !QE(s) && (i = Yh[(f = String(s)).toLowerCase()], i === void 0)) throw new ke(`Unknown adapter '${f}'`);
    if (i && (q.isFunction(i) || (i = i.get(t)))) break;
    c[f || "#" + u] = i
  }
  if (!i) {
    const u = Object.entries(c).map(([h, m]) => `adapter ${h} ` + (m === !1 ? "is not supported by the environment" : "is not available in the build"));
    let f = n ? u.length > 1 ? `since :
` + u.map(pv).join(`
`) : " " + pv(u[0]) : "as no adapter specified";
    throw new ke("There is no suitable adapter to dispatch the request " + f, "ERR_NOT_SUPPORT")
  }
  return i
}
const aw = {
  getAdapter: YE,
  adapters: Yh
};

function yf(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted) throw new Ea(null, e)
}

function mv(e) {
  return yf(e), e.headers = Qt.from(e.headers), e.data = gf.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), aw.getAdapter(e.adapter || ja.adapter, e)(e).then(function(s) {
    return yf(e), s.data = gf.call(e, e.transformResponse, s), s.headers = Qt.from(s.headers), s
  }, function(s) {
    return nw(s) || (yf(e), s && s.response && (s.response.data = gf.call(e, e.transformResponse, s.response), s.response.headers = Qt.from(s.response.headers))), Promise.reject(s)
  })
}
const lw = "1.13.5",
  Wc = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Wc[e] = function(s) {
    return typeof s === e || "a" + (t < 1 ? "n " : " ") + e
  }
});
const gv = {};
Wc.transitional = function(t, n, s) {
  function i(c, u) {
    return "[Axios v" + lw + "] Transitional option '" + c + "'" + u + (s ? ". " + s : "")
  }
  return (c, u, f) => {
    if (t === !1) throw new ke(i(u, " has been removed" + (n ? " in " + n : "")), ke.ERR_DEPRECATED);
    return n && !gv[u] && (gv[u] = !0, console.warn(i(u, " has been deprecated since v" + n + " and will be removed in the near future"))), t ? t(c, u, f) : !0
  }
};
Wc.spelling = function(t) {
  return (n, s) => (console.warn(`${s} is likely a misspelling of ${t}`), !0)
};

function GE(e, t, n) {
  if (typeof e != "object") throw new ke("options must be an object", ke.ERR_BAD_OPTION_VALUE);
  const s = Object.keys(e);
  let i = s.length;
  for (; i-- > 0;) {
    const c = s[i],
      u = t[c];
    if (u) {
      const f = e[c],
        h = f === void 0 || u(f, c, e);
      if (h !== !0) throw new ke("option " + c + " must be " + h, ke.ERR_BAD_OPTION_VALUE);
      continue
    }
    if (n !== !0) throw new ke("Unknown option " + c, ke.ERR_BAD_OPTION)
  }
}
const dc = {
    assertOptions: GE,
    validators: Wc
  },
  fn = dc.validators;
let Ls = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new sv,
      response: new sv
    }
  }
  async request(t, n) {
    try {
      return await this._request(t, n)
    } catch (s) {
      if (s instanceof Error) {
        let i = {};
        Error.captureStackTrace ? Error.captureStackTrace(i) : i = new Error;
        const c = i.stack ? i.stack.replace(/^.+\n/, "") : "";
        try {
          s.stack ? c && !String(s.stack).endsWith(c.replace(/^.+\n.+\n/, "")) && (s.stack += `
` + c) : s.stack = c
        } catch {}
      }
      throw s
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = $s(this.defaults, n);
    const {
      transitional: s,
      paramsSerializer: i,
      headers: c
    } = n;
    s !== void 0 && dc.assertOptions(s, {
      silentJSONParsing: fn.transitional(fn.boolean),
      forcedJSONParsing: fn.transitional(fn.boolean),
      clarifyTimeoutError: fn.transitional(fn.boolean),
      legacyInterceptorReqResOrdering: fn.transitional(fn.boolean)
    }, !1), i != null && (q.isFunction(i) ? n.paramsSerializer = {
      serialize: i
    } : dc.assertOptions(i, {
      encode: fn.function,
      serialize: fn.function
    }, !0)), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), dc.assertOptions(n, {
      baseUrl: fn.spelling("baseURL"),
      withXsrfToken: fn.spelling("withXSRFToken")
    }, !0), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let u = c && q.merge(c.common, c[n.method]);
    c && q.forEach(["delete", "get", "head", "post", "put", "patch", "common"], C => {
      delete c[C]
    }), n.headers = Qt.concat(u, c);
    const f = [];
    let h = !0;
    this.interceptors.request.forEach(function(b) {
      if (typeof b.runWhen == "function" && b.runWhen(n) === !1) return;
      h = h && b.synchronous;
      const w = n.transitional || Kh;
      w && w.legacyInterceptorReqResOrdering ? f.unshift(b.fulfilled, b.rejected) : f.push(b.fulfilled, b.rejected)
    });
    const m = [];
    this.interceptors.response.forEach(function(b) {
      m.push(b.fulfilled, b.rejected)
    });
    let g, v = 0,
      S;
    if (!h) {
      const C = [mv.bind(this), void 0];
      for (C.unshift(...f), C.push(...m), S = C.length, g = Promise.resolve(n); v < S;) g = g.then(C[v++], C[v++]);
      return g
    }
    S = f.length;
    let _ = n;
    for (; v < S;) {
      const C = f[v++],
        b = f[v++];
      try {
        _ = C(_)
      } catch (w) {
        b.call(this, w);
        break
      }
    }
    try {
      g = mv.call(this, _)
    } catch (C) {
      return Promise.reject(C)
    }
    for (v = 0, S = m.length; v < S;) g = g.then(m[v++], m[v++]);
    return g
  }
  getUri(t) {
    t = $s(this.defaults, t);
    const n = sw(t.baseURL, t.url, t.allowAbsoluteUrls);
    return ew(n, t.params, t.paramsSerializer)
  }
};
q.forEach(["delete", "get", "head", "options"], function(t) {
  Ls.prototype[t] = function(n, s) {
    return this.request($s(s || {}, {
      method: t,
      url: n,
      data: (s || {}).data
    }))
  }
});
q.forEach(["post", "put", "patch"], function(t) {
  function n(s) {
    return function(c, u, f) {
      return this.request($s(f || {}, {
        method: t,
        headers: s ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: c,
        data: u
      }))
    }
  }
  Ls.prototype[t] = n(), Ls.prototype[t + "Form"] = n(!0)
});
let XE = class cw {
  constructor(t) {
    if (typeof t != "function") throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(c) {
      n = c
    });
    const s = this;
    this.promise.then(i => {
      if (!s._listeners) return;
      let c = s._listeners.length;
      for (; c-- > 0;) s._listeners[c](i);
      s._listeners = null
    }), this.promise.then = i => {
      let c;
      const u = new Promise(f => {
        s.subscribe(f), c = f
      }).then(i);
      return u.cancel = function() {
        s.unsubscribe(c)
      }, u
    }, t(function(c, u, f) {
      s.reason || (s.reason = new Ea(c, u, f), n(s.reason))
    })
  }
  throwIfRequested() {
    if (this.reason) throw this.reason
  }
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t]
  }
  unsubscribe(t) {
    if (!this._listeners) return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1)
  }
  toAbortSignal() {
    const t = new AbortController,
      n = s => {
        t.abort(s)
      };
    return this.subscribe(n), t.signal.unsubscribe = () => this.unsubscribe(n), t.signal
  }
  static source() {
    let t;
    return {
      token: new cw(function(i) {
        t = i
      }),
      cancel: t
    }
  }
};

function JE(e) {
  return function(n) {
    return e.apply(null, n)
  }
}

function ZE(e) {
  return q.isObject(e) && e.isAxiosError === !0
}
const oh = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(oh).forEach(([e, t]) => {
  oh[t] = e
});

function uw(e) {
  const t = new Ls(e),
    n = q0(Ls.prototype.request, t);
  return q.extend(n, Ls.prototype, t, {
    allOwnKeys: !0
  }), q.extend(n, t, null, {
    allOwnKeys: !0
  }), n.create = function(i) {
    return uw($s(e, i))
  }, n
}
const dt = uw(ja);
dt.Axios = Ls;
dt.CanceledError = Ea;
dt.CancelToken = XE;
dt.isCancel = nw;
dt.VERSION = lw;
dt.toFormData = Vc;
dt.AxiosError = ke;
dt.Cancel = dt.CanceledError;
dt.all = function(t) {
  return Promise.all(t)
};
dt.spread = JE;
dt.isAxiosError = ZE;
dt.mergeConfig = $s;
dt.AxiosHeaders = Qt;
dt.formToJSON = e => tw(q.isHTMLForm(e) ? new FormData(e) : e);
dt.getAdapter = aw.getAdapter;
dt.HttpStatusCode = oh;
dt.default = dt;
const {
  Axios: I5,
  AxiosError: D5,
  CanceledError: F5,
  isCancel: B5,
  CancelToken: $5,
  VERSION: U5,
  all: z5,
  Cancel: q5,
  isAxiosError: V5,
  spread: W5,
  toFormData: H5,
  AxiosHeaders: K5,
  HttpStatusCode: Q5,
  formToJSON: Y5,
  getAdapter: G5,
  mergeConfig: X5
} = dt, eP = typeof window > "u", yv = !eP && window.self !== window.top, vf = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15), jt = [];
for (let e = 0; e < 256; ++e) jt.push((e + 256).toString(16).slice(1));

function tP(e, t = 0) {
  return (jt[e[t + 0]] + jt[e[t + 1]] + jt[e[t + 2]] + jt[e[t + 3]] + "-" + jt[e[t + 4]] + jt[e[t + 5]] + "-" + jt[e[t + 6]] + jt[e[t + 7]] + "-" + jt[e[t + 8]] + jt[e[t + 9]] + "-" + jt[e[t + 10]] + jt[e[t + 11]] + jt[e[t + 12]] + jt[e[t + 13]] + jt[e[t + 14]] + jt[e[t + 15]]).toLowerCase()
}
let xf;
const nP = new Uint8Array(16);

function rP() {
  if (!xf) {
    if (typeof crypto > "u" || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    xf = crypto.getRandomValues.bind(crypto)
  }
  return xf(nP)
}
const sP = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto),
  vv = {
    randomUUID: sP
  };

function oP(e, t, n) {
  var i;
  e = e || {};
  const s = e.random ?? ((i = e.rng) == null ? void 0 : i.call(e)) ?? rP();
  if (s.length < 16) throw new Error("Random bytes length must be >= 16");
  return s[6] = s[6] & 15 | 64, s[8] = s[8] & 63 | 128, tP(s)
}

function iP(e, t, n) {
  return vv.randomUUID && !e ? vv.randomUUID() : oP(e)
}
class aP extends Error {
  constructor(t, n, s, i, c) {
    super(t), this.name = "Base44Error", this.status = n, this.code = s, this.data = i, this.originalError = c
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      code: this.code,
      data: this.data
    }
  }
}

function ra({
  baseURL: e,
  headers: t = {},
  token: n,
  interceptResponses: s = !0,
  onError: i
}) {
  const c = dt.create({
    baseURL: e,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...t
    }
  });
  return n && (c.defaults.headers.common.Authorization = `Bearer ${n}`), c.interceptors.request.use(u => {
    typeof window < "u" && u.headers.set("X-Origin-URL", window.location.href);
    const f = iP();
    if (u.requestId = f, yv) try {
      window.parent.postMessage({
        type: "api-request-start",
        requestId: f,
        data: {
          url: e + u.url,
          method: u.method,
          body: u.data instanceof FormData ? "[FormData object]" : u.data
        }
      }, "*")
    } catch {}
    return u
  }), s && c.interceptors.response.use(u => {
    var f;
    const h = (f = u.config) === null || f === void 0 ? void 0 : f.requestId;
    try {
      yv && h && window.parent.postMessage({
        type: "api-request-end",
        requestId: h,
        data: {
          statusCode: u.status,
          response: u.data
        }
      }, "*")
    } catch {}
    return u.data
  }, u => {
    var f, h, m, g, v, S, _, C;
    const b = ((h = (f = u.response) === null || f === void 0 ? void 0 : f.data) === null || h === void 0 ? void 0 : h.message) || ((g = (m = u.response) === null || m === void 0 ? void 0 : m.data) === null || g === void 0 ? void 0 : g.detail) || u.message,
      w = new aP(b, (v = u.response) === null || v === void 0 ? void 0 : v.status, (_ = (S = u.response) === null || S === void 0 ? void 0 : S.data) === null || _ === void 0 ? void 0 : _.code, (C = u.response) === null || C === void 0 ? void 0 : C.data, u);
    return i == null || i(w), Promise.reject(w)
  }), c
}

function xv(e) {
  const {
    axios: t,
    appId: n,
    getSocket: s
  } = e;
  return new Proxy({}, {
    get(i, c) {
      if (!(typeof c != "string" || c === "then" || c.startsWith("_"))) return cP(t, n, c, s)
    }
  })
}

function lP(e) {
  var t;
  try {
    const n = JSON.parse(e);
    return {
      type: n.type,
      data: n.data,
      id: n.id || ((t = n.data) === null || t === void 0 ? void 0 : t.id),
      timestamp: n.timestamp || new Date().toISOString()
    }
  } catch (n) {
    return console.warn("[Base44 SDK] Failed to parse realtime message:", n), null
  }
}

function cP(e, t, n, s) {
  const i = `/apps/${t}/entities/${n}`;
  return {
    async list(c, u, f, h) {
      const m = {};
      return c && (m.sort = c), u && (m.limit = u), f && (m.skip = f), h && (m.fields = Array.isArray(h) ? h.join(",") : h), e.get(i, {
        params: m
      })
    },
    async filter(c, u, f, h, m) {
      const g = {
        q: JSON.stringify(c)
      };
      return u && (g.sort = u), f && (g.limit = f), h && (g.skip = h), m && (g.fields = Array.isArray(m) ? m.join(",") : m), e.get(i, {
        params: g
      })
    },
    async get(c) {
      return e.get(`${i}/${c}`)
    },
    async create(c) {
      return e.post(i, c)
    },
    async update(c, u) {
      return e.put(`${i}/${c}`, u)
    },
    async delete(c) {
      return e.delete(`${i}/${c}`)
    },
    async deleteMany(c) {
      return e.delete(i, {
        data: c
      })
    },
    async bulkCreate(c) {
      return e.post(`${i}/bulk`, c)
    },
    async updateMany(c, u) {
      return e.patch(`${i}/update-many`, {
        query: c,
        data: u
      })
    },
    async bulkUpdate(c) {
      return e.put(`${i}/bulk`, c)
    },
    async importEntities(c) {
      const u = new FormData;
      return u.append("file", c, c.name), e.post(`${i}/import`, u, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
    },
    subscribe(c) {
      const u = `entities:${t}:${n}`;
      return s().subscribeToRoom(u, {
        update_model: m => {
          const g = lP(m.data);
          if (g) try {
            c(g)
          } catch (v) {
            console.error("[Base44 SDK] Subscription callback error:", v)
          }
        }
      })
    }
  }
}

function uP(e, t) {
  return {
    async call(n, s, i) {
      if (!(n != null && n.trim())) throw new Error("Integration slug is required and cannot be empty");
      if (!(s != null && s.trim())) throw new Error("Operation ID is required and cannot be empty");
      const {
        pathParams: c,
        queryParams: u,
        ...f
      } = i ?? {}, h = {
        ...f,
        ...c && {
          path_params: c
        },
        ...u && {
          query_params: u
        }
      };
      return await e.post(`/apps/${t}/integrations/custom/${n}/${s}`, h)
    }
  }
}

function wv(e, t) {
  const n = uP(e, t);
  return new Proxy({}, {
    get(s, i) {
      if (!(typeof i != "string" || i === "then" || i.startsWith("_"))) return i === "custom" ? n : new Proxy({}, {
        get(c, u) {
          if (!(typeof u != "string" || u === "then" || u.startsWith("_"))) return async f => {
            if (typeof f == "string") throw new Error(`Integration ${u} must receive an object with named parameters, received: ${f}`);
            let h, m;
            return f instanceof FormData || f && Object.values(f).some(g => g instanceof File) ? (h = new FormData, Object.keys(f).forEach(g => {
              f[g] instanceof File ? h.append(g, f[g], f[g].name) : typeof f[g] == "object" && f[g] !== null ? h.append(g, JSON.stringify(f[g])) : h.append(g, f[g])
            }), m = "multipart/form-data") : (h = f, m = "application/json"), i === "Core" ? e.post(`/apps/${t}/integration-endpoints/Core/${u}`, h || f, {
              headers: {
                "Content-Type": m
              }
            }) : e.post(`/apps/${t}/integration-endpoints/installable/${i}/integration-endpoints/${u}`, h || f, {
              headers: {
                "Content-Type": m
              }
            })
          }
        }
      })
    }
  })
}

function dP(e, t, n, s) {
  return {
    async me() {
      return e.get(`/apps/${n}/entities/User/me`)
    },
    async updateMe(i) {
      return e.put(`/apps/${n}/entities/User/me`, i)
    },
    redirectToLogin(i) {
      if (typeof window > "u") throw new Error("Login method can only be used in a browser environment");
      const c = i ? new URL(i, window.location.origin).toString() : window.location.href,
        u = `${s.appBaseUrl}/login?from_url=${encodeURIComponent(c)}`;
      window.location.href = u
    },
    loginWithProvider(i, c = "/") {
      const u = new URL(c, window.location.origin).toString(),
        f = `app_id=${n}&from_url=${encodeURIComponent(u)}`;
      let h;
      i === "sso" ? h = `/apps/${n}/auth/sso/login` : h = `/apps/auth${i==="google"?"":`/${i}`}/login`;
      const m = `${s.appBaseUrl}/api${h}?${f}`;
      window.location.href = m
    },
    logout(i) {
      if (delete e.defaults.headers.common.Authorization, typeof window < "u") {
        if (window.localStorage) try {
          window.localStorage.removeItem("base44_access_token"), window.localStorage.removeItem("token")
        } catch (f) {
          console.error("Failed to remove token from localStorage:", f)
        }
        const c = i || window.location.href,
          u = `${s.appBaseUrl}/api/apps/auth/logout?from_url=${encodeURIComponent(c)}`;
        window.location.href = u
      }
    },
    setToken(i, c = !0) {
      if (i && (e.defaults.headers.common.Authorization = `Bearer ${i}`, t.defaults.headers.common.Authorization = `Bearer ${i}`, c && typeof window < "u" && window.localStorage)) try {
        window.localStorage.setItem("base44_access_token", i), window.localStorage.setItem("token", i)
      } catch (u) {
        console.error("Failed to save token to localStorage:", u)
      }
    },
    async loginViaEmailPassword(i, c, u) {
      var f;
      try {
        const h = await e.post(`/apps/${n}/auth/login`, {
            email: i,
            password: c,
            ...u && {
              turnstile_token: u
            }
          }),
          {
            access_token: m,
            user: g
          } = h;
        return m && this.setToken(m), {
          access_token: m,
          user: g
        }
      } catch (h) {
        throw ((f = h.response) === null || f === void 0 ? void 0 : f.status) === 401 && await this.logout(), h
      }
    },
    async isAuthenticated() {
      try {
        return await this.me(), !0
      } catch {
        return !1
      }
    },
    inviteUser(i, c) {
      return e.post(`/apps/${n}/users/invite-user`, {
        user_email: i,
        role: c
      })
    },
    register(i) {
      return e.post(`/apps/${n}/auth/register`, i)
    },
    verifyOtp({
      email: i,
      otpCode: c
    }) {
      return e.post(`/apps/${n}/auth/verify-otp`, {
        email: i,
        otp_code: c
      })
    },
    resendOtp(i) {
      return e.post(`/apps/${n}/auth/resend-otp`, {
        email: i
      })
    },
    resetPasswordRequest(i) {
      return e.post(`/apps/${n}/auth/reset-password-request`, {
        email: i
      })
    },
    resetPassword({
      resetToken: i,
      newPassword: c
    }) {
      return e.post(`/apps/${n}/auth/reset-password`, {
        reset_token: i,
        new_password: c
      })
    },
    changePassword({
      userId: i,
      currentPassword: c,
      newPassword: u
    }) {
      return e.post(`/apps/${n}/auth/change-password`, {
        user_id: i,
        current_password: c,
        new_password: u
      })
    }
  }
}

function fP(e, t) {
  return {
    async getAccessToken(n) {
      const s = `/apps/${t}/auth/sso/accesstoken/${n}`;
      return e.get(s)
    }
  }
}

function hP(e, t) {
  return {
    async getAccessToken(n) {
      if (!n || typeof n != "string") throw new Error("Integration type is required and must be a string");
      return (await e.get(`/apps/${t}/external-auth/tokens/${n}`)).access_token
    },
    async getConnection(n) {
      var s;
      if (!n || typeof n != "string") throw new Error("Integration type is required and must be a string");
      const c = await e.get(`/apps/${t}/external-auth/tokens/${n}`);
      return {
        accessToken: c.access_token,
        connectionConfig: (s = c.connection_config) !== null && s !== void 0 ? s : null
      }
    },
    async getCurrentAppUserAccessToken(n) {
      if (!n || typeof n != "string") throw new Error("Connector ID is required and must be a string");
      return (await e.get(`/apps/${t}/app-user-auth/connectors/${n}/token`)).access_token
    }
  }
}

function pP(e, t) {
  return {
    async connectAppUser(n) {
      if (!n || typeof n != "string") throw new Error("Connector ID is required and must be a string");
      return (await e.post(`/apps/${t}/app-user-auth/connectors/${n}/initiate`)).redirect_url
    },
    async disconnectAppUser(n) {
      if (!n || typeof n != "string") throw new Error("Connector ID is required and must be a string");
      await e.delete(`/apps/${t}/app-user-auth/connectors/${n}`)
    }
  }
}

function pa(e = {}) {
  const {
    storageKey: t = "base44_access_token",
    paramName: n = "access_token",
    saveToStorage: s = !0,
    removeFromUrl: i = !0
  } = e;
  let c = null;
  if (typeof window < "u" && window.location) try {
    const u = new URLSearchParams(window.location.search);
    if (c = u.get(n), c) {
      if (s && mP(c, {
          storageKey: t
        }), i) {
        u.delete(n);
        const f = `${window.location.pathname}${u.toString()?`?${u.toString()}`:""}${window.location.hash}`;
        window.history.replaceState({}, document.title, f)
      }
      return c
    }
  } catch (u) {
    console.error("Error retrieving token from URL:", u)
  }
  if (typeof window < "u" && window.localStorage) try {
    return c = window.localStorage.getItem(t), c
  } catch (u) {
    console.error("Error retrieving token from local storage:", u)
  }
  return null
}

function mP(e, t) {
  const {
    storageKey: n = "base44_access_token"
  } = t;
  if (typeof window > "u" || !window.localStorage || !e) return !1;
  try {
    return window.localStorage.setItem(n, e), window.localStorage.setItem("token", e), !0
  } catch (s) {
    return console.error("Error saving token to local storage:", s), !1
  }
}

function bv(e, t, n) {
  const s = (c, u) => c ? `${String(c).replace(/\/$/,"")}${u}` : u,
    i = c => {
      const u = new Headers;
      if (n != null && n.getAuthHeaders) {
        const f = n.getAuthHeaders();
        Object.entries(f).forEach(([h, m]) => {
          m != null && u.set(h, String(m))
        })
      }
      return c && new Headers(c).forEach((f, h) => {
        u.set(h, f)
      }), u
    };
  return {
    async invoke(c, u) {
      if (typeof u == "string") throw new Error(`Function ${c} must receive an object with named parameters, received: ${u}`);
      let f, h;
      return u instanceof FormData || u && Object.values(u).some(m => m instanceof File) ? (f = new FormData, Object.keys(u).forEach(m => {
        u[m] instanceof File ? f.append(m, u[m], u[m].name) : typeof u[m] == "object" && u[m] !== null ? f.append(m, JSON.stringify(u[m])) : f.append(m, u[m])
      }), h = "multipart/form-data") : (f = u, h = "application/json"), e.post(`/apps/${t}/functions/${c}`, f || u, {
        headers: {
          "Content-Type": h
        }
      })
    },
    async fetch(c, u = {}) {
      const h = `/functions${c.startsWith("/")?c:`/${c}`}`,
        m = i(u.headers),
        g = {
          ...u,
          headers: m
        };
      return await fetch(s(n == null ? void 0 : n.baseURL, h), g)
    }
  }
}

function Sv({
  axios: e,
  getSocket: t,
  appId: n,
  serverUrl: s,
  token: i
}) {
  const c = `/apps/${n}/agents`,
    u = {},
    f = () => e.get(`${c}/conversations`),
    h = b => e.get(`${c}/conversations/${b}`);
  return {
    getConversations: f,
    getConversation: h,
    listConversations: b => e.get(`${c}/conversations`, {
      params: b
    }),
    createConversation: b => e.post(`${c}/conversations`, b),
    addMessage: async (b, w) => e.post(`${c}/conversations/v2/${b.id}/messages`, w),
    subscribeToConversation: (b, w) => {
      const k = `/agent-conversations/${b}`,
        P = t(),
        E = h(b).then(j => (u[b] = j, j));
      return P.subscribeToRoom(k, {
        connect: () => {},
        update_model: async ({
          data: j
        }) => {
          const I = JSON.parse(j);
          if (I._message) {
            await E;
            const D = I._message,
              A = u[b];
            if (A) {
              const F = A.messages || [],
                Q = F.findIndex(X => X.id === D.id),
                te = Q !== -1 ? F.map((X, ae) => ae === Q ? D : X) : [...F, D];
              u[b] = {
                ...A,
                messages: te
              }, w == null || w(u[b])
            }
          }
        }
      })
    },
    getWhatsAppConnectURL: b => {
      const w = `${s}/api/apps/${n}/agents/${encodeURIComponent(b)}/whatsapp`,
        k = i ?? pa();
      return k ? `${w}?token=${k}` : w
    },
    getTelegramConnectURL: b => {
      const w = `${s}/api/apps/${n}/agents/${encodeURIComponent(b)}/telegram`,
        k = i ?? pa();
      return k ? `${w}?token=${k}` : w
    }
  }
}

function _v(e, t) {
  const n = `/app-logs/${t}`;
  return {
    async logUserInApp(s) {
      await e.post(`${n}/log-user-in-app/${s}`)
    },
    async fetchLogs(s = {}) {
      return await e.get(n, {
        params: s
      })
    },
    async getStats(s = {}) {
      return await e.get(`${n}/stats`, {
        params: s
      })
    }
  }
}

function gP(e, t) {
  return {
    async inviteUser(n, s) {
      if (s !== "user" && s !== "admin") throw new Error(`Invalid role: "${s}". Role must be either "user" or "admin".`);
      return await e.post(`/apps/${t}/runtime/users/invite-user`, {
        user_email: n,
        role: s
      })
    }
  }
}
const Kn = Object.create(null);
Kn.open = "0";
Kn.close = "1";
Kn.ping = "2";
Kn.pong = "3";
Kn.message = "4";
Kn.upgrade = "5";
Kn.noop = "6";
const fc = Object.create(null);
Object.keys(Kn).forEach(e => {
  fc[Kn[e]] = e
});
const ih = {
    type: "error",
    data: "parser error"
  },
  dw = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]",
  fw = typeof ArrayBuffer == "function",
  hw = e => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer,
  Gh = ({
    type: e,
    data: t
  }, n, s) => dw && t instanceof Blob ? n ? s(t) : Nv(t, s) : fw && (t instanceof ArrayBuffer || hw(t)) ? n ? s(t) : Nv(new Blob([t]), s) : s(Kn[e] + (t || "")),
  Nv = (e, t) => {
    const n = new FileReader;
    return n.onload = function() {
      const s = n.result.split(",")[1];
      t("b" + (s || ""))
    }, n.readAsDataURL(e)
  };

function Cv(e) {
  return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength)
}
let wf;

function yP(e, t) {
  if (dw && e.data instanceof Blob) return e.data.arrayBuffer().then(Cv).then(t);
  if (fw && (e.data instanceof ArrayBuffer || hw(e.data))) return t(Cv(e.data));
  Gh(e, !1, n => {
    wf || (wf = new TextEncoder), t(wf.encode(n))
  })
}
const kv = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  sa = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let e = 0; e < kv.length; e++) sa[kv.charCodeAt(e)] = e;
const vP = e => {
    let t = e.length * .75,
      n = e.length,
      s, i = 0,
      c, u, f, h;
    e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
    const m = new ArrayBuffer(t),
      g = new Uint8Array(m);
    for (s = 0; s < n; s += 4) c = sa[e.charCodeAt(s)], u = sa[e.charCodeAt(s + 1)], f = sa[e.charCodeAt(s + 2)], h = sa[e.charCodeAt(s + 3)], g[i++] = c << 2 | u >> 4, g[i++] = (u & 15) << 4 | f >> 2, g[i++] = (f & 3) << 6 | h & 63;
    return m
  },
  xP = typeof ArrayBuffer == "function",
  Xh = (e, t) => {
    if (typeof e != "string") return {
      type: "message",
      data: pw(e, t)
    };
    const n = e.charAt(0);
    return n === "b" ? {
      type: "message",
      data: wP(e.substring(1), t)
    } : fc[n] ? e.length > 1 ? {
      type: fc[n],
      data: e.substring(1)
    } : {
      type: fc[n]
    } : ih
  },
  wP = (e, t) => {
    if (xP) {
      const n = vP(e);
      return pw(n, t)
    } else return {
      base64: !0,
      data: e
    }
  },
  pw = (e, t) => {
    switch (t) {
      case "blob":
        return e instanceof Blob ? e : new Blob([e]);
      case "arraybuffer":
      default:
        return e instanceof ArrayBuffer ? e : e.buffer
    }
  },
  mw = "",
  bP = (e, t) => {
    const n = e.length,
      s = new Array(n);
    let i = 0;
    e.forEach((c, u) => {
      Gh(c, !1, f => {
        s[u] = f, ++i === n && t(s.join(mw))
      })
    })
  },
  SP = (e, t) => {
    const n = e.split(mw),
      s = [];
    for (let i = 0; i < n.length; i++) {
      const c = Xh(n[i], t);
      if (s.push(c), c.type === "error") break
    }
    return s
  };

function _P() {
  return new TransformStream({
    transform(e, t) {
      yP(e, n => {
        const s = n.length;
        let i;
        if (s < 126) i = new Uint8Array(1), new DataView(i.buffer).setUint8(0, s);
        else if (s < 65536) {
          i = new Uint8Array(3);
          const c = new DataView(i.buffer);
          c.setUint8(0, 126), c.setUint16(1, s)
        } else {
          i = new Uint8Array(9);
          const c = new DataView(i.buffer);
          c.setUint8(0, 127), c.setBigUint64(1, BigInt(s))
        }
        e.data && typeof e.data != "string" && (i[0] |= 128), t.enqueue(i), t.enqueue(n)
      })
    }
  })
}
let bf;

function Gl(e) {
  return e.reduce((t, n) => t + n.length, 0)
}

function Xl(e, t) {
  if (e[0].length === t) return e.shift();
  const n = new Uint8Array(t);
  let s = 0;
  for (let i = 0; i < t; i++) n[i] = e[0][s++], s === e[0].length && (e.shift(), s = 0);
  return e.length && s < e[0].length && (e[0] = e[0].slice(s)), n
}

function NP(e, t) {
  bf || (bf = new TextDecoder);
  const n = [];
  let s = 0,
    i = -1,
    c = !1;
  return new TransformStream({
    transform(u, f) {
      for (n.push(u);;) {
        if (s === 0) {
          if (Gl(n) < 1) break;
          const h = Xl(n, 1);
          c = (h[0] & 128) === 128, i = h[0] & 127, i < 126 ? s = 3 : i === 126 ? s = 1 : s = 2
        } else if (s === 1) {
          if (Gl(n) < 2) break;
          const h = Xl(n, 2);
          i = new DataView(h.buffer, h.byteOffset, h.length).getUint16(0), s = 3
        } else if (s === 2) {
          if (Gl(n) < 8) break;
          const h = Xl(n, 8),
            m = new DataView(h.buffer, h.byteOffset, h.length),
            g = m.getUint32(0);
          if (g > Math.pow(2, 21) - 1) {
            f.enqueue(ih);
            break
          }
          i = g * Math.pow(2, 32) + m.getUint32(4), s = 3
        } else {
          if (Gl(n) < i) break;
          const h = Xl(n, i);
          f.enqueue(Xh(c ? h : bf.decode(h), t)), s = 0
        }
        if (i === 0 || i > e) {
          f.enqueue(ih);
          break
        }
      }
    }
  })
}
const gw = 4;

function ht(e) {
  if (e) return CP(e)
}

function CP(e) {
  for (var t in ht.prototype) e[t] = ht.prototype[t];
  return e
}
ht.prototype.on = ht.prototype.addEventListener = function(e, t) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e] = this._callbacks["$" + e] || []).push(t), this
};
ht.prototype.once = function(e, t) {
  function n() {
    this.off(e, n), t.apply(this, arguments)
  }
  return n.fn = t, this.on(e, n), this
};
ht.prototype.off = ht.prototype.removeListener = ht.prototype.removeAllListeners = ht.prototype.removeEventListener = function(e, t) {
  if (this._callbacks = this._callbacks || {}, arguments.length == 0) return this._callbacks = {}, this;
  var n = this._callbacks["$" + e];
  if (!n) return this;
  if (arguments.length == 1) return delete this._callbacks["$" + e], this;
  for (var s, i = 0; i < n.length; i++)
    if (s = n[i], s === t || s.fn === t) {
      n.splice(i, 1);
      break
    } return n.length === 0 && delete this._callbacks["$" + e], this
};
ht.prototype.emit = function(e) {
  this._callbacks = this._callbacks || {};
  for (var t = new Array(arguments.length - 1), n = this._callbacks["$" + e], s = 1; s < arguments.length; s++) t[s - 1] = arguments[s];
  if (n) {
    n = n.slice(0);
    for (var s = 0, i = n.length; s < i; ++s) n[s].apply(this, t)
  }
  return this
};
ht.prototype.emitReserved = ht.prototype.emit;
ht.prototype.listeners = function(e) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + e] || []
};
ht.prototype.hasListeners = function(e) {
  return !!this.listeners(e).length
};
const Hc = typeof Promise == "function" && typeof Promise.resolve == "function" ? t => Promise.resolve().then(t) : (t, n) => n(t, 0),
  yn = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(),
  kP = "arraybuffer";

function yw(e, ...t) {
  return t.reduce((n, s) => (e.hasOwnProperty(s) && (n[s] = e[s]), n), {})
}
const jP = yn.setTimeout,
  EP = yn.clearTimeout;

function Kc(e, t) {
  t.useNativeTimers ? (e.setTimeoutFn = jP.bind(yn), e.clearTimeoutFn = EP.bind(yn)) : (e.setTimeoutFn = yn.setTimeout.bind(yn), e.clearTimeoutFn = yn.clearTimeout.bind(yn))
}
const PP = 1.33;

function RP(e) {
  return typeof e == "string" ? TP(e) : Math.ceil((e.byteLength || e.size) * PP)
}

function TP(e) {
  let t = 0,
    n = 0;
  for (let s = 0, i = e.length; s < i; s++) t = e.charCodeAt(s), t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (s++, n += 4);
  return n
}

function vw() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5)
}

function OP(e) {
  let t = "";
  for (let n in e) e.hasOwnProperty(n) && (t.length && (t += "&"), t += encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return t
}

function AP(e) {
  let t = {},
    n = e.split("&");
  for (let s = 0, i = n.length; s < i; s++) {
    let c = n[s].split("=");
    t[decodeURIComponent(c[0])] = decodeURIComponent(c[1])
  }
  return t
}
class MP extends Error {
  constructor(t, n, s) {
    super(t), this.description = n, this.context = s, this.type = "TransportError"
  }
}
class Jh extends ht {
  constructor(t) {
    super(), this.writable = !1, Kc(this, t), this.opts = t, this.query = t.query, this.socket = t.socket, this.supportsBinary = !t.forceBase64
  }
  onError(t, n, s) {
    return super.emitReserved("error", new MP(t, n, s)), this
  }
  open() {
    return this.readyState = "opening", this.doOpen(), this
  }
  close() {
    return (this.readyState === "opening" || this.readyState === "open") && (this.doClose(), this.onClose()), this
  }
  send(t) {
    this.readyState === "open" && this.write(t)
  }
  onOpen() {
    this.readyState = "open", this.writable = !0, super.emitReserved("open")
  }
  onData(t) {
    const n = Xh(t, this.socket.binaryType);
    this.onPacket(n)
  }
  onPacket(t) {
    super.emitReserved("packet", t)
  }
  onClose(t) {
    this.readyState = "closed", super.emitReserved("close", t)
  }
  pause(t) {}
  createUri(t, n = {}) {
    return t + "://" + this._hostname() + this._port() + this.opts.path + this._query(n)
  }
  _hostname() {
    const t = this.opts.hostname;
    return t.indexOf(":") === -1 ? t : "[" + t + "]"
  }
  _port() {
    return this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80) ? ":" + this.opts.port : ""
  }
  _query(t) {
    const n = OP(t);
    return n.length ? "?" + n : ""
  }
}
class LP extends Jh {
  constructor() {
    super(...arguments), this._polling = !1
  }
  get name() {
    return "polling"
  }
  doOpen() {
    this._poll()
  }
  pause(t) {
    this.readyState = "pausing";
    const n = () => {
      this.readyState = "paused", t()
    };
    if (this._polling || !this.writable) {
      let s = 0;
      this._polling && (s++, this.once("pollComplete", function() {
        --s || n()
      })), this.writable || (s++, this.once("drain", function() {
        --s || n()
      }))
    } else n()
  }
  _poll() {
    this._polling = !0, this.doPoll(), this.emitReserved("poll")
  }
  onData(t) {
    const n = s => {
      if (this.readyState === "opening" && s.type === "open" && this.onOpen(), s.type === "close") return this.onClose({
        description: "transport closed by the server"
      }), !1;
      this.onPacket(s)
    };
    SP(t, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll())
  }
  doClose() {
    const t = () => {
      this.write([{
        type: "close"
      }])
    };
    this.readyState === "open" ? t() : this.once("open", t)
  }
  write(t) {
    this.writable = !1, bP(t, n => {
      this.doWrite(n, () => {
        this.writable = !0, this.emitReserved("drain")
      })
    })
  }
  uri() {
    const t = this.opts.secure ? "https" : "http",
      n = this.query || {};
    return this.opts.timestampRequests !== !1 && (n[this.opts.timestampParam] = vw()), !this.supportsBinary && !n.sid && (n.b64 = 1), this.createUri(t, n)
  }
}
let xw = !1;
try {
  xw = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest
} catch {}
const IP = xw;

function DP() {}
class FP extends LP {
  constructor(t) {
    if (super(t), typeof location < "u") {
      const n = location.protocol === "https:";
      let s = location.port;
      s || (s = n ? "443" : "80"), this.xd = typeof location < "u" && t.hostname !== location.hostname || s !== t.port
    }
  }
  doWrite(t, n) {
    const s = this.request({
      method: "POST",
      data: t
    });
    s.on("success", n), s.on("error", (i, c) => {
      this.onError("xhr post error", i, c)
    })
  }
  doPoll() {
    const t = this.request();
    t.on("data", this.onData.bind(this)), t.on("error", (n, s) => {
      this.onError("xhr poll error", n, s)
    }), this.pollXhr = t
  }
}
class Wn extends ht {
  constructor(t, n, s) {
    super(), this.createRequest = t, Kc(this, s), this._opts = s, this._method = s.method || "GET", this._uri = n, this._data = s.data !== void 0 ? s.data : null, this._create()
  }
  _create() {
    var t;
    const n = yw(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    n.xdomain = !!this._opts.xd;
    const s = this._xhr = this.createRequest(n);
    try {
      s.open(this._method, this._uri, !0);
      try {
        if (this._opts.extraHeaders) {
          s.setDisableHeaderCheck && s.setDisableHeaderCheck(!0);
          for (let i in this._opts.extraHeaders) this._opts.extraHeaders.hasOwnProperty(i) && s.setRequestHeader(i, this._opts.extraHeaders[i])
        }
      } catch {}
      if (this._method === "POST") try {
        s.setRequestHeader("Content-type", "text/plain;charset=UTF-8")
      } catch {}
      try {
        s.setRequestHeader("Accept", "*/*")
      } catch {}(t = this._opts.cookieJar) === null || t === void 0 || t.addCookies(s), "withCredentials" in s && (s.withCredentials = this._opts.withCredentials), this._opts.requestTimeout && (s.timeout = this._opts.requestTimeout), s.onreadystatechange = () => {
        var i;
        s.readyState === 3 && ((i = this._opts.cookieJar) === null || i === void 0 || i.parseCookies(s.getResponseHeader("set-cookie"))), s.readyState === 4 && (s.status === 200 || s.status === 1223 ? this._onLoad() : this.setTimeoutFn(() => {
          this._onError(typeof s.status == "number" ? s.status : 0)
        }, 0))
      }, s.send(this._data)
    } catch (i) {
      this.setTimeoutFn(() => {
        this._onError(i)
      }, 0);
      return
    }
    typeof document < "u" && (this._index = Wn.requestsCount++, Wn.requests[this._index] = this)
  }
  _onError(t) {
    this.emitReserved("error", t, this._xhr), this._cleanup(!0)
  }
  _cleanup(t) {
    if (!(typeof this._xhr > "u" || this._xhr === null)) {
      if (this._xhr.onreadystatechange = DP, t) try {
        this._xhr.abort()
      } catch {}
      typeof document < "u" && delete Wn.requests[this._index], this._xhr = null
    }
  }
  _onLoad() {
    const t = this._xhr.responseText;
    t !== null && (this.emitReserved("data", t), this.emitReserved("success"), this._cleanup())
  }
  abort() {
    this._cleanup()
  }
}
Wn.requestsCount = 0;
Wn.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function") attachEvent("onunload", jv);
  else if (typeof addEventListener == "function") {
    const e = "onpagehide" in yn ? "pagehide" : "unload";
    addEventListener(e, jv, !1)
  }
}

function jv() {
  for (let e in Wn.requests) Wn.requests.hasOwnProperty(e) && Wn.requests[e].abort()
}
const BP = (function() {
  const e = ww({
    xdomain: !1
  });
  return e && e.responseType !== null
})();
class $P extends FP {
  constructor(t) {
    super(t);
    const n = t && t.forceBase64;
    this.supportsBinary = BP && !n
  }
  request(t = {}) {
    return Object.assign(t, {
      xd: this.xd
    }, this.opts), new Wn(ww, this.uri(), t)
  }
}

function ww(e) {
  const t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!t || IP)) return new XMLHttpRequest
  } catch {}
  if (!t) try {
    return new yn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")
  } catch {}
}
const bw = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class UP extends Jh {
  get name() {
    return "websocket"
  }
  doOpen() {
    const t = this.uri(),
      n = this.opts.protocols,
      s = bw ? {} : yw(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    this.opts.extraHeaders && (s.headers = this.opts.extraHeaders);
    try {
      this.ws = this.createSocket(t, n, s)
    } catch (i) {
      return this.emitReserved("error", i)
    }
    this.ws.binaryType = this.socket.binaryType, this.addEventListeners()
  }
  addEventListeners() {
    this.ws.onopen = () => {
      this.opts.autoUnref && this.ws._socket.unref(), this.onOpen()
    }, this.ws.onclose = t => this.onClose({
      description: "websocket connection closed",
      context: t
    }), this.ws.onmessage = t => this.onData(t.data), this.ws.onerror = t => this.onError("websocket error", t)
  }
  write(t) {
    this.writable = !1;
    for (let n = 0; n < t.length; n++) {
      const s = t[n],
        i = n === t.length - 1;
      Gh(s, this.supportsBinary, c => {
        try {
          this.doWrite(s, c)
        } catch {}
        i && Hc(() => {
          this.writable = !0, this.emitReserved("drain")
        }, this.setTimeoutFn)
      })
    }
  }
  doClose() {
    typeof this.ws < "u" && (this.ws.onerror = () => {}, this.ws.close(), this.ws = null)
  }
  uri() {
    const t = this.opts.secure ? "wss" : "ws",
      n = this.query || {};
    return this.opts.timestampRequests && (n[this.opts.timestampParam] = vw()), this.supportsBinary || (n.b64 = 1), this.createUri(t, n)
  }
}
const Sf = yn.WebSocket || yn.MozWebSocket;
class zP extends UP {
  createSocket(t, n, s) {
    return bw ? new Sf(t, n, s) : n ? new Sf(t, n) : new Sf(t)
  }
  doWrite(t, n) {
    this.ws.send(n)
  }
}
class qP extends Jh {
  get name() {
    return "webtransport"
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name])
    } catch (t) {
      return this.emitReserved("error", t)
    }
    this._transport.closed.then(() => {
      this.onClose()
    }).catch(t => {
      this.onError("webtransport error", t)
    }), this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then(t => {
        const n = NP(Number.MAX_SAFE_INTEGER, this.socket.binaryType),
          s = t.readable.pipeThrough(n).getReader(),
          i = _P();
        i.readable.pipeTo(t.writable), this._writer = i.writable.getWriter();
        const c = () => {
          s.read().then(({
            done: f,
            value: h
          }) => {
            f || (this.onPacket(h), c())
          }).catch(f => {})
        };
        c();
        const u = {
          type: "open"
        };
        this.query.sid && (u.data = `{"sid":"${this.query.sid}"}`), this._writer.write(u).then(() => this.onOpen())
      })
    })
  }
  write(t) {
    this.writable = !1;
    for (let n = 0; n < t.length; n++) {
      const s = t[n],
        i = n === t.length - 1;
      this._writer.write(s).then(() => {
        i && Hc(() => {
          this.writable = !0, this.emitReserved("drain")
        }, this.setTimeoutFn)
      })
    }
  }
  doClose() {
    var t;
    (t = this._transport) === null || t === void 0 || t.close()
  }
}
const VP = {
    websocket: zP,
    webtransport: qP,
    polling: $P
  },
  WP = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,
  HP = ["source", "protocol", "authority", "userInfo", "user", "password", "host", "port", "relative", "path", "directory", "file", "query", "anchor"];

function ah(e) {
  if (e.length > 8e3) throw "URI too long";
  const t = e,
    n = e.indexOf("["),
    s = e.indexOf("]");
  n != -1 && s != -1 && (e = e.substring(0, n) + e.substring(n, s).replace(/:/g, ";") + e.substring(s, e.length));
  let i = WP.exec(e || ""),
    c = {},
    u = 14;
  for (; u--;) c[HP[u]] = i[u] || "";
  return n != -1 && s != -1 && (c.source = t, c.host = c.host.substring(1, c.host.length - 1).replace(/;/g, ":"), c.authority = c.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), c.ipv6uri = !0), c.pathNames = KP(c, c.path), c.queryKey = QP(c, c.query), c
}

function KP(e, t) {
  const n = /\/{2,9}/g,
    s = t.replace(n, "/").split("/");
  return (t.slice(0, 1) == "/" || t.length === 0) && s.splice(0, 1), t.slice(-1) == "/" && s.splice(s.length - 1, 1), s
}

function QP(e, t) {
  const n = {};
  return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(s, i, c) {
    i && (n[i] = c)
  }), n
}
const lh = typeof addEventListener == "function" && typeof removeEventListener == "function",
  hc = [];
lh && addEventListener("offline", () => {
  hc.forEach(e => e())
}, !1);
class ts extends ht {
  constructor(t, n) {
    if (super(), this.binaryType = kP, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, t && typeof t == "object" && (n = t, t = null), t) {
      const s = ah(t);
      n.hostname = s.host, n.secure = s.protocol === "https" || s.protocol === "wss", n.port = s.port, s.query && (n.query = s.query)
    } else n.host && (n.hostname = ah(n.host).host);
    Kc(this, n), this.secure = n.secure != null ? n.secure : typeof location < "u" && location.protocol === "https:", n.hostname && !n.port && (n.port = this.secure ? "443" : "80"), this.hostname = n.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = n.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), this.transports = [], this._transportsByName = {}, n.transports.forEach(s => {
      const i = s.prototype.name;
      this.transports.push(i), this._transportsByName[i] = s
    }), this.opts = Object.assign({
      path: "/engine.io",
      agent: !1,
      withCredentials: !1,
      upgrade: !0,
      timestampParam: "t",
      rememberUpgrade: !1,
      addTrailingSlash: !0,
      rejectUnauthorized: !0,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: !1
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = AP(this.opts.query)), lh && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close())
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      })
    }, hc.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open()
  }
  createTransport(t) {
    const n = Object.assign({}, this.opts.query);
    n.EIO = gw, n.transport = t, this.id && (n.sid = this.id);
    const s = Object.assign({}, this.opts, {
      query: n,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[t]);
    return new this._transportsByName[t](s)
  }
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available")
      }, 0);
      return
    }
    const t = this.opts.rememberUpgrade && ts.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const n = this.createTransport(t);
    n.open(), this.setTransport(n)
  }
  setTransport(t) {
    this.transport && this.transport.removeAllListeners(), this.transport = t, t.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", n => this._onClose("transport close", n))
  }
  onOpen() {
    this.readyState = "open", ts.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush()
  }
  _onPacket(t) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") switch (this.emitReserved("packet", t), this.emitReserved("heartbeat"), t.type) {
      case "open":
        this.onHandshake(JSON.parse(t.data));
        break;
      case "ping":
        this._sendPacket("pong"), this.emitReserved("ping"), this.emitReserved("pong"), this._resetPingTimeout();
        break;
      case "error":
        const n = new Error("server error");
        n.code = t.data, this._onError(n);
        break;
      case "message":
        this.emitReserved("data", t.data), this.emitReserved("message", t.data);
        break
    }
  }
  onHandshake(t) {
    this.emitReserved("handshake", t), this.id = t.sid, this.transport.query.sid = t.sid, this._pingInterval = t.pingInterval, this._pingTimeout = t.pingTimeout, this._maxPayload = t.maxPayload, this.onOpen(), this.readyState !== "closed" && this._resetPingTimeout()
  }
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const t = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + t, this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout")
    }, t), this.opts.autoUnref && this._pingTimeoutTimer.unref()
  }
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen), this._prevBufferLen = 0, this.writeBuffer.length === 0 ? this.emitReserved("drain") : this.flush()
  }
  flush() {
    if (this.readyState !== "closed" && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      const t = this._getWritablePackets();
      this.transport.send(t), this._prevBufferLen = t.length, this.emitReserved("flush")
    }
  }
  _getWritablePackets() {
    if (!(this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1)) return this.writeBuffer;
    let n = 1;
    for (let s = 0; s < this.writeBuffer.length; s++) {
      const i = this.writeBuffer[s].data;
      if (i && (n += RP(i)), s > 0 && n > this._maxPayload) return this.writeBuffer.slice(0, s);
      n += 2
    }
    return this.writeBuffer
  }
  _hasPingExpired() {
    if (!this._pingTimeoutTime) return !0;
    const t = Date.now() > this._pingTimeoutTime;
    return t && (this._pingTimeoutTime = 0, Hc(() => {
      this._onClose("ping timeout")
    }, this.setTimeoutFn)), t
  }
  write(t, n, s) {
    return this._sendPacket("message", t, n, s), this
  }
  send(t, n, s) {
    return this._sendPacket("message", t, n, s), this
  }
  _sendPacket(t, n, s, i) {
    if (typeof n == "function" && (i = n, n = void 0), typeof s == "function" && (i = s, s = null), this.readyState === "closing" || this.readyState === "closed") return;
    s = s || {}, s.compress = s.compress !== !1;
    const c = {
      type: t,
      data: n,
      options: s
    };
    this.emitReserved("packetCreate", c), this.writeBuffer.push(c), i && this.once("flush", i), this.flush()
  }
  close() {
    const t = () => {
        this._onClose("forced close"), this.transport.close()
      },
      n = () => {
        this.off("upgrade", n), this.off("upgradeError", n), t()
      },
      s = () => {
        this.once("upgrade", n), this.once("upgradeError", n)
      };
    return (this.readyState === "opening" || this.readyState === "open") && (this.readyState = "closing", this.writeBuffer.length ? this.once("drain", () => {
      this.upgrading ? s() : t()
    }) : this.upgrading ? s() : t()), this
  }
  _onError(t) {
    if (ts.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening") return this.transports.shift(), this._open();
    this.emitReserved("error", t), this._onClose("transport error", t)
  }
  _onClose(t, n) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), lh && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const s = hc.indexOf(this._offlineEventListener);
        s !== -1 && hc.splice(s, 1)
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", t, n), this.writeBuffer = [], this._prevBufferLen = 0
    }
  }
}
ts.protocol = gw;
class YP extends ts {
  constructor() {
    super(...arguments), this._upgrades = []
  }
  onOpen() {
    if (super.onOpen(), this.readyState === "open" && this.opts.upgrade)
      for (let t = 0; t < this._upgrades.length; t++) this._probe(this._upgrades[t])
  }
  _probe(t) {
    let n = this.createTransport(t),
      s = !1;
    ts.priorWebsocketSuccess = !1;
    const i = () => {
      s || (n.send([{
        type: "ping",
        data: "probe"
      }]), n.once("packet", v => {
        if (!s)
          if (v.type === "pong" && v.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", n), !n) return;
            ts.priorWebsocketSuccess = n.name === "websocket", this.transport.pause(() => {
              s || this.readyState !== "closed" && (g(), this.setTransport(n), n.send([{
                type: "upgrade"
              }]), this.emitReserved("upgrade", n), n = null, this.upgrading = !1, this.flush())
            })
          } else {
            const S = new Error("probe error");
            S.transport = n.name, this.emitReserved("upgradeError", S)
          }
      }))
    };

    function c() {
      s || (s = !0, g(), n.close(), n = null)
    }
    const u = v => {
      const S = new Error("probe error: " + v);
      S.transport = n.name, c(), this.emitReserved("upgradeError", S)
    };

    function f() {
      u("transport closed")
    }

    function h() {
      u("socket closed")
    }

    function m(v) {
      n && v.name !== n.name && c()
    }
    const g = () => {
      n.removeListener("open", i), n.removeListener("error", u), n.removeListener("close", f), this.off("close", h), this.off("upgrading", m)
    };
    n.once("open", i), n.once("error", u), n.once("close", f), this.once("close", h), this.once("upgrading", m), this._upgrades.indexOf("webtransport") !== -1 && t !== "webtransport" ? this.setTimeoutFn(() => {
      s || n.open()
    }, 200) : n.open()
  }
  onHandshake(t) {
    this._upgrades = this._filterUpgrades(t.upgrades), super.onHandshake(t)
  }
  _filterUpgrades(t) {
    const n = [];
    for (let s = 0; s < t.length; s++) ~this.transports.indexOf(t[s]) && n.push(t[s]);
    return n
  }
}
let GP = class extends YP {
  constructor(t, n = {}) {
    const s = typeof t == "object" ? t : n;
    (!s.transports || s.transports && typeof s.transports[0] == "string") && (s.transports = (s.transports || ["polling", "websocket", "webtransport"]).map(i => VP[i]).filter(i => !!i)), super(t, s)
  }
};

function XP(e, t = "", n) {
  let s = e;
  n = n || typeof location < "u" && location, e == null && (e = n.protocol + "//" + n.host), typeof e == "string" && (e.charAt(0) === "/" && (e.charAt(1) === "/" ? e = n.protocol + e : e = n.host + e), /^(https?|wss?):\/\//.test(e) || (typeof n < "u" ? e = n.protocol + "//" + e : e = "https://" + e), s = ah(e)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const c = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + c + ":" + s.port + t, s.href = s.protocol + "://" + c + (n && n.port === s.port ? "" : ":" + s.port), s
}
const JP = typeof ArrayBuffer == "function",
  ZP = e => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer,
  Sw = Object.prototype.toString,
  eR = typeof Blob == "function" || typeof Blob < "u" && Sw.call(Blob) === "[object BlobConstructor]",
  tR = typeof File == "function" || typeof File < "u" && Sw.call(File) === "[object FileConstructor]";

function Zh(e) {
  return JP && (e instanceof ArrayBuffer || ZP(e)) || eR && e instanceof Blob || tR && e instanceof File
}

function pc(e, t) {
  if (!e || typeof e != "object") return !1;
  if (Array.isArray(e)) {
    for (let n = 0, s = e.length; n < s; n++)
      if (pc(e[n])) return !0;
    return !1
  }
  if (Zh(e)) return !0;
  if (e.toJSON && typeof e.toJSON == "function" && arguments.length === 1) return pc(e.toJSON(), !0);
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && pc(e[n])) return !0;
  return !1
}

function nR(e) {
  const t = [],
    n = e.data,
    s = e;
  return s.data = ch(n, t), s.attachments = t.length, {
    packet: s,
    buffers: t
  }
}

function ch(e, t) {
  if (!e) return e;
  if (Zh(e)) {
    const n = {
      _placeholder: !0,
      num: t.length
    };
    return t.push(e), n
  } else if (Array.isArray(e)) {
    const n = new Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = ch(e[s], t);
    return n
  } else if (typeof e == "object" && !(e instanceof Date)) {
    const n = {};
    for (const s in e) Object.prototype.hasOwnProperty.call(e, s) && (n[s] = ch(e[s], t));
    return n
  }
  return e
}

function rR(e, t) {
  return e.data = uh(e.data, t), delete e.attachments, e
}

function uh(e, t) {
  if (!e) return e;
  if (e && e._placeholder === !0) {
    if (typeof e.num == "number" && e.num >= 0 && e.num < t.length) return t[e.num];
    throw new Error("illegal attachments")
  } else if (Array.isArray(e))
    for (let n = 0; n < e.length; n++) e[n] = uh(e[n], t);
  else if (typeof e == "object")
    for (const n in e) Object.prototype.hasOwnProperty.call(e, n) && (e[n] = uh(e[n], t));
  return e
}
const sR = ["connect", "connect_error", "disconnect", "disconnecting", "newListener", "removeListener"];
var Be;
(function(e) {
  e[e.CONNECT = 0] = "CONNECT", e[e.DISCONNECT = 1] = "DISCONNECT", e[e.EVENT = 2] = "EVENT", e[e.ACK = 3] = "ACK", e[e.CONNECT_ERROR = 4] = "CONNECT_ERROR", e[e.BINARY_EVENT = 5] = "BINARY_EVENT", e[e.BINARY_ACK = 6] = "BINARY_ACK"
})(Be || (Be = {}));
class oR {
  constructor(t) {
    this.replacer = t
  }
  encode(t) {
    return (t.type === Be.EVENT || t.type === Be.ACK) && pc(t) ? this.encodeAsBinary({
      type: t.type === Be.EVENT ? Be.BINARY_EVENT : Be.BINARY_ACK,
      nsp: t.nsp,
      data: t.data,
      id: t.id
    }) : [this.encodeAsString(t)]
  }
  encodeAsString(t) {
    let n = "" + t.type;
    return (t.type === Be.BINARY_EVENT || t.type === Be.BINARY_ACK) && (n += t.attachments + "-"), t.nsp && t.nsp !== "/" && (n += t.nsp + ","), t.id != null && (n += t.id), t.data != null && (n += JSON.stringify(t.data, this.replacer)), n
  }
  encodeAsBinary(t) {
    const n = nR(t),
      s = this.encodeAsString(n.packet),
      i = n.buffers;
    return i.unshift(s), i
  }
}
class ep extends ht {
  constructor(t) {
    super(), this.reviver = t
  }
  add(t) {
    let n;
    if (typeof t == "string") {
      if (this.reconstructor) throw new Error("got plaintext data when reconstructing a packet");
      n = this.decodeString(t);
      const s = n.type === Be.BINARY_EVENT;
      s || n.type === Be.BINARY_ACK ? (n.type = s ? Be.EVENT : Be.ACK, this.reconstructor = new iR(n), n.attachments === 0 && super.emitReserved("decoded", n)) : super.emitReserved("decoded", n)
    } else if (Zh(t) || t.base64)
      if (this.reconstructor) n = this.reconstructor.takeBinaryData(t), n && (this.reconstructor = null, super.emitReserved("decoded", n));
      else throw new Error("got binary data when not reconstructing a packet");
    else throw new Error("Unknown type: " + t)
  }
  decodeString(t) {
    let n = 0;
    const s = {
      type: Number(t.charAt(0))
    };
    if (Be[s.type] === void 0) throw new Error("unknown packet type " + s.type);
    if (s.type === Be.BINARY_EVENT || s.type === Be.BINARY_ACK) {
      const c = n + 1;
      for (; t.charAt(++n) !== "-" && n != t.length;);
      const u = t.substring(c, n);
      if (u != Number(u) || t.charAt(n) !== "-") throw new Error("Illegal attachments");
      s.attachments = Number(u)
    }
    if (t.charAt(n + 1) === "/") {
      const c = n + 1;
      for (; ++n && !(t.charAt(n) === "," || n === t.length););
      s.nsp = t.substring(c, n)
    } else s.nsp = "/";
    const i = t.charAt(n + 1);
    if (i !== "" && Number(i) == i) {
      const c = n + 1;
      for (; ++n;) {
        const u = t.charAt(n);
        if (u == null || Number(u) != u) {
          --n;
          break
        }
        if (n === t.length) break
      }
      s.id = Number(t.substring(c, n + 1))
    }
    if (t.charAt(++n)) {
      const c = this.tryParse(t.substr(n));
      if (ep.isPayloadValid(s.type, c)) s.data = c;
      else throw new Error("invalid payload")
    }
    return s
  }
  tryParse(t) {
    try {
      return JSON.parse(t, this.reviver)
    } catch {
      return !1
    }
  }
  static isPayloadValid(t, n) {
    switch (t) {
      case Be.CONNECT:
        return Ev(n);
      case Be.DISCONNECT:
        return n === void 0;
      case Be.CONNECT_ERROR:
        return typeof n == "string" || Ev(n);
      case Be.EVENT:
      case Be.BINARY_EVENT:
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && sR.indexOf(n[0]) === -1);
      case Be.ACK:
      case Be.BINARY_ACK:
        return Array.isArray(n)
    }
  }
  destroy() {
    this.reconstructor && (this.reconstructor.finishedReconstruction(), this.reconstructor = null)
  }
}
class iR {
  constructor(t) {
    this.packet = t, this.buffers = [], this.reconPack = t
  }
  takeBinaryData(t) {
    if (this.buffers.push(t), this.buffers.length === this.reconPack.attachments) {
      const n = rR(this.reconPack, this.buffers);
      return this.finishedReconstruction(), n
    }
    return null
  }
  finishedReconstruction() {
    this.reconPack = null, this.buffers = []
  }
}

function Ev(e) {
  return Object.prototype.toString.call(e) === "[object Object]"
}
const aR = Object.freeze(Object.defineProperty({
  __proto__: null,
  Decoder: ep,
  Encoder: oR,
  get PacketType() {
    return Be
  }
}, Symbol.toStringTag, {
  value: "Module"
}));

function En(e, t, n) {
  return e.on(t, n),
    function() {
      e.off(t, n)
    }
}
const lR = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  newListener: 1,
  removeListener: 1
});
class _w extends ht {
  constructor(t, n, s) {
    super(), this.connected = !1, this.recovered = !1, this.receiveBuffer = [], this.sendBuffer = [], this._queue = [], this._queueSeq = 0, this.ids = 0, this.acks = {}, this.flags = {}, this.io = t, this.nsp = n, s && s.auth && (this.auth = s.auth), this._opts = Object.assign({}, s), this.io._autoConnect && this.open()
  }
  get disconnected() {
    return !this.connected
  }
  subEvents() {
    if (this.subs) return;
    const t = this.io;
    this.subs = [En(t, "open", this.onopen.bind(this)), En(t, "packet", this.onpacket.bind(this)), En(t, "error", this.onerror.bind(this)), En(t, "close", this.onclose.bind(this))]
  }
  get active() {
    return !!this.subs
  }
  connect() {
    return this.connected ? this : (this.subEvents(), this.io._reconnecting || this.io.open(), this.io._readyState === "open" && this.onopen(), this)
  }
  open() {
    return this.connect()
  }
  send(...t) {
    return t.unshift("message"), this.emit.apply(this, t), this
  }
  emit(t, ...n) {
    var s, i, c;
    if (lR.hasOwnProperty(t)) throw new Error('"' + t.toString() + '" is a reserved event name');
    if (n.unshift(t), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile) return this._addToQueue(n), this;
    const u = {
      type: Be.EVENT,
      data: n
    };
    if (u.options = {}, u.options.compress = this.flags.compress !== !1, typeof n[n.length - 1] == "function") {
      const g = this.ids++,
        v = n.pop();
      this._registerAckCallback(g, v), u.id = g
    }
    const f = (i = (s = this.io.engine) === null || s === void 0 ? void 0 : s.transport) === null || i === void 0 ? void 0 : i.writable,
      h = this.connected && !(!((c = this.io.engine) === null || c === void 0) && c._hasPingExpired());
    return this.flags.volatile && !f || (h ? (this.notifyOutgoingListeners(u), this.packet(u)) : this.sendBuffer.push(u)), this.flags = {}, this
  }
  _registerAckCallback(t, n) {
    var s;
    const i = (s = this.flags.timeout) !== null && s !== void 0 ? s : this._opts.ackTimeout;
    if (i === void 0) {
      this.acks[t] = n;
      return
    }
    const c = this.io.setTimeoutFn(() => {
        delete this.acks[t];
        for (let f = 0; f < this.sendBuffer.length; f++) this.sendBuffer[f].id === t && this.sendBuffer.splice(f, 1);
        n.call(this, new Error("operation has timed out"))
      }, i),
      u = (...f) => {
        this.io.clearTimeoutFn(c), n.apply(this, f)
      };
    u.withError = !0, this.acks[t] = u
  }
  emitWithAck(t, ...n) {
    return new Promise((s, i) => {
      const c = (u, f) => u ? i(u) : s(f);
      c.withError = !0, n.push(c), this.emit(t, ...n)
    })
  }
  _addToQueue(t) {
    let n;
    typeof t[t.length - 1] == "function" && (n = t.pop());
    const s = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: !1,
      args: t,
      flags: Object.assign({
        fromQueue: !0
      }, this.flags)
    };
    t.push((i, ...c) => (this._queue[0], i !== null ? s.tryCount > this._opts.retries && (this._queue.shift(), n && n(i)) : (this._queue.shift(), n && n(null, ...c)), s.pending = !1, this._drainQueue())), this._queue.push(s), this._drainQueue()
  }
  _drainQueue(t = !1) {
    if (!this.connected || this._queue.length === 0) return;
    const n = this._queue[0];
    n.pending && !t || (n.pending = !0, n.tryCount++, this.flags = n.flags, this.emit.apply(this, n.args))
  }
  packet(t) {
    t.nsp = this.nsp, this.io._packet(t)
  }
  onopen() {
    typeof this.auth == "function" ? this.auth(t => {
      this._sendConnectPacket(t)
    }) : this._sendConnectPacket(this.auth)
  }
  _sendConnectPacket(t) {
    this.packet({
      type: Be.CONNECT,
      data: this._pid ? Object.assign({
        pid: this._pid,
        offset: this._lastOffset
      }, t) : t
    })
  }
  onerror(t) {
    this.connected || this.emitReserved("connect_error", t)
  }
  onclose(t, n) {
    this.connected = !1, delete this.id, this.emitReserved("disconnect", t, n), this._clearAcks()
  }
  _clearAcks() {
    Object.keys(this.acks).forEach(t => {
      if (!this.sendBuffer.some(s => String(s.id) === t)) {
        const s = this.acks[t];
        delete this.acks[t], s.withError && s.call(this, new Error("socket has been disconnected"))
      }
    })
  }
  onpacket(t) {
    if (t.nsp === this.nsp) switch (t.type) {
      case Be.CONNECT:
        t.data && t.data.sid ? this.onconnect(t.data.sid, t.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
        break;
      case Be.EVENT:
      case Be.BINARY_EVENT:
        this.onevent(t);
        break;
      case Be.ACK:
      case Be.BINARY_ACK:
        this.onack(t);
        break;
      case Be.DISCONNECT:
        this.ondisconnect();
        break;
      case Be.CONNECT_ERROR:
        this.destroy();
        const s = new Error(t.data.message);
        s.data = t.data.data, this.emitReserved("connect_error", s);
        break
    }
  }
  onevent(t) {
    const n = t.data || [];
    t.id != null && n.push(this.ack(t.id)), this.connected ? this.emitEvent(n) : this.receiveBuffer.push(Object.freeze(n))
  }
  emitEvent(t) {
    if (this._anyListeners && this._anyListeners.length) {
      const n = this._anyListeners.slice();
      for (const s of n) s.apply(this, t)
    }
    super.emit.apply(this, t), this._pid && t.length && typeof t[t.length - 1] == "string" && (this._lastOffset = t[t.length - 1])
  }
  ack(t) {
    const n = this;
    let s = !1;
    return function(...i) {
      s || (s = !0, n.packet({
        type: Be.ACK,
        id: t,
        data: i
      }))
    }
  }
  onack(t) {
    const n = this.acks[t.id];
    typeof n == "function" && (delete this.acks[t.id], n.withError && t.data.unshift(null), n.apply(this, t.data))
  }
  onconnect(t, n) {
    this.id = t, this.recovered = n && this._pid === n, this._pid = n, this.connected = !0, this.emitBuffered(), this._drainQueue(!0), this.emitReserved("connect")
  }
  emitBuffered() {
    this.receiveBuffer.forEach(t => this.emitEvent(t)), this.receiveBuffer = [], this.sendBuffer.forEach(t => {
      this.notifyOutgoingListeners(t), this.packet(t)
    }), this.sendBuffer = []
  }
  ondisconnect() {
    this.destroy(), this.onclose("io server disconnect")
  }
  destroy() {
    this.subs && (this.subs.forEach(t => t()), this.subs = void 0), this.io._destroy(this)
  }
  disconnect() {
    return this.connected && this.packet({
      type: Be.DISCONNECT
    }), this.destroy(), this.connected && this.onclose("io client disconnect"), this
  }
  close() {
    return this.disconnect()
  }
  compress(t) {
    return this.flags.compress = t, this
  }
  get volatile() {
    return this.flags.volatile = !0, this
  }
  timeout(t) {
    return this.flags.timeout = t, this
  }
  onAny(t) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.push(t), this
  }
  prependAny(t) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.unshift(t), this
  }
  offAny(t) {
    if (!this._anyListeners) return this;
    if (t) {
      const n = this._anyListeners;
      for (let s = 0; s < n.length; s++)
        if (t === n[s]) return n.splice(s, 1), this
    } else this._anyListeners = [];
    return this
  }
  listenersAny() {
    return this._anyListeners || []
  }
  onAnyOutgoing(t) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.push(t), this
  }
  prependAnyOutgoing(t) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.unshift(t), this
  }
  offAnyOutgoing(t) {
    if (!this._anyOutgoingListeners) return this;
    if (t) {
      const n = this._anyOutgoingListeners;
      for (let s = 0; s < n.length; s++)
        if (t === n[s]) return n.splice(s, 1), this
    } else this._anyOutgoingListeners = [];
    return this
  }
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || []
  }
  notifyOutgoingListeners(t) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const n = this._anyOutgoingListeners.slice();
      for (const s of n) s.apply(this, t.data)
    }
  }
}

function ri(e) {
  e = e || {}, this.ms = e.min || 100, this.max = e.max || 1e4, this.factor = e.factor || 2, this.jitter = e.jitter > 0 && e.jitter <= 1 ? e.jitter : 0, this.attempts = 0
}
ri.prototype.duration = function() {
  var e = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var t = Math.random(),
      n = Math.floor(t * this.jitter * e);
    e = (Math.floor(t * 10) & 1) == 0 ? e - n : e + n
  }
  return Math.min(e, this.max) | 0
};
ri.prototype.reset = function() {
  this.attempts = 0
};
ri.prototype.setMin = function(e) {
  this.ms = e
};
ri.prototype.setMax = function(e) {
  this.max = e
};
ri.prototype.setJitter = function(e) {
  this.jitter = e
};
class dh extends ht {
  constructor(t, n) {
    var s;
    super(), this.nsps = {}, this.subs = [], t && typeof t == "object" && (n = t, t = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, Kc(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((s = n.randomizationFactor) !== null && s !== void 0 ? s : .5), this.backoff = new ri({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = t;
    const i = n.parser || aR;
    this.encoder = new i.Encoder, this.decoder = new i.Decoder, this._autoConnect = n.autoConnect !== !1, this._autoConnect && this.open()
  }
  reconnection(t) {
    return arguments.length ? (this._reconnection = !!t, t || (this.skipReconnect = !0), this) : this._reconnection
  }
  reconnectionAttempts(t) {
    return t === void 0 ? this._reconnectionAttempts : (this._reconnectionAttempts = t, this)
  }
  reconnectionDelay(t) {
    var n;
    return t === void 0 ? this._reconnectionDelay : (this._reconnectionDelay = t, (n = this.backoff) === null || n === void 0 || n.setMin(t), this)
  }
  randomizationFactor(t) {
    var n;
    return t === void 0 ? this._randomizationFactor : (this._randomizationFactor = t, (n = this.backoff) === null || n === void 0 || n.setJitter(t), this)
  }
  reconnectionDelayMax(t) {
    var n;
    return t === void 0 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = t, (n = this.backoff) === null || n === void 0 || n.setMax(t), this)
  }
  timeout(t) {
    return arguments.length ? (this._timeout = t, this) : this._timeout
  }
  maybeReconnectOnOpen() {
    !this._reconnecting && this._reconnection && this.backoff.attempts === 0 && this.reconnect()
  }
  open(t) {
    if (~this._readyState.indexOf("open")) return this;
    this.engine = new GP(this.uri, this.opts);
    const n = this.engine,
      s = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const i = En(n, "open", function() {
        s.onopen(), t && t()
      }),
      c = f => {
        this.cleanup(), this._readyState = "closed", this.emitReserved("error", f), t ? t(f) : this.maybeReconnectOnOpen()
      },
      u = En(n, "error", c);
    if (this._timeout !== !1) {
      const f = this._timeout,
        h = this.setTimeoutFn(() => {
          i(), c(new Error("timeout")), n.close()
        }, f);
      this.opts.autoUnref && h.unref(), this.subs.push(() => {
        this.clearTimeoutFn(h)
      })
    }
    return this.subs.push(i), this.subs.push(u), this
  }
  connect(t) {
    return this.open(t)
  }
  onopen() {
    this.cleanup(), this._readyState = "open", this.emitReserved("open");
    const t = this.engine;
    this.subs.push(En(t, "ping", this.onping.bind(this)), En(t, "data", this.ondata.bind(this)), En(t, "error", this.onerror.bind(this)), En(t, "close", this.onclose.bind(this)), En(this.decoder, "decoded", this.ondecoded.bind(this)))
  }
  onping() {
    this.emitReserved("ping")
  }
  ondata(t) {
    try {
      this.decoder.add(t)
    } catch (n) {
      this.onclose("parse error", n)
    }
  }
  ondecoded(t) {
    Hc(() => {
      this.emitReserved("packet", t)
    }, this.setTimeoutFn)
  }
  onerror(t) {
    this.emitReserved("error", t)
  }
  socket(t, n) {
    let s = this.nsps[t];
    return s ? this._autoConnect && !s.active && s.connect() : (s = new _w(this, t, n), this.nsps[t] = s), s
  }
  _destroy(t) {
    const n = Object.keys(this.nsps);
    for (const s of n)
      if (this.nsps[s].active) return;
    this._close()
  }
  _packet(t) {
    const n = this.encoder.encode(t);
    for (let s = 0; s < n.length; s++) this.engine.write(n[s], t.options)
  }
  cleanup() {
    this.subs.forEach(t => t()), this.subs.length = 0, this.decoder.destroy()
  }
  _close() {
    this.skipReconnect = !0, this._reconnecting = !1, this.onclose("forced close")
  }
  disconnect() {
    return this._close()
  }
  onclose(t, n) {
    var s;
    this.cleanup(), (s = this.engine) === null || s === void 0 || s.close(), this.backoff.reset(), this._readyState = "closed", this.emitReserved("close", t, n), this._reconnection && !this.skipReconnect && this.reconnect()
  }
  reconnect() {
    if (this._reconnecting || this.skipReconnect) return this;
    const t = this;
    if (this.backoff.attempts >= this._reconnectionAttempts) this.backoff.reset(), this.emitReserved("reconnect_failed"), this._reconnecting = !1;
    else {
      const n = this.backoff.duration();
      this._reconnecting = !0;
      const s = this.setTimeoutFn(() => {
        t.skipReconnect || (this.emitReserved("reconnect_attempt", t.backoff.attempts), !t.skipReconnect && t.open(i => {
          i ? (t._reconnecting = !1, t.reconnect(), this.emitReserved("reconnect_error", i)) : t.onreconnect()
        }))
      }, n);
      this.opts.autoUnref && s.unref(), this.subs.push(() => {
        this.clearTimeoutFn(s)
      })
    }
  }
  onreconnect() {
    const t = this.backoff.attempts;
    this._reconnecting = !1, this.backoff.reset(), this.emitReserved("reconnect", t)
  }
}
const Ji = {};

function mc(e, t) {
  typeof e == "object" && (t = e, e = void 0), t = t || {};
  const n = XP(e, t.path || "/socket.io"),
    s = n.source,
    i = n.id,
    c = n.path,
    u = Ji[i] && c in Ji[i].nsps,
    f = t.forceNew || t["force new connection"] || t.multiplex === !1 || u;
  let h;
  return f ? h = new dh(s, t) : (Ji[i] || (Ji[i] = new dh(s, t)), h = Ji[i]), n.query && !t.query && (t.query = n.queryKey), h.socket(n.path, t)
}
Object.assign(mc, {
  Manager: dh,
  Socket: _w,
  io: mc,
  connect: mc
});

function Pv(e, t) {
  var n;
  const s = mc(e.serverUrl, {
    path: e.mountPath,
    transports: e.transports,
    query: {
      app_id: e.appId,
      token: (n = e.token) !== null && n !== void 0 ? n : pa()
    }
  });
  return s.on("connect", async () => {
    var i;
    return console.log("connect", s.id), (i = t.connect) === null || i === void 0 ? void 0 : i.call(t)
  }), s.on("update_model", async i => {
    var c;
    return (c = t.update_model) === null || c === void 0 ? void 0 : c.call(t, i)
  }), s.on("error", async i => {
    var c;
    return (c = t.error) === null || c === void 0 ? void 0 : c.call(t, i)
  }), s.on("connect_error", async i => {
    var c;
    return console.error("connect_error", i), (c = t.error) === null || c === void 0 ? void 0 : c.call(t, i)
  }), s
}

function cR({
  config: e
}) {
  let t = {
    ...e
  };
  const n = {},
    s = {
      connect: async () => {
        const _ = [];
        Object.keys(n).forEach(C => {
          h(C);
          const b = v(C);
          b == null || b.forEach(({
            connect: w
          }) => {
            const k = async () => w == null ? void 0 : w();
            _.push(k())
          })
        }), await Promise.all(_)
      },
      update_model: async _ => {
        const b = v(_.room).map(w => {
          var k;
          return (k = w.update_model) === null || k === void 0 ? void 0 : k.call(w, _)
        });
        await Promise.all(b)
      },
      error: async _ => {
        console.error("error", _);
        const C = Object.values(n).flat().map(b => {
          var w;
          return (w = b.error) === null || w === void 0 ? void 0 : w.call(b, _)
        });
        await Promise.all(C)
      }
    };
  let i = Pv(e, s);

  function c() {
    u()
  }

  function u() {
    i && i.disconnect()
  }

  function f(_) {
    c(), t = {
      ...t,
      ..._
    }, i = Pv(t, s)
  }

  function h(_) {
    i.emit("join", _)
  }

  function m(_) {
    i.emit("leave", _)
  }
  async function g(_, C) {
    var b;
    const w = JSON.stringify(C);
    return (b = s.update_model) === null || b === void 0 ? void 0 : b.call(s, {
      room: _,
      data: w
    })
  }

  function v(_) {
    return n[_]
  }
  return {
    socket: i,
    subscribeToRoom: (_, C) => (n[_] || (h(_), n[_] = []), n[_].push(C), () => {
      var b, w;
      n[_] = (w = (b = n[_]) === null || b === void 0 ? void 0 : b.filter(k => k !== C)) !== null && w !== void 0 ? w : [], n[_].length === 0 && m(_)
    }),
    updateConfig: f,
    updateModel: g,
    disconnect: u
  }
}
const Zi = typeof window < "u" ? window : {
  base44SharedInstances: {}
};

function uR(e, t) {
  return Zi.base44SharedInstances || (Zi.base44SharedInstances = {}), Zi.base44SharedInstances[e] || (Zi.base44SharedInstances[e] = {
    instance: t()
  }), Zi.base44SharedInstances[e].instance
}
const dR = "__user_heartbeat_event__",
  fR = "__initialization_event__",
  hR = "__session_duration_event__",
  Rv = "analytics-enable",
  Tv = "base44_analytics_session_id",
  pR = {
    enabled: !0,
    maxQueueSize: 1e3,
    throttleTime: 1e3,
    batchSize: 30,
    heartBeatInterval: 60 * 1e3
  },
  mR = "analytics",
  Ge = uR(mR, () => ({
    requestsQueue: [],
    isProcessing: !1,
    isHeartBeatProcessing: !1,
    wasInitializationTracked: !1,
    sessionContext: null,
    sessionStartTime: null,
    config: {
      ...pR,
      ..._R()
    }
  })),
  gR = ({
    axiosClient: e,
    serverUrl: t,
    appId: n,
    userAuthModule: s
  }) => {
    var i;
    const {
      maxQueueSize: c,
      throttleTime: u,
      batchSize: f
    } = Ge.config;
    if (!(!((i = Ge.config) === null || i === void 0) && i.enabled)) return {
      track: () => {},
      cleanup: () => {}
    };
    let h;
    const m = `${t}/api/apps/${n}/analytics/track/batch`,
      g = async E => {
        await e.request({
          method: "POST",
          url: `/apps/${n}/analytics/track/batch`,
          data: {
            events: E
          }
        })
      }, v = E => {
        try {
          const j = JSON.stringify({
              events: E
            }),
            I = new Blob([j], {
              type: "application/json"
            });
          return typeof navigator > "u" || j.length > 6e4 || !navigator.sendBeacon(m, I)
        } catch {
          return !1
        }
      }, S = async (E, j = {}) => {
        if (E.length === 0) return;
        const I = await SR(s),
          D = E.map(bR(I));
        try {
          (!j.isBeacon || !v(D)) && await g(D)
        } catch {}
      }, _ = () => {
        Av(S, {
          throttleTime: u,
          batchSize: f
        })
      }, C = E => {
        if (Ge.requestsQueue.length >= c) return;
        const j = wR();
        Ge.requestsQueue.push({
          ...E,
          ...j
        }), _()
      }, b = () => {
        Av(S, {
          throttleTime: u,
          batchSize: f
        }), h = Mv(C), vR()
      }, w = () => {
        Ov(), h == null || h(), xR(C);
        const E = Ge.requestsQueue.splice(0);
        S(E, {
          isBeacon: !0
        })
      }, k = () => {
        typeof window > "u" || (document.visibilityState === "hidden" ? w() : document.visibilityState === "visible" && b())
      }, P = () => {
        Ov(), h == null || h(), typeof window < "u" && window.removeEventListener("visibilitychange", k)
      };
    return _(), h = Mv(C), yR(C), typeof window < "u" && window.addEventListener("visibilitychange", k), {
      track: C,
      cleanup: P
    }
  };

function Ov() {
  Ge.isProcessing = !1
}
async function Av(e, t) {
  if (Ge.isProcessing) return;
  Ge.isProcessing = !0;
  const {
    throttleTime: n = 1e3,
    batchSize: s = 30
  } = t ?? {};
  for (; Ge.isProcessing && Ge.requestsQueue.length > 0;) {
    const i = Ge.requestsQueue.splice(0, s);
    i.length && await e(i), await new Promise(c => setTimeout(c, n))
  }
  Ge.isProcessing = !1
}

function Mv(e) {
  var t;
  if (Ge.isHeartBeatProcessing || ((t = Ge.config.heartBeatInterval) !== null && t !== void 0 ? t : 0) < 10) return () => {};
  Ge.isHeartBeatProcessing = !0;
  const n = setInterval(() => {
    e({
      eventName: dR
    })
  }, Ge.config.heartBeatInterval);
  return () => {
    clearInterval(n), Ge.isHeartBeatProcessing = !1
  }
}

function yR(e) {
  typeof window > "u" || Ge.wasInitializationTracked || (Ge.wasInitializationTracked = !0, e({
    eventName: fR,
    properties: {
      referrer: document == null ? void 0 : document.referrer
    }
  }))
}

function vR() {
  typeof window > "u" || Ge.sessionStartTime !== null || (Ge.sessionStartTime = new Date().toISOString())
}

function xR(e) {
  if (typeof window > "u" || Ge.sessionStartTime === null) return;
  const t = new Date().getTime() - new Date(Ge.sessionStartTime).getTime();
  Ge.sessionStartTime = null, e({
    eventName: hR,
    properties: {
      sessionDuration: t
    }
  })
}

function wR() {
  return {
    timestamp: new Date().toISOString(),
    pageUrl: typeof window < "u" ? window.location.pathname : null
  }
}

function bR(e) {
  return t => ({
    event_name: t.eventName,
    properties: t.properties,
    timestamp: t.timestamp,
    page_url: t.pageUrl,
    ...e
  })
}
let _f = null;
async function SR(e) {
  if (!Ge.sessionContext) {
    if (!_f) {
      const t = NR();
      _f = e.me().then(n => ({
        user_id: n.id,
        session_id: t
      })).catch(() => ({
        user_id: null,
        session_id: t
      }))
    }
    Ge.sessionContext = await _f
  }
  return Ge.sessionContext
}

function _R() {
  if (typeof window > "u") return;
  const t = new URLSearchParams(window.location.search).get(Rv);
  if (t == null || !t.length) return;
  const n = new URLSearchParams(window.location.search);
  n.delete(Rv);
  const s = window.location.pathname + (n.toString() ? "?" + n.toString() : "");
  return window.history.replaceState({}, "", s), {
    enabled: t === "true"
  }
}

function NR() {
  if (typeof window > "u") return vf();
  try {
    const e = localStorage.getItem(Tv);
    if (!e) {
      const t = vf();
      return localStorage.setItem(Tv, t), t
    }
    return e
  } catch {
    return vf()
  }
}

function CR(e) {
  var t, n;
  const {
    serverUrl: s = "https://base44.app",
    appId: i,
    token: c,
    serviceToken: u,
    requiresAuth: f = !1,
    appBaseUrl: h,
    options: m,
    functionsVersion: g,
    headers: v
  } = e, S = typeof h == "string" ? h : "", _ = {
    serverUrl: s,
    mountPath: "/ws-user-apps/socket.io/",
    transports: ["websocket"],
    appId: i,
    token: c
  };
  let C = null;
  const b = () => (C || (C = cR({
      config: _
    })), C),
    w = {
      ...v,
      "X-App-Id": String(i)
    },
    k = g ? {
      ...w,
      "Base44-Functions-Version": g
    } : w,
    P = ra({
      baseURL: `${s}/api`,
      headers: w,
      token: c,
      onError: m == null ? void 0 : m.onError
    }),
    E = ra({
      baseURL: `${s}/api`,
      headers: k,
      token: c,
      interceptResponses: !1,
      onError: m == null ? void 0 : m.onError
    }),
    j = {
      ...w,
      ...c ? {
        "on-behalf-of": `Bearer ${c}`
      } : {}
    },
    I = ra({
      baseURL: `${s}/api`,
      headers: j,
      token: u,
      onError: m == null ? void 0 : m.onError
    }),
    D = ra({
      baseURL: `${s}/api`,
      headers: k,
      token: u,
      interceptResponses: !1
    }),
    A = dP(P, E, i, {
      appBaseUrl: S
    }),
    F = {
      entities: xv({
        axios: P,
        appId: i,
        getSocket: b
      }),
      integrations: wv(P, i),
      connectors: pP(P, i),
      auth: A,
      functions: bv(E, i, {
        getAuthHeaders: () => {
          const X = {},
            ae = c || pa();
          return ae && (X.Authorization = `Bearer ${ae}`), X
        },
        baseURL: (t = E.defaults) === null || t === void 0 ? void 0 : t.baseURL
      }),
      agents: Sv({
        axios: P,
        getSocket: b,
        appId: i,
        serverUrl: s,
        token: c
      }),
      appLogs: _v(P, i),
      users: gP(P, i),
      analytics: gR({
        axiosClient: P,
        serverUrl: s,
        appId: i,
        userAuthModule: A
      }),
      cleanup: () => {
        F.analytics.cleanup(), C && C.disconnect()
      }
    },
    Q = {
      entities: xv({
        axios: I,
        appId: i,
        getSocket: b
      }),
      integrations: wv(I, i),
      sso: fP(I, i),
      connectors: hP(I, i),
      functions: bv(D, i, {
        getAuthHeaders: () => {
          const X = {};
          return u && (X.Authorization = `Bearer ${u}`), X
        },
        baseURL: (n = D.defaults) === null || n === void 0 ? void 0 : n.baseURL
      }),
      agents: Sv({
        axios: I,
        getSocket: b,
        appId: i,
        serverUrl: s,
        token: c
      }),
      appLogs: _v(I, i),
      cleanup: () => {
        C && C.disconnect()
      }
    };
  if (typeof window < "u") {
    const X = c || pa();
    X && F.auth.setToken(X)
  }
  return f && typeof window < "u" && setTimeout(async () => {
    try {
      await F.auth.isAuthenticated() || F.auth.redirectToLogin(window.location.href)
    } catch (X) {
      console.error("Authentication check failed:", X), F.auth.redirectToLogin(window.location.href)
    }
  }, 0), {
    ...F,
    setToken(X) {
      F.auth.setToken(X), C && C.updateConfig({
        token: X
      }), _.token = X
    },
    getConfig() {
      return {
        serverUrl: s,
        appId: i,
        requiresAuth: f
      }
    },
    get asServiceRole() {
      if (!u) throw new Error("Service token is required to use asServiceRole. Please provide a serviceToken when creating the client.");
      return Q
    }
  }
}
const Nw = typeof window > "u",
  kR = Nw ? {
    localStorage: new Map
  } : window,
  la = kR.localStorage,
  jR = e => e.replace(/([A-Z])/g, "_$1").toLowerCase(),
  _o = (e, {
    defaultValue: t = void 0,
    removeFromUrl: n = !1
  } = {}) => {
    if (Nw) return t;
    const s = `base44_${jR(e)}`,
      i = new URLSearchParams(window.location.search),
      c = i.get(e);
    if (n) {
      i.delete(e);
      const f = `${window.location.pathname}${i.toString()?`?${i.toString()}`:""}${window.location.hash}`;
      window.history.replaceState({}, document.title, f)
    }
    if (c) return la.setItem(s, c), c;
    if (t) return la.setItem(s, t), t;
    const u = la.getItem(s);
    return u || null
  },
  ER = () => (_o("clear_access_token") === "true" && (la.removeItem("base44_access_token"), la.removeItem("token")), {
    appId: _o("app_id", {
      defaultValue: "69caf424ebb9d2495a031db2"
    }),
    token: _o("access_token", {
      removeFromUrl: !0
    }),
    fromUrl: _o("from_url", {
      defaultValue: window.location.href
    }),
    functionsVersion: _o("functions_version", {
      defaultValue: "prod"
    }),
    appBaseUrl: _o("app_base_url", {
      defaultValue: void 0
    })
  }),
  oa = {
    ...ER()
  },
  {
    appId: PR,
    token: RR,
    functionsVersion: TR,
    appBaseUrl: OR
  } = oa,
  ve = CR({
    appId: PR,
    token: RR,
    functionsVersion: TR,
    serverUrl: "",
    requiresAuth: !1,
    appBaseUrl: OR
  });

function AR({}) {
  var i;
  const t = ti().pathname.substring(1),
    {
      data: n,
      isFetched: s
    } = nt({
      queryKey: ["user"],
      queryFn: async () => {
        try {
          return {
            user: await ve.auth.me(),
            isAuthenticated: !0
          }
        } catch {
          return {
            user: null,
            isAuthenticated: !1
          }
        }
      }
    });
  return l.jsx("div", {
    className: "min-h-screen flex items-center justify-center p-6 bg-slate-50",
    children: l.jsx("div", {
      className: "max-w-md w-full",
      children: l.jsxs("div", {
        className: "text-center space-y-6",
        children: [l.jsxs("div", {
          className: "space-y-2",
          children: [l.jsx("h1", {
            className: "text-7xl font-light text-slate-300",
            children: "404"
          }), l.jsx("div", {
            className: "h-0.5 w-16 bg-slate-200 mx-auto"
          })]
        }), l.jsxs("div", {
          className: "space-y-3",
          children: [l.jsx("h2", {
            className: "text-2xl font-medium text-slate-800",
            children: "Page Not Found"
          }), l.jsxs("p", {
            className: "text-slate-600 leading-relaxed",
            children: ["The page ", l.jsxs("span", {
              className: "font-medium text-slate-700",
              children: ['"', t, '"']
            }), " could not be found in this application."]
          })]
        }), s && n.isAuthenticated && ((i = n.user) == null ? void 0 : i.role) === "admin" && l.jsx("div", {
          className: "mt-8 p-4 bg-slate-100 rounded-lg border border-slate-200",
          children: l.jsxs("div", {
            className: "flex items-start space-x-3",
            children: [l.jsx("div", {
              className: "flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mt-0.5",
              children: l.jsx("div", {
                className: "w-2 h-2 rounded-full bg-orange-400"
              })
            }), l.jsxs("div", {
              className: "text-left space-y-1",
              children: [l.jsx("p", {
                className: "text-sm font-medium text-slate-700",
                children: "Admin Note"
              }), l.jsx("p", {
                className: "text-sm text-slate-600 leading-relaxed",
                children: "This could mean that the AI hasn't implemented this page yet. Ask it to implement it in the chat."
              })]
            })]
          })
        }), l.jsx("div", {
          className: "pt-6",
          children: l.jsxs("button", {
            onClick: () => window.location.href = "/",
            className: "inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500",
            children: [l.jsx("svg", {
              className: "w-4 h-4 mr-2",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24",
              children: l.jsx("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: 2,
                d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              })
            }), "Go Home"]
          })
        })]
      })
    })
  })
}
const Cw = x.createContext(),
  MR = ({
    children: e
  }) => {
    const [t, n] = x.useState(null), [s, i] = x.useState(!1), [c, u] = x.useState(!0), [f, h] = x.useState(!0), [m, g] = x.useState(null), [v, S] = x.useState(null);
    x.useEffect(() => {
      _()
    }, []);
    const _ = async () => {
      var k, P;
      try {
        h(!0), g(null);
        const E = ra({
          baseURL: "/api/apps/public",
          headers: {
            "X-App-Id": oa.appId
          },
          token: oa.token,
          interceptResponses: !0
        });
        try {
          const j = await E.get(`/prod/public-settings/by-id/${oa.appId}`);
          S(j), oa.token ? await C() : (u(!1), i(!1)), h(!1)
        } catch (j) {
          if (console.error("App state check failed:", j), j.status === 403 && ((P = (k = j.data) == null ? void 0 : k.extra_data) != null && P.reason)) {
            const I = j.data.extra_data.reason;
            g(I === "auth_required" ? {
              type: "auth_required",
              message: "Authentication required"
            } : I === "user_not_registered" ? {
              type: "user_not_registered",
              message: "User not registered for this app"
            } : {
              type: I,
              message: j.message
            })
          } else g({
            type: "unknown",
            message: j.message || "Failed to load app"
          });
          h(!1), u(!1)
        }
      } catch (E) {
        console.error("Unexpected error:", E), g({
          type: "unknown",
          message: E.message || "An unexpected error occurred"
        }), h(!1), u(!1)
      }
    }, C = async () => {
      try {
        u(!0);
        const k = await ve.auth.me();
        n(k), i(!0), u(!1)
      } catch (k) {
        console.error("User auth check failed:", k), u(!1), i(!1), (k.status === 401 || k.status === 403) && g({
          type: "auth_required",
          message: "Authentication required"
        })
      }
    }, b = (k = !0) => {
      n(null), i(!1), k ? ve.auth.logout(window.location.href) : ve.auth.logout()
    }, w = () => {
      ve.auth.redirectToLogin(window.location.href)
    };
    return l.jsx(Cw.Provider, {
      value: {
        user: t,
        isAuthenticated: s,
        isLoadingAuth: c,
        isLoadingPublicSettings: f,
        authError: m,
        appPublicSettings: v,
        logout: b,
        navigateToLogin: w,
        checkAppState: _
      },
      children: e
    })
  },
  Qc = () => {
    const e = x.useContext(Cw);
    if (!e) throw new Error("useAuth must be used within an AuthProvider");
    return e
  },
  LR = () => l.jsx("div", {
    className: "flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white to-slate-50",
    children: l.jsx("div", {
      className: "max-w-md w-full p-8 bg-white rounded-lg shadow-lg border border-slate-100",
      children: l.jsxs("div", {
        className: "text-center",
        children: [l.jsx("div", {
          className: "inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-orange-100",
          children: l.jsx("svg", {
            className: "w-8 h-8 text-orange-600",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            children: l.jsx("path", {
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "2",
              d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            })
          })
        }), l.jsx("h1", {
          className: "text-3xl font-bold text-slate-900 mb-4",
          children: "Access Restricted"
        }), l.jsx("p", {
          className: "text-slate-600 mb-8",
          children: "You are not registered to use this application. Please contact the app administrator to request access."
        }), l.jsxs("div", {
          className: "p-4 bg-slate-50 rounded-md text-sm text-slate-600",
          children: [l.jsx("p", {
            children: "If you believe this is an error, you can:"
          }), l.jsxs("ul", {
            className: "list-disc list-inside mt-2 space-y-1",
            children: [l.jsx("li", {
              children: "Verify you are logged in with the correct account"
            }), l.jsx("li", {
              children: "Contact the app administrator for access"
            }), l.jsx("li", {
              children: "Try logging out and back in again"
            })]
          })]
        })]
      })
    })
  }),
  kw = "elevator_cart";

function IR() {
  try {
    const e = localStorage.getItem(kw);
    return e ? JSON.parse(e) : []
  } catch {
    return []
  }
}

function Jl(e) {
  localStorage.setItem(kw, JSON.stringify(e))
}

function DR() {
  const [e, t] = x.useState(IR), n = x.useCallback((h, m = 1) => {
    t(g => {
      var _;
      const v = g.find(C => C.product_id === h.id);
      let S;
      return v ? S = g.map(C => C.product_id === h.id ? {
        ...C,
        quantity: C.quantity + m
      } : C) : S = [...g, {
        product_id: h.id,
        product_name: h.name,
        price: h.price,
        quantity: m,
        image_url: ((_ = h.images) == null ? void 0 : _[0]) || ""
      }], Jl(S), S
    })
  }, []), s = x.useCallback(h => {
    t(m => {
      const g = m.filter(v => v.product_id !== h);
      return Jl(g), g
    })
  }, []), i = x.useCallback((h, m) => {
    if (m <= 0) return s(h);
    t(g => {
      const v = g.map(S => S.product_id === h ? {
        ...S,
        quantity: m
      } : S);
      return Jl(v), v
    })
  }, [s]), c = x.useCallback(() => {
    t([]), Jl([])
  }, []), u = e.reduce((h, m) => h + m.price * m.quantity, 0), f = e.reduce((h, m) => h + m.quantity, 0);
  return {
    items: e,
    addItem: n,
    removeItem: s,
    updateQuantity: i,
    clearCart: c,
    total: u,
    count: f
  }
}
const jw = x.createContext(null);

function FR({
  children: e
}) {
  const t = DR();
  return l.jsx(jw.Provider, {
    value: t,
    children: e
  })
}

function si() {
  const e = x.useContext(jw);
  if (!e) throw new Error("useCartContext must be used within CartProvider");
  return e
}
const Zl = [{
    code: "EN",
    label: "English",
    dir: "ltr",
    flag: "🇬🇧",
    dbKey: "en"
  }, {
    code: "DE",
    label: "Deutsch",
    dir: "ltr",
    flag: "🇩🇪",
    dbKey: "de"
  }, {
    code: "ES",
    label: "Español",
    dir: "ltr",
    flag: "🇪🇸",
    dbKey: "es"
  }, {
    code: "FR",
    label: "Français",
    dir: "ltr",
    flag: "🇫🇷",
    dbKey: "fr"
  }, {
    code: "IT",
    label: "Italiano",
    dir: "ltr",
    flag: "🇮🇹",
    dbKey: "it"
  }, {
    code: "AR",
    label: "العربية",
    dir: "rtl",
    flag: "🇸🇦",
    dbKey: "ar"
  }],
  Lv = {
    EN: {
      b2b_label: "Only for business customers (B2B)",
      information: "Information",
      contact: "Contact",
      company: "Company",
      code_of_conduct: "Code of Conduct",
      faq: "FAQ",
      search_placeholder: "Search for parts, brands, SKU...",
      cart: "Cart",
      wishlist: "Wishlist",
      account: "Account",
      logout: "Logout",
      admin_panel: "Admin Panel",
      home: "Home",
      products: "Products",
      categories: "Categories",
      all_products: "All Products",
      browse_catalog: "Browse Catalog",
      request_quote: "Request Quote",
      shop_by_category: "Shop by Category",
      best_sellers: "Best Sellers",
      featured_products: "Featured Products",
      new_arrivals: "New Arrivals",
      view_all: "View All",
      add_to_cart: "Add to Cart",
      discover_more: "Discover More",
      best_offer: "Best Offer",
      new_badge: "New",
      popular: "Popular",
      featured: "Featured",
      hero_title: "Premium Elevator & Escalator Spare Parts",
      hero_subtitle: "Your trusted partner for high-quality elevator components. Fast delivery, competitive prices, expert support.",
      fast_delivery: "Fast Delivery",
      fast_delivery_desc: "Worldwide express shipping",
      certified_quality: "Certified Quality",
      certified_quality_desc: "OEM & certified parts only",
      products_count: "15,000+ Products",
      products_count_desc: "Largest spare parts catalog",
      brands: "50+ Brands",
      brands_desc: "All major manufacturers",
      navigation: "Navigation",
      privacy_policy: "Privacy Policy",
      terms: "Terms of Use",
      imprint: "Imprint",
      footer_tagline: "B2B Industrial Supply",
      footer_desc: "Your trusted B2B partner for premium elevator and escalator components.",
      footer_b2b: "Only for business customers",
      in_stock: "In Stock",
      out_of_stock: "Out of Stock",
      add_to_wishlist: "Add to Wishlist",
      remove_from_wishlist: "Remove from Wishlist",
      checkout: "Checkout",
      total: "Total",
      quantity: "Quantity",
      remove: "Remove",
      your_cart: "Your Cart",
      empty_cart: "Your cart is empty",
      continue_shopping: "Continue Shopping",
      edit_website: "Edit Website",
      visual_editor: "Visual Editor",
      save_changes: "Save Changes",
      global_styles: "Global Styles",
      primary_color: "Primary Color",
      accent_color: "Accent Color",
      font_family: "Font Family",
      translations: "Translations",
      auto_translate: "Auto Translate",
      no_translation: "No translation — using default"
    },
    DE: {
      b2b_label: "Nur für Geschäftskunden (B2B)",
      information: "Information",
      contact: "Kontakt",
      company: "Unternehmen",
      code_of_conduct: "Verhaltenskodex",
      faq: "FAQ",
      search_placeholder: "Teile, Marken, SKU suchen...",
      cart: "Warenkorb",
      wishlist: "Wunschliste",
      account: "Konto",
      logout: "Abmelden",
      admin_panel: "Admin-Bereich",
      home: "Startseite",
      products: "Produkte",
      categories: "Kategorien",
      all_products: "Alle Produkte",
      browse_catalog: "Katalog durchsuchen",
      request_quote: "Angebot anfordern",
      shop_by_category: "Nach Kategorie einkaufen",
      best_sellers: "Bestseller",
      featured_products: "Ausgewählte Produkte",
      new_arrivals: "Neuheiten",
      view_all: "Alle ansehen",
      add_to_cart: "In den Warenkorb",
      discover_more: "Mehr entdecken",
      best_offer: "Bestes Angebot",
      new_badge: "Neu",
      popular: "Beliebt",
      featured: "Empfohlen",
      hero_title: "Premium Aufzug- und Fahrtreppensparteile",
      hero_subtitle: "Ihr vertrauenswürdiger Partner für hochwertige Aufzugkomponenten.",
      fast_delivery: "Schnelle Lieferung",
      fast_delivery_desc: "Weltweiter Expressversand",
      certified_quality: "Zertifizierte Qualität",
      certified_quality_desc: "Nur OEM & zertifizierte Teile",
      products_count: "15.000+ Produkte",
      products_count_desc: "Größter Ersatzteilkatalog",
      brands: "50+ Marken",
      brands_desc: "Alle großen Hersteller",
      navigation: "Navigation",
      privacy_policy: "Datenschutz",
      terms: "Nutzungsbedingungen",
      imprint: "Impressum",
      footer_tagline: "B2B Industrieversorgung",
      footer_desc: "Ihr vertrauenswürdiger B2B-Partner für Aufzug- und Fahrtreppenkomponenten.",
      footer_b2b: "Nur für Geschäftskunden",
      in_stock: "Auf Lager",
      out_of_stock: "Nicht auf Lager",
      add_to_wishlist: "Zur Wunschliste",
      remove_from_wishlist: "Von Wunschliste entfernen",
      checkout: "Zur Kasse",
      total: "Gesamt",
      quantity: "Menge",
      remove: "Entfernen",
      your_cart: "Ihr Warenkorb",
      empty_cart: "Ihr Warenkorb ist leer",
      continue_shopping: "Weiter einkaufen",
      edit_website: "Website bearbeiten",
      visual_editor: "Visueller Editor",
      save_changes: "Änderungen speichern",
      global_styles: "Globale Stile",
      primary_color: "Primärfarbe",
      accent_color: "Akzentfarbe",
      font_family: "Schriftart",
      translations: "Übersetzungen",
      auto_translate: "Automatisch übersetzen",
      no_translation: "Keine Übersetzung — Standard wird verwendet"
    },
    ES: {
      b2b_label: "Solo para clientes empresariales (B2B)",
      information: "Información",
      contact: "Contacto",
      company: "Empresa",
      code_of_conduct: "Código de Conducta",
      faq: "Preguntas Frecuentes",
      search_placeholder: "Buscar piezas, marcas, SKU...",
      cart: "Carrito",
      wishlist: "Lista de deseos",
      account: "Cuenta",
      logout: "Cerrar sesión",
      admin_panel: "Panel Admin",
      home: "Inicio",
      products: "Productos",
      categories: "Categorías",
      all_products: "Todos los Productos",
      browse_catalog: "Ver Catálogo",
      request_quote: "Solicitar Cotización",
      shop_by_category: "Comprar por Categoría",
      best_sellers: "Más Vendidos",
      featured_products: "Productos Destacados",
      new_arrivals: "Novedades",
      view_all: "Ver Todo",
      add_to_cart: "Agregar al Carrito",
      discover_more: "Descubrir Más",
      best_offer: "Mejor Oferta",
      new_badge: "Nuevo",
      popular: "Popular",
      featured: "Destacado",
      hero_title: "Repuestos Premium para Ascensores y Escaleras",
      hero_subtitle: "Su socio de confianza para componentes de ascensores de alta calidad.",
      fast_delivery: "Entrega Rápida",
      fast_delivery_desc: "Envío express mundial",
      certified_quality: "Calidad Certificada",
      certified_quality_desc: "Solo piezas OEM y certificadas",
      products_count: "+15.000 Productos",
      products_count_desc: "Mayor catálogo de repuestos",
      brands: "+50 Marcas",
      brands_desc: "Todos los grandes fabricantes",
      navigation: "Navegación",
      privacy_policy: "Política de Privacidad",
      terms: "Términos de Uso",
      imprint: "Aviso Legal",
      footer_tagline: "Suministro Industrial B2B",
      footer_desc: "Su socio B2B de confianza para componentes de ascensores.",
      footer_b2b: "Solo para clientes empresariales",
      in_stock: "En Stock",
      out_of_stock: "Agotado",
      add_to_wishlist: "Agregar a favoritos",
      remove_from_wishlist: "Quitar de favoritos",
      checkout: "Pagar",
      total: "Total",
      quantity: "Cantidad",
      remove: "Eliminar",
      your_cart: "Tu Carrito",
      empty_cart: "Tu carrito está vacío",
      continue_shopping: "Seguir Comprando",
      edit_website: "Editar Sitio Web",
      visual_editor: "Editor Visual",
      save_changes: "Guardar Cambios",
      global_styles: "Estilos Globales",
      primary_color: "Color Primario",
      accent_color: "Color de Acento",
      font_family: "Fuente",
      translations: "Traducciones",
      auto_translate: "Traducir automáticamente",
      no_translation: "Sin traducción — usando predeterminado"
    },
    FR: {
      b2b_label: "Uniquement pour les clients professionnels (B2B)",
      information: "Informations",
      contact: "Contact",
      company: "Entreprise",
      code_of_conduct: "Code de Conduite",
      faq: "FAQ",
      search_placeholder: "Rechercher pièces, marques, SKU...",
      cart: "Panier",
      wishlist: "Liste de souhaits",
      account: "Compte",
      logout: "Déconnexion",
      admin_panel: "Panneau Admin",
      home: "Accueil",
      products: "Produits",
      categories: "Catégories",
      all_products: "Tous les Produits",
      browse_catalog: "Parcourir le Catalogue",
      request_quote: "Demander un Devis",
      shop_by_category: "Acheter par Catégorie",
      best_sellers: "Meilleures Ventes",
      featured_products: "Produits Vedettes",
      new_arrivals: "Nouveautés",
      view_all: "Voir Tout",
      add_to_cart: "Ajouter au Panier",
      discover_more: "Découvrir Plus",
      best_offer: "Meilleure Offre",
      new_badge: "Nouveau",
      popular: "Populaire",
      featured: "En Vedette",
      hero_title: "Pièces Détachées Premium pour Ascenseurs",
      hero_subtitle: "Votre partenaire de confiance pour des composants d'ascenseur de haute qualité.",
      fast_delivery: "Livraison Rapide",
      fast_delivery_desc: "Expédition express mondiale",
      certified_quality: "Qualité Certifiée",
      certified_quality_desc: "Pièces OEM et certifiées uniquement",
      products_count: "+15 000 Produits",
      products_count_desc: "Le plus grand catalogue de pièces",
      brands: "+50 Marques",
      brands_desc: "Tous les grands fabricants",
      navigation: "Navigation",
      privacy_policy: "Politique de Confidentialité",
      terms: "Conditions d'Utilisation",
      imprint: "Mentions Légales",
      footer_tagline: "Fournitures Industrielles B2B",
      footer_desc: "Votre partenaire B2B de confiance pour les composants d'ascenseurs.",
      footer_b2b: "Uniquement pour les clients professionnels",
      in_stock: "En Stock",
      out_of_stock: "Rupture de Stock",
      add_to_wishlist: "Ajouter aux favoris",
      remove_from_wishlist: "Retirer des favoris",
      checkout: "Commander",
      total: "Total",
      quantity: "Quantité",
      remove: "Supprimer",
      your_cart: "Votre Panier",
      empty_cart: "Votre panier est vide",
      continue_shopping: "Continuer les Achats",
      edit_website: "Modifier le Site",
      visual_editor: "Éditeur Visuel",
      save_changes: "Enregistrer",
      global_styles: "Styles Globaux",
      primary_color: "Couleur Principale",
      accent_color: "Couleur Accent",
      font_family: "Police",
      translations: "Traductions",
      auto_translate: "Traduction automatique",
      no_translation: "Pas de traduction — utilisation de la valeur par défaut"
    },
    IT: {
      b2b_label: "Solo per clienti business (B2B)",
      information: "Informazioni",
      contact: "Contatto",
      company: "Azienda",
      code_of_conduct: "Codice di Condotta",
      faq: "FAQ",
      search_placeholder: "Cerca parti, marchi, SKU...",
      cart: "Carrello",
      wishlist: "Lista desideri",
      account: "Account",
      logout: "Disconnetti",
      admin_panel: "Pannello Admin",
      home: "Home",
      products: "Prodotti",
      categories: "Categorie",
      all_products: "Tutti i Prodotti",
      browse_catalog: "Sfoglia il Catalogo",
      request_quote: "Richiedi Preventivo",
      shop_by_category: "Acquista per Categoria",
      best_sellers: "Più Venduti",
      featured_products: "Prodotti in Evidenza",
      new_arrivals: "Novità",
      view_all: "Vedi Tutto",
      add_to_cart: "Aggiungi al Carrello",
      discover_more: "Scopri di Più",
      best_offer: "Offerta Speciale",
      new_badge: "Nuovo",
      popular: "Popolare",
      featured: "In Evidenza",
      hero_title: "Ricambi Premium per Ascensori e Scale Mobili",
      hero_subtitle: "Il tuo partner di fiducia per componenti di alta qualità.",
      fast_delivery: "Consegna Rapida",
      fast_delivery_desc: "Spedizione express mondiale",
      certified_quality: "Qualità Certificata",
      certified_quality_desc: "Solo ricambi OEM e certificati",
      products_count: "+15.000 Prodotti",
      products_count_desc: "Il più grande catalogo di ricambi",
      brands: "+50 Marchi",
      brands_desc: "Tutti i principali produttori",
      navigation: "Navigazione",
      privacy_policy: "Privacy Policy",
      terms: "Termini di Utilizzo",
      imprint: "Note Legali",
      footer_tagline: "Forniture Industriali B2B",
      footer_desc: "Il tuo partner B2B di fiducia per componenti di ascensori.",
      footer_b2b: "Solo per clienti business",
      in_stock: "Disponibile",
      out_of_stock: "Esaurito",
      add_to_wishlist: "Aggiungi ai preferiti",
      remove_from_wishlist: "Rimuovi dai preferiti",
      checkout: "Procedi",
      total: "Totale",
      quantity: "Quantità",
      remove: "Rimuovi",
      your_cart: "Il Tuo Carrello",
      empty_cart: "Il carrello è vuoto",
      continue_shopping: "Continua gli Acquisti",
      edit_website: "Modifica Sito",
      visual_editor: "Editor Visuale",
      save_changes: "Salva Modifiche",
      global_styles: "Stili Globali",
      primary_color: "Colore Primario",
      accent_color: "Colore Accento",
      font_family: "Font",
      translations: "Traduzioni",
      auto_translate: "Traduzione automatica",
      no_translation: "Nessuna traduzione — uso del valore predefinito"
    },
    AR: {
      b2b_label: "للعملاء التجاريين فقط (B2B)",
      information: "معلومات",
      contact: "اتصل بنا",
      company: "الشركة",
      code_of_conduct: "مدونة السلوك",
      faq: "الأسئلة الشائعة",
      search_placeholder: "ابحث عن قطع الغيار، الماركات، رقم الجزء...",
      cart: "السلة",
      wishlist: "قائمة الرغبات",
      account: "الحساب",
      logout: "تسجيل الخروج",
      admin_panel: "لوحة الإدارة",
      home: "الرئيسية",
      products: "المنتجات",
      categories: "الفئات",
      all_products: "جميع المنتجات",
      browse_catalog: "تصفح الكتالوج",
      request_quote: "طلب عرض سعر",
      shop_by_category: "تسوق حسب الفئة",
      best_sellers: "الأكثر مبيعاً",
      featured_products: "المنتجات المميزة",
      new_arrivals: "وصل حديثاً",
      view_all: "عرض الكل",
      add_to_cart: "أضف إلى السلة",
      discover_more: "اكتشف المزيد",
      best_offer: "أفضل عرض",
      new_badge: "جديد",
      popular: "الأكثر شعبية",
      featured: "مميز",
      hero_title: "قطع غيار متميزة للمصاعد والسلالم المتحركة",
      hero_subtitle: "شريكك الموثوق لمكونات المصاعد عالية الجودة. توصيل سريع، أسعار تنافسية، دعم متخصص.",
      fast_delivery: "توصيل سريع",
      fast_delivery_desc: "شحن سريع حول العالم",
      certified_quality: "جودة معتمدة",
      certified_quality_desc: "قطع أصلية ومعتمدة فقط",
      products_count: "+15,000 منتج",
      products_count_desc: "أكبر كتالوج قطع غيار",
      brands: "+50 ماركة",
      brands_desc: "جميع الشركات المصنعة الكبرى",
      navigation: "التنقل",
      privacy_policy: "سياسة الخصوصية",
      terms: "شروط الاستخدام",
      imprint: "بيانات الناشر",
      footer_tagline: "التوريد الصناعي للشركات",
      footer_desc: "شريكك B2B الموثوق لمكونات المصاعد والسلالم المتحركة.",
      footer_b2b: "للعملاء التجاريين فقط",
      in_stock: "متوفر",
      out_of_stock: "غير متوفر",
      add_to_wishlist: "أضف إلى المفضلة",
      remove_from_wishlist: "إزالة من المفضلة",
      checkout: "إتمام الشراء",
      total: "الإجمالي",
      quantity: "الكمية",
      remove: "حذف",
      your_cart: "سلة التسوق",
      empty_cart: "سلتك فارغة",
      continue_shopping: "مواصلة التسوق",
      edit_website: "تعديل الموقع",
      visual_editor: "المحرر المرئي",
      save_changes: "حفظ التغييرات",
      global_styles: "الأنماط العامة",
      primary_color: "اللون الأساسي",
      accent_color: "لون التمييز",
      font_family: "الخط",
      translations: "الترجمات",
      auto_translate: "ترجمة تلقائية",
      no_translation: "لا توجد ترجمة — استخدام الافتراضي"
    }
  },
  Ew = x.createContext(null);

function BR({
  children: e
}) {
  var m;
  const [t, n] = x.useState(() => localStorage.getItem("site_language") || "EN"), s = g => {
    n(g), localStorage.setItem("site_language", g)
  }, i = g => {
    var v, S;
    return ((v = Lv[t]) == null ? void 0 : v[g]) || ((S = Lv.EN) == null ? void 0 : S[g]) || g
  }, c = (g, v) => {
    var b, w, k, P, E;
    if (!g) return "";
    const S = ((b = Zl.find(j => j.code === t)) == null ? void 0 : b.dbKey) || "en",
      _ = (k = (w = g == null ? void 0 : g.translations) == null ? void 0 : w[S]) == null ? void 0 : k[v];
    if (_ && _.trim() !== "") return _;
    const C = (E = (P = g == null ? void 0 : g.translations) == null ? void 0 : P.en) == null ? void 0 : E[v];
    return C && C.trim() !== "" ? C : g[v] || ""
  }, u = ((m = Zl.find(g => g.code === t)) == null ? void 0 : m.dir) === "rtl", f = Zl.find(g => g.code === t), h = (f == null ? void 0 : f.dbKey) || "en";
  return x.useEffect(() => {
    document.documentElement.dir = u ? "rtl" : "ltr", document.documentElement.lang = t.toLowerCase()
  }, [t, u]), l.jsx(Ew.Provider, {
    value: {
      lang: t,
      setLang: s,
      t: i,
      tField: c,
      isRTL: u,
      currentLang: f,
      dbKey: h,
      LANGUAGES: Zl
    },
    children: e
  })
}

function sn() {
  const e = x.useContext(Ew);
  if (!e) throw new Error("useLanguage must be used within LanguageProvider");
  return e
}

function $R() {
  const {
    lang: e,
    setLang: t,
    t: n,
    LANGUAGES: s
  } = sn(), [i, c] = x.useState(!1), [u, f] = x.useState(!1), h = [{
    label: n("contact"),
    path: "/contact"
  }, {
    label: n("company"),
    path: "/contact"
  }, {
    label: n("code_of_conduct"),
    path: "/contact"
  }, {
    label: n("faq"),
    path: "/contact"
  }], m = s.find(g => g.code === e);
  return l.jsx("div", {
    className: "bg-slate-900 text-slate-300 text-xs border-b border-slate-700",
    children: l.jsxs("div", {
      className: "max-w-7xl mx-auto px-4 h-8 flex items-center justify-between",
      children: [l.jsx("span", {
        className: "font-medium tracking-wide uppercase text-slate-400 hidden sm:block",
        children: n("b2b_label")
      }), l.jsxs("div", {
        className: "flex items-center gap-5 ml-auto",
        children: [l.jsxs("div", {
          className: "relative",
          children: [l.jsxs("button", {
            className: "flex items-center gap-1 hover:text-white transition-colors",
            onMouseEnter: () => c(!0),
            onMouseLeave: () => c(!1),
            children: [n("information"), " ", l.jsx(Ds, {
              className: "w-3 h-3"
            })]
          }), i && l.jsx("div", {
            className: "absolute top-full left-0 bg-white text-slate-800 shadow-lg rounded-sm min-w-[170px] z-50 border border-slate-200",
            onMouseEnter: () => c(!0),
            onMouseLeave: () => c(!1),
            children: h.map(g => l.jsx(Ae, {
              to: g.path,
              className: "block px-4 py-2 hover:bg-slate-50 text-xs font-medium",
              children: g.label
            }, g.label))
          })]
        }), l.jsxs("div", {
          className: "relative",
          children: [l.jsxs("button", {
            className: "flex items-center gap-1.5 hover:text-white transition-colors",
            onMouseEnter: () => f(!0),
            onMouseLeave: () => f(!1),
            children: [l.jsx(ua, {
              className: "w-3 h-3"
            }), l.jsx("span", {
              children: m == null ? void 0 : m.flag
            }), l.jsx("span", {
              children: e
            }), l.jsx(Ds, {
              className: "w-3 h-3"
            })]
          }), u && l.jsx("div", {
            className: "absolute top-full right-0 bg-white text-slate-800 shadow-lg rounded-sm min-w-[130px] z-50 border border-slate-200",
            onMouseEnter: () => f(!0),
            onMouseLeave: () => f(!1),
            children: s.map(g => l.jsxs("button", {
              onClick: () => {
                t(g.code), f(!1)
              },
              className: `flex items-center gap-2 w-full text-left px-4 py-2 text-xs font-medium hover:bg-slate-50 ${e===g.code?"text-green-700 font-bold bg-green-50":""}`,
              children: [l.jsx("span", {
                children: g.flag
              }), l.jsx("span", {
                children: g.label
              })]
            }, g.code))
          })]
        })]
      })]
    })
  })
}
const Nf = {
  site_name: "ElevatorParts Pro",
  logo_url: "",
  hero_image_url: "",
  contact_email: "info@elevatorparts.com",
  contact_phone: "+1 (555) 123-4567",
  address: "123 Industrial Ave, Manufacturing District",
  theme: {},
  hero_translations: {}
};

function Pa() {
  const e = Tn(),
    {
      data: t,
      isLoading: n
    } = nt({
      queryKey: ["siteSettings"],
      queryFn: async () => {
        const s = await ve.entities.SiteSettings.list();
        return s.length > 0 ? {
          ...Nf,
          ...s[0]
        } : Nf
      },
      initialData: Nf,
      staleTime: 3e4
    });
  return x.useEffect(() => ve.entities.SiteSettings.subscribe(() => {
    e.invalidateQueries({
      queryKey: ["siteSettings"]
    })
  }), [e]), x.useEffect(() => {
    const s = (t == null ? void 0 : t.theme) || {},
      i = document.documentElement;
    if (s.primary_color && i.style.setProperty("--theme-primary", s.primary_color), s.accent_color && i.style.setProperty("--theme-accent", s.accent_color), s.secondary_color && i.style.setProperty("--theme-secondary", s.secondary_color), s.border_radius && i.style.setProperty("--radius", s.border_radius), s.font_family) {
      const c = s.font_family === "Cairo" ? "'Cairo', sans-serif" : `'${s.font_family}', sans-serif`;
      i.style.setProperty("--theme-font", c), document.body.style.fontFamily = c
    }
  }, [JSON.stringify(t == null ? void 0 : t.theme)]), {
    settings: t,
    isLoading: n
  }
}

function Iv() {
  const [e, t] = x.useState(""), [n, s] = x.useState(!1), i = x.useRef(null), c = D0(), {
    data: u = []
  } = nt({
    queryKey: ["searchSuggestions"],
    queryFn: () => ve.entities.Product.list("-updated_date", 100),
    staleTime: 6e4
  }), f = e.trim().length > 1 ? u.filter(m => {
    var g, v, S;
    return ((g = m.name) == null ? void 0 : g.toLowerCase().includes(e.toLowerCase())) || ((v = m.sku) == null ? void 0 : v.toLowerCase().includes(e.toLowerCase())) || ((S = m.brand) == null ? void 0 : S.toLowerCase().includes(e.toLowerCase()))
  }).slice(0, 6) : [];
  x.useEffect(() => {
    const m = g => {
      i.current && !i.current.contains(g.target) && s(!1)
    };
    return document.addEventListener("mousedown", m), () => document.removeEventListener("mousedown", m)
  }, []);
  const h = m => {
    const g = m || e;
    g.trim() && (c(`/products?search=${encodeURIComponent(g.trim())}`), s(!1), t(""))
  };
  return l.jsxs("div", {
    ref: i,
    className: "relative flex-1 max-w-2xl",
    children: [l.jsxs("div", {
      className: "flex items-center border-2 border-blue-700 rounded-sm overflow-hidden bg-white",
      children: [l.jsx(Qx, {
        className: "w-5 h-5 ml-3 text-slate-400 shrink-0"
      }), l.jsx("input", {
        type: "text",
        className: "flex-1 px-3 py-2.5 text-sm outline-none placeholder:text-slate-400",
        placeholder: "Search product, OEM number, brand...",
        value: e,
        onChange: m => {
          t(m.target.value), s(!0)
        },
        onFocus: () => s(!0),
        onKeyDown: m => m.key === "Enter" && h()
      }), e && l.jsx("button", {
        onClick: () => t(""),
        className: "px-2 text-slate-400 hover:text-slate-600",
        children: l.jsx(Jo, {
          className: "w-4 h-4"
        })
      }), l.jsx("button", {
        onClick: () => h(),
        className: "bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 text-sm font-semibold transition-colors",
        children: "Search"
      })]
    }), n && f.length > 0 && l.jsx("div", {
      className: "absolute top-full left-0 right-0 bg-white border border-slate-200 shadow-xl z-50 rounded-b-sm",
      children: f.map(m => {
        var g, v;
        return l.jsxs("button", {
          className: "w-full flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 text-left transition-colors",
          onClick: () => {
            h(m.name), c(`/product/${m.id}`), s(!1)
          },
          children: [(g = m.images) != null && g[0] ? l.jsx("img", {
            src: m.images[0],
            alt: m.name,
            className: "w-8 h-8 object-cover rounded shrink-0"
          }) : l.jsx("div", {
            className: "w-8 h-8 bg-slate-100 rounded shrink-0"
          }), l.jsxs("div", {
            className: "min-w-0",
            children: [l.jsx("p", {
              className: "text-sm font-medium text-slate-800 truncate",
              children: m.name
            }), m.sku && l.jsxs("p", {
              className: "text-xs text-slate-500",
              children: ["SKU: ", m.sku]
            })]
          }), l.jsxs("span", {
            className: "ml-auto text-sm font-bold text-blue-700 shrink-0",
            children: ["$", (v = m.price) == null ? void 0 : v.toFixed(2)]
          })]
        }, m.id)
      })
    })]
  })
}
const Pw = x.createContext(null);

function UR({
  children: e
}) {
  const [t, n] = x.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist") || "[]")
    } catch {
      return []
    }
  });
  x.useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(t))
  }, [t]);
  const s = c => {
      n(u => u.find(f => f.id === c.id) ? u.filter(f => f.id !== c.id) : [...u, c])
    },
    i = c => t.some(u => u.id === c);
  return l.jsx(Pw.Provider, {
    value: {
      items: t,
      toggle: s,
      isWishlisted: i,
      count: t.length
    },
    children: e
  })
}

function tp() {
  const e = x.useContext(Pw);
  if (!e) throw new Error("useWishlist must be used within WishlistProvider");
  return e
}
const Dv = "devilsdt2@gmail.com";

function np() {
  const {
    user: e
  } = Qc(), t = e == null ? void 0 : e.email, n = e == null ? void 0 : e.role;
  return {
    isAdmin: t === Dv || n === "admin",
    isSuperAdmin: t === Dv,
    user: e
  }
}

function zR() {
  var g;
  const {
    count: e
  } = si(), {
    count: t
  } = tp(), {
    isAdmin: n
  } = np(), {
    isAuthenticated: s,
    user: i
  } = Qc(), {
    t: c,
    isRTL: u
  } = sn(), [f, h] = x.useState(!1), m = x.useRef(null);
  return x.useEffect(() => {
    const v = S => {
      m.current && !m.current.contains(S.target) && h(!1)
    };
    return document.addEventListener("mousedown", v), () => document.removeEventListener("mousedown", v)
  }, []), l.jsxs("div", {
    className: `flex items-center gap-1 ${u?"flex-row-reverse":""}`,
    children: [l.jsxs(Ae, {
      to: "/wishlist",
      className: "relative flex flex-col items-center px-3 py-2 text-slate-700 hover:text-green-700 transition-colors group",
      children: [l.jsx(wc, {
        className: "w-5 h-5"
      }), t > 0 && l.jsx("span", {
        className: "absolute -top-0.5 right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center",
        children: t
      }), l.jsx("span", {
        className: "text-[10px] mt-0.5 font-medium hidden lg:block",
        children: c("wishlist")
      })]
    }), l.jsxs("div", {
      ref: m,
      className: "relative",
      children: [l.jsxs("button", {
        className: "flex flex-col items-center px-3 py-2 text-slate-700 hover:text-green-700 transition-colors",
        onClick: () => h(!f),
        children: [l.jsxs("div", {
          className: "flex items-center gap-1",
          children: [l.jsx(BC, {
            className: "w-5 h-5"
          }), l.jsx(Ds, {
            className: "w-3 h-3"
          })]
        }), l.jsx("span", {
          className: "text-[10px] mt-0.5 font-medium hidden lg:block",
          children: s && ((g = i == null ? void 0 : i.full_name) == null ? void 0 : g.split(" ")[0]) || c("account")
        })]
      }), f && l.jsx("div", {
        className: `absolute top-full ${u?"left-0":"right-0"} bg-white border border-slate-200 shadow-xl rounded-sm min-w-[200px] z-50 py-2`,
        children: s ? l.jsxs(l.Fragment, {
          children: [l.jsxs("div", {
            className: "px-4 py-2 border-b border-slate-100",
            children: [l.jsx("p", {
              className: "text-xs font-semibold text-slate-800",
              children: i == null ? void 0 : i.full_name
            }), l.jsx("p", {
              className: "text-xs text-slate-500",
              children: i == null ? void 0 : i.email
            })]
          }), n && l.jsxs(Ae, {
            to: "/admin",
            className: "flex items-center gap-2 px-4 py-2 text-sm text-green-700 hover:bg-green-50 font-medium",
            onClick: () => h(!1),
            children: [l.jsx(bc, {
              className: "w-4 h-4"
            }), " ", c("admin_panel")]
          }), l.jsxs("button", {
            onClick: () => ve.auth.logout(),
            className: "flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-50",
            children: [l.jsx(GN, {
              className: "w-4 h-4"
            }), " ", c("logout")]
          })]
        }) : l.jsxs(l.Fragment, {
          children: [l.jsxs("div", {
            className: "px-4 py-3 border-b border-slate-100",
            children: [l.jsx("p", {
              className: "text-xs text-slate-500 mb-2",
              children: "Sign in to your account"
            }), l.jsx("button", {
              onClick: () => {
                ve.auth.redirectToLogin(), h(!1)
              },
              className: "w-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 rounded-sm transition-colors",
              children: "Login / Register"
            })]
          }), n && l.jsxs(Ae, {
            to: "/admin",
            className: "flex items-center gap-2 px-4 py-2 text-sm text-green-700 hover:bg-green-50 font-medium",
            onClick: () => h(!1),
            children: [l.jsx(bc, {
              className: "w-4 h-4"
            }), " ", c("admin_panel")]
          })]
        })
      })]
    }), l.jsxs(Ae, {
      to: "/cart",
      className: "relative flex flex-col items-center px-3 py-2 text-slate-700 hover:text-green-700 transition-colors",
      children: [l.jsxs("div", {
        className: "relative",
        children: [l.jsx(Xo, {
          className: "w-5 h-5"
        }), e > 0 && l.jsx("span", {
          className: "absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center",
          children: e
        })]
      }), l.jsxs("span", {
        className: "text-[10px] mt-0.5 font-medium hidden lg:block",
        children: [c("cart"), " (", e, ")"]
      })]
    })]
  })
}

function Fv({
  mobile: e,
  onClose: t
}) {
  const [n, s] = x.useState(null), {
    t: i,
    tField: c,
    isRTL: u
  } = sn(), {
    data: f = []
  } = nt({
    queryKey: ["categories"],
    queryFn: () => ve.entities.Category.list("sort_order", 50),
    initialData: []
  }), h = f.filter(g => !g.parent_id).slice(0, 8), m = g => f.filter(v => v.parent_id === g);
  return e ? l.jsxs("nav", {
    className: "bg-white border-t border-slate-200",
    children: [h.map((g, v) => {
      const S = m(g.id);
      return l.jsxs("div", {
        children: [l.jsxs("button", {
          className: "w-full flex justify-between items-center px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 border-b border-slate-100",
          onClick: () => s(n === v ? null : v),
          children: [c(g, "name"), S.length > 0 && l.jsx(Ds, {
            className: `w-4 h-4 transition-transform ${n===v?"rotate-180":""}`
          })]
        }), n === v && S.length > 0 && l.jsx("div", {
          className: "bg-slate-50 px-6 pb-2",
          children: S.map(_ => l.jsx(Ae, {
            to: `/products?category=${_.id}`,
            className: "block py-1.5 text-sm text-slate-600 hover:text-green-700",
            onClick: t,
            children: c(_, "name")
          }, _.id))
        })]
      }, g.id)
    }), l.jsx(Ae, {
      to: "/products",
      className: "block px-4 py-3 text-sm font-semibold text-green-700 border-b border-slate-100",
      onClick: t,
      children: i("all_products")
    })]
  }) : l.jsx("nav", {
    className: "bg-white border-b border-slate-200 shadow-sm",
    children: l.jsx("div", {
      className: "max-w-7xl mx-auto px-4",
      children: l.jsxs("div", {
        className: `flex items-center overflow-x-auto ${u?"flex-row-reverse":""}`,
        children: [h.map((g, v) => {
          const S = m(g.id);
          return l.jsxs("div", {
            className: "relative group shrink-0",
            onMouseEnter: () => s(v),
            onMouseLeave: () => s(null),
            children: [l.jsxs(Ae, {
              to: `/products?category=${g.id}`,
              className: "flex items-center gap-1 px-3 py-3.5 text-sm font-medium text-slate-700 hover:text-green-700 whitespace-nowrap border-b-2 border-transparent hover:border-green-600 transition-colors",
              children: [c(g, "name"), S.length > 0 && l.jsx(Ds, {
                className: "w-3.5 h-3.5"
              })]
            }), n === v && S.length > 0 && l.jsxs("div", {
              className: `absolute top-full ${u?"right-0":"left-0"} bg-white border border-slate-200 shadow-xl rounded-sm min-w-[200px] z-50 py-2`,
              children: [l.jsx("div", {
                className: "px-4 py-2 border-b border-slate-100 mb-1",
                children: l.jsxs(Ae, {
                  to: `/products?category=${g.id}`,
                  className: "text-xs font-bold text-green-700 uppercase tracking-wide hover:underline",
                  children: [i("all_products"), " — ", c(g, "name")]
                })
              }), S.map(_ => l.jsx(Ae, {
                to: `/products?category=${_.id}`,
                className: "block px-4 py-2 text-sm text-slate-700 hover:bg-green-50 hover:text-green-700 transition-colors",
                children: c(_, "name")
              }, _.id))]
            })]
          }, g.id)
        }), l.jsx(Ae, {
          to: "/products",
          className: `${u?"mr-auto":"ml-auto"} px-3 py-3.5 text-sm font-semibold text-green-700 hover:underline whitespace-nowrap shrink-0`,
          children: i("all_products")
        })]
      })
    })
  })
}

function qR() {
  const {
    settings: e
  } = Pa(), {
    t,
    isRTL: n
  } = sn(), [s, i] = x.useState(!1);
  return l.jsxs("header", {
    className: "sticky top-0 z-40 bg-white shadow-md border-b-2 border-green-600",
    children: [l.jsxs("div", {
      className: "max-w-7xl mx-auto px-4 py-3",
      children: [l.jsxs("div", {
        className: `flex items-center gap-4 ${n?"flex-row-reverse":""}`,
        children: [l.jsxs(Ae, {
          to: "/",
          className: `flex items-center gap-2.5 shrink-0 ${n?"flex-row-reverse":""}`,
          children: [e.logo_url ? l.jsx("img", {
            src: e.logo_url,
            alt: e.site_name,
            className: "h-10 w-auto"
          }) : l.jsx("div", {
            className: "h-10 w-10 bg-gradient-to-br from-green-600 to-green-700 rounded flex items-center justify-center shrink-0 shadow-sm",
            children: l.jsx("span", {
              className: "text-white font-black text-xl",
              children: "E"
            })
          }), l.jsxs("div", {
            className: `hidden sm:block ${n?"text-right":""}`,
            children: [l.jsx("p", {
              className: "font-black text-slate-800 text-lg leading-tight tracking-tight",
              children: e.site_name || "ElevatorParts Pro"
            }), l.jsx("p", {
              className: "text-[10px] text-slate-400 uppercase tracking-widest font-medium",
              children: t("footer_tagline")
            })]
          })]
        }), l.jsx("div", {
          className: `hidden md:flex flex-1 ${n?"flex-row-reverse":""}`,
          children: l.jsx(Iv, {})
        }), l.jsxs("div", {
          className: `${n?"mr-auto":"ml-auto"} flex items-center gap-1`,
          children: [l.jsx(zR, {}), l.jsx("button", {
            className: "md:hidden ml-2 p-2 text-slate-700 hover:text-green-600",
            onClick: () => i(!s),
            children: s ? l.jsx(Jo, {
              className: "w-6 h-6"
            }) : l.jsx(zx, {
              className: "w-6 h-6"
            })
          })]
        })]
      }), l.jsx("div", {
        className: "mt-3 md:hidden",
        children: l.jsx(Iv, {})
      })]
    }), l.jsx("div", {
      className: "hidden md:block",
      children: l.jsx(Fv, {})
    }), s && l.jsx("div", {
      className: "md:hidden border-t border-slate-200 max-h-[70vh] overflow-y-auto",
      children: l.jsx(Fv, {
        mobile: !0,
        onClose: () => i(!1)
      })
    })]
  })
}

function VR() {
  const {
    settings: e
  } = Pa(), {
    t,
    tField: n,
    isRTL: s
  } = sn(), {
    data: i = []
  } = nt({
    queryKey: ["categories"],
    queryFn: () => ve.entities.Category.list("sort_order", 6),
    initialData: []
  }), c = i.filter(u => !u.parent_id).slice(0, 6);
  return l.jsxs("footer", {
    className: "bg-slate-900 text-slate-300",
    dir: s ? "rtl" : "ltr",
    children: [l.jsx("div", {
      className: "h-1 bg-gradient-to-r from-green-500 via-orange-500 to-blue-500"
    }), l.jsx("div", {
      className: "max-w-7xl mx-auto px-4 py-14",
      children: l.jsxs("div", {
        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10",
        children: [l.jsxs("div", {
          className: "lg:col-span-1",
          children: [l.jsxs("div", {
            className: `flex items-center gap-2.5 mb-4 ${s?"flex-row-reverse":""}`,
            children: [l.jsx("div", {
              className: "w-9 h-9 bg-gradient-to-br from-green-600 to-green-700 rounded flex items-center justify-center shrink-0",
              children: l.jsx("span", {
                className: "text-white font-black text-lg",
                children: "E"
              })
            }), l.jsxs("div", {
              className: s ? "text-right" : "",
              children: [l.jsx("p", {
                className: "font-black text-white text-base",
                children: e.site_name
              }), l.jsx("p", {
                className: "text-[10px] text-slate-500 uppercase tracking-widest",
                children: t("footer_tagline")
              })]
            })]
          }), l.jsx("p", {
            className: `text-sm text-slate-400 leading-relaxed mb-4 ${s?"text-right":""}`,
            children: t("footer_desc")
          }), l.jsxs("div", {
            className: `flex items-center gap-1 text-xs text-slate-500 ${s?"flex-row-reverse":""}`,
            children: [l.jsx(bc, {
              className: "w-3.5 h-3.5 text-green-500"
            }), l.jsx("span", {
              children: t("footer_b2b")
            })]
          })]
        }), l.jsxs("div", {
          className: s ? "text-right" : "",
          children: [l.jsx("h4", {
            className: "font-bold text-white mb-4 text-sm uppercase tracking-wider",
            children: t("navigation")
          }), l.jsx("ul", {
            className: "space-y-2.5 text-sm",
            children: [{
              labelKey: "home",
              path: "/"
            }, {
              labelKey: "all_products",
              path: "/products"
            }, {
              labelKey: "categories",
              path: "/categories"
            }, {
              labelKey: "wishlist",
              path: "/wishlist"
            }, {
              labelKey: "contact",
              path: "/contact"
            }].map(u => l.jsx("li", {
              children: l.jsx(Ae, {
                to: u.path,
                className: "text-slate-400 hover:text-green-400 transition-colors",
                children: t(u.labelKey)
              })
            }, u.labelKey))
          })]
        }), l.jsxs("div", {
          className: s ? "text-right" : "",
          children: [l.jsx("h4", {
            className: "font-bold text-white mb-4 text-sm uppercase tracking-wider",
            children: t("categories")
          }), l.jsx("ul", {
            className: "space-y-2.5 text-sm",
            children: c.map(u => l.jsx("li", {
              children: l.jsx(Ae, {
                to: `/products?category=${u.id}`,
                className: "text-slate-400 hover:text-orange-400 transition-colors",
                children: n(u, "name")
              })
            }, u.id))
          })]
        }), l.jsxs("div", {
          className: s ? "text-right" : "",
          children: [l.jsx("h4", {
            className: "font-bold text-white mb-4 text-sm uppercase tracking-wider",
            children: t("contact")
          }), l.jsxs("ul", {
            className: "space-y-3 text-sm",
            children: [e.contact_phone && l.jsxs("li", {
              className: `flex items-start gap-2.5 text-slate-400 ${s?"flex-row-reverse":""}`,
              children: [l.jsx(Kx, {
                className: "w-4 h-4 mt-0.5 shrink-0 text-green-500"
              }), l.jsx("span", {
                children: e.contact_phone
              })]
            }), e.contact_email && l.jsxs("li", {
              className: `flex items-start gap-2.5 text-slate-400 ${s?"flex-row-reverse":""}`,
              children: [l.jsx($x, {
                className: "w-4 h-4 mt-0.5 shrink-0 text-orange-500"
              }), l.jsx("span", {
                children: e.contact_email
              })]
            }), e.address && l.jsxs("li", {
              className: `flex items-start gap-2.5 text-slate-400 ${s?"flex-row-reverse":""}`,
              children: [l.jsx(Ux, {
                className: "w-4 h-4 mt-0.5 shrink-0 text-blue-500"
              }), l.jsx("span", {
                children: e.address
              })]
            })]
          })]
        })]
      })
    }), l.jsx("div", {
      className: "border-t border-slate-800",
      children: l.jsxs("div", {
        className: `max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-600 ${s?"sm:flex-row-reverse":""}`,
        children: [l.jsxs("span", {
          children: ["© ", new Date().getFullYear(), " ", e.site_name, ". All rights reserved."]
        }), l.jsxs("div", {
          className: "flex items-center gap-4",
          children: [l.jsx(Ae, {
            to: "/contact",
            className: "hover:text-slate-400 transition-colors",
            children: t("privacy_policy")
          }), l.jsx(Ae, {
            to: "/contact",
            className: "hover:text-slate-400 transition-colors",
            children: t("terms")
          }), l.jsx(Ae, {
            to: "/contact",
            className: "hover:text-slate-400 transition-colors",
            children: t("imprint")
          })]
        })]
      })
    })]
  })
}

function WR() {
  return l.jsx(BR, {
    children: l.jsx(UR, {
      children: l.jsxs("div", {
        className: "min-h-screen flex flex-col font-inter bg-slate-50",
        children: [l.jsx($R, {}), l.jsx(qR, {}), l.jsx("main", {
          className: "flex-1",
          children: l.jsx(z0, {})
        }), l.jsx(VR, {})]
      })
    })
  })
}

function HR() {
  var h, m, g, v, S, _, C, b;
  const {
    settings: e
  } = Pa(), {
    t,
    isRTL: n,
    dbKey: s
  } = sn(), i = [{
    icon: MC,
    label: t("fast_delivery"),
    desc: t("fast_delivery_desc")
  }, {
    icon: Ey,
    label: t("certified_quality"),
    desc: t("certified_quality_desc")
  }, {
    icon: Fc,
    label: t("products_count"),
    desc: t("products_count_desc")
  }, {
    icon: _N,
    label: t("brands"),
    desc: t("brands_desc")
  }], c = ((m = (h = e == null ? void 0 : e.hero_translations) == null ? void 0 : h[s]) == null ? void 0 : m.title) || ((v = (g = e == null ? void 0 : e.hero_translations) == null ? void 0 : g.en) == null ? void 0 : v.title) || t("hero_title"), u = ((_ = (S = e == null ? void 0 : e.hero_translations) == null ? void 0 : S[s]) == null ? void 0 : _.subtitle) || ((b = (C = e == null ? void 0 : e.hero_translations) == null ? void 0 : C.en) == null ? void 0 : b.subtitle) || t("hero_subtitle"), f = (e == null ? void 0 : e.hero_image_url) || "https://images.unsplash.com/photo-1615840287214-7ff58936c4cf?w=1600&q=80";
  return l.jsxs(l.Fragment, {
    children: [l.jsxs("section", {
      className: "relative bg-gradient-to-br from-slate-900 via-green-950 to-slate-900 overflow-hidden",
      style: {
        minHeight: 420
      },
      children: [l.jsx("div", {
        className: "absolute inset-0 opacity-5",
        style: {
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }
      }), l.jsx("div", {
        className: "absolute inset-0",
        children: l.jsx("img", {
          src: f,
          alt: "Elevator machinery",
          className: "w-full h-full object-cover opacity-15"
        })
      }), l.jsx("div", {
        className: "absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-orange-500 to-blue-500"
      }), l.jsxs("div", {
        className: `relative max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12 ${n?"md:flex-row-reverse":""}`,
        children: [l.jsxs("div", {
          className: `flex-1 text-white ${n?"text-right":""}`,
          children: [l.jsxs("div", {
            className: "inline-flex items-center gap-2 bg-green-600/30 border border-green-500/40 text-green-200 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide",
            children: [l.jsx(Ey, {
              className: "w-3.5 h-3.5"
            }), " Trusted B2B Supplier"]
          }), l.jsx("h1", {
            className: "font-black text-4xl md:text-5xl lg:text-6xl leading-tight mb-5",
            children: c
          }), l.jsx("p", {
            className: "text-slate-300 text-lg md:text-xl mb-8 max-w-xl leading-relaxed",
            children: u
          }), l.jsxs("div", {
            className: `flex flex-wrap gap-3 ${n?"justify-end":""}`,
            children: [l.jsxs(Ae, {
              to: "/products",
              className: "inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 text-white font-bold px-7 py-3.5 rounded-sm transition-all shadow-lg",
              children: [t("browse_catalog"), " ", l.jsx(Go, {
                className: `w-4 h-4 ${n?"rotate-180":""}`
              })]
            }), l.jsx(Ae, {
              to: "/contact",
              className: "inline-flex items-center gap-2 border border-white/30 text-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-sm transition-colors",
              children: t("request_quote")
            })]
          })]
        }), l.jsx("div", {
          className: "hidden lg:grid grid-cols-2 gap-4 shrink-0",
          children: [{
            value: "15,000+",
            label: t("products")
          }, {
            value: "50+",
            label: t("brands")
          }, {
            value: "10,000+",
            label: "Customers"
          }, {
            value: "24h",
            label: t("fast_delivery")
          }].map(w => l.jsxs("div", {
            className: "bg-white/10 backdrop-blur border border-white/10 rounded-sm px-6 py-4 text-center text-white",
            children: [l.jsx("p", {
              className: "text-3xl font-black text-orange-400",
              children: w.value
            }), l.jsx("p", {
              className: "text-xs uppercase tracking-widest text-slate-300 mt-1",
              children: w.label
            })]
          }, w.label))
        })]
      })]
    }), l.jsx("div", {
      className: "bg-gradient-to-r from-green-700 to-green-600 text-white",
      children: l.jsx("div", {
        className: "max-w-7xl mx-auto px-4 py-4",
        children: l.jsx("div", {
          className: `grid grid-cols-2 md:grid-cols-4 gap-4 ${n?"direction-rtl":""}`,
          children: i.map(({
            icon: w,
            label: k,
            desc: P
          }) => l.jsxs("div", {
            className: `flex items-center gap-3 ${n?"flex-row-reverse text-right":""}`,
            children: [l.jsx("div", {
              className: "bg-white/15 rounded p-2 shrink-0",
              children: l.jsx(w, {
                className: "w-5 h-5"
              })
            }), l.jsxs("div", {
              children: [l.jsx("p", {
                className: "font-bold text-sm",
                children: k
              }), l.jsx("p", {
                className: "text-[11px] text-green-100",
                children: P
              })]
            })]
          }, k))
        })
      })
    })]
  })
}

function tn({
  className: e,
  ...t
}) {
  return l.jsx("div", {
    className: Ee("animate-pulse rounded-md bg-primary/10", e),
    ...t
  })
}
const Bv = ["bg-blue-50 hover:bg-blue-100", "bg-slate-50 hover:bg-slate-100", "bg-amber-50 hover:bg-amber-100", "bg-cyan-50 hover:bg-cyan-100", "bg-indigo-50 hover:bg-indigo-100", "bg-green-50 hover:bg-green-100", "bg-rose-50 hover:bg-rose-100", "bg-purple-50 hover:bg-purple-100"];

function KR() {
  const {
    isRTL: e,
    tField: t
  } = sn(), {
    data: n = [],
    isLoading: s
  } = nt({
    queryKey: ["categories"],
    queryFn: () => ve.entities.Category.list("sort_order", 20),
    initialData: []
  });
  if (s) return l.jsx("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4",
    children: Array(8).fill(0).map((c, u) => l.jsx(tn, {
      className: "h-32 rounded-sm"
    }, u))
  });
  const i = n.filter(c => !c.parent_id);
  return l.jsx("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4",
    children: i.map((c, u) => l.jsxs(Ae, {
      to: `/products?category=${c.id}`,
      className: `group relative ${Bv[u%Bv.length]} border border-slate-200 rounded-sm p-5 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-blue-300`,
      children: [c.image_url ? l.jsx("img", {
        src: c.image_url,
        alt: t(c, "name"),
        className: "w-14 h-14 object-cover rounded mb-3"
      }) : l.jsx("div", {
        className: "w-14 h-14 bg-blue-700/10 rounded-full flex items-center justify-center mb-3",
        children: l.jsx(Bx, {
          className: "w-7 h-7 text-blue-700"
        })
      }), l.jsx("h3", {
        className: "font-bold text-sm text-slate-800 group-hover:text-blue-700 transition-colors leading-tight",
        children: t(c, "name")
      }), t(c, "description") && l.jsx("p", {
        className: "text-xs text-slate-500 mt-1 line-clamp-2",
        children: t(c, "description")
      })]
    }, c.id))
  })
}

function QR(e) {
  if (typeof document > "u") return;
  let t = document.head || document.getElementsByTagName("head")[0],
    n = document.createElement("style");
  n.type = "text/css", t.appendChild(n), n.styleSheet ? n.styleSheet.cssText = e : n.appendChild(document.createTextNode(e))
}
Array(12).fill(0);
let fh = 1;
class YR {
  constructor() {
    this.subscribe = t => (this.subscribers.push(t), () => {
      const n = this.subscribers.indexOf(t);
      this.subscribers.splice(n, 1)
    }), this.publish = t => {
      this.subscribers.forEach(n => n(t))
    }, this.addToast = t => {
      this.publish(t), this.toasts = [...this.toasts, t]
    }, this.create = t => {
      var n;
      const {
        message: s,
        ...i
      } = t, c = typeof(t == null ? void 0 : t.id) == "number" || ((n = t.id) == null ? void 0 : n.length) > 0 ? t.id : fh++, u = this.toasts.find(h => h.id === c), f = t.dismissible === void 0 ? !0 : t.dismissible;
      return this.dismissedToasts.has(c) && this.dismissedToasts.delete(c), u ? this.toasts = this.toasts.map(h => h.id === c ? (this.publish({
        ...h,
        ...t,
        id: c,
        title: s
      }), {
        ...h,
        ...t,
        id: c,
        dismissible: f,
        title: s
      }) : h) : this.addToast({
        title: s,
        ...i,
        dismissible: f,
        id: c
      }), c
    }, this.dismiss = t => (t ? (this.dismissedToasts.add(t), requestAnimationFrame(() => this.subscribers.forEach(n => n({
      id: t,
      dismiss: !0
    })))) : this.toasts.forEach(n => {
      this.subscribers.forEach(s => s({
        id: n.id,
        dismiss: !0
      }))
    }), t), this.message = (t, n) => this.create({
      ...n,
      message: t
    }), this.error = (t, n) => this.create({
      ...n,
      message: t,
      type: "error"
    }), this.success = (t, n) => this.create({
      ...n,
      type: "success",
      message: t
    }), this.info = (t, n) => this.create({
      ...n,
      type: "info",
      message: t
    }), this.warning = (t, n) => this.create({
      ...n,
      type: "warning",
      message: t
    }), this.loading = (t, n) => this.create({
      ...n,
      type: "loading",
      message: t
    }), this.promise = (t, n) => {
      if (!n) return;
      let s;
      n.loading !== void 0 && (s = this.create({
        ...n,
        promise: t,
        type: "loading",
        message: n.loading,
        description: typeof n.description != "function" ? n.description : void 0
      }));
      const i = Promise.resolve(t instanceof Function ? t() : t);
      let c = s !== void 0,
        u;
      const f = i.then(async m => {
          if (u = ["resolve", m], Zt.isValidElement(m)) c = !1, this.create({
            id: s,
            type: "default",
            message: m
          });
          else if (XR(m) && !m.ok) {
            c = !1;
            const v = typeof n.error == "function" ? await n.error(`HTTP error! status: ${m.status}`) : n.error,
              S = typeof n.description == "function" ? await n.description(`HTTP error! status: ${m.status}`) : n.description,
              C = typeof v == "object" && !Zt.isValidElement(v) ? v : {
                message: v
              };
            this.create({
              id: s,
              type: "error",
              description: S,
              ...C
            })
          } else if (m instanceof Error) {
            c = !1;
            const v = typeof n.error == "function" ? await n.error(m) : n.error,
              S = typeof n.description == "function" ? await n.description(m) : n.description,
              C = typeof v == "object" && !Zt.isValidElement(v) ? v : {
                message: v
              };
            this.create({
              id: s,
              type: "error",
              description: S,
              ...C
            })
          } else if (n.success !== void 0) {
            c = !1;
            const v = typeof n.success == "function" ? await n.success(m) : n.success,
              S = typeof n.description == "function" ? await n.description(m) : n.description,
              C = typeof v == "object" && !Zt.isValidElement(v) ? v : {
                message: v
              };
            this.create({
              id: s,
              type: "success",
              description: S,
              ...C
            })
          }
        }).catch(async m => {
          if (u = ["reject", m], n.error !== void 0) {
            c = !1;
            const g = typeof n.error == "function" ? await n.error(m) : n.error,
              v = typeof n.description == "function" ? await n.description(m) : n.description,
              _ = typeof g == "object" && !Zt.isValidElement(g) ? g : {
                message: g
              };
            this.create({
              id: s,
              type: "error",
              description: v,
              ..._
            })
          }
        }).finally(() => {
          c && (this.dismiss(s), s = void 0), n.finally == null || n.finally.call(n)
        }),
        h = () => new Promise((m, g) => f.then(() => u[0] === "reject" ? g(u[1]) : m(u[1])).catch(g));
      return typeof s != "string" && typeof s != "number" ? {
        unwrap: h
      } : Object.assign(s, {
        unwrap: h
      })
    }, this.custom = (t, n) => {
      const s = (n == null ? void 0 : n.id) || fh++;
      return this.create({
        jsx: t(s),
        id: s,
        ...n
      }), s
    }, this.getActiveToasts = () => this.toasts.filter(t => !this.dismissedToasts.has(t.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = new Set
  }
}
const pn = new YR,
  GR = (e, t) => {
    const n = (t == null ? void 0 : t.id) || fh++;
    return pn.addToast({
      title: e,
      ...t,
      id: n
    }), n
  },
  XR = e => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number",
  JR = GR,
  ZR = () => pn.toasts,
  eT = () => pn.getActiveToasts(),
  ut = Object.assign(JR, {
    success: pn.success,
    info: pn.info,
    warning: pn.warning,
    error: pn.error,
    custom: pn.custom,
    message: pn.message,
    promise: pn.promise,
    dismiss: pn.dismiss,
    loading: pn.loading
  }, {
    getHistory: ZR,
    getToasts: eT
  });
QR("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");

function rp({
  product: e
}) {
  var g, v;
  const {
    addItem: t
  } = si(), {
    toggle: n,
    isWishlisted: s
  } = tp(), {
    t: i,
    tField: c
  } = sn(), u = s(e.id), f = c(e, "name"), h = S => {
    S.preventDefault(), S.stopPropagation(), t(e), ut.success(`${f} added to cart`)
  }, m = S => {
    S.preventDefault(), S.stopPropagation(), n(e)
  };
  return l.jsx(Ae, {
    to: `/product/${e.id}`,
    className: "group block",
    children: l.jsxs("div", {
      className: "bg-white border border-slate-200 overflow-hidden hover:shadow-md hover:border-blue-300 transition-all duration-200 rounded-sm",
      children: [l.jsxs("div", {
        className: "relative overflow-hidden bg-slate-50",
        style: {
          aspectRatio: "1 / 1"
        },
        children: [(g = e.images) != null && g[0] ? l.jsx("img", {
          src: e.images[0],
          alt: f,
          className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        }) : l.jsx("div", {
          className: "w-full h-full flex items-center justify-center text-4xl text-slate-300",
          children: "📦"
        }), l.jsxs("div", {
          className: "absolute top-2 left-2 flex flex-col gap-1",
          children: [e.is_new && l.jsx("span", {
            className: "bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 uppercase tracking-wide",
            children: i("new_badge")
          }), e.is_bestseller && l.jsx("span", {
            className: "bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 uppercase tracking-wide",
            children: i("popular")
          })]
        }), l.jsx("button", {
          onClick: m,
          className: "absolute top-2 right-2 bg-white rounded-full w-7 h-7 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50",
          children: l.jsx(wc, {
            className: `w-3.5 h-3.5 ${u?"fill-red-500 text-red-500":"text-slate-400"}`
          })
        })]
      }), l.jsxs("div", {
        className: "p-3.5",
        children: [e.brand && l.jsx("p", {
          className: "text-[10px] text-slate-400 font-semibold uppercase tracking-widest mb-1",
          children: e.brand
        }), l.jsx("h3", {
          className: "font-semibold text-slate-800 text-sm leading-snug line-clamp-2 mb-2 group-hover:text-blue-700 transition-colors",
          children: f
        }), e.sku && l.jsxs("p", {
          className: "text-[10px] text-slate-400 mb-2",
          children: ["SKU: ", e.sku]
        }), l.jsxs("div", {
          className: "flex items-center justify-between mt-auto",
          children: [l.jsxs("span", {
            className: "font-black text-blue-700 text-lg",
            children: ["$", (v = e.price) == null ? void 0 : v.toFixed(2)]
          }), l.jsx("button", {
            onClick: h,
            className: "bg-blue-700 hover:bg-blue-800 text-white p-1.5 rounded-sm transition-colors",
            title: "Add to cart",
            children: l.jsx(Xo, {
              className: "w-4 h-4"
            })
          })]
        })]
      })]
    })
  })
}
const $v = {
  green: "bg-green-600",
  orange: "bg-orange-500",
  blue: "bg-blue-600"
};

function Cf({
  title: e,
  products: t = [],
  isLoading: n,
  linkTo: s,
  accentColor: i = "green"
}) {
  const {
    t: c,
    isRTL: u
  } = sn(), f = $v[i] || $v.green;
  return n ? l.jsxs("section", {
    children: [l.jsxs("div", {
      className: "flex items-center justify-between mb-5",
      children: [l.jsx(tn, {
        className: "h-7 w-48"
      }), l.jsx(tn, {
        className: "h-5 w-20"
      })]
    }), l.jsx("div", {
      className: "grid grid-cols-2 md:grid-cols-4 gap-4",
      children: Array(4).fill(0).map((h, m) => l.jsx(tn, {
        className: "h-64 rounded-sm"
      }, m))
    })]
  }) : !t || t.length === 0 ? null : l.jsxs("section", {
    children: [l.jsxs("div", {
      className: `flex items-center justify-between mb-5 ${u?"flex-row-reverse":""}`,
      children: [l.jsxs("h2", {
        className: `text-xl font-bold text-slate-800 flex items-center gap-2 ${u?"flex-row-reverse":""}`,
        children: [l.jsx("span", {
          className: `w-1 h-6 ${f} rounded-full inline-block`
        }), e]
      }), s && l.jsxs(Ae, {
        to: s,
        className: `text-sm text-green-700 hover:underline font-medium flex items-center gap-1 ${u?"flex-row-reverse":""}`,
        children: [c("view_all"), " ", l.jsx(Go, {
          className: `w-3.5 h-3.5 ${u?"rotate-180":""}`
        })]
      })]
    }), l.jsx("div", {
      className: "grid grid-cols-2 md:grid-cols-4 gap-4",
      children: t.slice(0, 4).map(h => l.jsx(rp, {
        product: h
      }, h.id))
    })]
  })
}
const tT = {
  best_offer: {
    label_key: "best_offer",
    icon: Jx,
    bg: "bg-orange-500"
  },
  new: {
    label_key: "new_badge",
    icon: kC,
    bg: "bg-green-600"
  },
  popular: {
    label_key: "popular",
    icon: Gx,
    bg: "bg-blue-600"
  },
  featured: {
    label_key: "featured",
    icon: RC,
    bg: "bg-amber-500"
  }
};

function nT() {
  var k, P;
  const {
    t: e,
    tField: t,
    isRTL: n
  } = sn(), [s, i] = x.useState(0), [c, u] = x.useState(!1), {
    data: f = []
  } = nt({
    queryKey: ["allProducts"],
    queryFn: () => ve.entities.Product.list("-created_date", 50),
    initialData: []
  }), h = f.filter(E => E.in_slider).length > 0 ? f.filter(E => E.in_slider) : f.filter(E => E.is_bestseller || E.is_featured).slice(0, 6), m = x.useCallback(E => {
    c || !h.length || (u(!0), setTimeout(() => {
      i(E), u(!1)
    }, 300))
  }, [c, h.length]), g = x.useCallback(() => m((s + 1) % h.length), [s, h.length, m]), v = x.useCallback(() => m((s - 1 + h.length) % h.length), [s, h.length, m]);
  if (x.useEffect(() => {
      if (h.length < 2) return;
      const E = setInterval(g, 5e3);
      return () => clearInterval(E)
    }, [g, h.length]), !h.length) return null;
  const S = h[s],
    _ = S.slider_badge ? tT[S.slider_badge] : null,
    C = _ == null ? void 0 : _.icon,
    b = t(S, "name"),
    w = t(S, "description");
  return l.jsxs("section", {
    className: "relative overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm",
    style: {
      minHeight: 520
    },
    children: [l.jsxs("div", {
      className: `transition-opacity duration-300 ${c?"opacity-0":"opacity-100"} flex flex-col h-full`,
      style: {
        minHeight: 520
      },
      children: [l.jsxs("div", {
        className: "relative bg-gradient-to-br from-slate-800 to-slate-900 flex-shrink-0",
        style: {
          height: 280
        },
        children: [(k = S.images) != null && k[0] ? l.jsx("img", {
          src: S.images[0],
          alt: b,
          className: "w-full h-full object-cover opacity-80"
        }) : l.jsx("div", {
          className: "w-full h-full flex items-center justify-center text-6xl text-slate-600",
          children: "📦"
        }), l.jsx("div", {
          className: "absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"
        }), _ && l.jsxs("div", {
          className: `absolute top-4 ${n?"right-4":"left-4"} flex items-center gap-1.5 ${_.bg} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg`,
          children: [l.jsx(C, {
            className: "w-3.5 h-3.5"
          }), e(_.label_key)]
        }), h.length > 1 && l.jsxs(l.Fragment, {
          children: [l.jsx("button", {
            onClick: n ? g : v,
            className: `absolute top-1/2 -translate-y-1/2 ${n?"right-3":"left-3"} bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-1.5 transition-all`,
            children: l.jsx(jN, {
              className: "w-4 h-4"
            })
          }), l.jsx("button", {
            onClick: n ? v : g,
            className: `absolute top-1/2 -translate-y-1/2 ${n?"left-3":"right-3"} bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-1.5 transition-all`,
            children: l.jsx(PN, {
              className: "w-4 h-4"
            })
          })]
        })]
      }), l.jsxs("div", {
        className: "p-5 flex flex-col flex-1",
        children: [S.brand && l.jsx("p", {
          className: "text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-1",
          children: S.brand
        }), l.jsx("h3", {
          className: "font-bold text-slate-800 text-base leading-snug line-clamp-2 mb-2",
          children: b
        }), w && l.jsx("p", {
          className: "text-sm text-slate-500 line-clamp-3 mb-4 leading-relaxed",
          children: w
        }), l.jsxs("div", {
          className: "mt-auto",
          children: [l.jsxs("p", {
            className: "font-black text-2xl text-blue-700 mb-3",
            children: ["$", (P = S.price) == null ? void 0 : P.toFixed(2)]
          }), l.jsxs(Ae, {
            to: `/product/${S.id}`,
            className: "w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-bold py-2.5 rounded-sm transition-all shadow-md text-sm",
            children: [e("discover_more"), " ", l.jsx(Go, {
              className: "w-4 h-4"
            })]
          })]
        })]
      })]
    }), h.length > 1 && l.jsx("div", {
      className: "absolute bottom-16 left-0 right-0 flex justify-center gap-1.5",
      children: h.map((E, j) => l.jsx("button", {
        onClick: () => m(j),
        className: `rounded-full transition-all ${j===s?"w-5 h-1.5 bg-blue-600":"w-1.5 h-1.5 bg-slate-300"}`
      }, j))
    })]
  })
}

function rT() {
  const {
    t: e
  } = sn(), t = Tn();
  x.useEffect(() => {
    const f = ve.entities.Product.subscribe(() => {
        t.invalidateQueries({
          queryKey: ["allProducts"]
        })
      }),
      h = ve.entities.Category.subscribe(() => {
        t.invalidateQueries({
          queryKey: ["categories"]
        })
      });
    return () => {
      f(), h()
    }
  }, [t]);
  const {
    data: n = [],
    isLoading: s
  } = nt({
    queryKey: ["allProducts"],
    queryFn: () => ve.entities.Product.list("-created_date", 50),
    initialData: []
  }), i = n.filter(f => f.is_featured), c = n.filter(f => f.is_bestseller), u = n.filter(f => f.is_new);
  return l.jsxs("div", {
    children: [l.jsx(HR, {}), l.jsxs("div", {
      className: "max-w-7xl mx-auto px-4 py-12",
      children: [l.jsxs("div", {
        className: "grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14",
        children: [l.jsxs("div", {
          className: "lg:col-span-2",
          children: [l.jsx("div", {
            className: "flex items-center justify-between mb-5",
            children: l.jsxs("h2", {
              className: "text-xl font-bold text-slate-800 flex items-center gap-2",
              children: [l.jsx("span", {
                className: "w-1 h-6 bg-green-600 rounded-full inline-block"
              }), e("shop_by_category")]
            })
          }), l.jsx(KR, {})]
        }), l.jsxs("div", {
          className: "lg:col-span-1",
          children: [l.jsx("div", {
            className: "flex items-center justify-between mb-5",
            children: l.jsxs("h2", {
              className: "text-xl font-bold text-slate-800 flex items-center gap-2",
              children: [l.jsx("span", {
                className: "w-1 h-6 bg-orange-500 rounded-full inline-block"
              }), e("best_offer")]
            })
          }), l.jsx(nT, {})]
        })]
      }), l.jsxs("div", {
        className: "space-y-14",
        children: [l.jsx(Cf, {
          title: e("best_sellers"),
          products: c,
          isLoading: s,
          linkTo: "/products?filter=bestseller",
          accentColor: "orange"
        }), l.jsx(Cf, {
          title: e("featured_products"),
          products: i,
          isLoading: s,
          linkTo: "/products?filter=featured",
          accentColor: "blue"
        }), l.jsx(Cf, {
          title: e("new_arrivals"),
          products: u,
          isLoading: s,
          linkTo: "/products?filter=new",
          accentColor: "green"
        })]
      })]
    })]
  })
}

function sT({
  products: e,
  isLoading: t
}) {
  return t ? l.jsx("div", {
    className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
    children: Array(8).fill(0).map((n, s) => l.jsxs("div", {
      className: "bg-card rounded-xl border border-border overflow-hidden",
      children: [l.jsx(tn, {
        className: "aspect-square"
      }), l.jsxs("div", {
        className: "p-4 space-y-2",
        children: [l.jsx(tn, {
          className: "h-3 w-16"
        }), l.jsx(tn, {
          className: "h-4 w-full"
        }), l.jsx(tn, {
          className: "h-5 w-20"
        })]
      })]
    }, s))
  }) : e != null && e.length ? l.jsx("div", {
    className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
    children: e.map(n => l.jsx(rp, {
      product: n
    }, n.id))
  }) : l.jsxs("div", {
    className: "text-center py-16",
    children: [l.jsx("p", {
      className: "text-4xl mb-3",
      children: "📦"
    }), l.jsx("p", {
      className: "text-muted-foreground",
      children: "No products found"
    })]
  })
}

function Uv(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t)
}

function oi(...e) {
  return t => {
    let n = !1;
    const s = e.map(i => {
      const c = Uv(i, t);
      return !n && typeof c == "function" && (n = !0), c
    });
    if (n) return () => {
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        typeof c == "function" ? c() : Uv(e[i], null)
      }
    }
  }
}

function Ve(...e) {
  return x.useCallback(oi(...e), e)
}
var oT = Symbol.for("react.lazy"),
  jc = Ic[" use ".trim().toString()];

function iT(e) {
  return typeof e == "object" && e !== null && "then" in e
}

function Rw(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === oT && "_payload" in e && iT(e._payload)
}

function sp(e) {
  const t = lT(e),
    n = x.forwardRef((s, i) => {
      let {
        children: c,
        ...u
      } = s;
      Rw(c) && typeof jc == "function" && (c = jc(c._payload));
      const f = x.Children.toArray(c),
        h = f.find(uT);
      if (h) {
        const m = h.props.children,
          g = f.map(v => v === h ? x.Children.count(m) > 1 ? x.Children.only(null) : x.isValidElement(m) ? m.props.children : null : v);
        return l.jsx(t, {
          ...u,
          ref: i,
          children: x.isValidElement(m) ? x.cloneElement(m, void 0, g) : null
        })
      }
      return l.jsx(t, {
        ...u,
        ref: i,
        children: c
      })
    });
  return n.displayName = `${e}.Slot`, n
}
var aT = sp("Slot");

function lT(e) {
  const t = x.forwardRef((n, s) => {
    let {
      children: i,
      ...c
    } = n;
    if (Rw(i) && typeof jc == "function" && (i = jc(i._payload)), x.isValidElement(i)) {
      const u = fT(i),
        f = dT(c, i.props);
      return i.type !== x.Fragment && (f.ref = s ? oi(s, u) : u), x.cloneElement(i, f)
    }
    return x.Children.count(i) > 1 ? x.Children.only(null) : null
  });
  return t.displayName = `${e}.SlotClone`, t
}
var cT = Symbol("radix.slottable");

function uT(e) {
  return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === cT
}

function dT(e, t) {
  const n = {
    ...t
  };
  for (const s in t) {
    const i = e[s],
      c = t[s];
    /^on[A-Z]/.test(s) ? i && c ? n[s] = (...f) => {
      const h = c(...f);
      return i(...f), h
    } : i && (n[s] = i) : s === "style" ? n[s] = {
      ...i,
      ...c
    } : s === "className" && (n[s] = [i, c].filter(Boolean).join(" "))
  }
  return {
    ...e,
    ...n
  }
}

function fT(e) {
  var s, i;
  let t = (s = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : s.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var hT = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
  pT = hT.reduce((e, t) => {
    const n = sp(`Primitive.${t}`),
      s = x.forwardRef((i, c) => {
        const {
          asChild: u,
          ...f
        } = i, h = u ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), l.jsx(h, {
          ...f,
          ref: c
        })
      });
    return s.displayName = `Primitive.${t}`, {
      ...e,
      [t]: s
    }
  }, {}),
  mT = "Label",
  Tw = x.forwardRef((e, t) => l.jsx(pT.label, {
    ...e,
    ref: t,
    onMouseDown: n => {
      var i;
      n.target.closest("button, input, select, textarea") || ((i = e.onMouseDown) == null || i.call(e, n), !n.defaultPrevented && n.detail > 1 && n.preventDefault())
    }
  }));
Tw.displayName = mT;
var Ow = Tw;
const gT = Dc("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"),
  Re = x.forwardRef(({
    className: e,
    ...t
  }, n) => l.jsx(Ow, {
    ref: n,
    className: Ee(gT(), e),
    ...t
  }));
Re.displayName = Ow.displayName;

function yT(e, t) {
  const n = x.createContext(t),
    s = c => {
      const {
        children: u,
        ...f
      } = c, h = x.useMemo(() => f, Object.values(f));
      return l.jsx(n.Provider, {
        value: h,
        children: u
      })
    };
  s.displayName = e + "Provider";

  function i(c) {
    const u = x.useContext(n);
    if (u) return u;
    if (t !== void 0) return t;
    throw new Error(`\`${c}\` must be used within \`${e}\``)
  }
  return [s, i]
}

function Gs(e, t = []) {
  let n = [];

  function s(c, u) {
    const f = x.createContext(u),
      h = n.length;
    n = [...n, u];
    const m = v => {
      var k;
      const {
        scope: S,
        children: _,
        ...C
      } = v, b = ((k = S == null ? void 0 : S[e]) == null ? void 0 : k[h]) || f, w = x.useMemo(() => C, Object.values(C));
      return l.jsx(b.Provider, {
        value: w,
        children: _
      })
    };
    m.displayName = c + "Provider";

    function g(v, S) {
      var b;
      const _ = ((b = S == null ? void 0 : S[e]) == null ? void 0 : b[h]) || f,
        C = x.useContext(_);
      if (C) return C;
      if (u !== void 0) return u;
      throw new Error(`\`${v}\` must be used within \`${c}\``)
    }
    return [m, g]
  }
  const i = () => {
    const c = n.map(u => x.createContext(u));
    return function(f) {
      const h = (f == null ? void 0 : f[e]) || c;
      return x.useMemo(() => ({
        [`__scope${e}`]: {
          ...f,
          [e]: h
        }
      }), [f, h])
    }
  };
  return i.scopeName = e, [s, vT(i, ...t)]
}

function vT(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const s = e.map(i => ({
      useScope: i(),
      scopeName: i.scopeName
    }));
    return function(c) {
      const u = s.reduce((f, {
        useScope: h,
        scopeName: m
      }) => {
        const v = h(c)[`__scope${m}`];
        return {
          ...f,
          ...v
        }
      }, {});
      return x.useMemo(() => ({
        [`__scope${t.scopeName}`]: u
      }), [u])
    }
  };
  return n.scopeName = t.scopeName, n
}

function $e(e, t, {
  checkForDefaultPrevented: n = !0
} = {}) {
  return function(i) {
    if (e == null || e(i), n === !1 || !i.defaultPrevented) return t == null ? void 0 : t(i)
  }
}
var Mt = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {},
  xT = Ic[" useInsertionEffect ".trim().toString()] || Mt;

function Ko({
  prop: e,
  defaultProp: t,
  onChange: n = () => {},
  caller: s
}) {
  const [i, c, u] = wT({
    defaultProp: t,
    onChange: n
  }), f = e !== void 0, h = f ? e : i;
  {
    const g = x.useRef(e !== void 0);
    x.useEffect(() => {
      const v = g.current;
      v !== f && console.warn(`${s} is changing from ${v?"controlled":"uncontrolled"} to ${f?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), g.current = f
    }, [f, s])
  }
  const m = x.useCallback(g => {
    var v;
    if (f) {
      const S = bT(g) ? g(e) : g;
      S !== e && ((v = u.current) == null || v.call(u, S))
    } else c(g)
  }, [f, e, c, u]);
  return [h, m]
}

function wT({
  defaultProp: e,
  onChange: t
}) {
  const [n, s] = x.useState(e), i = x.useRef(n), c = x.useRef(t);
  return xT(() => {
    c.current = t
  }, [t]), x.useEffect(() => {
    var u;
    i.current !== n && ((u = c.current) == null || u.call(c, n), i.current = n)
  }, [n, i]), [n, s, c]
}

function bT(e) {
  return typeof e == "function"
}

function Yc(e) {
  const t = x.useRef({
    value: e,
    previous: e
  });
  return x.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e])
}

function Gc(e) {
  const [t, n] = x.useState(void 0);
  return Mt(() => {
    if (e) {
      n({
        width: e.offsetWidth,
        height: e.offsetHeight
      });
      const s = new ResizeObserver(i => {
        if (!Array.isArray(i) || !i.length) return;
        const c = i[0];
        let u, f;
        if ("borderBoxSize" in c) {
          const h = c.borderBoxSize,
            m = Array.isArray(h) ? h[0] : h;
          u = m.inlineSize, f = m.blockSize
        } else u = e.offsetWidth, f = e.offsetHeight;
        n({
          width: u,
          height: f
        })
      });
      return s.observe(e, {
        box: "border-box"
      }), () => s.unobserve(e)
    } else n(void 0)
  }, [e]), t
}

function ST(e, t) {
  return x.useReducer((n, s) => t[n][s] ?? n, e)
}
var Ra = e => {
  const {
    present: t,
    children: n
  } = e, s = _T(t), i = typeof n == "function" ? n({
    present: s.isPresent
  }) : x.Children.only(n), c = Ve(s.ref, NT(i));
  return typeof n == "function" || s.isPresent ? x.cloneElement(i, {
    ref: c
  }) : null
};
Ra.displayName = "Presence";

function _T(e) {
  const [t, n] = x.useState(), s = x.useRef(null), i = x.useRef(e), c = x.useRef("none"), u = e ? "mounted" : "unmounted", [f, h] = ST(u, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return x.useEffect(() => {
    const m = ec(s.current);
    c.current = f === "mounted" ? m : "none"
  }, [f]), Mt(() => {
    const m = s.current,
      g = i.current;
    if (g !== e) {
      const S = c.current,
        _ = ec(m);
      e ? h("MOUNT") : _ === "none" || (m == null ? void 0 : m.display) === "none" ? h("UNMOUNT") : h(g && S !== _ ? "ANIMATION_OUT" : "UNMOUNT"), i.current = e
    }
  }, [e, h]), Mt(() => {
    if (t) {
      let m;
      const g = t.ownerDocument.defaultView ?? window,
        v = _ => {
          const b = ec(s.current).includes(CSS.escape(_.animationName));
          if (_.target === t && b && (h("ANIMATION_END"), !i.current)) {
            const w = t.style.animationFillMode;
            t.style.animationFillMode = "forwards", m = g.setTimeout(() => {
              t.style.animationFillMode === "forwards" && (t.style.animationFillMode = w)
            })
          }
        },
        S = _ => {
          _.target === t && (c.current = ec(s.current))
        };
      return t.addEventListener("animationstart", S), t.addEventListener("animationcancel", v), t.addEventListener("animationend", v), () => {
        g.clearTimeout(m), t.removeEventListener("animationstart", S), t.removeEventListener("animationcancel", v), t.removeEventListener("animationend", v)
      }
    } else h("ANIMATION_END")
  }, [t, h]), {
    isPresent: ["mounted", "unmountSuspended"].includes(f),
    ref: x.useCallback(m => {
      s.current = m ? getComputedStyle(m) : null, n(m)
    }, [])
  }
}

function ec(e) {
  return (e == null ? void 0 : e.animationName) || "none"
}

function NT(e) {
  var s, i;
  let t = (s = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : s.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function CT(e) {
  const t = kT(e),
    n = x.forwardRef((s, i) => {
      const {
        children: c,
        ...u
      } = s, f = x.Children.toArray(c), h = f.find(ET);
      if (h) {
        const m = h.props.children,
          g = f.map(v => v === h ? x.Children.count(m) > 1 ? x.Children.only(null) : x.isValidElement(m) ? m.props.children : null : v);
        return l.jsx(t, {
          ...u,
          ref: i,
          children: x.isValidElement(m) ? x.cloneElement(m, void 0, g) : null
        })
      }
      return l.jsx(t, {
        ...u,
        ref: i,
        children: c
      })
    });
  return n.displayName = `${e}.Slot`, n
}

function kT(e) {
  const t = x.forwardRef((n, s) => {
    const {
      children: i,
      ...c
    } = n;
    if (x.isValidElement(i)) {
      const u = RT(i),
        f = PT(c, i.props);
      return i.type !== x.Fragment && (f.ref = s ? oi(s, u) : u), x.cloneElement(i, f)
    }
    return x.Children.count(i) > 1 ? x.Children.only(null) : null
  });
  return t.displayName = `${e}.SlotClone`, t
}
var jT = Symbol("radix.slottable");

function ET(e) {
  return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === jT
}

function PT(e, t) {
  const n = {
    ...t
  };
  for (const s in t) {
    const i = e[s],
      c = t[s];
    /^on[A-Z]/.test(s) ? i && c ? n[s] = (...f) => {
      const h = c(...f);
      return i(...f), h
    } : i && (n[s] = i) : s === "style" ? n[s] = {
      ...i,
      ...c
    } : s === "className" && (n[s] = [i, c].filter(Boolean).join(" "))
  }
  return {
    ...e,
    ...n
  }
}

function RT(e) {
  var s, i;
  let t = (s = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : s.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var TT = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
  De = TT.reduce((e, t) => {
    const n = CT(`Primitive.${t}`),
      s = x.forwardRef((i, c) => {
        const {
          asChild: u,
          ...f
        } = i, h = u ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), l.jsx(h, {
          ...f,
          ref: c
        })
      });
    return s.displayName = `Primitive.${t}`, {
      ...e,
      [t]: s
    }
  }, {});

function OT(e, t) {
  e && Sa.flushSync(() => e.dispatchEvent(t))
}
var Xc = "Checkbox",
  [AT] = Gs(Xc),
  [MT, op] = AT(Xc);

function LT(e) {
  const {
    __scopeCheckbox: t,
    checked: n,
    children: s,
    defaultChecked: i,
    disabled: c,
    form: u,
    name: f,
    onCheckedChange: h,
    required: m,
    value: g = "on",
    internal_do_not_use_render: v
  } = e, [S, _] = Ko({
    prop: n,
    defaultProp: i ?? !1,
    onChange: h,
    caller: Xc
  }), [C, b] = x.useState(null), [w, k] = x.useState(null), P = x.useRef(!1), E = C ? !!u || !!C.closest("form") : !0, j = {
    checked: S,
    disabled: c,
    setChecked: _,
    control: C,
    setControl: b,
    name: f,
    form: u,
    value: g,
    hasConsumerStoppedPropagationRef: P,
    required: m,
    defaultChecked: ns(i) ? !1 : i,
    isFormControl: E,
    bubbleInput: w,
    setBubbleInput: k
  };
  return l.jsx(MT, {
    scope: t,
    ...j,
    children: IT(v) ? v(j) : s
  })
}
var Aw = "CheckboxTrigger",
  Mw = x.forwardRef(({
    __scopeCheckbox: e,
    onKeyDown: t,
    onClick: n,
    ...s
  }, i) => {
    const {
      control: c,
      value: u,
      disabled: f,
      checked: h,
      required: m,
      setControl: g,
      setChecked: v,
      hasConsumerStoppedPropagationRef: S,
      isFormControl: _,
      bubbleInput: C
    } = op(Aw, e), b = Ve(i, g), w = x.useRef(h);
    return x.useEffect(() => {
      const k = c == null ? void 0 : c.form;
      if (k) {
        const P = () => v(w.current);
        return k.addEventListener("reset", P), () => k.removeEventListener("reset", P)
      }
    }, [c, v]), l.jsx(De.button, {
      type: "button",
      role: "checkbox",
      "aria-checked": ns(h) ? "mixed" : h,
      "aria-required": m,
      "data-state": Bw(h),
      "data-disabled": f ? "" : void 0,
      disabled: f,
      value: u,
      ...s,
      ref: b,
      onKeyDown: $e(t, k => {
        k.key === "Enter" && k.preventDefault()
      }),
      onClick: $e(n, k => {
        v(P => ns(P) ? !0 : !P), C && _ && (S.current = k.isPropagationStopped(), S.current || k.stopPropagation())
      })
    })
  });
Mw.displayName = Aw;
var ip = x.forwardRef((e, t) => {
  const {
    __scopeCheckbox: n,
    name: s,
    checked: i,
    defaultChecked: c,
    required: u,
    disabled: f,
    value: h,
    onCheckedChange: m,
    form: g,
    ...v
  } = e;
  return l.jsx(LT, {
    __scopeCheckbox: n,
    checked: i,
    defaultChecked: c,
    disabled: f,
    required: u,
    onCheckedChange: m,
    name: s,
    form: g,
    value: h,
    internal_do_not_use_render: ({
      isFormControl: S
    }) => l.jsxs(l.Fragment, {
      children: [l.jsx(Mw, {
        ...v,
        ref: t,
        __scopeCheckbox: n
      }), S && l.jsx(Fw, {
        __scopeCheckbox: n
      })]
    })
  })
});
ip.displayName = Xc;
var Lw = "CheckboxIndicator",
  Iw = x.forwardRef((e, t) => {
    const {
      __scopeCheckbox: n,
      forceMount: s,
      ...i
    } = e, c = op(Lw, n);
    return l.jsx(Ra, {
      present: s || ns(c.checked) || c.checked === !0,
      children: l.jsx(De.span, {
        "data-state": Bw(c.checked),
        "data-disabled": c.disabled ? "" : void 0,
        ...i,
        ref: t,
        style: {
          pointerEvents: "none",
          ...e.style
        }
      })
    })
  });
Iw.displayName = Lw;
var Dw = "CheckboxBubbleInput",
  Fw = x.forwardRef(({
    __scopeCheckbox: e,
    ...t
  }, n) => {
    const {
      control: s,
      hasConsumerStoppedPropagationRef: i,
      checked: c,
      defaultChecked: u,
      required: f,
      disabled: h,
      name: m,
      value: g,
      form: v,
      bubbleInput: S,
      setBubbleInput: _
    } = op(Dw, e), C = Ve(n, _), b = Yc(c), w = Gc(s);
    x.useEffect(() => {
      const P = S;
      if (!P) return;
      const E = window.HTMLInputElement.prototype,
        I = Object.getOwnPropertyDescriptor(E, "checked").set,
        D = !i.current;
      if (b !== c && I) {
        const A = new Event("click", {
          bubbles: D
        });
        P.indeterminate = ns(c), I.call(P, ns(c) ? !1 : c), P.dispatchEvent(A)
      }
    }, [S, b, c, i]);
    const k = x.useRef(ns(c) ? !1 : c);
    return l.jsx(De.input, {
      type: "checkbox",
      "aria-hidden": !0,
      defaultChecked: u ?? k.current,
      required: f,
      disabled: h,
      name: m,
      value: g,
      form: v,
      ...t,
      tabIndex: -1,
      ref: C,
      style: {
        ...t.style,
        ...w,
        position: "absolute",
        pointerEvents: "none",
        opacity: 0,
        margin: 0,
        transform: "translateX(-100%)"
      }
    })
  });
Fw.displayName = Dw;

function IT(e) {
  return typeof e == "function"
}

function ns(e) {
  return e === "indeterminate"
}

function Bw(e) {
  return ns(e) ? "indeterminate" : e ? "checked" : "unchecked"
}
const hh = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx(ip, {
  ref: n,
  className: Ee("peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", e),
  ...t,
  children: l.jsx(Iw, {
    className: Ee("flex items-center justify-center text-current"),
    children: l.jsx(Fx, {
      className: "h-4 w-4"
    })
  })
}));
hh.displayName = ip.displayName;

function Ec(e, [t, n]) {
  return Math.min(n, Math.max(t, e))
}
var DT = x.createContext(void 0);

function $w(e) {
  const t = x.useContext(DT);
  return e || t || "ltr"
}

function zv(e) {
  const t = FT(e),
    n = x.forwardRef((s, i) => {
      const {
        children: c,
        ...u
      } = s, f = x.Children.toArray(c), h = f.find($T);
      if (h) {
        const m = h.props.children,
          g = f.map(v => v === h ? x.Children.count(m) > 1 ? x.Children.only(null) : x.isValidElement(m) ? m.props.children : null : v);
        return l.jsx(t, {
          ...u,
          ref: i,
          children: x.isValidElement(m) ? x.cloneElement(m, void 0, g) : null
        })
      }
      return l.jsx(t, {
        ...u,
        ref: i,
        children: c
      })
    });
  return n.displayName = `${e}.Slot`, n
}

function FT(e) {
  const t = x.forwardRef((n, s) => {
    const {
      children: i,
      ...c
    } = n;
    if (x.isValidElement(i)) {
      const u = zT(i),
        f = UT(c, i.props);
      return i.type !== x.Fragment && (f.ref = s ? oi(s, u) : u), x.cloneElement(i, f)
    }
    return x.Children.count(i) > 1 ? x.Children.only(null) : null
  });
  return t.displayName = `${e}.SlotClone`, t
}
var BT = Symbol("radix.slottable");

function $T(e) {
  return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === BT
}

function UT(e, t) {
  const n = {
    ...t
  };
  for (const s in t) {
    const i = e[s],
      c = t[s];
    /^on[A-Z]/.test(s) ? i && c ? n[s] = (...f) => {
      const h = c(...f);
      return i(...f), h
    } : i && (n[s] = i) : s === "style" ? n[s] = {
      ...i,
      ...c
    } : s === "className" && (n[s] = [i, c].filter(Boolean).join(" "))
  }
  return {
    ...e,
    ...n
  }
}

function zT(e) {
  var s, i;
  let t = (s = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : s.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function Uw(e) {
  const t = e + "CollectionProvider",
    [n, s] = Gs(t),
    [i, c] = n(t, {
      collectionRef: {
        current: null
      },
      itemMap: new Map
    }),
    u = b => {
      const {
        scope: w,
        children: k
      } = b, P = Zt.useRef(null), E = Zt.useRef(new Map).current;
      return l.jsx(i, {
        scope: w,
        itemMap: E,
        collectionRef: P,
        children: k
      })
    };
  u.displayName = t;
  const f = e + "CollectionSlot",
    h = zv(f),
    m = Zt.forwardRef((b, w) => {
      const {
        scope: k,
        children: P
      } = b, E = c(f, k), j = Ve(w, E.collectionRef);
      return l.jsx(h, {
        ref: j,
        children: P
      })
    });
  m.displayName = f;
  const g = e + "CollectionItemSlot",
    v = "data-radix-collection-item",
    S = zv(g),
    _ = Zt.forwardRef((b, w) => {
      const {
        scope: k,
        children: P,
        ...E
      } = b, j = Zt.useRef(null), I = Ve(w, j), D = c(g, k);
      return Zt.useEffect(() => (D.itemMap.set(j, {
        ref: j,
        ...E
      }), () => void D.itemMap.delete(j))), l.jsx(S, {
        [v]: "",
        ref: I,
        children: P
      })
    });
  _.displayName = g;

  function C(b) {
    const w = c(e + "CollectionConsumer", b);
    return Zt.useCallback(() => {
      const P = w.collectionRef.current;
      if (!P) return [];
      const E = Array.from(P.querySelectorAll(`[${v}]`));
      return Array.from(w.itemMap.values()).sort((D, A) => E.indexOf(D.ref.current) - E.indexOf(A.ref.current))
    }, [w.collectionRef, w.itemMap])
  }
  return [{
    Provider: u,
    Slot: m,
    ItemSlot: _
  }, C, s]
}
var zw = ["PageUp", "PageDown"],
  qw = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
  Vw = {
    "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
    "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
    "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
    "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"]
  },
  ii = "Slider",
  [ph, qT, VT] = Uw(ii),
  [Ww] = Gs(ii, [VT]),
  [WT, Jc] = Ww(ii),
  Hw = x.forwardRef((e, t) => {
    const {
      name: n,
      min: s = 0,
      max: i = 100,
      step: c = 1,
      orientation: u = "horizontal",
      disabled: f = !1,
      minStepsBetweenThumbs: h = 0,
      defaultValue: m = [s],
      value: g,
      onValueChange: v = () => {},
      onValueCommit: S = () => {},
      inverted: _ = !1,
      form: C,
      ...b
    } = e, w = x.useRef(new Set), k = x.useRef(0), E = u === "horizontal" ? HT : KT, [j = [], I] = Ko({
      prop: g,
      defaultProp: m,
      onChange: X => {
        var B;
        (B = [...w.current][k.current]) == null || B.focus(), v(X)
      }
    }), D = x.useRef(j);

    function A(X) {
      const ae = JT(j, X);
      te(X, ae)
    }

    function F(X) {
      te(X, k.current)
    }

    function Q() {
      const X = D.current[k.current];
      j[k.current] !== X && S(j)
    }

    function te(X, ae, {
      commit: B
    } = {
      commit: !1
    }) {
      const Z = nO(c),
        ce = rO(Math.round((X - s) / c) * c + s, Z),
        J = Ec(ce, [s, i]);
      I((oe = []) => {
        const V = GT(oe, J, ae);
        if (tO(V, h * c)) {
          k.current = V.indexOf(J);
          const ne = String(V) !== String(oe);
          return ne && B && S(V), ne ? V : oe
        } else return oe
      })
    }
    return l.jsx(WT, {
      scope: e.__scopeSlider,
      name: n,
      disabled: f,
      min: s,
      max: i,
      valueIndexToChangeRef: k,
      thumbs: w.current,
      values: j,
      orientation: u,
      form: C,
      children: l.jsx(ph.Provider, {
        scope: e.__scopeSlider,
        children: l.jsx(ph.Slot, {
          scope: e.__scopeSlider,
          children: l.jsx(E, {
            "aria-disabled": f,
            "data-disabled": f ? "" : void 0,
            ...b,
            ref: t,
            onPointerDown: $e(b.onPointerDown, () => {
              f || (D.current = j)
            }),
            min: s,
            max: i,
            inverted: _,
            onSlideStart: f ? void 0 : A,
            onSlideMove: f ? void 0 : F,
            onSlideEnd: f ? void 0 : Q,
            onHomeKeyDown: () => !f && te(s, 0, {
              commit: !0
            }),
            onEndKeyDown: () => !f && te(i, j.length - 1, {
              commit: !0
            }),
            onStepKeyDown: ({
              event: X,
              direction: ae
            }) => {
              if (!f) {
                const ce = zw.includes(X.key) || X.shiftKey && qw.includes(X.key) ? 10 : 1,
                  J = k.current,
                  oe = j[J],
                  V = c * ce * ae;
                te(oe + V, J, {
                  commit: !0
                })
              }
            }
          })
        })
      })
    })
  });
Hw.displayName = ii;
var [Kw, Qw] = Ww(ii, {
  startEdge: "left",
  endEdge: "right",
  size: "width",
  direction: 1
}), HT = x.forwardRef((e, t) => {
  const {
    min: n,
    max: s,
    dir: i,
    inverted: c,
    onSlideStart: u,
    onSlideMove: f,
    onSlideEnd: h,
    onStepKeyDown: m,
    ...g
  } = e, [v, S] = x.useState(null), _ = Ve(t, E => S(E)), C = x.useRef(void 0), b = $w(i), w = b === "ltr", k = w && !c || !w && c;

  function P(E) {
    const j = C.current || v.getBoundingClientRect(),
      I = [0, j.width],
      A = ap(I, k ? [n, s] : [s, n]);
    return C.current = j, A(E - j.left)
  }
  return l.jsx(Kw, {
    scope: e.__scopeSlider,
    startEdge: k ? "left" : "right",
    endEdge: k ? "right" : "left",
    direction: k ? 1 : -1,
    size: "width",
    children: l.jsx(Yw, {
      dir: b,
      "data-orientation": "horizontal",
      ...g,
      ref: _,
      style: {
        ...g.style,
        "--radix-slider-thumb-transform": "translateX(-50%)"
      },
      onSlideStart: E => {
        const j = P(E.clientX);
        u == null || u(j)
      },
      onSlideMove: E => {
        const j = P(E.clientX);
        f == null || f(j)
      },
      onSlideEnd: () => {
        C.current = void 0, h == null || h()
      },
      onStepKeyDown: E => {
        const I = Vw[k ? "from-left" : "from-right"].includes(E.key);
        m == null || m({
          event: E,
          direction: I ? -1 : 1
        })
      }
    })
  })
}), KT = x.forwardRef((e, t) => {
  const {
    min: n,
    max: s,
    inverted: i,
    onSlideStart: c,
    onSlideMove: u,
    onSlideEnd: f,
    onStepKeyDown: h,
    ...m
  } = e, g = x.useRef(null), v = Ve(t, g), S = x.useRef(void 0), _ = !i;

  function C(b) {
    const w = S.current || g.current.getBoundingClientRect(),
      k = [0, w.height],
      E = ap(k, _ ? [s, n] : [n, s]);
    return S.current = w, E(b - w.top)
  }
  return l.jsx(Kw, {
    scope: e.__scopeSlider,
    startEdge: _ ? "bottom" : "top",
    endEdge: _ ? "top" : "bottom",
    size: "height",
    direction: _ ? 1 : -1,
    children: l.jsx(Yw, {
      "data-orientation": "vertical",
      ...m,
      ref: v,
      style: {
        ...m.style,
        "--radix-slider-thumb-transform": "translateY(50%)"
      },
      onSlideStart: b => {
        const w = C(b.clientY);
        c == null || c(w)
      },
      onSlideMove: b => {
        const w = C(b.clientY);
        u == null || u(w)
      },
      onSlideEnd: () => {
        S.current = void 0, f == null || f()
      },
      onStepKeyDown: b => {
        const k = Vw[_ ? "from-bottom" : "from-top"].includes(b.key);
        h == null || h({
          event: b,
          direction: k ? -1 : 1
        })
      }
    })
  })
}), Yw = x.forwardRef((e, t) => {
  const {
    __scopeSlider: n,
    onSlideStart: s,
    onSlideMove: i,
    onSlideEnd: c,
    onHomeKeyDown: u,
    onEndKeyDown: f,
    onStepKeyDown: h,
    ...m
  } = e, g = Jc(ii, n);
  return l.jsx(De.span, {
    ...m,
    ref: t,
    onKeyDown: $e(e.onKeyDown, v => {
      v.key === "Home" ? (u(v), v.preventDefault()) : v.key === "End" ? (f(v), v.preventDefault()) : zw.concat(qw).includes(v.key) && (h(v), v.preventDefault())
    }),
    onPointerDown: $e(e.onPointerDown, v => {
      const S = v.target;
      S.setPointerCapture(v.pointerId), v.preventDefault(), g.thumbs.has(S) ? S.focus() : s(v)
    }),
    onPointerMove: $e(e.onPointerMove, v => {
      v.target.hasPointerCapture(v.pointerId) && i(v)
    }),
    onPointerUp: $e(e.onPointerUp, v => {
      const S = v.target;
      S.hasPointerCapture(v.pointerId) && (S.releasePointerCapture(v.pointerId), c(v))
    })
  })
}), Gw = "SliderTrack", Xw = x.forwardRef((e, t) => {
  const {
    __scopeSlider: n,
    ...s
  } = e, i = Jc(Gw, n);
  return l.jsx(De.span, {
    "data-disabled": i.disabled ? "" : void 0,
    "data-orientation": i.orientation,
    ...s,
    ref: t
  })
});
Xw.displayName = Gw;
var mh = "SliderRange",
  Jw = x.forwardRef((e, t) => {
    const {
      __scopeSlider: n,
      ...s
    } = e, i = Jc(mh, n), c = Qw(mh, n), u = x.useRef(null), f = Ve(t, u), h = i.values.length, m = i.values.map(S => tb(S, i.min, i.max)), g = h > 1 ? Math.min(...m) : 0, v = 100 - Math.max(...m);
    return l.jsx(De.span, {
      "data-orientation": i.orientation,
      "data-disabled": i.disabled ? "" : void 0,
      ...s,
      ref: f,
      style: {
        ...e.style,
        [c.startEdge]: g + "%",
        [c.endEdge]: v + "%"
      }
    })
  });
Jw.displayName = mh;
var gh = "SliderThumb",
  Zw = x.forwardRef((e, t) => {
    const n = qT(e.__scopeSlider),
      [s, i] = x.useState(null),
      c = Ve(t, f => i(f)),
      u = x.useMemo(() => s ? n().findIndex(f => f.ref.current === s) : -1, [n, s]);
    return l.jsx(QT, {
      ...e,
      ref: c,
      index: u
    })
  }),
  QT = x.forwardRef((e, t) => {
    const {
      __scopeSlider: n,
      index: s,
      name: i,
      ...c
    } = e, u = Jc(gh, n), f = Qw(gh, n), [h, m] = x.useState(null), g = Ve(t, P => m(P)), v = h ? u.form || !!h.closest("form") : !0, S = Gc(h), _ = u.values[s], C = _ === void 0 ? 0 : tb(_, u.min, u.max), b = XT(s, u.values.length), w = S == null ? void 0 : S[f.size], k = w ? ZT(w, C, f.direction) : 0;
    return x.useEffect(() => {
      if (h) return u.thumbs.add(h), () => {
        u.thumbs.delete(h)
      }
    }, [h, u.thumbs]), l.jsxs("span", {
      style: {
        transform: "var(--radix-slider-thumb-transform)",
        position: "absolute",
        [f.startEdge]: `calc(${C}% + ${k}px)`
      },
      children: [l.jsx(ph.ItemSlot, {
        scope: e.__scopeSlider,
        children: l.jsx(De.span, {
          role: "slider",
          "aria-label": e["aria-label"] || b,
          "aria-valuemin": u.min,
          "aria-valuenow": _,
          "aria-valuemax": u.max,
          "aria-orientation": u.orientation,
          "data-orientation": u.orientation,
          "data-disabled": u.disabled ? "" : void 0,
          tabIndex: u.disabled ? void 0 : 0,
          ...c,
          ref: g,
          style: _ === void 0 ? {
            display: "none"
          } : e.style,
          onFocus: $e(e.onFocus, () => {
            u.valueIndexToChangeRef.current = s
          })
        })
      }), v && l.jsx(eb, {
        name: i ?? (u.name ? u.name + (u.values.length > 1 ? "[]" : "") : void 0),
        form: u.form,
        value: _
      }, s)]
    })
  });
Zw.displayName = gh;
var YT = "RadioBubbleInput",
  eb = x.forwardRef(({
    __scopeSlider: e,
    value: t,
    ...n
  }, s) => {
    const i = x.useRef(null),
      c = Ve(i, s),
      u = Yc(t);
    return x.useEffect(() => {
      const f = i.current;
      if (!f) return;
      const h = window.HTMLInputElement.prototype,
        g = Object.getOwnPropertyDescriptor(h, "value").set;
      if (u !== t && g) {
        const v = new Event("input", {
          bubbles: !0
        });
        g.call(f, t), f.dispatchEvent(v)
      }
    }, [u, t]), l.jsx(De.input, {
      style: {
        display: "none"
      },
      ...n,
      ref: c,
      defaultValue: t
    })
  });
eb.displayName = YT;

function GT(e = [], t, n) {
  const s = [...e];
  return s[n] = t, s.sort((i, c) => i - c)
}

function tb(e, t, n) {
  const c = 100 / (n - t) * (e - t);
  return Ec(c, [0, 100])
}

function XT(e, t) {
  return t > 2 ? `Value ${e+1} of ${t}` : t === 2 ? ["Minimum", "Maximum"][e] : void 0
}

function JT(e, t) {
  if (e.length === 1) return 0;
  const n = e.map(i => Math.abs(i - t)),
    s = Math.min(...n);
  return n.indexOf(s)
}

function ZT(e, t, n) {
  const s = e / 2,
    c = ap([0, 50], [0, s]);
  return (s - c(t) * n) * n
}

function eO(e) {
  return e.slice(0, -1).map((t, n) => e[n + 1] - t)
}

function tO(e, t) {
  if (t > 0) {
    const n = eO(e);
    return Math.min(...n) >= t
  }
  return !0
}

function ap(e, t) {
  return n => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const s = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + s * (n - e[0])
  }
}

function nO(e) {
  return (String(e).split(".")[1] || "").length
}

function rO(e, t) {
  const n = Math.pow(10, t);
  return Math.round(e * n) / n
}
var nb = Hw,
  sO = Xw,
  oO = Jw,
  iO = Zw;
const rb = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsxs(nb, {
  ref: n,
  className: Ee("relative flex w-full touch-none select-none items-center", e),
  ...t,
  children: [l.jsx(sO, {
    className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20",
    children: l.jsx(oO, {
      className: "absolute h-full bg-primary"
    })
  }), l.jsx(iO, {
    className: "block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
  })]
}));
rb.displayName = nb.displayName;
const aO = Dc("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }),
  Ue = x.forwardRef(({
    className: e,
    variant: t,
    size: n,
    asChild: s = !1,
    ...i
  }, c) => {
    const u = s ? aT : "button";
    return l.jsx(u, {
      className: Ee(aO({
        variant: t,
        size: n,
        className: e
      })),
      ref: c,
      ...i
    })
  });
Ue.displayName = "Button";

function lO({
  categories: e,
  brands: t,
  filters: n,
  onFilterChange: s,
  onClear: i
}) {
  const {
    categoryId: c,
    brandFilters: u,
    priceRange: f
  } = n, {
    t: h,
    tField: m
  } = sn();
  return l.jsxs("div", {
    className: "space-y-6",
    children: [l.jsxs("div", {
      className: "flex items-center justify-between",
      children: [l.jsx("h3", {
        className: "font-inter font-semibold text-foreground",
        children: h("categories")
      }), l.jsxs(Ue, {
        variant: "ghost",
        size: "sm",
        onClick: i,
        className: "text-xs text-muted-foreground",
        children: [l.jsx(Jo, {
          className: "w-3 h-3 mr-1"
        }), " ", h("remove")]
      })]
    }), e.length > 0 && l.jsxs("div", {
      children: [l.jsx(Re, {
        className: "font-semibold text-sm mb-3 block",
        children: h("categories")
      }), l.jsx("div", {
        className: "space-y-2",
        children: e.filter(g => !g.parent_id).map(g => l.jsxs("label", {
          className: "flex items-center gap-2 text-sm cursor-pointer",
          children: [l.jsx(hh, {
            checked: c === g.id,
            onCheckedChange: () => s("categoryId", c === g.id ? "" : g.id)
          }), l.jsx("span", {
            children: m(g, "name")
          })]
        }, g.id))
      })]
    }), t.length > 0 && l.jsxs("div", {
      children: [l.jsx(Re, {
        className: "font-semibold text-sm mb-3 block",
        children: h("brands")
      }), l.jsx("div", {
        className: "space-y-2",
        children: t.map(g => l.jsxs("label", {
          className: "flex items-center gap-2 text-sm cursor-pointer",
          children: [l.jsx(hh, {
            checked: u.includes(g),
            onCheckedChange: v => {
              const S = v ? [...u, g] : u.filter(_ => _ !== g);
              s("brandFilters", S)
            }
          }), l.jsx("span", {
            children: g
          })]
        }, g))
      })]
    }), l.jsxs("div", {
      children: [l.jsxs(Re, {
        className: "font-semibold text-sm mb-3 block",
        children: ["Price Range: $", f[0], " - $", f[1]]
      }), l.jsx(rb, {
        min: 0,
        max: 5e3,
        step: 10,
        value: f,
        onValueChange: g => s("priceRange", g),
        className: "mt-2"
      })]
    })]
  })
}
const Ye = x.forwardRef(({
  className: e,
  type: t,
  ...n
}, s) => l.jsx("input", {
  type: t,
  className: Ee("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
  ref: s,
  ...n
}));
Ye.displayName = "Input";

function cO() {
  const {
    t: e,
    tField: t
  } = sn(), n = new URLSearchParams(window.location.search), s = n.get("category") || "", i = n.get("search") || "", c = n.get("filter") || "", [u, f] = x.useState(i), [h, m] = x.useState(!1), [g, v] = x.useState({
    categoryId: s,
    brandFilters: [],
    priceRange: [0, 5e3]
  }), {
    data: S,
    isLoading: _
  } = nt({
    queryKey: ["allProducts"],
    queryFn: () => ve.entities.Product.list("-created_date", 200),
    initialData: []
  }), {
    data: C
  } = nt({
    queryKey: ["categories"],
    queryFn: () => ve.entities.Category.list("sort_order"),
    initialData: []
  }), b = x.useMemo(() => [...new Set(S.map(I => I.brand).filter(Boolean))].sort(), [S]), w = x.useMemo(() => {
    let j = [...S];
    if (c === "featured" && (j = j.filter(I => I.is_featured)), c === "bestseller" && (j = j.filter(I => I.is_bestseller)), c === "new" && (j = j.filter(I => I.is_new)), u) {
      const I = u.toLowerCase();
      j = j.filter(D => {
        var Q, te, X;
        const A = t(D, "name").toLowerCase(),
          F = t(D, "description").toLowerCase();
        return A.includes(I) || F.includes(I) || ((Q = D.name) == null ? void 0 : Q.toLowerCase().includes(I)) || ((te = D.brand) == null ? void 0 : te.toLowerCase().includes(I)) || ((X = D.sku) == null ? void 0 : X.toLowerCase().includes(I))
      })
    }
    return g.categoryId && (j = j.filter(I => I.category_id === g.categoryId)), g.brandFilters.length > 0 && (j = j.filter(I => g.brandFilters.includes(I.brand))), j = j.filter(I => (I.price || 0) >= g.priceRange[0] && (I.price || 0) <= g.priceRange[1]), j
  }, [S, u, g, c]), k = (j, I) => {
    v(D => ({
      ...D,
      [j]: I
    }))
  }, P = () => {
    v({
      categoryId: "",
      brandFilters: [],
      priceRange: [0, 5e3]
    }), f("")
  }, E = () => {
    if (c === "featured") return e("featured_products");
    if (c === "bestseller") return e("best_sellers");
    if (c === "new") return e("new_arrivals");
    const j = C.find(I => I.id === g.categoryId);
    return j ? t(j, "name") : e("all_products")
  };
  return l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8",
    children: [l.jsxs("div", {
      className: "flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8",
      children: [l.jsxs("div", {
        children: [l.jsx("h1", {
          className: "font-inter font-bold text-2xl text-foreground",
          children: E()
        }), l.jsxs("p", {
          className: "text-muted-foreground text-sm mt-1",
          children: [w.length, " products"]
        })]
      }), l.jsxs("div", {
        className: "flex items-center gap-3",
        children: [l.jsxs("div", {
          className: "relative flex-1 md:w-72",
          children: [l.jsx(Qx, {
            className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
          }), l.jsx(Ye, {
            placeholder: e("search_placeholder"),
            className: "pl-10 bg-card",
            value: u,
            onChange: j => f(j.target.value)
          })]
        }), l.jsx(Ue, {
          variant: "outline",
          className: "md:hidden",
          onClick: () => m(!h),
          children: l.jsx(NC, {
            className: "w-4 h-4"
          })
        })]
      })]
    }), l.jsxs("div", {
      className: "flex gap-8",
      children: [l.jsx("aside", {
        className: `${h?"block":"hidden"} md:block w-full md:w-64 shrink-0`,
        children: l.jsx("div", {
          className: "bg-card rounded-xl border border-border p-5 sticky top-32",
          children: l.jsx(lO, {
            categories: C,
            brands: b,
            filters: g,
            onFilterChange: k,
            onClear: P
          })
        })
      }), l.jsx("div", {
        className: "flex-1",
        children: l.jsx(sT, {
          products: w,
          isLoading: _
        })
      })]
    })]
  })
}
const uO = Dc("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
  variants: {
    variant: {
      default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
      secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
      destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
      outline: "text-foreground"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});

function Qo({
  className: e,
  variant: t,
  ...n
}) {
  return l.jsx("div", {
    className: Ee(uO({
      variant: t
    }), e),
    ...n
  })
}
var dO = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
  fO = dO.reduce((e, t) => {
    const n = sp(`Primitive.${t}`),
      s = x.forwardRef((i, c) => {
        const {
          asChild: u,
          ...f
        } = i, h = u ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), l.jsx(h, {
          ...f,
          ref: c
        })
      });
    return s.displayName = `Primitive.${t}`, {
      ...e,
      [t]: s
    }
  }, {}),
  hO = "Separator",
  qv = "horizontal",
  pO = ["horizontal", "vertical"],
  sb = x.forwardRef((e, t) => {
    const {
      decorative: n,
      orientation: s = qv,
      ...i
    } = e, c = mO(s) ? s : qv, f = n ? {
      role: "none"
    } : {
      "aria-orientation": c === "vertical" ? c : void 0,
      role: "separator"
    };
    return l.jsx(fO.div, {
      "data-orientation": c,
      ...f,
      ...i,
      ref: t
    })
  });
sb.displayName = hO;

function mO(e) {
  return pO.includes(e)
}
var ob = sb;
const Zc = x.forwardRef(({
  className: e,
  orientation: t = "horizontal",
  decorative: n = !0,
  ...s
}, i) => l.jsx(ob, {
  ref: i,
  decorative: n,
  orientation: t,
  className: Ee("shrink-0 bg-border", t === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", e),
  ...s
}));
Zc.displayName = ob.displayName;

function gO() {
  var _, C, b;
  new URLSearchParams(window.location.search);
  const e = window.location.pathname.split("/"),
    t = e[e.length - 1],
    [n, s] = x.useState(0),
    [i, c] = x.useState(1),
    {
      addItem: u
    } = si(),
    {
      data: f,
      isLoading: h
    } = nt({
      queryKey: ["product", t],
      queryFn: async () => (await ve.entities.Product.filter({
        id: t
      }))[0],
      enabled: !!t
    }),
    {
      data: m
    } = nt({
      queryKey: ["relatedProducts", f == null ? void 0 : f.category_id],
      queryFn: () => ve.entities.Product.filter({
        category_id: f.category_id
      }, "-created_date", 5),
      enabled: !!(f != null && f.category_id),
      initialData: []
    }),
    g = m.filter(w => w.id !== t).slice(0, 4);
  if (h) return l.jsx("div", {
    className: "max-w-7xl mx-auto px-4 py-8",
    children: l.jsxs("div", {
      className: "grid md:grid-cols-2 gap-10",
      children: [l.jsx(tn, {
        className: "aspect-square rounded-xl"
      }), l.jsxs("div", {
        className: "space-y-4",
        children: [l.jsx(tn, {
          className: "h-8 w-3/4"
        }), l.jsx(tn, {
          className: "h-6 w-1/4"
        }), l.jsx(tn, {
          className: "h-24 w-full"
        })]
      })]
    })
  });
  if (!f) return l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-16 text-center",
    children: [l.jsx(Fc, {
      className: "w-16 h-16 text-muted-foreground mx-auto mb-4"
    }), l.jsx("h2", {
      className: "font-inter font-bold text-xl mb-2",
      children: "Product Not Found"
    }), l.jsx(Ae, {
      to: "/products",
      children: l.jsx(Ue, {
        children: "Browse Products"
      })
    })]
  });
  const v = () => {
      u(f, i), ut.success(`${i}x ${f.name} added to cart`)
    },
    S = (_ = f.images) != null && _.length ? f.images : [];
  return l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8",
    children: [l.jsxs("div", {
      className: "flex items-center gap-2 text-sm text-muted-foreground mb-6",
      children: [l.jsx(Ae, {
        to: "/",
        className: "hover:text-foreground",
        children: "Home"
      }), l.jsx("span", {
        children: "/"
      }), l.jsx(Ae, {
        to: "/products",
        className: "hover:text-foreground",
        children: "Products"
      }), l.jsx("span", {
        children: "/"
      }), l.jsx("span", {
        className: "text-foreground",
        children: f.name
      })]
    }), l.jsxs("div", {
      className: "grid md:grid-cols-2 gap-10",
      children: [l.jsxs("div", {
        children: [l.jsx("div", {
          className: "aspect-square bg-muted rounded-xl overflow-hidden mb-3",
          children: S[n] ? l.jsx("img", {
            src: S[n],
            alt: f.name,
            className: "w-full h-full object-cover"
          }) : l.jsx("div", {
            className: "w-full h-full flex items-center justify-center text-6xl",
            children: "📦"
          })
        }), S.length > 1 && l.jsx("div", {
          className: "flex gap-2",
          children: S.map((w, k) => l.jsx("button", {
            onClick: () => s(k),
            className: `w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${k===n?"border-primary":"border-transparent"}`,
            children: l.jsx("img", {
              src: w,
              alt: "",
              className: "w-full h-full object-cover"
            })
          }, k))
        })]
      }), l.jsxs("div", {
        children: [f.brand && l.jsx("p", {
          className: "text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1",
          children: f.brand
        }), l.jsx("h1", {
          className: "font-inter font-bold text-2xl md:text-3xl text-foreground mb-2",
          children: f.name
        }), f.sku && l.jsxs("p", {
          className: "text-sm text-muted-foreground mb-4",
          children: ["SKU: ", f.sku]
        }), l.jsxs("div", {
          className: "flex items-center gap-3 mb-6",
          children: [l.jsxs("span", {
            className: "font-inter font-bold text-3xl text-primary",
            children: ["$", (C = f.price) == null ? void 0 : C.toFixed(2)]
          }), f.stock > 0 ? l.jsxs(Qo, {
            className: "bg-green-100 text-green-700",
            children: ["In Stock (", f.stock, ")"]
          }) : l.jsx(Qo, {
            variant: "secondary",
            children: "Contact for availability"
          })]
        }), l.jsx(Zc, {
          className: "my-6"
        }), f.description && l.jsxs("div", {
          className: "mb-6",
          children: [l.jsx("h3", {
            className: "font-inter font-semibold mb-2",
            children: "Description"
          }), l.jsx("p", {
            className: "text-muted-foreground leading-relaxed",
            children: f.description
          })]
        }), l.jsxs("div", {
          className: "flex items-center gap-4 mb-6",
          children: [l.jsxs("div", {
            className: "flex items-center border border-border rounded-lg",
            children: [l.jsx(Ue, {
              variant: "ghost",
              size: "icon",
              className: "h-10 w-10",
              onClick: () => c(Math.max(1, i - 1)),
              children: l.jsx(qx, {
                className: "w-4 h-4"
              })
            }), l.jsx("span", {
              className: "w-12 text-center font-semibold",
              children: i
            }), l.jsx(Ue, {
              variant: "ghost",
              size: "icon",
              className: "h-10 w-10",
              onClick: () => c(i + 1),
              children: l.jsx(Bc, {
                className: "w-4 h-4"
              })
            })]
          }), l.jsxs(Ue, {
            size: "lg",
            className: "flex-1 bg-primary hover:bg-primary/90",
            onClick: v,
            children: [l.jsx(Xo, {
              className: "w-4 h-4 mr-2"
            }), " Add to Cart"]
          })]
        }), ((b = f.specifications) == null ? void 0 : b.length) > 0 && l.jsxs("div", {
          children: [l.jsx("h3", {
            className: "font-inter font-semibold mb-3",
            children: "Specifications"
          }), l.jsx("div", {
            className: "bg-muted rounded-lg overflow-hidden",
            children: f.specifications.map((w, k) => l.jsxs("div", {
              className: `flex justify-between px-4 py-2.5 text-sm ${k%2?"bg-card":""}`,
              children: [l.jsx("span", {
                className: "text-muted-foreground",
                children: w.label
              }), l.jsx("span", {
                className: "font-medium",
                children: w.value
              })]
            }, k))
          })]
        })]
      })]
    }), g.length > 0 && l.jsxs("div", {
      className: "mt-16",
      children: [l.jsx("h2", {
        className: "font-inter font-bold text-2xl mb-6",
        children: "Related Products"
      }), l.jsx("div", {
        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
        children: g.map(w => l.jsx(rp, {
          product: w
        }, w.id))
      })]
    })]
  })
}

function yO() {
  const {
    data: e,
    isLoading: t
  } = nt({
    queryKey: ["categories"],
    queryFn: () => ve.entities.Category.list("sort_order"),
    initialData: []
  });
  return l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8",
    children: [l.jsx("h1", {
      className: "font-inter font-bold text-2xl text-foreground mb-2",
      children: "All Categories"
    }), l.jsx("p", {
      className: "text-muted-foreground mb-8",
      children: "Browse our complete range of elevator components and spare parts"
    }), t ? l.jsx("div", {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
      children: Array(6).fill(0).map((n, s) => l.jsx(tn, {
        className: "h-40 rounded-xl"
      }, s))
    }) : l.jsx("div", {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
      children: e.map(n => l.jsx(Ae, {
        to: `/products?category=${n.id}`,
        className: "group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300",
        children: l.jsxs("div", {
          className: "flex items-center gap-5 p-6",
          children: [l.jsx("div", {
            className: "w-16 h-16 bg-primary/5 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors",
            children: n.image_url ? l.jsx("img", {
              src: n.image_url,
              alt: n.name,
              className: "w-10 h-10 object-contain"
            }) : l.jsx("span", {
              className: "text-3xl",
              children: "⚙️"
            })
          }), l.jsxs("div", {
            className: "flex-1",
            children: [l.jsx("h3", {
              className: "font-inter font-semibold text-foreground group-hover:text-primary transition-colors",
              children: n.name
            }), n.description && l.jsx("p", {
              className: "text-sm text-muted-foreground mt-1 line-clamp-2",
              children: n.description
            })]
          }), l.jsx(Go, {
            className: "w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors"
          })]
        })
      }, n.id))
    })]
  })
}

function vO() {
  const {
    items: e,
    removeItem: t,
    updateQuantity: n,
    total: s,
    count: i
  } = si();
  return e.length === 0 ? l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-16 text-center",
    children: [l.jsx(Yx, {
      className: "w-16 h-16 text-muted-foreground mx-auto mb-4"
    }), l.jsx("h2", {
      className: "font-inter font-bold text-xl mb-2",
      children: "Your cart is empty"
    }), l.jsx("p", {
      className: "text-muted-foreground mb-6",
      children: "Browse our products and add items to your cart"
    }), l.jsx(Ae, {
      to: "/products",
      children: l.jsx(Ue, {
        children: "Browse Products"
      })
    })]
  }) : l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8",
    children: [l.jsxs("h1", {
      className: "font-inter font-bold text-2xl text-foreground mb-8",
      children: ["Shopping Cart (", i, " items)"]
    }), l.jsxs("div", {
      className: "grid lg:grid-cols-3 gap-8",
      children: [l.jsx("div", {
        className: "lg:col-span-2 space-y-4",
        children: e.map(c => {
          var u;
          return l.jsxs("div", {
            className: "bg-card rounded-xl border border-border p-4 flex gap-4",
            children: [l.jsx("div", {
              className: "w-20 h-20 bg-muted rounded-lg overflow-hidden shrink-0",
              children: c.image_url ? l.jsx("img", {
                src: c.image_url,
                alt: c.product_name,
                className: "w-full h-full object-cover"
              }) : l.jsx("div", {
                className: "w-full h-full flex items-center justify-center text-2xl",
                children: "📦"
              })
            }), l.jsxs("div", {
              className: "flex-1 min-w-0",
              children: [l.jsx(Ae, {
                to: `/product/${c.product_id}`,
                className: "font-inter font-semibold text-foreground hover:text-primary transition-colors line-clamp-1",
                children: c.product_name
              }), l.jsxs("p", {
                className: "text-primary font-bold mt-1",
                children: ["$", (u = c.price) == null ? void 0 : u.toFixed(2)]
              }), l.jsxs("div", {
                className: "flex items-center gap-3 mt-2",
                children: [l.jsxs("div", {
                  className: "flex items-center border border-border rounded-lg",
                  children: [l.jsx(Ue, {
                    variant: "ghost",
                    size: "icon",
                    className: "h-8 w-8",
                    onClick: () => n(c.product_id, c.quantity - 1),
                    children: l.jsx(qx, {
                      className: "w-3 h-3"
                    })
                  }), l.jsx("span", {
                    className: "w-8 text-center text-sm font-semibold",
                    children: c.quantity
                  }), l.jsx(Ue, {
                    variant: "ghost",
                    size: "icon",
                    className: "h-8 w-8",
                    onClick: () => n(c.product_id, c.quantity + 1),
                    children: l.jsx(Bc, {
                      className: "w-3 h-3"
                    })
                  })]
                }), l.jsx(Ue, {
                  variant: "ghost",
                  size: "icon",
                  className: "h-8 w-8 text-destructive",
                  onClick: () => t(c.product_id),
                  children: l.jsx(Eo, {
                    className: "w-4 h-4"
                  })
                })]
              })]
            }), l.jsx("div", {
              className: "text-right shrink-0",
              children: l.jsxs("p", {
                className: "font-inter font-bold",
                children: ["$", (c.price * c.quantity).toFixed(2)]
              })
            })]
          }, c.product_id)
        })
      }), l.jsxs("div", {
        className: "bg-card rounded-xl border border-border p-6 h-fit sticky top-32",
        children: [l.jsx("h3", {
          className: "font-inter font-semibold text-lg mb-4",
          children: "Order Summary"
        }), l.jsxs("div", {
          className: "space-y-2 text-sm",
          children: [l.jsxs("div", {
            className: "flex justify-between",
            children: [l.jsxs("span", {
              className: "text-muted-foreground",
              children: ["Subtotal (", i, " items)"]
            }), l.jsxs("span", {
              className: "font-medium",
              children: ["$", s.toFixed(2)]
            })]
          }), l.jsxs("div", {
            className: "flex justify-between",
            children: [l.jsx("span", {
              className: "text-muted-foreground",
              children: "Shipping"
            }), l.jsx("span", {
              className: "font-medium text-green-600",
              children: "Calculated at checkout"
            })]
          })]
        }), l.jsx(Zc, {
          className: "my-4"
        }), l.jsxs("div", {
          className: "flex justify-between font-inter font-bold text-lg",
          children: [l.jsx("span", {
            children: "Total"
          }), l.jsxs("span", {
            className: "text-primary",
            children: ["$", s.toFixed(2)]
          })]
        }), l.jsx(Ae, {
          to: "/checkout",
          className: "block mt-6",
          children: l.jsxs(Ue, {
            size: "lg",
            className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold",
            children: ["Proceed to Checkout ", l.jsx(Go, {
              className: "w-4 h-4 ml-2"
            })]
          })
        })]
      })]
    })]
  })
}
const Us = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("textarea", {
  className: Ee("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
  ref: n,
  ...t
}));
Us.displayName = "Textarea";

function xO() {
  const {
    items: e,
    total: t,
    clearCart: n,
    count: s
  } = si(), {
    user: i
  } = Qc(), [c, u] = x.useState(!1), [f, h] = x.useState(!1), [m, g] = x.useState({
    customer_name: (i == null ? void 0 : i.full_name) || "",
    customer_email: (i == null ? void 0 : i.email) || "",
    customer_phone: "",
    shipping_address: "",
    notes: ""
  }), v = (_, C) => {
    g(b => ({
      ...b,
      [_]: C
    }))
  }, S = async _ => {
    if (_.preventDefault(), !m.customer_name || !m.customer_email || !m.shipping_address) {
      ut.error("Please fill in all required fields");
      return
    }
    u(!0), await ve.entities.Order.create({
      ...m,
      items: e,
      total: t,
      status: "pending"
    }), n(), h(!0), u(!1)
  };
  return e.length === 0 && !f ? l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-16 text-center",
    children: [l.jsx(Yx, {
      className: "w-16 h-16 text-muted-foreground mx-auto mb-4"
    }), l.jsx("h2", {
      className: "font-inter font-bold text-xl mb-2",
      children: "Your cart is empty"
    }), l.jsx(Ae, {
      to: "/products",
      children: l.jsx(Ue, {
        children: "Browse Products"
      })
    })]
  }) : f ? l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-16 text-center",
    children: [l.jsx(AN, {
      className: "w-16 h-16 text-green-500 mx-auto mb-4"
    }), l.jsx("h2", {
      className: "font-inter font-bold text-2xl mb-2",
      children: "Order Placed Successfully!"
    }), l.jsx("p", {
      className: "text-muted-foreground mb-6",
      children: "Thank you for your order. We'll send you a confirmation email shortly."
    }), l.jsx(Ae, {
      to: "/",
      children: l.jsx(Ue, {
        children: "Return to Home"
      })
    })]
  }) : l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8",
    children: [l.jsx("h1", {
      className: "font-inter font-bold text-2xl text-foreground mb-8",
      children: "Checkout"
    }), l.jsxs("div", {
      className: "grid lg:grid-cols-3 gap-8",
      children: [l.jsxs("form", {
        onSubmit: S,
        className: "lg:col-span-2 space-y-6",
        children: [l.jsxs("div", {
          className: "bg-card rounded-xl border border-border p-6",
          children: [l.jsx("h3", {
            className: "font-inter font-semibold text-lg mb-4",
            children: "Contact Information"
          }), l.jsxs("div", {
            className: "grid md:grid-cols-2 gap-4",
            children: [l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Full Name *"
              }), l.jsx(Ye, {
                value: m.customer_name,
                onChange: _ => v("customer_name", _.target.value),
                required: !0
              })]
            }), l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Email *"
              }), l.jsx(Ye, {
                type: "email",
                value: m.customer_email,
                onChange: _ => v("customer_email", _.target.value),
                required: !0
              })]
            }), l.jsxs("div", {
              className: "md:col-span-2",
              children: [l.jsx(Re, {
                children: "Phone"
              }), l.jsx(Ye, {
                value: m.customer_phone,
                onChange: _ => v("customer_phone", _.target.value)
              })]
            })]
          })]
        }), l.jsxs("div", {
          className: "bg-card rounded-xl border border-border p-6",
          children: [l.jsx("h3", {
            className: "font-inter font-semibold text-lg mb-4",
            children: "Shipping Address"
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Full Address *"
            }), l.jsx(Us, {
              value: m.shipping_address,
              onChange: _ => v("shipping_address", _.target.value),
              placeholder: "Street, City, State, ZIP, Country",
              rows: 3,
              required: !0
            })]
          }), l.jsxs("div", {
            className: "mt-4",
            children: [l.jsx(Re, {
              children: "Order Notes (optional)"
            }), l.jsx(Us, {
              value: m.notes,
              onChange: _ => v("notes", _.target.value),
              placeholder: "Any special instructions...",
              rows: 2
            })]
          })]
        }), l.jsx(Ue, {
          type: "submit",
          size: "lg",
          className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold",
          disabled: c,
          children: c ? "Placing Order..." : `Place Order — $${t.toFixed(2)}`
        })]
      }), l.jsxs("div", {
        className: "bg-card rounded-xl border border-border p-6 h-fit sticky top-32",
        children: [l.jsx("h3", {
          className: "font-inter font-semibold text-lg mb-4",
          children: "Order Summary"
        }), l.jsx("div", {
          className: "space-y-3 max-h-64 overflow-y-auto",
          children: e.map(_ => l.jsxs("div", {
            className: "flex gap-3 text-sm",
            children: [l.jsx("div", {
              className: "w-12 h-12 bg-muted rounded-lg overflow-hidden shrink-0",
              children: _.image_url ? l.jsx("img", {
                src: _.image_url,
                alt: "",
                className: "w-full h-full object-cover"
              }) : l.jsx("div", {
                className: "w-full h-full flex items-center justify-center",
                children: "📦"
              })
            }), l.jsxs("div", {
              className: "flex-1 min-w-0",
              children: [l.jsx("p", {
                className: "font-medium line-clamp-1",
                children: _.product_name
              }), l.jsxs("p", {
                className: "text-muted-foreground",
                children: ["Qty: ", _.quantity]
              })]
            }), l.jsxs("p", {
              className: "font-semibold",
              children: ["$", (_.price * _.quantity).toFixed(2)]
            })]
          }, _.product_id))
        }), l.jsx(Zc, {
          className: "my-4"
        }), l.jsxs("div", {
          className: "flex justify-between font-inter font-bold text-lg",
          children: [l.jsx("span", {
            children: "Total"
          }), l.jsxs("span", {
            className: "text-primary",
            children: ["$", t.toFixed(2)]
          })]
        })]
      })]
    })]
  })
}

function wO() {
  const {
    settings: e
  } = Pa();
  return l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8",
    children: [l.jsx("h1", {
      className: "font-inter font-bold text-2xl text-foreground mb-2",
      children: "Contact Us"
    }), l.jsx("p", {
      className: "text-muted-foreground mb-8",
      children: "Get in touch with our team for inquiries, support, or custom orders."
    }), l.jsx("div", {
      className: "grid md:grid-cols-3 gap-6",
      children: [{
        icon: Kx,
        label: "Phone",
        value: e.contact_phone
      }, {
        icon: $x,
        label: "Email",
        value: e.contact_email
      }, {
        icon: Ux,
        label: "Address",
        value: e.address
      }].map(({
        icon: t,
        label: n,
        value: s
      }) => l.jsxs("div", {
        className: "bg-card rounded-xl border border-border p-6 text-center",
        children: [l.jsx("div", {
          className: "w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mx-auto mb-3",
          children: l.jsx(t, {
            className: "w-5 h-5 text-primary"
          })
        }), l.jsx("h3", {
          className: "font-inter font-semibold mb-1",
          children: n
        }), l.jsx("p", {
          className: "text-muted-foreground text-sm",
          children: s
        })]
      }, n))
    })]
  })
}

function bO() {
  const {
    items: e,
    toggle: t
  } = tp(), {
    addItem: n
  } = si(), {
    toast: s
  } = Mx(), i = c => {
    n(c), t(c), s({
      title: "Added to cart",
      description: c.name
    })
  };
  return e.length === 0 ? l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-20 text-center",
    children: [l.jsx(wc, {
      className: "w-16 h-16 mx-auto text-slate-200 mb-4"
    }), l.jsx("h2", {
      className: "text-2xl font-bold text-slate-800 mb-2",
      children: "Your wishlist is empty"
    }), l.jsx("p", {
      className: "text-slate-500 mb-6",
      children: "Save products you're interested in for later."
    }), l.jsxs(Ae, {
      to: "/products",
      className: "inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-sm transition-colors",
      children: ["Browse Products ", l.jsx(Go, {
        className: "w-4 h-4"
      })]
    })]
  }) : l.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-10",
    children: [l.jsxs("h1", {
      className: "text-2xl font-bold text-slate-800 mb-8",
      children: ["My Wishlist (", e.length, ")"]
    }), l.jsx("div", {
      className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
      children: e.map(c => {
        var u, f;
        return l.jsxs("div", {
          className: "bg-white border border-slate-200 rounded-sm overflow-hidden hover:shadow-md transition-shadow group",
          children: [l.jsxs("div", {
            className: "relative",
            children: [l.jsx(Ae, {
              to: `/product/${c.id}`,
              children: (u = c.images) != null && u[0] ? l.jsx("img", {
                src: c.images[0],
                alt: c.name,
                className: "w-full h-48 object-cover"
              }) : l.jsx("div", {
                className: "w-full h-48 bg-slate-100 flex items-center justify-center",
                children: l.jsx(wc, {
                  className: "w-10 h-10 text-slate-300"
                })
              })
            }), l.jsx("button", {
              onClick: () => t(c),
              className: "absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-red-50 transition-colors",
              children: l.jsx(Jo, {
                className: "w-4 h-4 text-slate-500 hover:text-red-500"
              })
            })]
          }), l.jsxs("div", {
            className: "p-4",
            children: [c.brand && l.jsx("p", {
              className: "text-xs text-slate-500 uppercase tracking-wide mb-1",
              children: c.brand
            }), l.jsx(Ae, {
              to: `/product/${c.id}`,
              children: l.jsx("h3", {
                className: "text-sm font-semibold text-slate-800 hover:text-blue-700 line-clamp-2 mb-2",
                children: c.name
              })
            }), l.jsxs("p", {
              className: "text-lg font-bold text-blue-700 mb-3",
              children: ["$", (f = c.price) == null ? void 0 : f.toFixed(2)]
            }), l.jsxs("button", {
              onClick: () => i(c),
              className: "w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold py-2 rounded-sm transition-colors",
              children: [l.jsx(Xo, {
                className: "w-4 h-4"
              }), " Add to Cart"]
            })]
          })]
        }, c.id)
      })
    })]
  })
}
const SO = [{
  path: "/admin",
  label: "Dashboard",
  icon: HN,
  exact: !0
}, {
  path: "/admin/products",
  label: "Products",
  icon: Fc
}, {
  path: "/admin/categories",
  label: "Categories",
  icon: Ah
}, {
  path: "/admin/orders",
  label: "Orders",
  icon: Xo
}, {
  path: "/admin/editor",
  label: "Visual Editor",
  icon: Vx
}, {
  path: "/admin/admins",
  label: "Admins",
  icon: Xx
}, {
  path: "/admin/settings",
  label: "Settings",
  icon: xC
}];

function _O() {
  const [e, t] = x.useState(!1), n = ti(), {
    isAdmin: s
  } = np(), {
    settings: i
  } = Pa();
  return s ? l.jsxs("div", {
    className: "min-h-screen bg-background font-inter flex",
    children: [l.jsxs("aside", {
      className: `fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-200 ${e?"translate-x-0":"-translate-x-full"} lg:translate-x-0 lg:static`,
      children: [l.jsxs("div", {
        className: "p-5 border-b border-sidebar-border",
        children: [l.jsx("h2", {
          className: "font-bold text-lg text-sidebar-foreground",
          children: i.site_name
        }), l.jsx("p", {
          className: "text-xs text-sidebar-foreground/60",
          children: "Admin Dashboard"
        })]
      }), l.jsx("nav", {
        className: "p-3 space-y-1",
        children: SO.map(c => {
          const u = c.exact ? n.pathname === c.path : n.pathname.startsWith(c.path) && c.path !== "/admin",
            f = c.path === "/admin/editor";
          return l.jsxs(Ae, {
            to: c.path,
            onClick: () => t(!1),
            className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${u?"bg-sidebar-accent text-sidebar-primary font-semibold":f?"text-indigo-300 hover:bg-indigo-900/40 hover:text-indigo-200":"text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"}`,
            children: [l.jsx(c.icon, {
              className: "w-4 h-4"
            }), c.label, f && l.jsx("span", {
              className: "ml-auto text-[9px] bg-indigo-500/30 text-indigo-300 px-1.5 py-0.5 rounded-full font-bold",
              children: "NEW"
            })]
          }, c.path)
        })
      }), l.jsx("div", {
        className: "absolute bottom-0 left-0 right-0 p-3 border-t border-sidebar-border",
        children: l.jsxs(Ae, {
          to: "/",
          className: "flex items-center gap-2 px-3 py-2 text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors",
          children: [l.jsx(xN, {
            className: "w-4 h-4"
          }), " Back to Store"]
        })
      })]
    }), e && l.jsx("div", {
      className: "fixed inset-0 bg-black/50 z-40 lg:hidden",
      onClick: () => t(!1)
    }), l.jsxs("div", {
      className: "flex-1 min-w-0",
      children: [l.jsxs("header", {
        className: "bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-30",
        children: [l.jsx(Ue, {
          variant: "ghost",
          size: "icon",
          className: "lg:hidden",
          onClick: () => t(!0),
          children: l.jsx(zx, {
            className: "w-5 h-5"
          })
        }), l.jsx("h1", {
          className: "font-semibold text-foreground",
          children: "Admin Panel"
        }), l.jsx("div", {
          className: "ml-auto flex items-center gap-2",
          children: l.jsx(Ae, {
            to: "/admin/editor",
            children: l.jsxs(Ue, {
              size: "sm",
              className: "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs",
              children: [l.jsx(Vx, {
                className: "w-3.5 h-3.5 mr-1.5"
              }), " Visual Editor"]
            })
          })
        })]
      }), l.jsx("main", {
        className: "p-4 md:p-6",
        children: l.jsx(z0, {})
      })]
    })]
  }) : l.jsx("div", {
    className: "min-h-screen flex items-center justify-center bg-background font-inter",
    children: l.jsxs("div", {
      className: "text-center",
      children: [l.jsx("h1", {
        className: "font-bold text-2xl mb-2",
        children: "Access Denied"
      }), l.jsx("p", {
        className: "text-muted-foreground mb-4",
        children: "You don't have admin privileges."
      }), l.jsx(Ae, {
        to: "/",
        children: l.jsx(Ue, {
          children: "Go Home"
        })
      })]
    })
  })
}
const yh = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("rounded-xl border bg-card text-card-foreground shadow", e),
  ...t
}));
yh.displayName = "Card";
const ib = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("flex flex-col space-y-1.5 p-6", e),
  ...t
}));
ib.displayName = "CardHeader";
const ab = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("font-semibold leading-none tracking-tight", e),
  ...t
}));
ab.displayName = "CardTitle";
const NO = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("text-sm text-muted-foreground", e),
  ...t
}));
NO.displayName = "CardDescription";
const vh = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("p-6 pt-0", e),
  ...t
}));
vh.displayName = "CardContent";
const CO = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  ref: n,
  className: Ee("flex items-center p-6 pt-0", e),
  ...t
}));
CO.displayName = "CardFooter";

function kO() {
  const e = Tn();
  x.useEffect(() => {
    const h = [ve.entities.Product.subscribe(() => e.invalidateQueries({
      queryKey: ["adminProducts"]
    })), ve.entities.Order.subscribe(() => e.invalidateQueries({
      queryKey: ["adminOrders"]
    })), ve.entities.Category.subscribe(() => e.invalidateQueries({
      queryKey: ["categories"]
    }))];
    return () => h.forEach(m => m())
  }, [e]);
  const {
    data: t
  } = nt({
    queryKey: ["adminProducts"],
    queryFn: () => ve.entities.Product.list(),
    initialData: []
  }), {
    data: n
  } = nt({
    queryKey: ["adminOrders"],
    queryFn: () => ve.entities.Order.list(),
    initialData: []
  }), {
    data: s
  } = nt({
    queryKey: ["categories"],
    queryFn: () => ve.entities.Category.list(),
    initialData: []
  }), {
    data: i
  } = nt({
    queryKey: ["adminUsers"],
    queryFn: () => ve.entities.User.list(),
    initialData: []
  }), c = n.reduce((h, m) => h + (m.total || 0), 0), u = n.filter(h => h.status === "pending").length, f = [{
    label: "Total Products",
    value: t.length,
    icon: Fc,
    color: "text-blue-500",
    bg: "bg-blue-50"
  }, {
    label: "Total Orders",
    value: n.length,
    icon: Xo,
    color: "text-green-500",
    bg: "bg-green-50"
  }, {
    label: "Revenue",
    value: `$${c.toFixed(2)}`,
    icon: LN,
    color: "text-amber-500",
    bg: "bg-amber-50"
  }, {
    label: "Pending Orders",
    value: u,
    icon: Gx,
    color: "text-red-500",
    bg: "bg-red-50"
  }, {
    label: "Categories",
    value: s.length,
    icon: Ah,
    color: "text-purple-500",
    bg: "bg-purple-50"
  }, {
    label: "Users",
    value: i.length,
    icon: Xx,
    color: "text-cyan-500",
    bg: "bg-cyan-50"
  }];
  return l.jsxs("div", {
    children: [l.jsxs("div", {
      className: "flex items-center justify-between mb-6",
      children: [l.jsx("h2", {
        className: "font-bold text-xl",
        children: "Dashboard Overview"
      }), l.jsxs("div", {
        className: "flex items-center gap-1.5 text-xs text-green-700 bg-green-50 px-3 py-1.5 rounded-full border border-green-200",
        children: [l.jsx(Jx, {
          className: "w-3.5 h-3.5"
        }), " Real-time updates active"]
      })]
    }), l.jsx("div", {
      className: "grid grid-cols-2 lg:grid-cols-3 gap-4",
      children: f.map(({
        label: h,
        value: m,
        icon: g,
        color: v,
        bg: S
      }) => l.jsx(yh, {
        children: l.jsx(vh, {
          className: "p-5",
          children: l.jsxs("div", {
            className: "flex items-center gap-4",
            children: [l.jsx("div", {
              className: `w-12 h-12 ${S} rounded-xl flex items-center justify-center`,
              children: l.jsx(g, {
                className: `w-5 h-5 ${v}`
              })
            }), l.jsxs("div", {
              children: [l.jsx("p", {
                className: "text-sm text-muted-foreground",
                children: h
              }), l.jsx("p", {
                className: "font-inter font-bold text-2xl",
                children: m
              })]
            })]
          })
        })
      }, h))
    }), l.jsxs(yh, {
      className: "mt-8",
      children: [l.jsx(ib, {
        children: l.jsx(ab, {
          children: "Recent Orders"
        })
      }), l.jsx(vh, {
        children: n.length === 0 ? l.jsx("p", {
          className: "text-muted-foreground text-sm py-4",
          children: "No orders yet"
        }) : l.jsx("div", {
          className: "space-y-3",
          children: n.slice(0, 5).map(h => {
            var m;
            return l.jsxs("div", {
              className: "flex items-center justify-between py-2 border-b border-border last:border-0",
              children: [l.jsxs("div", {
                children: [l.jsx("p", {
                  className: "font-medium text-sm",
                  children: h.customer_name
                }), l.jsx("p", {
                  className: "text-xs text-muted-foreground",
                  children: h.customer_email
                })]
              }), l.jsxs("div", {
                className: "text-right",
                children: [l.jsxs("p", {
                  className: "font-semibold",
                  children: ["$", (m = h.total) == null ? void 0 : m.toFixed(2)]
                }), l.jsx("span", {
                  className: `text-xs px-2 py-0.5 rounded-full ${h.status==="delivered"?"bg-green-100 text-green-700":h.status==="shipped"?"bg-blue-100 text-blue-700":h.status==="pending"?"bg-amber-100 text-amber-700":"bg-gray-100 text-gray-700"}`,
                  children: h.status
                })]
              })]
            }, h.id)
          })
        })
      })]
    })]
  })
}

function zs(e) {
  const t = x.useRef(e);
  return x.useEffect(() => {
    t.current = e
  }), x.useMemo(() => (...n) => {
    var s;
    return (s = t.current) == null ? void 0 : s.call(t, ...n)
  }, [])
}

function jO(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = zs(e);
  x.useEffect(() => {
    const s = i => {
      i.key === "Escape" && n(i)
    };
    return t.addEventListener("keydown", s, {
      capture: !0
    }), () => t.removeEventListener("keydown", s, {
      capture: !0
    })
  }, [n, t])
}
var EO = "DismissableLayer",
  xh = "dismissableLayer.update",
  PO = "dismissableLayer.pointerDownOutside",
  RO = "dismissableLayer.focusOutside",
  Vv, lb = x.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
  }),
  lp = x.forwardRef((e, t) => {
    const {
      disableOutsidePointerEvents: n = !1,
      onEscapeKeyDown: s,
      onPointerDownOutside: i,
      onFocusOutside: c,
      onInteractOutside: u,
      onDismiss: f,
      ...h
    } = e, m = x.useContext(lb), [g, v] = x.useState(null), S = (g == null ? void 0 : g.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = x.useState({}), C = Ve(t, A => v(A)), b = Array.from(m.layers), [w] = [...m.layersWithOutsidePointerEventsDisabled].slice(-1), k = b.indexOf(w), P = g ? b.indexOf(g) : -1, E = m.layersWithOutsidePointerEventsDisabled.size > 0, j = P >= k, I = AO(A => {
      const F = A.target,
        Q = [...m.branches].some(te => te.contains(F));
      !j || Q || (i == null || i(A), u == null || u(A), A.defaultPrevented || f == null || f())
    }, S), D = MO(A => {
      const F = A.target;
      [...m.branches].some(te => te.contains(F)) || (c == null || c(A), u == null || u(A), A.defaultPrevented || f == null || f())
    }, S);
    return jO(A => {
      P === m.layers.size - 1 && (s == null || s(A), !A.defaultPrevented && f && (A.preventDefault(), f()))
    }, S), x.useEffect(() => {
      if (g) return n && (m.layersWithOutsidePointerEventsDisabled.size === 0 && (Vv = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), m.layersWithOutsidePointerEventsDisabled.add(g)), m.layers.add(g), Wv(), () => {
        n && m.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = Vv)
      }
    }, [g, S, n, m]), x.useEffect(() => () => {
      g && (m.layers.delete(g), m.layersWithOutsidePointerEventsDisabled.delete(g), Wv())
    }, [g, m]), x.useEffect(() => {
      const A = () => _({});
      return document.addEventListener(xh, A), () => document.removeEventListener(xh, A)
    }, []), l.jsx(De.div, {
      ...h,
      ref: C,
      style: {
        pointerEvents: E ? j ? "auto" : "none" : void 0,
        ...e.style
      },
      onFocusCapture: $e(e.onFocusCapture, D.onFocusCapture),
      onBlurCapture: $e(e.onBlurCapture, D.onBlurCapture),
      onPointerDownCapture: $e(e.onPointerDownCapture, I.onPointerDownCapture)
    })
  });
lp.displayName = EO;
var TO = "DismissableLayerBranch",
  OO = x.forwardRef((e, t) => {
    const n = x.useContext(lb),
      s = x.useRef(null),
      i = Ve(t, s);
    return x.useEffect(() => {
      const c = s.current;
      if (c) return n.branches.add(c), () => {
        n.branches.delete(c)
      }
    }, [n.branches]), l.jsx(De.div, {
      ...e,
      ref: i
    })
  });
OO.displayName = TO;

function AO(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = zs(e),
    s = x.useRef(!1),
    i = x.useRef(() => {});
  return x.useEffect(() => {
    const c = f => {
        if (f.target && !s.current) {
          let h = function() {
            cb(PO, n, m, {
              discrete: !0
            })
          };
          const m = {
            originalEvent: f
          };
          f.pointerType === "touch" ? (t.removeEventListener("click", i.current), i.current = h, t.addEventListener("click", i.current, {
            once: !0
          })) : h()
        } else t.removeEventListener("click", i.current);
        s.current = !1
      },
      u = window.setTimeout(() => {
        t.addEventListener("pointerdown", c)
      }, 0);
    return () => {
      window.clearTimeout(u), t.removeEventListener("pointerdown", c), t.removeEventListener("click", i.current)
    }
  }, [t, n]), {
    onPointerDownCapture: () => s.current = !0
  }
}

function MO(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = zs(e),
    s = x.useRef(!1);
  return x.useEffect(() => {
    const i = c => {
      c.target && !s.current && cb(RO, n, {
        originalEvent: c
      }, {
        discrete: !1
      })
    };
    return t.addEventListener("focusin", i), () => t.removeEventListener("focusin", i)
  }, [t, n]), {
    onFocusCapture: () => s.current = !0,
    onBlurCapture: () => s.current = !1
  }
}

function Wv() {
  const e = new CustomEvent(xh);
  document.dispatchEvent(e)
}

function cb(e, t, n, {
  discrete: s
}) {
  const i = n.originalEvent.target,
    c = new CustomEvent(e, {
      bubbles: !1,
      cancelable: !0,
      detail: n
    });
  t && i.addEventListener(e, t, {
    once: !0
  }), s ? OT(i, c) : i.dispatchEvent(c)
}
var kf = 0;

function ub() {
  x.useEffect(() => {
    const e = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", e[0] ?? Hv()), document.body.insertAdjacentElement("beforeend", e[1] ?? Hv()), kf++, () => {
      kf === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach(t => t.remove()), kf--
    }
  }, [])
}

function Hv() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e
}
var jf = "focusScope.autoFocusOnMount",
  Ef = "focusScope.autoFocusOnUnmount",
  Kv = {
    bubbles: !1,
    cancelable: !0
  },
  LO = "FocusScope",
  cp = x.forwardRef((e, t) => {
    const {
      loop: n = !1,
      trapped: s = !1,
      onMountAutoFocus: i,
      onUnmountAutoFocus: c,
      ...u
    } = e, [f, h] = x.useState(null), m = zs(i), g = zs(c), v = x.useRef(null), S = Ve(t, b => h(b)), _ = x.useRef({
      paused: !1,
      pause() {
        this.paused = !0
      },
      resume() {
        this.paused = !1
      }
    }).current;
    x.useEffect(() => {
      if (s) {
        let b = function(E) {
            if (_.paused || !f) return;
            const j = E.target;
            f.contains(j) ? v.current = j : zr(v.current, {
              select: !0
            })
          },
          w = function(E) {
            if (_.paused || !f) return;
            const j = E.relatedTarget;
            j !== null && (f.contains(j) || zr(v.current, {
              select: !0
            }))
          },
          k = function(E) {
            if (document.activeElement === document.body)
              for (const I of E) I.removedNodes.length > 0 && zr(f)
          };
        document.addEventListener("focusin", b), document.addEventListener("focusout", w);
        const P = new MutationObserver(k);
        return f && P.observe(f, {
          childList: !0,
          subtree: !0
        }), () => {
          document.removeEventListener("focusin", b), document.removeEventListener("focusout", w), P.disconnect()
        }
      }
    }, [s, f, _.paused]), x.useEffect(() => {
      if (f) {
        Yv.add(_);
        const b = document.activeElement;
        if (!f.contains(b)) {
          const k = new CustomEvent(jf, Kv);
          f.addEventListener(jf, m), f.dispatchEvent(k), k.defaultPrevented || (IO(UO(db(f)), {
            select: !0
          }), document.activeElement === b && zr(f))
        }
        return () => {
          f.removeEventListener(jf, m), setTimeout(() => {
            const k = new CustomEvent(Ef, Kv);
            f.addEventListener(Ef, g), f.dispatchEvent(k), k.defaultPrevented || zr(b ?? document.body, {
              select: !0
            }), f.removeEventListener(Ef, g), Yv.remove(_)
          }, 0)
        }
      }
    }, [f, m, g, _]);
    const C = x.useCallback(b => {
      if (!n && !s || _.paused) return;
      const w = b.key === "Tab" && !b.altKey && !b.ctrlKey && !b.metaKey,
        k = document.activeElement;
      if (w && k) {
        const P = b.currentTarget,
          [E, j] = DO(P);
        E && j ? !b.shiftKey && k === j ? (b.preventDefault(), n && zr(E, {
          select: !0
        })) : b.shiftKey && k === E && (b.preventDefault(), n && zr(j, {
          select: !0
        })) : k === P && b.preventDefault()
      }
    }, [n, s, _.paused]);
    return l.jsx(De.div, {
      tabIndex: -1,
      ...u,
      ref: S,
      onKeyDown: C
    })
  });
cp.displayName = LO;

function IO(e, {
  select: t = !1
} = {}) {
  const n = document.activeElement;
  for (const s of e)
    if (zr(s, {
        select: t
      }), document.activeElement !== n) return
}

function DO(e) {
  const t = db(e),
    n = Qv(t, e),
    s = Qv(t.reverse(), e);
  return [n, s]
}

function db(e) {
  const t = [],
    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: s => {
        const i = s.tagName === "INPUT" && s.type === "hidden";
        return s.disabled || s.hidden || i ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
      }
    });
  for (; n.nextNode();) t.push(n.currentNode);
  return t
}

function Qv(e, t) {
  for (const n of e)
    if (!FO(n, {
        upTo: t
      })) return n
}

function FO(e, {
  upTo: t
}) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e;) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement
  }
  return !1
}

function BO(e) {
  return e instanceof HTMLInputElement && "select" in e
}

function zr(e, {
  select: t = !1
} = {}) {
  if (e && e.focus) {
    const n = document.activeElement;
    e.focus({
      preventScroll: !0
    }), e !== n && BO(e) && t && e.select()
  }
}
var Yv = $O();

function $O() {
  let e = [];
  return {
    add(t) {
      const n = e[0];
      t !== n && (n == null || n.pause()), e = Gv(e, t), e.unshift(t)
    },
    remove(t) {
      var n;
      e = Gv(e, t), (n = e[0]) == null || n.resume()
    }
  }
}

function Gv(e, t) {
  const n = [...e],
    s = n.indexOf(t);
  return s !== -1 && n.splice(s, 1), n
}

function UO(e) {
  return e.filter(t => t.tagName !== "A")
}
var zO = Ic[" useId ".trim().toString()] || (() => {}),
  qO = 0;

function Po(e) {
  const [t, n] = x.useState(zO());
  return Mt(() => {
    n(s => s ?? String(qO++))
  }, [e]), t ? `radix-${t}` : ""
}
const VO = ["top", "right", "bottom", "left"],
  rs = Math.min,
  en = Math.max,
  Pc = Math.round,
  tc = Math.floor,
  Hn = e => ({
    x: e,
    y: e
  }),
  WO = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
  },
  HO = {
    start: "end",
    end: "start"
  };

function wh(e, t, n) {
  return en(e, rs(t, n))
}

function pr(e, t) {
  return typeof e == "function" ? e(t) : e
}

function mr(e) {
  return e.split("-")[0]
}

function ai(e) {
  return e.split("-")[1]
}

function up(e) {
  return e === "x" ? "y" : "x"
}

function dp(e) {
  return e === "y" ? "height" : "width"
}
const KO = new Set(["top", "bottom"]);

function Vn(e) {
  return KO.has(mr(e)) ? "y" : "x"
}

function fp(e) {
  return up(Vn(e))
}

function QO(e, t, n) {
  n === void 0 && (n = !1);
  const s = ai(e),
    i = fp(e),
    c = dp(i);
  let u = i === "x" ? s === (n ? "end" : "start") ? "right" : "left" : s === "start" ? "bottom" : "top";
  return t.reference[c] > t.floating[c] && (u = Rc(u)), [u, Rc(u)]
}

function YO(e) {
  const t = Rc(e);
  return [bh(e), t, bh(t)]
}

function bh(e) {
  return e.replace(/start|end/g, t => HO[t])
}
const Xv = ["left", "right"],
  Jv = ["right", "left"],
  GO = ["top", "bottom"],
  XO = ["bottom", "top"];

function JO(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Jv : Xv : t ? Xv : Jv;
    case "left":
    case "right":
      return t ? GO : XO;
    default:
      return []
  }
}

function ZO(e, t, n, s) {
  const i = ai(e);
  let c = JO(mr(e), n === "start", s);
  return i && (c = c.map(u => u + "-" + i), t && (c = c.concat(c.map(bh)))), c
}

function Rc(e) {
  return e.replace(/left|right|bottom|top/g, t => WO[t])
}

function eA(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  }
}

function fb(e) {
  return typeof e != "number" ? eA(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  }
}

function Tc(e) {
  const {
    x: t,
    y: n,
    width: s,
    height: i
  } = e;
  return {
    width: s,
    height: i,
    top: n,
    left: t,
    right: t + s,
    bottom: n + i,
    x: t,
    y: n
  }
}

function Zv(e, t, n) {
  let {
    reference: s,
    floating: i
  } = e;
  const c = Vn(t),
    u = fp(t),
    f = dp(u),
    h = mr(t),
    m = c === "y",
    g = s.x + s.width / 2 - i.width / 2,
    v = s.y + s.height / 2 - i.height / 2,
    S = s[f] / 2 - i[f] / 2;
  let _;
  switch (h) {
    case "top":
      _ = {
        x: g,
        y: s.y - i.height
      };
      break;
    case "bottom":
      _ = {
        x: g,
        y: s.y + s.height
      };
      break;
    case "right":
      _ = {
        x: s.x + s.width,
        y: v
      };
      break;
    case "left":
      _ = {
        x: s.x - i.width,
        y: v
      };
      break;
    default:
      _ = {
        x: s.x,
        y: s.y
      }
  }
  switch (ai(t)) {
    case "start":
      _[u] -= S * (n && m ? -1 : 1);
      break;
    case "end":
      _[u] += S * (n && m ? -1 : 1);
      break
  }
  return _
}
async function tA(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: s,
    y: i,
    platform: c,
    rects: u,
    elements: f,
    strategy: h
  } = e, {
    boundary: m = "clippingAncestors",
    rootBoundary: g = "viewport",
    elementContext: v = "floating",
    altBoundary: S = !1,
    padding: _ = 0
  } = pr(t, e), C = fb(_), w = f[S ? v === "floating" ? "reference" : "floating" : v], k = Tc(await c.getClippingRect({
    element: (n = await (c.isElement == null ? void 0 : c.isElement(w))) == null || n ? w : w.contextElement || await (c.getDocumentElement == null ? void 0 : c.getDocumentElement(f.floating)),
    boundary: m,
    rootBoundary: g,
    strategy: h
  })), P = v === "floating" ? {
    x: s,
    y: i,
    width: u.floating.width,
    height: u.floating.height
  } : u.reference, E = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(f.floating)), j = await (c.isElement == null ? void 0 : c.isElement(E)) ? await (c.getScale == null ? void 0 : c.getScale(E)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, I = Tc(c.convertOffsetParentRelativeRectToViewportRelativeRect ? await c.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: f,
    rect: P,
    offsetParent: E,
    strategy: h
  }) : P);
  return {
    top: (k.top - I.top + C.top) / j.y,
    bottom: (I.bottom - k.bottom + C.bottom) / j.y,
    left: (k.left - I.left + C.left) / j.x,
    right: (I.right - k.right + C.right) / j.x
  }
}
const nA = async (e, t, n) => {
  const {
    placement: s = "bottom",
    strategy: i = "absolute",
    middleware: c = [],
    platform: u
  } = n, f = c.filter(Boolean), h = await (u.isRTL == null ? void 0 : u.isRTL(t));
  let m = await u.getElementRects({
      reference: e,
      floating: t,
      strategy: i
    }),
    {
      x: g,
      y: v
    } = Zv(m, s, h),
    S = s,
    _ = {},
    C = 0;
  for (let w = 0; w < f.length; w++) {
    var b;
    const {
      name: k,
      fn: P
    } = f[w], {
      x: E,
      y: j,
      data: I,
      reset: D
    } = await P({
      x: g,
      y: v,
      initialPlacement: s,
      placement: S,
      strategy: i,
      middlewareData: _,
      rects: m,
      platform: {
        ...u,
        detectOverflow: (b = u.detectOverflow) != null ? b : tA
      },
      elements: {
        reference: e,
        floating: t
      }
    });
    g = E ?? g, v = j ?? v, _ = {
      ..._,
      [k]: {
        ..._[k],
        ...I
      }
    }, D && C <= 50 && (C++, typeof D == "object" && (D.placement && (S = D.placement), D.rects && (m = D.rects === !0 ? await u.getElementRects({
      reference: e,
      floating: t,
      strategy: i
    }) : D.rects), {
      x: g,
      y: v
    } = Zv(m, S, h)), w = -1)
  }
  return {
    x: g,
    y: v,
    placement: S,
    strategy: i,
    middlewareData: _
  }
}, rA = e => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: s,
      placement: i,
      rects: c,
      platform: u,
      elements: f,
      middlewareData: h
    } = t, {
      element: m,
      padding: g = 0
    } = pr(e, t) || {};
    if (m == null) return {};
    const v = fb(g),
      S = {
        x: n,
        y: s
      },
      _ = fp(i),
      C = dp(_),
      b = await u.getDimensions(m),
      w = _ === "y",
      k = w ? "top" : "left",
      P = w ? "bottom" : "right",
      E = w ? "clientHeight" : "clientWidth",
      j = c.reference[C] + c.reference[_] - S[_] - c.floating[C],
      I = S[_] - c.reference[_],
      D = await (u.getOffsetParent == null ? void 0 : u.getOffsetParent(m));
    let A = D ? D[E] : 0;
    (!A || !await (u.isElement == null ? void 0 : u.isElement(D))) && (A = f.floating[E] || c.floating[C]);
    const F = j / 2 - I / 2,
      Q = A / 2 - b[C] / 2 - 1,
      te = rs(v[k], Q),
      X = rs(v[P], Q),
      ae = te,
      B = A - b[C] - X,
      Z = A / 2 - b[C] / 2 + F,
      ce = wh(ae, Z, B),
      J = !h.arrow && ai(i) != null && Z !== ce && c.reference[C] / 2 - (Z < ae ? te : X) - b[C] / 2 < 0,
      oe = J ? Z < ae ? Z - ae : Z - B : 0;
    return {
      [_]: S[_] + oe,
      data: {
        [_]: ce,
        centerOffset: Z - ce - oe,
        ...J && {
          alignmentOffset: oe
        }
      },
      reset: J
    }
  }
}), sA = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, s;
      const {
        placement: i,
        middlewareData: c,
        rects: u,
        initialPlacement: f,
        platform: h,
        elements: m
      } = t, {
        mainAxis: g = !0,
        crossAxis: v = !0,
        fallbackPlacements: S,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: C = "none",
        flipAlignment: b = !0,
        ...w
      } = pr(e, t);
      if ((n = c.arrow) != null && n.alignmentOffset) return {};
      const k = mr(i),
        P = Vn(f),
        E = mr(f) === f,
        j = await (h.isRTL == null ? void 0 : h.isRTL(m.floating)),
        I = S || (E || !b ? [Rc(f)] : YO(f)),
        D = C !== "none";
      !S && D && I.push(...ZO(f, b, C, j));
      const A = [f, ...I],
        F = await h.detectOverflow(t, w),
        Q = [];
      let te = ((s = c.flip) == null ? void 0 : s.overflows) || [];
      if (g && Q.push(F[k]), v) {
        const Z = QO(i, u, j);
        Q.push(F[Z[0]], F[Z[1]])
      }
      if (te = [...te, {
          placement: i,
          overflows: Q
        }], !Q.every(Z => Z <= 0)) {
        var X, ae;
        const Z = (((X = c.flip) == null ? void 0 : X.index) || 0) + 1,
          ce = A[Z];
        if (ce && (!(v === "alignment" ? P !== Vn(ce) : !1) || te.every(V => Vn(V.placement) === P ? V.overflows[0] > 0 : !0))) return {
          data: {
            index: Z,
            overflows: te
          },
          reset: {
            placement: ce
          }
        };
        let J = (ae = te.filter(oe => oe.overflows[0] <= 0).sort((oe, V) => oe.overflows[1] - V.overflows[1])[0]) == null ? void 0 : ae.placement;
        if (!J) switch (_) {
          case "bestFit": {
            var B;
            const oe = (B = te.filter(V => {
              if (D) {
                const ne = Vn(V.placement);
                return ne === P || ne === "y"
              }
              return !0
            }).map(V => [V.placement, V.overflows.filter(ne => ne > 0).reduce((ne, W) => ne + W, 0)]).sort((V, ne) => V[1] - ne[1])[0]) == null ? void 0 : B[0];
            oe && (J = oe);
            break
          }
          case "initialPlacement":
            J = f;
            break
        }
        if (i !== J) return {
          reset: {
            placement: J
          }
        }
      }
      return {}
    }
  }
};

function ex(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  }
}

function tx(e) {
  return VO.some(t => e[t] >= 0)
}
const oA = function(e) {
    return e === void 0 && (e = {}), {
      name: "hide",
      options: e,
      async fn(t) {
        const {
          rects: n,
          platform: s
        } = t, {
          strategy: i = "referenceHidden",
          ...c
        } = pr(e, t);
        switch (i) {
          case "referenceHidden": {
            const u = await s.detectOverflow(t, {
                ...c,
                elementContext: "reference"
              }),
              f = ex(u, n.reference);
            return {
              data: {
                referenceHiddenOffsets: f,
                referenceHidden: tx(f)
              }
            }
          }
          case "escaped": {
            const u = await s.detectOverflow(t, {
                ...c,
                altBoundary: !0
              }),
              f = ex(u, n.floating);
            return {
              data: {
                escapedOffsets: f,
                escaped: tx(f)
              }
            }
          }
          default:
            return {}
        }
      }
    }
  },
  hb = new Set(["left", "top"]);
async function iA(e, t) {
  const {
    placement: n,
    platform: s,
    elements: i
  } = e, c = await (s.isRTL == null ? void 0 : s.isRTL(i.floating)), u = mr(n), f = ai(n), h = Vn(n) === "y", m = hb.has(u) ? -1 : 1, g = c && h ? -1 : 1, v = pr(t, e);
  let {
    mainAxis: S,
    crossAxis: _,
    alignmentAxis: C
  } = typeof v == "number" ? {
    mainAxis: v,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: v.mainAxis || 0,
    crossAxis: v.crossAxis || 0,
    alignmentAxis: v.alignmentAxis
  };
  return f && typeof C == "number" && (_ = f === "end" ? C * -1 : C), h ? {
    x: _ * g,
    y: S * m
  } : {
    x: S * m,
    y: _ * g
  }
}
const aA = function(e) {
    return e === void 0 && (e = 0), {
      name: "offset",
      options: e,
      async fn(t) {
        var n, s;
        const {
          x: i,
          y: c,
          placement: u,
          middlewareData: f
        } = t, h = await iA(t, e);
        return u === ((n = f.offset) == null ? void 0 : n.placement) && (s = f.arrow) != null && s.alignmentOffset ? {} : {
          x: i + h.x,
          y: c + h.y,
          data: {
            ...h,
            placement: u
          }
        }
      }
    }
  },
  lA = function(e) {
    return e === void 0 && (e = {}), {
      name: "shift",
      options: e,
      async fn(t) {
        const {
          x: n,
          y: s,
          placement: i,
          platform: c
        } = t, {
          mainAxis: u = !0,
          crossAxis: f = !1,
          limiter: h = {
            fn: k => {
              let {
                x: P,
                y: E
              } = k;
              return {
                x: P,
                y: E
              }
            }
          },
          ...m
        } = pr(e, t), g = {
          x: n,
          y: s
        }, v = await c.detectOverflow(t, m), S = Vn(mr(i)), _ = up(S);
        let C = g[_],
          b = g[S];
        if (u) {
          const k = _ === "y" ? "top" : "left",
            P = _ === "y" ? "bottom" : "right",
            E = C + v[k],
            j = C - v[P];
          C = wh(E, C, j)
        }
        if (f) {
          const k = S === "y" ? "top" : "left",
            P = S === "y" ? "bottom" : "right",
            E = b + v[k],
            j = b - v[P];
          b = wh(E, b, j)
        }
        const w = h.fn({
          ...t,
          [_]: C,
          [S]: b
        });
        return {
          ...w,
          data: {
            x: w.x - n,
            y: w.y - s,
            enabled: {
              [_]: u,
              [S]: f
            }
          }
        }
      }
    }
  },
  cA = function(e) {
    return e === void 0 && (e = {}), {
      options: e,
      fn(t) {
        const {
          x: n,
          y: s,
          placement: i,
          rects: c,
          middlewareData: u
        } = t, {
          offset: f = 0,
          mainAxis: h = !0,
          crossAxis: m = !0
        } = pr(e, t), g = {
          x: n,
          y: s
        }, v = Vn(i), S = up(v);
        let _ = g[S],
          C = g[v];
        const b = pr(f, t),
          w = typeof b == "number" ? {
            mainAxis: b,
            crossAxis: 0
          } : {
            mainAxis: 0,
            crossAxis: 0,
            ...b
          };
        if (h) {
          const E = S === "y" ? "height" : "width",
            j = c.reference[S] - c.floating[E] + w.mainAxis,
            I = c.reference[S] + c.reference[E] - w.mainAxis;
          _ < j ? _ = j : _ > I && (_ = I)
        }
        if (m) {
          var k, P;
          const E = S === "y" ? "width" : "height",
            j = hb.has(mr(i)),
            I = c.reference[v] - c.floating[E] + (j && ((k = u.offset) == null ? void 0 : k[v]) || 0) + (j ? 0 : w.crossAxis),
            D = c.reference[v] + c.reference[E] + (j ? 0 : ((P = u.offset) == null ? void 0 : P[v]) || 0) - (j ? w.crossAxis : 0);
          C < I ? C = I : C > D && (C = D)
        }
        return {
          [S]: _,
          [v]: C
        }
      }
    }
  },
  uA = function(e) {
    return e === void 0 && (e = {}), {
      name: "size",
      options: e,
      async fn(t) {
        var n, s;
        const {
          placement: i,
          rects: c,
          platform: u,
          elements: f
        } = t, {
          apply: h = () => {},
          ...m
        } = pr(e, t), g = await u.detectOverflow(t, m), v = mr(i), S = ai(i), _ = Vn(i) === "y", {
          width: C,
          height: b
        } = c.floating;
        let w, k;
        v === "top" || v === "bottom" ? (w = v, k = S === (await (u.isRTL == null ? void 0 : u.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (k = v, w = S === "end" ? "top" : "bottom");
        const P = b - g.top - g.bottom,
          E = C - g.left - g.right,
          j = rs(b - g[w], P),
          I = rs(C - g[k], E),
          D = !t.middlewareData.shift;
        let A = j,
          F = I;
        if ((n = t.middlewareData.shift) != null && n.enabled.x && (F = E), (s = t.middlewareData.shift) != null && s.enabled.y && (A = P), D && !S) {
          const te = en(g.left, 0),
            X = en(g.right, 0),
            ae = en(g.top, 0),
            B = en(g.bottom, 0);
          _ ? F = C - 2 * (te !== 0 || X !== 0 ? te + X : en(g.left, g.right)) : A = b - 2 * (ae !== 0 || B !== 0 ? ae + B : en(g.top, g.bottom))
        }
        await h({
          ...t,
          availableWidth: F,
          availableHeight: A
        });
        const Q = await u.getDimensions(f.floating);
        return C !== Q.width || b !== Q.height ? {
          reset: {
            rects: !0
          }
        } : {}
      }
    }
  };

function eu() {
  return typeof window < "u"
}

function li(e) {
  return pb(e) ? (e.nodeName || "").toLowerCase() : "#document"
}

function nn(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}

function Yn(e) {
  var t;
  return (t = (pb(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}

function pb(e) {
  return eu() ? e instanceof Node || e instanceof nn(e).Node : !1
}

function Pn(e) {
  return eu() ? e instanceof Element || e instanceof nn(e).Element : !1
}

function Qn(e) {
  return eu() ? e instanceof HTMLElement || e instanceof nn(e).HTMLElement : !1
}

function nx(e) {
  return !eu() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof nn(e).ShadowRoot
}
const dA = new Set(["inline", "contents"]);

function Ta(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: s,
    display: i
  } = Rn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + s + n) && !dA.has(i)
}
const fA = new Set(["table", "td", "th"]);

function hA(e) {
  return fA.has(li(e))
}
const pA = [":popover-open", ":modal"];

function tu(e) {
  return pA.some(t => {
    try {
      return e.matches(t)
    } catch {
      return !1
    }
  })
}
const mA = ["transform", "translate", "scale", "rotate", "perspective"],
  gA = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
  yA = ["paint", "layout", "strict", "content"];

function hp(e) {
  const t = pp(),
    n = Pn(e) ? Rn(e) : e;
  return mA.some(s => n[s] ? n[s] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || gA.some(s => (n.willChange || "").includes(s)) || yA.some(s => (n.contain || "").includes(s))
}

function vA(e) {
  let t = ss(e);
  for (; Qn(t) && !Yo(t);) {
    if (hp(t)) return t;
    if (tu(t)) return null;
    t = ss(t)
  }
  return null
}

function pp() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const xA = new Set(["html", "body", "#document"]);

function Yo(e) {
  return xA.has(li(e))
}

function Rn(e) {
  return nn(e).getComputedStyle(e)
}

function nu(e) {
  return Pn(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  }
}

function ss(e) {
  if (li(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || nx(e) && e.host || Yn(e);
  return nx(t) ? t.host : t
}

function mb(e) {
  const t = ss(e);
  return Yo(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : Qn(t) && Ta(t) ? t : mb(t)
}

function ma(e, t, n) {
  var s;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const i = mb(e),
    c = i === ((s = e.ownerDocument) == null ? void 0 : s.body),
    u = nn(i);
  if (c) {
    const f = Sh(u);
    return t.concat(u, u.visualViewport || [], Ta(i) ? i : [], f && n ? ma(f) : [])
  }
  return t.concat(i, ma(i, [], n))
}

function Sh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}

function gb(e) {
  const t = Rn(e);
  let n = parseFloat(t.width) || 0,
    s = parseFloat(t.height) || 0;
  const i = Qn(e),
    c = i ? e.offsetWidth : n,
    u = i ? e.offsetHeight : s,
    f = Pc(n) !== c || Pc(s) !== u;
  return f && (n = c, s = u), {
    width: n,
    height: s,
    $: f
  }
}

function mp(e) {
  return Pn(e) ? e : e.contextElement
}

function Ro(e) {
  const t = mp(e);
  if (!Qn(t)) return Hn(1);
  const n = t.getBoundingClientRect(),
    {
      width: s,
      height: i,
      $: c
    } = gb(t);
  let u = (c ? Pc(n.width) : n.width) / s,
    f = (c ? Pc(n.height) : n.height) / i;
  return (!u || !Number.isFinite(u)) && (u = 1), (!f || !Number.isFinite(f)) && (f = 1), {
    x: u,
    y: f
  }
}
const wA = Hn(0);

function yb(e) {
  const t = nn(e);
  return !pp() || !t.visualViewport ? wA : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  }
}

function bA(e, t, n) {
  return t === void 0 && (t = !1), !n || t && n !== nn(e) ? !1 : t
}

function qs(e, t, n, s) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const i = e.getBoundingClientRect(),
    c = mp(e);
  let u = Hn(1);
  t && (s ? Pn(s) && (u = Ro(s)) : u = Ro(e));
  const f = bA(c, n, s) ? yb(c) : Hn(0);
  let h = (i.left + f.x) / u.x,
    m = (i.top + f.y) / u.y,
    g = i.width / u.x,
    v = i.height / u.y;
  if (c) {
    const S = nn(c),
      _ = s && Pn(s) ? nn(s) : s;
    let C = S,
      b = Sh(C);
    for (; b && s && _ !== C;) {
      const w = Ro(b),
        k = b.getBoundingClientRect(),
        P = Rn(b),
        E = k.left + (b.clientLeft + parseFloat(P.paddingLeft)) * w.x,
        j = k.top + (b.clientTop + parseFloat(P.paddingTop)) * w.y;
      h *= w.x, m *= w.y, g *= w.x, v *= w.y, h += E, m += j, C = nn(b), b = Sh(C)
    }
  }
  return Tc({
    width: g,
    height: v,
    x: h,
    y: m
  })
}

function ru(e, t) {
  const n = nu(e).scrollLeft;
  return t ? t.left + n : qs(Yn(e)).left + n
}

function vb(e, t) {
  const n = e.getBoundingClientRect(),
    s = n.left + t.scrollLeft - ru(e, n),
    i = n.top + t.scrollTop;
  return {
    x: s,
    y: i
  }
}

function SA(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: s,
    strategy: i
  } = e;
  const c = i === "fixed",
    u = Yn(s),
    f = t ? tu(t.floating) : !1;
  if (s === u || f && c) return n;
  let h = {
      scrollLeft: 0,
      scrollTop: 0
    },
    m = Hn(1);
  const g = Hn(0),
    v = Qn(s);
  if ((v || !v && !c) && ((li(s) !== "body" || Ta(u)) && (h = nu(s)), Qn(s))) {
    const _ = qs(s);
    m = Ro(s), g.x = _.x + s.clientLeft, g.y = _.y + s.clientTop
  }
  const S = u && !v && !c ? vb(u, h) : Hn(0);
  return {
    width: n.width * m.x,
    height: n.height * m.y,
    x: n.x * m.x - h.scrollLeft * m.x + g.x + S.x,
    y: n.y * m.y - h.scrollTop * m.y + g.y + S.y
  }
}

function _A(e) {
  return Array.from(e.getClientRects())
}

function NA(e) {
  const t = Yn(e),
    n = nu(e),
    s = e.ownerDocument.body,
    i = en(t.scrollWidth, t.clientWidth, s.scrollWidth, s.clientWidth),
    c = en(t.scrollHeight, t.clientHeight, s.scrollHeight, s.clientHeight);
  let u = -n.scrollLeft + ru(e);
  const f = -n.scrollTop;
  return Rn(s).direction === "rtl" && (u += en(t.clientWidth, s.clientWidth) - i), {
    width: i,
    height: c,
    x: u,
    y: f
  }
}
const rx = 25;

function CA(e, t) {
  const n = nn(e),
    s = Yn(e),
    i = n.visualViewport;
  let c = s.clientWidth,
    u = s.clientHeight,
    f = 0,
    h = 0;
  if (i) {
    c = i.width, u = i.height;
    const g = pp();
    (!g || g && t === "fixed") && (f = i.offsetLeft, h = i.offsetTop)
  }
  const m = ru(s);
  if (m <= 0) {
    const g = s.ownerDocument,
      v = g.body,
      S = getComputedStyle(v),
      _ = g.compatMode === "CSS1Compat" && parseFloat(S.marginLeft) + parseFloat(S.marginRight) || 0,
      C = Math.abs(s.clientWidth - v.clientWidth - _);
    C <= rx && (c -= C)
  } else m <= rx && (c += m);
  return {
    width: c,
    height: u,
    x: f,
    y: h
  }
}
const kA = new Set(["absolute", "fixed"]);

function jA(e, t) {
  const n = qs(e, !0, t === "fixed"),
    s = n.top + e.clientTop,
    i = n.left + e.clientLeft,
    c = Qn(e) ? Ro(e) : Hn(1),
    u = e.clientWidth * c.x,
    f = e.clientHeight * c.y,
    h = i * c.x,
    m = s * c.y;
  return {
    width: u,
    height: f,
    x: h,
    y: m
  }
}

function sx(e, t, n) {
  let s;
  if (t === "viewport") s = CA(e, n);
  else if (t === "document") s = NA(Yn(e));
  else if (Pn(t)) s = jA(t, n);
  else {
    const i = yb(e);
    s = {
      x: t.x - i.x,
      y: t.y - i.y,
      width: t.width,
      height: t.height
    }
  }
  return Tc(s)
}

function xb(e, t) {
  const n = ss(e);
  return n === t || !Pn(n) || Yo(n) ? !1 : Rn(n).position === "fixed" || xb(n, t)
}

function EA(e, t) {
  const n = t.get(e);
  if (n) return n;
  let s = ma(e, [], !1).filter(f => Pn(f) && li(f) !== "body"),
    i = null;
  const c = Rn(e).position === "fixed";
  let u = c ? ss(e) : e;
  for (; Pn(u) && !Yo(u);) {
    const f = Rn(u),
      h = hp(u);
    !h && f.position === "fixed" && (i = null), (c ? !h && !i : !h && f.position === "static" && !!i && kA.has(i.position) || Ta(u) && !h && xb(e, u)) ? s = s.filter(g => g !== u) : i = f, u = ss(u)
  }
  return t.set(e, s), s
}

function PA(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: s,
    strategy: i
  } = e;
  const u = [...n === "clippingAncestors" ? tu(t) ? [] : EA(t, this._c) : [].concat(n), s],
    f = u[0],
    h = u.reduce((m, g) => {
      const v = sx(t, g, i);
      return m.top = en(v.top, m.top), m.right = rs(v.right, m.right), m.bottom = rs(v.bottom, m.bottom), m.left = en(v.left, m.left), m
    }, sx(t, f, i));
  return {
    width: h.right - h.left,
    height: h.bottom - h.top,
    x: h.left,
    y: h.top
  }
}

function RA(e) {
  const {
    width: t,
    height: n
  } = gb(e);
  return {
    width: t,
    height: n
  }
}

function TA(e, t, n) {
  const s = Qn(t),
    i = Yn(t),
    c = n === "fixed",
    u = qs(e, !0, c, t);
  let f = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const h = Hn(0);

  function m() {
    h.x = ru(i)
  }
  if (s || !s && !c)
    if ((li(t) !== "body" || Ta(i)) && (f = nu(t)), s) {
      const _ = qs(t, !0, c, t);
      h.x = _.x + t.clientLeft, h.y = _.y + t.clientTop
    } else i && m();
  c && !s && i && m();
  const g = i && !s && !c ? vb(i, f) : Hn(0),
    v = u.left + f.scrollLeft - h.x - g.x,
    S = u.top + f.scrollTop - h.y - g.y;
  return {
    x: v,
    y: S,
    width: u.width,
    height: u.height
  }
}

function Pf(e) {
  return Rn(e).position === "static"
}

function ox(e, t) {
  if (!Qn(e) || Rn(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return Yn(e) === n && (n = n.ownerDocument.body), n
}

function wb(e, t) {
  const n = nn(e);
  if (tu(e)) return n;
  if (!Qn(e)) {
    let i = ss(e);
    for (; i && !Yo(i);) {
      if (Pn(i) && !Pf(i)) return i;
      i = ss(i)
    }
    return n
  }
  let s = ox(e, t);
  for (; s && hA(s) && Pf(s);) s = ox(s, t);
  return s && Yo(s) && Pf(s) && !hp(s) ? n : s || vA(e) || n
}
const OA = async function(e) {
  const t = this.getOffsetParent || wb,
    n = this.getDimensions,
    s = await n(e.floating);
  return {
    reference: TA(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: s.width,
      height: s.height
    }
  }
};

function AA(e) {
  return Rn(e).direction === "rtl"
}
const MA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: SA,
  getDocumentElement: Yn,
  getClippingRect: PA,
  getOffsetParent: wb,
  getElementRects: OA,
  getClientRects: _A,
  getDimensions: RA,
  getScale: Ro,
  isElement: Pn,
  isRTL: AA
};

function bb(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}

function LA(e, t) {
  let n = null,
    s;
  const i = Yn(e);

  function c() {
    var f;
    clearTimeout(s), (f = n) == null || f.disconnect(), n = null
  }

  function u(f, h) {
    f === void 0 && (f = !1), h === void 0 && (h = 1), c();
    const m = e.getBoundingClientRect(),
      {
        left: g,
        top: v,
        width: S,
        height: _
      } = m;
    if (f || t(), !S || !_) return;
    const C = tc(v),
      b = tc(i.clientWidth - (g + S)),
      w = tc(i.clientHeight - (v + _)),
      k = tc(g),
      E = {
        rootMargin: -C + "px " + -b + "px " + -w + "px " + -k + "px",
        threshold: en(0, rs(1, h)) || 1
      };
    let j = !0;

    function I(D) {
      const A = D[0].intersectionRatio;
      if (A !== h) {
        if (!j) return u();
        A ? u(!1, A) : s = setTimeout(() => {
          u(!1, 1e-7)
        }, 1e3)
      }
      A === 1 && !bb(m, e.getBoundingClientRect()) && u(), j = !1
    }
    try {
      n = new IntersectionObserver(I, {
        ...E,
        root: i.ownerDocument
      })
    } catch {
      n = new IntersectionObserver(I, E)
    }
    n.observe(e)
  }
  return u(!0), c
}

function IA(e, t, n, s) {
  s === void 0 && (s = {});
  const {
    ancestorScroll: i = !0,
    ancestorResize: c = !0,
    elementResize: u = typeof ResizeObserver == "function",
    layoutShift: f = typeof IntersectionObserver == "function",
    animationFrame: h = !1
  } = s, m = mp(e), g = i || c ? [...m ? ma(m) : [], ...ma(t)] : [];
  g.forEach(k => {
    i && k.addEventListener("scroll", n, {
      passive: !0
    }), c && k.addEventListener("resize", n)
  });
  const v = m && f ? LA(m, n) : null;
  let S = -1,
    _ = null;
  u && (_ = new ResizeObserver(k => {
    let [P] = k;
    P && P.target === m && _ && (_.unobserve(t), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var E;
      (E = _) == null || E.observe(t)
    })), n()
  }), m && !h && _.observe(m), _.observe(t));
  let C, b = h ? qs(e) : null;
  h && w();

  function w() {
    const k = qs(e);
    b && !bb(b, k) && n(), b = k, C = requestAnimationFrame(w)
  }
  return n(), () => {
    var k;
    g.forEach(P => {
      i && P.removeEventListener("scroll", n), c && P.removeEventListener("resize", n)
    }), v == null || v(), (k = _) == null || k.disconnect(), _ = null, h && cancelAnimationFrame(C)
  }
}
const DA = aA,
  FA = lA,
  BA = sA,
  $A = uA,
  UA = oA,
  ix = rA,
  zA = cA,
  qA = (e, t, n) => {
    const s = new Map,
      i = {
        platform: MA,
        ...n
      },
      c = {
        ...i.platform,
        _c: s
      };
    return nA(e, t, {
      ...i,
      platform: c
    })
  };
var VA = typeof document < "u",
  WA = function() {},
  gc = VA ? x.useLayoutEffect : WA;

function Oc(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, s, i;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length) return !1;
      for (s = n; s-- !== 0;)
        if (!Oc(e[s], t[s])) return !1;
      return !0
    }
    if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
    for (s = n; s-- !== 0;)
      if (!{}.hasOwnProperty.call(t, i[s])) return !1;
    for (s = n; s-- !== 0;) {
      const c = i[s];
      if (!(c === "_owner" && e.$$typeof) && !Oc(e[c], t[c])) return !1
    }
    return !0
  }
  return e !== e && t !== t
}

function Sb(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}

function ax(e, t) {
  const n = Sb(e);
  return Math.round(t * n) / n
}

function Rf(e) {
  const t = x.useRef(e);
  return gc(() => {
    t.current = e
  }), t
}

function HA(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: n = "absolute",
    middleware: s = [],
    platform: i,
    elements: {
      reference: c,
      floating: u
    } = {},
    transform: f = !0,
    whileElementsMounted: h,
    open: m
  } = e, [g, v] = x.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [S, _] = x.useState(s);
  Oc(S, s) || _(s);
  const [C, b] = x.useState(null), [w, k] = x.useState(null), P = x.useCallback(V => {
    V !== D.current && (D.current = V, b(V))
  }, []), E = x.useCallback(V => {
    V !== A.current && (A.current = V, k(V))
  }, []), j = c || C, I = u || w, D = x.useRef(null), A = x.useRef(null), F = x.useRef(g), Q = h != null, te = Rf(h), X = Rf(i), ae = Rf(m), B = x.useCallback(() => {
    if (!D.current || !A.current) return;
    const V = {
      placement: t,
      strategy: n,
      middleware: S
    };
    X.current && (V.platform = X.current), qA(D.current, A.current, V).then(ne => {
      const W = {
        ...ne,
        isPositioned: ae.current !== !1
      };
      Z.current && !Oc(F.current, W) && (F.current = W, Sa.flushSync(() => {
        v(W)
      }))
    })
  }, [S, t, n, X, ae]);
  gc(() => {
    m === !1 && F.current.isPositioned && (F.current.isPositioned = !1, v(V => ({
      ...V,
      isPositioned: !1
    })))
  }, [m]);
  const Z = x.useRef(!1);
  gc(() => (Z.current = !0, () => {
    Z.current = !1
  }), []), gc(() => {
    if (j && (D.current = j), I && (A.current = I), j && I) {
      if (te.current) return te.current(j, I, B);
      B()
    }
  }, [j, I, B, te, Q]);
  const ce = x.useMemo(() => ({
      reference: D,
      floating: A,
      setReference: P,
      setFloating: E
    }), [P, E]),
    J = x.useMemo(() => ({
      reference: j,
      floating: I
    }), [j, I]),
    oe = x.useMemo(() => {
      const V = {
        position: n,
        left: 0,
        top: 0
      };
      if (!J.floating) return V;
      const ne = ax(J.floating, g.x),
        W = ax(J.floating, g.y);
      return f ? {
        ...V,
        transform: "translate(" + ne + "px, " + W + "px)",
        ...Sb(J.floating) >= 1.5 && {
          willChange: "transform"
        }
      } : {
        position: n,
        left: ne,
        top: W
      }
    }, [n, f, J.floating, g.x, g.y]);
  return x.useMemo(() => ({
    ...g,
    update: B,
    refs: ce,
    elements: J,
    floatingStyles: oe
  }), [g, B, ce, J, oe])
}
const KA = e => {
    function t(n) {
      return {}.hasOwnProperty.call(n, "current")
    }
    return {
      name: "arrow",
      options: e,
      fn(n) {
        const {
          element: s,
          padding: i
        } = typeof e == "function" ? e(n) : e;
        return s && t(s) ? s.current != null ? ix({
          element: s.current,
          padding: i
        }).fn(n) : {} : s ? ix({
          element: s,
          padding: i
        }).fn(n) : {}
      }
    }
  },
  QA = (e, t) => ({
    ...DA(e),
    options: [e, t]
  }),
  YA = (e, t) => ({
    ...FA(e),
    options: [e, t]
  }),
  GA = (e, t) => ({
    ...zA(e),
    options: [e, t]
  }),
  XA = (e, t) => ({
    ...BA(e),
    options: [e, t]
  }),
  JA = (e, t) => ({
    ...$A(e),
    options: [e, t]
  }),
  ZA = (e, t) => ({
    ...UA(e),
    options: [e, t]
  }),
  e4 = (e, t) => ({
    ...KA(e),
    options: [e, t]
  });
var t4 = "Arrow",
  _b = x.forwardRef((e, t) => {
    const {
      children: n,
      width: s = 10,
      height: i = 5,
      ...c
    } = e;
    return l.jsx(De.svg, {
      ...c,
      ref: t,
      width: s,
      height: i,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : l.jsx("polygon", {
        points: "0,0 30,0 15,10"
      })
    })
  });
_b.displayName = t4;
var n4 = _b,
  gp = "Popper",
  [Nb, Cb] = Gs(gp),
  [r4, kb] = Nb(gp),
  jb = e => {
    const {
      __scopePopper: t,
      children: n
    } = e, [s, i] = x.useState(null);
    return l.jsx(r4, {
      scope: t,
      anchor: s,
      onAnchorChange: i,
      children: n
    })
  };
jb.displayName = gp;
var Eb = "PopperAnchor",
  Pb = x.forwardRef((e, t) => {
    const {
      __scopePopper: n,
      virtualRef: s,
      ...i
    } = e, c = kb(Eb, n), u = x.useRef(null), f = Ve(t, u), h = x.useRef(null);
    return x.useEffect(() => {
      const m = h.current;
      h.current = (s == null ? void 0 : s.current) || u.current, m !== h.current && c.onAnchorChange(h.current)
    }), s ? null : l.jsx(De.div, {
      ...i,
      ref: f
    })
  });
Pb.displayName = Eb;
var yp = "PopperContent",
  [s4, o4] = Nb(yp),
  Rb = x.forwardRef((e, t) => {
    var re, ye, pe, Pe, Me, Ie;
    const {
      __scopePopper: n,
      side: s = "bottom",
      sideOffset: i = 0,
      align: c = "center",
      alignOffset: u = 0,
      arrowPadding: f = 0,
      avoidCollisions: h = !0,
      collisionBoundary: m = [],
      collisionPadding: g = 0,
      sticky: v = "partial",
      hideWhenDetached: S = !1,
      updatePositionStrategy: _ = "optimized",
      onPlaced: C,
      ...b
    } = e, w = kb(yp, n), [k, P] = x.useState(null), E = Ve(t, ot => P(ot)), [j, I] = x.useState(null), D = Gc(j), A = (D == null ? void 0 : D.width) ?? 0, F = (D == null ? void 0 : D.height) ?? 0, Q = s + (c !== "center" ? "-" + c : ""), te = typeof g == "number" ? g : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...g
    }, X = Array.isArray(m) ? m : [m], ae = X.length > 0, B = {
      padding: te,
      boundary: X.filter(a4),
      altBoundary: ae
    }, {
      refs: Z,
      floatingStyles: ce,
      placement: J,
      isPositioned: oe,
      middlewareData: V
    } = HA({
      strategy: "fixed",
      placement: Q,
      whileElementsMounted: (...ot) => IA(...ot, {
        animationFrame: _ === "always"
      }),
      elements: {
        reference: w.anchor
      },
      middleware: [QA({
        mainAxis: i + F,
        alignmentAxis: u
      }), h && YA({
        mainAxis: !0,
        crossAxis: !1,
        limiter: v === "partial" ? GA() : void 0,
        ...B
      }), h && XA({
        ...B
      }), JA({
        ...B,
        apply: ({
          elements: ot,
          rects: mt,
          availableWidth: gr,
          availableHeight: yr
        }) => {
          const {
            width: Gn,
            height: La
          } = mt.reference, vr = ot.floating.style;
          vr.setProperty("--radix-popper-available-width", `${gr}px`), vr.setProperty("--radix-popper-available-height", `${yr}px`), vr.setProperty("--radix-popper-anchor-width", `${Gn}px`), vr.setProperty("--radix-popper-anchor-height", `${La}px`)
        }
      }), j && e4({
        element: j,
        padding: f
      }), l4({
        arrowWidth: A,
        arrowHeight: F
      }), S && ZA({
        strategy: "referenceHidden",
        ...B
      })]
    }), [ne, W] = Ab(J), L = zs(C);
    Mt(() => {
      oe && (L == null || L())
    }, [oe, L]);
    const H = (re = V.arrow) == null ? void 0 : re.x,
      _e = (ye = V.arrow) == null ? void 0 : ye.y,
      be = ((pe = V.arrow) == null ? void 0 : pe.centerOffset) !== 0,
      [ge, xe] = x.useState();
    return Mt(() => {
      k && xe(window.getComputedStyle(k).zIndex)
    }, [k]), l.jsx("div", {
      ref: Z.setFloating,
      "data-radix-popper-content-wrapper": "",
      style: {
        ...ce,
        transform: oe ? ce.transform : "translate(0, -200%)",
        minWidth: "max-content",
        zIndex: ge,
        "--radix-popper-transform-origin": [(Pe = V.transformOrigin) == null ? void 0 : Pe.x, (Me = V.transformOrigin) == null ? void 0 : Me.y].join(" "),
        ...((Ie = V.hide) == null ? void 0 : Ie.referenceHidden) && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      },
      dir: e.dir,
      children: l.jsx(s4, {
        scope: n,
        placedSide: ne,
        onArrowChange: I,
        arrowX: H,
        arrowY: _e,
        shouldHideArrow: be,
        children: l.jsx(De.div, {
          "data-side": ne,
          "data-align": W,
          ...b,
          ref: E,
          style: {
            ...b.style,
            animation: oe ? void 0 : "none"
          }
        })
      })
    })
  });
Rb.displayName = yp;
var Tb = "PopperArrow",
  i4 = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
  },
  Ob = x.forwardRef(function(t, n) {
    const {
      __scopePopper: s,
      ...i
    } = t, c = o4(Tb, s), u = i4[c.placedSide];
    return l.jsx("span", {
      ref: c.onArrowChange,
      style: {
        position: "absolute",
        left: c.arrowX,
        top: c.arrowY,
        [u]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0"
        } [c.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)"
        } [c.placedSide],
        visibility: c.shouldHideArrow ? "hidden" : void 0
      },
      children: l.jsx(n4, {
        ...i,
        ref: n,
        style: {
          ...i.style,
          display: "block"
        }
      })
    })
  });
Ob.displayName = Tb;

function a4(e) {
  return e !== null
}
var l4 = e => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var w, k, P;
    const {
      placement: n,
      rects: s,
      middlewareData: i
    } = t, u = ((w = i.arrow) == null ? void 0 : w.centerOffset) !== 0, f = u ? 0 : e.arrowWidth, h = u ? 0 : e.arrowHeight, [m, g] = Ab(n), v = {
      start: "0%",
      center: "50%",
      end: "100%"
    } [g], S = (((k = i.arrow) == null ? void 0 : k.x) ?? 0) + f / 2, _ = (((P = i.arrow) == null ? void 0 : P.y) ?? 0) + h / 2;
    let C = "",
      b = "";
    return m === "bottom" ? (C = u ? v : `${S}px`, b = `${-h}px`) : m === "top" ? (C = u ? v : `${S}px`, b = `${s.floating.height+h}px`) : m === "right" ? (C = `${-h}px`, b = u ? v : `${_}px`) : m === "left" && (C = `${s.floating.width+h}px`, b = u ? v : `${_}px`), {
      data: {
        x: C,
        y: b
      }
    }
  }
});

function Ab(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n]
}
var c4 = jb,
  u4 = Pb,
  d4 = Rb,
  f4 = Ob,
  h4 = "Portal",
  vp = x.forwardRef((e, t) => {
    var f;
    const {
      container: n,
      ...s
    } = e, [i, c] = x.useState(!1);
    Mt(() => c(!0), []);
    const u = n || i && ((f = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : f.body);
    return u ? w2.createPortal(l.jsx(De.div, {
      ...s,
      ref: t
    }), u) : null
  });
vp.displayName = h4;

function p4(e) {
  const t = m4(e),
    n = x.forwardRef((s, i) => {
      const {
        children: c,
        ...u
      } = s, f = x.Children.toArray(c), h = f.find(y4);
      if (h) {
        const m = h.props.children,
          g = f.map(v => v === h ? x.Children.count(m) > 1 ? x.Children.only(null) : x.isValidElement(m) ? m.props.children : null : v);
        return l.jsx(t, {
          ...u,
          ref: i,
          children: x.isValidElement(m) ? x.cloneElement(m, void 0, g) : null
        })
      }
      return l.jsx(t, {
        ...u,
        ref: i,
        children: c
      })
    });
  return n.displayName = `${e}.Slot`, n
}

function m4(e) {
  const t = x.forwardRef((n, s) => {
    const {
      children: i,
      ...c
    } = n;
    if (x.isValidElement(i)) {
      const u = x4(i),
        f = v4(c, i.props);
      return i.type !== x.Fragment && (f.ref = s ? oi(s, u) : u), x.cloneElement(i, f)
    }
    return x.Children.count(i) > 1 ? x.Children.only(null) : null
  });
  return t.displayName = `${e}.SlotClone`, t
}
var g4 = Symbol("radix.slottable");

function y4(e) {
  return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === g4
}

function v4(e, t) {
  const n = {
    ...t
  };
  for (const s in t) {
    const i = e[s],
      c = t[s];
    /^on[A-Z]/.test(s) ? i && c ? n[s] = (...f) => {
      const h = c(...f);
      return i(...f), h
    } : i && (n[s] = i) : s === "style" ? n[s] = {
      ...i,
      ...c
    } : s === "className" && (n[s] = [i, c].filter(Boolean).join(" "))
  }
  return {
    ...e,
    ...n
  }
}

function x4(e) {
  var s, i;
  let t = (s = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : s.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var Mb = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
  }),
  w4 = "VisuallyHidden",
  b4 = x.forwardRef((e, t) => l.jsx(De.span, {
    ...e,
    ref: t,
    style: {
      ...Mb,
      ...e.style
    }
  }));
b4.displayName = w4;
var S4 = function(e) {
    if (typeof document > "u") return null;
    var t = Array.isArray(e) ? e[0] : e;
    return t.ownerDocument.body
  },
  No = new WeakMap,
  nc = new WeakMap,
  rc = {},
  Tf = 0,
  Lb = function(e) {
    return e && (e.host || Lb(e.parentNode))
  },
  _4 = function(e, t) {
    return t.map(function(n) {
      if (e.contains(n)) return n;
      var s = Lb(n);
      return s && e.contains(s) ? s : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null)
    }).filter(function(n) {
      return !!n
    })
  },
  N4 = function(e, t, n, s) {
    var i = _4(t, Array.isArray(e) ? e : [e]);
    rc[n] || (rc[n] = new WeakMap);
    var c = rc[n],
      u = [],
      f = new Set,
      h = new Set(i),
      m = function(v) {
        !v || f.has(v) || (f.add(v), m(v.parentNode))
      };
    i.forEach(m);
    var g = function(v) {
      !v || h.has(v) || Array.prototype.forEach.call(v.children, function(S) {
        if (f.has(S)) g(S);
        else try {
          var _ = S.getAttribute(s),
            C = _ !== null && _ !== "false",
            b = (No.get(S) || 0) + 1,
            w = (c.get(S) || 0) + 1;
          No.set(S, b), c.set(S, w), u.push(S), b === 1 && C && nc.set(S, !0), w === 1 && S.setAttribute(n, "true"), C || S.setAttribute(s, "true")
        } catch (k) {
          console.error("aria-hidden: cannot operate on ", S, k)
        }
      })
    };
    return g(t), f.clear(), Tf++,
      function() {
        u.forEach(function(v) {
          var S = No.get(v) - 1,
            _ = c.get(v) - 1;
          No.set(v, S), c.set(v, _), S || (nc.has(v) || v.removeAttribute(s), nc.delete(v)), _ || v.removeAttribute(n)
        }), Tf--, Tf || (No = new WeakMap, No = new WeakMap, nc = new WeakMap, rc = {})
      }
  },
  Ib = function(e, t, n) {
    n === void 0 && (n = "data-aria-hidden");
    var s = Array.from(Array.isArray(e) ? e : [e]),
      i = S4(e);
    return i ? (s.push.apply(s, Array.from(i.querySelectorAll("[aria-live], script"))), N4(s, i, n, "aria-hidden")) : function() {
      return null
    }
  },
  qn = function() {
    return qn = Object.assign || function(t) {
      for (var n, s = 1, i = arguments.length; s < i; s++) {
        n = arguments[s];
        for (var c in n) Object.prototype.hasOwnProperty.call(n, c) && (t[c] = n[c])
      }
      return t
    }, qn.apply(this, arguments)
  };

function Db(e, t) {
  var n = {};
  for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && t.indexOf(s) < 0 && (n[s] = e[s]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, s = Object.getOwnPropertySymbols(e); i < s.length; i++) t.indexOf(s[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, s[i]) && (n[s[i]] = e[s[i]]);
  return n
}

function C4(e, t, n) {
  if (n || arguments.length === 2)
    for (var s = 0, i = t.length, c; s < i; s++)(c || !(s in t)) && (c || (c = Array.prototype.slice.call(t, 0, s)), c[s] = t[s]);
  return e.concat(c || Array.prototype.slice.call(t))
}
var yc = "right-scroll-bar-position",
  vc = "width-before-scroll-bar",
  k4 = "with-scroll-bars-hidden",
  j4 = "--removed-body-scroll-bar-size";

function Of(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e
}

function E4(e, t) {
  var n = x.useState(function() {
    return {
      value: e,
      callback: t,
      facade: {
        get current() {
          return n.value
        },
        set current(s) {
          var i = n.value;
          i !== s && (n.value = s, n.callback(s, i))
        }
      }
    }
  })[0];
  return n.callback = t, n.facade
}
var P4 = typeof window < "u" ? x.useLayoutEffect : x.useEffect,
  lx = new WeakMap;

function R4(e, t) {
  var n = E4(null, function(s) {
    return e.forEach(function(i) {
      return Of(i, s)
    })
  });
  return P4(function() {
    var s = lx.get(n);
    if (s) {
      var i = new Set(s),
        c = new Set(e),
        u = n.current;
      i.forEach(function(f) {
        c.has(f) || Of(f, null)
      }), c.forEach(function(f) {
        i.has(f) || Of(f, u)
      })
    }
    lx.set(n, e)
  }, [e]), n
}

function T4(e) {
  return e
}

function O4(e, t) {
  t === void 0 && (t = T4);
  var n = [],
    s = !1,
    i = {
      read: function() {
        if (s) throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
        return n.length ? n[n.length - 1] : e
      },
      useMedium: function(c) {
        var u = t(c, s);
        return n.push(u),
          function() {
            n = n.filter(function(f) {
              return f !== u
            })
          }
      },
      assignSyncMedium: function(c) {
        for (s = !0; n.length;) {
          var u = n;
          n = [], u.forEach(c)
        }
        n = {
          push: function(f) {
            return c(f)
          },
          filter: function() {
            return n
          }
        }
      },
      assignMedium: function(c) {
        s = !0;
        var u = [];
        if (n.length) {
          var f = n;
          n = [], f.forEach(c), u = n
        }
        var h = function() {
            var g = u;
            u = [], g.forEach(c)
          },
          m = function() {
            return Promise.resolve().then(h)
          };
        m(), n = {
          push: function(g) {
            u.push(g), m()
          },
          filter: function(g) {
            return u = u.filter(g), n
          }
        }
      }
    };
  return i
}

function A4(e) {
  e === void 0 && (e = {});
  var t = O4(null);
  return t.options = qn({
    async: !0,
    ssr: !1
  }, e), t
}
var Fb = function(e) {
  var t = e.sideCar,
    n = Db(e, ["sideCar"]);
  if (!t) throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var s = t.read();
  if (!s) throw new Error("Sidecar medium not found");
  return x.createElement(s, qn({}, n))
};
Fb.isSideCarExport = !0;

function M4(e, t) {
  return e.useMedium(t), Fb
}
var Bb = A4(),
  Af = function() {},
  su = x.forwardRef(function(e, t) {
    var n = x.useRef(null),
      s = x.useState({
        onScrollCapture: Af,
        onWheelCapture: Af,
        onTouchMoveCapture: Af
      }),
      i = s[0],
      c = s[1],
      u = e.forwardProps,
      f = e.children,
      h = e.className,
      m = e.removeScrollBar,
      g = e.enabled,
      v = e.shards,
      S = e.sideCar,
      _ = e.noRelative,
      C = e.noIsolation,
      b = e.inert,
      w = e.allowPinchZoom,
      k = e.as,
      P = k === void 0 ? "div" : k,
      E = e.gapMode,
      j = Db(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]),
      I = S,
      D = R4([n, t]),
      A = qn(qn({}, j), i);
    return x.createElement(x.Fragment, null, g && x.createElement(I, {
      sideCar: Bb,
      removeScrollBar: m,
      shards: v,
      noRelative: _,
      noIsolation: C,
      inert: b,
      setCallbacks: c,
      allowPinchZoom: !!w,
      lockRef: n,
      gapMode: E
    }), u ? x.cloneElement(x.Children.only(f), qn(qn({}, A), {
      ref: D
    })) : x.createElement(P, qn({}, A, {
      className: h,
      ref: D
    }), f))
  });
su.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
su.classNames = {
  fullWidth: vc,
  zeroRight: yc
};
var L4 = function() {
  if (typeof __webpack_nonce__ < "u") return __webpack_nonce__
};

function I4() {
  if (!document) return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = L4();
  return t && e.setAttribute("nonce", t), e
}

function D4(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t))
}

function F4(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e)
}
var B4 = function() {
    var e = 0,
      t = null;
    return {
      add: function(n) {
        e == 0 && (t = I4()) && (D4(t, n), F4(t)), e++
      },
      remove: function() {
        e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null)
      }
    }
  },
  $4 = function() {
    var e = B4();
    return function(t, n) {
      x.useEffect(function() {
        return e.add(t),
          function() {
            e.remove()
          }
      }, [t && n])
    }
  },
  $b = function() {
    var e = $4(),
      t = function(n) {
        var s = n.styles,
          i = n.dynamic;
        return e(s, i), null
      };
    return t
  },
  U4 = {
    left: 0,
    top: 0,
    right: 0,
    gap: 0
  },
  Mf = function(e) {
    return parseInt(e || "", 10) || 0
  },
  z4 = function(e) {
    var t = window.getComputedStyle(document.body),
      n = t[e === "padding" ? "paddingLeft" : "marginLeft"],
      s = t[e === "padding" ? "paddingTop" : "marginTop"],
      i = t[e === "padding" ? "paddingRight" : "marginRight"];
    return [Mf(n), Mf(s), Mf(i)]
  },
  q4 = function(e) {
    if (e === void 0 && (e = "margin"), typeof window > "u") return U4;
    var t = z4(e),
      n = document.documentElement.clientWidth,
      s = window.innerWidth;
    return {
      left: t[0],
      top: t[1],
      right: t[2],
      gap: Math.max(0, s - n + t[2] - t[0])
    }
  },
  V4 = $b(),
  To = "data-scroll-locked",
  W4 = function(e, t, n, s) {
    var i = e.left,
      c = e.top,
      u = e.right,
      f = e.gap;
    return n === void 0 && (n = "margin"), `
  .`.concat(k4, ` {
   overflow: hidden `).concat(s, `;
   padding-right: `).concat(f, "px ").concat(s, `;
  }
  body[`).concat(To, `] {
    overflow: hidden `).concat(s, `;
    overscroll-behavior: contain;
    `).concat([t && "position: relative ".concat(s, ";"), n === "margin" && `
    padding-left: `.concat(i, `px;
    padding-top: `).concat(c, `px;
    padding-right: `).concat(u, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(f, "px ").concat(s, `;
    `), n === "padding" && "padding-right: ".concat(f, "px ").concat(s, ";")].filter(Boolean).join(""), `
  }
  
  .`).concat(yc, ` {
    right: `).concat(f, "px ").concat(s, `;
  }
  
  .`).concat(vc, ` {
    margin-right: `).concat(f, "px ").concat(s, `;
  }
  
  .`).concat(yc, " .").concat(yc, ` {
    right: 0 `).concat(s, `;
  }
  
  .`).concat(vc, " .").concat(vc, ` {
    margin-right: 0 `).concat(s, `;
  }
  
  body[`).concat(To, `] {
    `).concat(j4, ": ").concat(f, `px;
  }
`)
  },
  cx = function() {
    var e = parseInt(document.body.getAttribute(To) || "0", 10);
    return isFinite(e) ? e : 0
  },
  H4 = function() {
    x.useEffect(function() {
      return document.body.setAttribute(To, (cx() + 1).toString()),
        function() {
          var e = cx() - 1;
          e <= 0 ? document.body.removeAttribute(To) : document.body.setAttribute(To, e.toString())
        }
    }, [])
  },
  K4 = function(e) {
    var t = e.noRelative,
      n = e.noImportant,
      s = e.gapMode,
      i = s === void 0 ? "margin" : s;
    H4();
    var c = x.useMemo(function() {
      return q4(i)
    }, [i]);
    return x.createElement(V4, {
      styles: W4(c, !t, i, n ? "" : "!important")
    })
  },
  _h = !1;
if (typeof window < "u") try {
  var sc = Object.defineProperty({}, "passive", {
    get: function() {
      return _h = !0, !0
    }
  });
  window.addEventListener("test", sc, sc), window.removeEventListener("test", sc, sc)
} catch {
  _h = !1
}
var Co = _h ? {
    passive: !1
  } : !1,
  Q4 = function(e) {
    return e.tagName === "TEXTAREA"
  },
  Ub = function(e, t) {
    if (!(e instanceof Element)) return !1;
    var n = window.getComputedStyle(e);
    return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !Q4(e) && n[t] === "visible")
  },
  Y4 = function(e) {
    return Ub(e, "overflowY")
  },
  G4 = function(e) {
    return Ub(e, "overflowX")
  },
  ux = function(e, t) {
    var n = t.ownerDocument,
      s = t;
    do {
      typeof ShadowRoot < "u" && s instanceof ShadowRoot && (s = s.host);
      var i = zb(e, s);
      if (i) {
        var c = qb(e, s),
          u = c[1],
          f = c[2];
        if (u > f) return !0
      }
      s = s.parentNode
    } while (s && s !== n.body);
    return !1
  },
  X4 = function(e) {
    var t = e.scrollTop,
      n = e.scrollHeight,
      s = e.clientHeight;
    return [t, n, s]
  },
  J4 = function(e) {
    var t = e.scrollLeft,
      n = e.scrollWidth,
      s = e.clientWidth;
    return [t, n, s]
  },
  zb = function(e, t) {
    return e === "v" ? Y4(t) : G4(t)
  },
  qb = function(e, t) {
    return e === "v" ? X4(t) : J4(t)
  },
  Z4 = function(e, t) {
    return e === "h" && t === "rtl" ? -1 : 1
  },
  e3 = function(e, t, n, s, i) {
    var c = Z4(e, window.getComputedStyle(t).direction),
      u = c * s,
      f = n.target,
      h = t.contains(f),
      m = !1,
      g = u > 0,
      v = 0,
      S = 0;
    do {
      if (!f) break;
      var _ = qb(e, f),
        C = _[0],
        b = _[1],
        w = _[2],
        k = b - w - c * C;
      (C || k) && zb(e, f) && (v += k, S += C);
      var P = f.parentNode;
      f = P && P.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? P.host : P
    } while (!h && f !== document.body || h && (t.contains(f) || t === f));
    return (g && Math.abs(v) < 1 || !g && Math.abs(S) < 1) && (m = !0), m
  },
  oc = function(e) {
    return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]
  },
  dx = function(e) {
    return [e.deltaX, e.deltaY]
  },
  fx = function(e) {
    return e && "current" in e ? e.current : e
  },
  t3 = function(e, t) {
    return e[0] === t[0] && e[1] === t[1]
  },
  n3 = function(e) {
    return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`)
  },
  r3 = 0,
  ko = [];

function s3(e) {
  var t = x.useRef([]),
    n = x.useRef([0, 0]),
    s = x.useRef(),
    i = x.useState(r3++)[0],
    c = x.useState($b)[0],
    u = x.useRef(e);
  x.useEffect(function() {
    u.current = e
  }, [e]), x.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(i));
      var b = C4([e.lockRef.current], (e.shards || []).map(fx), !0).filter(Boolean);
      return b.forEach(function(w) {
          return w.classList.add("allow-interactivity-".concat(i))
        }),
        function() {
          document.body.classList.remove("block-interactivity-".concat(i)), b.forEach(function(w) {
            return w.classList.remove("allow-interactivity-".concat(i))
          })
        }
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var f = x.useCallback(function(b, w) {
      if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey) return !u.current.allowPinchZoom;
      var k = oc(b),
        P = n.current,
        E = "deltaX" in b ? b.deltaX : P[0] - k[0],
        j = "deltaY" in b ? b.deltaY : P[1] - k[1],
        I, D = b.target,
        A = Math.abs(E) > Math.abs(j) ? "h" : "v";
      if ("touches" in b && A === "h" && D.type === "range") return !1;
      var F = window.getSelection(),
        Q = F && F.anchorNode,
        te = Q ? Q === D || Q.contains(D) : !1;
      if (te) return !1;
      var X = ux(A, D);
      if (!X) return !0;
      if (X ? I = A : (I = A === "v" ? "h" : "v", X = ux(A, D)), !X) return !1;
      if (!s.current && "changedTouches" in b && (E || j) && (s.current = I), !I) return !0;
      var ae = s.current || I;
      return e3(ae, w, b, ae === "h" ? E : j)
    }, []),
    h = x.useCallback(function(b) {
      var w = b;
      if (!(!ko.length || ko[ko.length - 1] !== c)) {
        var k = "deltaY" in w ? dx(w) : oc(w),
          P = t.current.filter(function(I) {
            return I.name === w.type && (I.target === w.target || w.target === I.shadowParent) && t3(I.delta, k)
          })[0];
        if (P && P.should) {
          w.cancelable && w.preventDefault();
          return
        }
        if (!P) {
          var E = (u.current.shards || []).map(fx).filter(Boolean).filter(function(I) {
              return I.contains(w.target)
            }),
            j = E.length > 0 ? f(w, E[0]) : !u.current.noIsolation;
          j && w.cancelable && w.preventDefault()
        }
      }
    }, []),
    m = x.useCallback(function(b, w, k, P) {
      var E = {
        name: b,
        delta: w,
        target: k,
        should: P,
        shadowParent: o3(k)
      };
      t.current.push(E), setTimeout(function() {
        t.current = t.current.filter(function(j) {
          return j !== E
        })
      }, 1)
    }, []),
    g = x.useCallback(function(b) {
      n.current = oc(b), s.current = void 0
    }, []),
    v = x.useCallback(function(b) {
      m(b.type, dx(b), b.target, f(b, e.lockRef.current))
    }, []),
    S = x.useCallback(function(b) {
      m(b.type, oc(b), b.target, f(b, e.lockRef.current))
    }, []);
  x.useEffect(function() {
    return ko.push(c), e.setCallbacks({
        onScrollCapture: v,
        onWheelCapture: v,
        onTouchMoveCapture: S
      }), document.addEventListener("wheel", h, Co), document.addEventListener("touchmove", h, Co), document.addEventListener("touchstart", g, Co),
      function() {
        ko = ko.filter(function(b) {
          return b !== c
        }), document.removeEventListener("wheel", h, Co), document.removeEventListener("touchmove", h, Co), document.removeEventListener("touchstart", g, Co)
      }
  }, []);
  var _ = e.removeScrollBar,
    C = e.inert;
  return x.createElement(x.Fragment, null, C ? x.createElement(c, {
    styles: n3(i)
  }) : null, _ ? x.createElement(K4, {
    noRelative: e.noRelative,
    gapMode: e.gapMode
  }) : null)
}

function o3(e) {
  for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t
}
const i3 = M4(Bb, s3);
var xp = x.forwardRef(function(e, t) {
  return x.createElement(su, qn({}, e, {
    ref: t,
    sideCar: i3
  }))
});
xp.classNames = su.classNames;
var a3 = [" ", "Enter", "ArrowUp", "ArrowDown"],
  l3 = [" ", "Enter"],
  Vs = "Select",
  [ou, iu, c3] = Uw(Vs),
  [ci] = Gs(Vs, [c3, Cb]),
  au = Cb(),
  [u3, as] = ci(Vs),
  [d3, f3] = ci(Vs),
  Vb = e => {
    const {
      __scopeSelect: t,
      children: n,
      open: s,
      defaultOpen: i,
      onOpenChange: c,
      value: u,
      defaultValue: f,
      onValueChange: h,
      dir: m,
      name: g,
      autoComplete: v,
      disabled: S,
      required: _,
      form: C
    } = e, b = au(t), [w, k] = x.useState(null), [P, E] = x.useState(null), [j, I] = x.useState(!1), D = $w(m), [A, F] = Ko({
      prop: s,
      defaultProp: i ?? !1,
      onChange: c,
      caller: Vs
    }), [Q, te] = Ko({
      prop: u,
      defaultProp: f,
      onChange: h,
      caller: Vs
    }), X = x.useRef(null), ae = w ? C || !!w.closest("form") : !0, [B, Z] = x.useState(new Set), ce = Array.from(B).map(J => J.props.value).join(";");
    return l.jsx(c4, {
      ...b,
      children: l.jsxs(u3, {
        required: _,
        scope: t,
        trigger: w,
        onTriggerChange: k,
        valueNode: P,
        onValueNodeChange: E,
        valueNodeHasChildren: j,
        onValueNodeHasChildrenChange: I,
        contentId: Po(),
        value: Q,
        onValueChange: te,
        open: A,
        onOpenChange: F,
        dir: D,
        triggerPointerDownPosRef: X,
        disabled: S,
        children: [l.jsx(ou.Provider, {
          scope: t,
          children: l.jsx(d3, {
            scope: e.__scopeSelect,
            onNativeOptionAdd: x.useCallback(J => {
              Z(oe => new Set(oe).add(J))
            }, []),
            onNativeOptionRemove: x.useCallback(J => {
              Z(oe => {
                const V = new Set(oe);
                return V.delete(J), V
              })
            }, []),
            children: n
          })
        }), ae ? l.jsxs(p1, {
          "aria-hidden": !0,
          required: _,
          tabIndex: -1,
          name: g,
          autoComplete: v,
          value: Q,
          onChange: J => te(J.target.value),
          disabled: S,
          form: C,
          children: [Q === void 0 ? l.jsx("option", {
            value: ""
          }) : null, Array.from(B)]
        }, ce) : null]
      })
    })
  };
Vb.displayName = Vs;
var Wb = "SelectTrigger",
  Hb = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      disabled: s = !1,
      ...i
    } = e, c = au(n), u = as(Wb, n), f = u.disabled || s, h = Ve(t, u.onTriggerChange), m = iu(n), g = x.useRef("touch"), [v, S, _] = g1(b => {
      const w = m().filter(E => !E.disabled),
        k = w.find(E => E.value === u.value),
        P = y1(w, b, k);
      P !== void 0 && u.onValueChange(P.value)
    }), C = b => {
      f || (u.onOpenChange(!0), _()), b && (u.triggerPointerDownPosRef.current = {
        x: Math.round(b.pageX),
        y: Math.round(b.pageY)
      })
    };
    return l.jsx(u4, {
      asChild: !0,
      ...c,
      children: l.jsx(De.button, {
        type: "button",
        role: "combobox",
        "aria-controls": u.contentId,
        "aria-expanded": u.open,
        "aria-required": u.required,
        "aria-autocomplete": "none",
        dir: u.dir,
        "data-state": u.open ? "open" : "closed",
        disabled: f,
        "data-disabled": f ? "" : void 0,
        "data-placeholder": m1(u.value) ? "" : void 0,
        ...i,
        ref: h,
        onClick: $e(i.onClick, b => {
          b.currentTarget.focus(), g.current !== "mouse" && C(b)
        }),
        onPointerDown: $e(i.onPointerDown, b => {
          g.current = b.pointerType;
          const w = b.target;
          w.hasPointerCapture(b.pointerId) && w.releasePointerCapture(b.pointerId), b.button === 0 && b.ctrlKey === !1 && b.pointerType === "mouse" && (C(b), b.preventDefault())
        }),
        onKeyDown: $e(i.onKeyDown, b => {
          const w = v.current !== "";
          !(b.ctrlKey || b.altKey || b.metaKey) && b.key.length === 1 && S(b.key), !(w && b.key === " ") && a3.includes(b.key) && (C(), b.preventDefault())
        })
      })
    })
  });
Hb.displayName = Wb;
var Kb = "SelectValue",
  Qb = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      className: s,
      style: i,
      children: c,
      placeholder: u = "",
      ...f
    } = e, h = as(Kb, n), {
      onValueNodeHasChildrenChange: m
    } = h, g = c !== void 0, v = Ve(t, h.onValueNodeChange);
    return Mt(() => {
      m(g)
    }, [m, g]), l.jsx(De.span, {
      ...f,
      ref: v,
      style: {
        pointerEvents: "none"
      },
      children: m1(h.value) ? l.jsx(l.Fragment, {
        children: u
      }) : c
    })
  });
Qb.displayName = Kb;
var h3 = "SelectIcon",
  Yb = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      children: s,
      ...i
    } = e;
    return l.jsx(De.span, {
      "aria-hidden": !0,
      ...i,
      ref: t,
      children: s || "▼"
    })
  });
Yb.displayName = h3;
var p3 = "SelectPortal",
  Gb = e => l.jsx(vp, {
    asChild: !0,
    ...e
  });
Gb.displayName = p3;
var Ws = "SelectContent",
  Xb = x.forwardRef((e, t) => {
    const n = as(Ws, e.__scopeSelect),
      [s, i] = x.useState();
    if (Mt(() => {
        i(new DocumentFragment)
      }, []), !n.open) {
      const c = s;
      return c ? Sa.createPortal(l.jsx(Jb, {
        scope: e.__scopeSelect,
        children: l.jsx(ou.Slot, {
          scope: e.__scopeSelect,
          children: l.jsx("div", {
            children: e.children
          })
        })
      }), c) : null
    }
    return l.jsx(Zb, {
      ...e,
      ref: t
    })
  });
Xb.displayName = Ws;
var Cn = 10,
  [Jb, ls] = ci(Ws),
  m3 = "SelectContentImpl",
  g3 = p4("SelectContent.RemoveScroll"),
  Zb = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      position: s = "item-aligned",
      onCloseAutoFocus: i,
      onEscapeKeyDown: c,
      onPointerDownOutside: u,
      side: f,
      sideOffset: h,
      align: m,
      alignOffset: g,
      arrowPadding: v,
      collisionBoundary: S,
      collisionPadding: _,
      sticky: C,
      hideWhenDetached: b,
      avoidCollisions: w,
      ...k
    } = e, P = as(Ws, n), [E, j] = x.useState(null), [I, D] = x.useState(null), A = Ve(t, re => j(re)), [F, Q] = x.useState(null), [te, X] = x.useState(null), ae = iu(n), [B, Z] = x.useState(!1), ce = x.useRef(!1);
    x.useEffect(() => {
      if (E) return Ib(E)
    }, [E]), ub();
    const J = x.useCallback(re => {
        const [ye, ...pe] = ae().map(Ie => Ie.ref.current), [Pe] = pe.slice(-1), Me = document.activeElement;
        for (const Ie of re)
          if (Ie === Me || (Ie == null || Ie.scrollIntoView({
              block: "nearest"
            }), Ie === ye && I && (I.scrollTop = 0), Ie === Pe && I && (I.scrollTop = I.scrollHeight), Ie == null || Ie.focus(), document.activeElement !== Me)) return
      }, [ae, I]),
      oe = x.useCallback(() => J([F, E]), [J, F, E]);
    x.useEffect(() => {
      B && oe()
    }, [B, oe]);
    const {
      onOpenChange: V,
      triggerPointerDownPosRef: ne
    } = P;
    x.useEffect(() => {
      if (E) {
        let re = {
          x: 0,
          y: 0
        };
        const ye = Pe => {
            var Me, Ie;
            re = {
              x: Math.abs(Math.round(Pe.pageX) - (((Me = ne.current) == null ? void 0 : Me.x) ?? 0)),
              y: Math.abs(Math.round(Pe.pageY) - (((Ie = ne.current) == null ? void 0 : Ie.y) ?? 0))
            }
          },
          pe = Pe => {
            re.x <= 10 && re.y <= 10 ? Pe.preventDefault() : E.contains(Pe.target) || V(!1), document.removeEventListener("pointermove", ye), ne.current = null
          };
        return ne.current !== null && (document.addEventListener("pointermove", ye), document.addEventListener("pointerup", pe, {
          capture: !0,
          once: !0
        })), () => {
          document.removeEventListener("pointermove", ye), document.removeEventListener("pointerup", pe, {
            capture: !0
          })
        }
      }
    }, [E, V, ne]), x.useEffect(() => {
      const re = () => V(!1);
      return window.addEventListener("blur", re), window.addEventListener("resize", re), () => {
        window.removeEventListener("blur", re), window.removeEventListener("resize", re)
      }
    }, [V]);
    const [W, L] = g1(re => {
      const ye = ae().filter(Me => !Me.disabled),
        pe = ye.find(Me => Me.ref.current === document.activeElement),
        Pe = y1(ye, re, pe);
      Pe && setTimeout(() => Pe.ref.current.focus())
    }), H = x.useCallback((re, ye, pe) => {
      const Pe = !ce.current && !pe;
      (P.value !== void 0 && P.value === ye || Pe) && (Q(re), Pe && (ce.current = !0))
    }, [P.value]), _e = x.useCallback(() => E == null ? void 0 : E.focus(), [E]), be = x.useCallback((re, ye, pe) => {
      const Pe = !ce.current && !pe;
      (P.value !== void 0 && P.value === ye || Pe) && X(re)
    }, [P.value]), ge = s === "popper" ? Nh : e1, xe = ge === Nh ? {
      side: f,
      sideOffset: h,
      align: m,
      alignOffset: g,
      arrowPadding: v,
      collisionBoundary: S,
      collisionPadding: _,
      sticky: C,
      hideWhenDetached: b,
      avoidCollisions: w
    } : {};
    return l.jsx(Jb, {
      scope: n,
      content: E,
      viewport: I,
      onViewportChange: D,
      itemRefCallback: H,
      selectedItem: F,
      onItemLeave: _e,
      itemTextRefCallback: be,
      focusSelectedItem: oe,
      selectedItemText: te,
      position: s,
      isPositioned: B,
      searchRef: W,
      children: l.jsx(xp, {
        as: g3,
        allowPinchZoom: !0,
        children: l.jsx(cp, {
          asChild: !0,
          trapped: P.open,
          onMountAutoFocus: re => {
            re.preventDefault()
          },
          onUnmountAutoFocus: $e(i, re => {
            var ye;
            (ye = P.trigger) == null || ye.focus({
              preventScroll: !0
            }), re.preventDefault()
          }),
          children: l.jsx(lp, {
            asChild: !0,
            disableOutsidePointerEvents: !0,
            onEscapeKeyDown: c,
            onPointerDownOutside: u,
            onFocusOutside: re => re.preventDefault(),
            onDismiss: () => P.onOpenChange(!1),
            children: l.jsx(ge, {
              role: "listbox",
              id: P.contentId,
              "data-state": P.open ? "open" : "closed",
              dir: P.dir,
              onContextMenu: re => re.preventDefault(),
              ...k,
              ...xe,
              onPlaced: () => Z(!0),
              ref: A,
              style: {
                display: "flex",
                flexDirection: "column",
                outline: "none",
                ...k.style
              },
              onKeyDown: $e(k.onKeyDown, re => {
                const ye = re.ctrlKey || re.altKey || re.metaKey;
                if (re.key === "Tab" && re.preventDefault(), !ye && re.key.length === 1 && L(re.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(re.key)) {
                  let Pe = ae().filter(Me => !Me.disabled).map(Me => Me.ref.current);
                  if (["ArrowUp", "End"].includes(re.key) && (Pe = Pe.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(re.key)) {
                    const Me = re.target,
                      Ie = Pe.indexOf(Me);
                    Pe = Pe.slice(Ie + 1)
                  }
                  setTimeout(() => J(Pe)), re.preventDefault()
                }
              })
            })
          })
        })
      })
    })
  });
Zb.displayName = m3;
var y3 = "SelectItemAlignedPosition",
  e1 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      onPlaced: s,
      ...i
    } = e, c = as(Ws, n), u = ls(Ws, n), [f, h] = x.useState(null), [m, g] = x.useState(null), v = Ve(t, A => g(A)), S = iu(n), _ = x.useRef(!1), C = x.useRef(!0), {
      viewport: b,
      selectedItem: w,
      selectedItemText: k,
      focusSelectedItem: P
    } = u, E = x.useCallback(() => {
      if (c.trigger && c.valueNode && f && m && b && w && k) {
        const A = c.trigger.getBoundingClientRect(),
          F = m.getBoundingClientRect(),
          Q = c.valueNode.getBoundingClientRect(),
          te = k.getBoundingClientRect();
        if (c.dir !== "rtl") {
          const Me = te.left - F.left,
            Ie = Q.left - Me,
            ot = A.left - Ie,
            mt = A.width + ot,
            gr = Math.max(mt, F.width),
            yr = window.innerWidth - Cn,
            Gn = Ec(Ie, [Cn, Math.max(Cn, yr - gr)]);
          f.style.minWidth = mt + "px", f.style.left = Gn + "px"
        } else {
          const Me = F.right - te.right,
            Ie = window.innerWidth - Q.right - Me,
            ot = window.innerWidth - A.right - Ie,
            mt = A.width + ot,
            gr = Math.max(mt, F.width),
            yr = window.innerWidth - Cn,
            Gn = Ec(Ie, [Cn, Math.max(Cn, yr - gr)]);
          f.style.minWidth = mt + "px", f.style.right = Gn + "px"
        }
        const X = S(),
          ae = window.innerHeight - Cn * 2,
          B = b.scrollHeight,
          Z = window.getComputedStyle(m),
          ce = parseInt(Z.borderTopWidth, 10),
          J = parseInt(Z.paddingTop, 10),
          oe = parseInt(Z.borderBottomWidth, 10),
          V = parseInt(Z.paddingBottom, 10),
          ne = ce + J + B + V + oe,
          W = Math.min(w.offsetHeight * 5, ne),
          L = window.getComputedStyle(b),
          H = parseInt(L.paddingTop, 10),
          _e = parseInt(L.paddingBottom, 10),
          be = A.top + A.height / 2 - Cn,
          ge = ae - be,
          xe = w.offsetHeight / 2,
          re = w.offsetTop + xe,
          ye = ce + J + re,
          pe = ne - ye;
        if (ye <= be) {
          const Me = X.length > 0 && w === X[X.length - 1].ref.current;
          f.style.bottom = "0px";
          const Ie = m.clientHeight - b.offsetTop - b.offsetHeight,
            ot = Math.max(ge, xe + (Me ? _e : 0) + Ie + oe),
            mt = ye + ot;
          f.style.height = mt + "px"
        } else {
          const Me = X.length > 0 && w === X[0].ref.current;
          f.style.top = "0px";
          const ot = Math.max(be, ce + b.offsetTop + (Me ? H : 0) + xe) + pe;
          f.style.height = ot + "px", b.scrollTop = ye - be + b.offsetTop
        }
        f.style.margin = `${Cn}px 0`, f.style.minHeight = W + "px", f.style.maxHeight = ae + "px", s == null || s(), requestAnimationFrame(() => _.current = !0)
      }
    }, [S, c.trigger, c.valueNode, f, m, b, w, k, c.dir, s]);
    Mt(() => E(), [E]);
    const [j, I] = x.useState();
    Mt(() => {
      m && I(window.getComputedStyle(m).zIndex)
    }, [m]);
    const D = x.useCallback(A => {
      A && C.current === !0 && (E(), P == null || P(), C.current = !1)
    }, [E, P]);
    return l.jsx(x3, {
      scope: n,
      contentWrapper: f,
      shouldExpandOnScrollRef: _,
      onScrollButtonChange: D,
      children: l.jsx("div", {
        ref: h,
        style: {
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          zIndex: j
        },
        children: l.jsx(De.div, {
          ...i,
          ref: v,
          style: {
            boxSizing: "border-box",
            maxHeight: "100%",
            ...i.style
          }
        })
      })
    })
  });
e1.displayName = y3;
var v3 = "SelectPopperPosition",
  Nh = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      align: s = "start",
      collisionPadding: i = Cn,
      ...c
    } = e, u = au(n);
    return l.jsx(d4, {
      ...u,
      ...c,
      ref: t,
      align: s,
      collisionPadding: i,
      style: {
        boxSizing: "border-box",
        ...c.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    })
  });
Nh.displayName = v3;
var [x3, wp] = ci(Ws, {}), Ch = "SelectViewport", t1 = x.forwardRef((e, t) => {
  const {
    __scopeSelect: n,
    nonce: s,
    ...i
  } = e, c = ls(Ch, n), u = wp(Ch, n), f = Ve(t, c.onViewportChange), h = x.useRef(0);
  return l.jsxs(l.Fragment, {
    children: [l.jsx("style", {
      dangerouslySetInnerHTML: {
        __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
      },
      nonce: s
    }), l.jsx(ou.Slot, {
      scope: n,
      children: l.jsx(De.div, {
        "data-radix-select-viewport": "",
        role: "presentation",
        ...i,
        ref: f,
        style: {
          position: "relative",
          flex: 1,
          overflow: "hidden auto",
          ...i.style
        },
        onScroll: $e(i.onScroll, m => {
          const g = m.currentTarget,
            {
              contentWrapper: v,
              shouldExpandOnScrollRef: S
            } = u;
          if (S != null && S.current && v) {
            const _ = Math.abs(h.current - g.scrollTop);
            if (_ > 0) {
              const C = window.innerHeight - Cn * 2,
                b = parseFloat(v.style.minHeight),
                w = parseFloat(v.style.height),
                k = Math.max(b, w);
              if (k < C) {
                const P = k + _,
                  E = Math.min(C, P),
                  j = P - E;
                v.style.height = E + "px", v.style.bottom === "0px" && (g.scrollTop = j > 0 ? j : 0, v.style.justifyContent = "flex-end")
              }
            }
          }
          h.current = g.scrollTop
        })
      })
    })]
  })
});
t1.displayName = Ch;
var n1 = "SelectGroup",
  [w3, b3] = ci(n1),
  S3 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      ...s
    } = e, i = Po();
    return l.jsx(w3, {
      scope: n,
      id: i,
      children: l.jsx(De.div, {
        role: "group",
        "aria-labelledby": i,
        ...s,
        ref: t
      })
    })
  });
S3.displayName = n1;
var r1 = "SelectLabel",
  s1 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      ...s
    } = e, i = b3(r1, n);
    return l.jsx(De.div, {
      id: i.id,
      ...s,
      ref: t
    })
  });
s1.displayName = r1;
var Ac = "SelectItem",
  [_3, o1] = ci(Ac),
  i1 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      value: s,
      disabled: i = !1,
      textValue: c,
      ...u
    } = e, f = as(Ac, n), h = ls(Ac, n), m = f.value === s, [g, v] = x.useState(c ?? ""), [S, _] = x.useState(!1), C = Ve(t, P => {
      var E;
      return (E = h.itemRefCallback) == null ? void 0 : E.call(h, P, s, i)
    }), b = Po(), w = x.useRef("touch"), k = () => {
      i || (f.onValueChange(s), f.onOpenChange(!1))
    };
    if (s === "") throw new Error("A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
    return l.jsx(_3, {
      scope: n,
      value: s,
      disabled: i,
      textId: b,
      isSelected: m,
      onItemTextChange: x.useCallback(P => {
        v(E => E || ((P == null ? void 0 : P.textContent) ?? "").trim())
      }, []),
      children: l.jsx(ou.ItemSlot, {
        scope: n,
        value: s,
        disabled: i,
        textValue: g,
        children: l.jsx(De.div, {
          role: "option",
          "aria-labelledby": b,
          "data-highlighted": S ? "" : void 0,
          "aria-selected": m && S,
          "data-state": m ? "checked" : "unchecked",
          "aria-disabled": i || void 0,
          "data-disabled": i ? "" : void 0,
          tabIndex: i ? void 0 : -1,
          ...u,
          ref: C,
          onFocus: $e(u.onFocus, () => _(!0)),
          onBlur: $e(u.onBlur, () => _(!1)),
          onClick: $e(u.onClick, () => {
            w.current !== "mouse" && k()
          }),
          onPointerUp: $e(u.onPointerUp, () => {
            w.current === "mouse" && k()
          }),
          onPointerDown: $e(u.onPointerDown, P => {
            w.current = P.pointerType
          }),
          onPointerMove: $e(u.onPointerMove, P => {
            var E;
            w.current = P.pointerType, i ? (E = h.onItemLeave) == null || E.call(h) : w.current === "mouse" && P.currentTarget.focus({
              preventScroll: !0
            })
          }),
          onPointerLeave: $e(u.onPointerLeave, P => {
            var E;
            P.currentTarget === document.activeElement && ((E = h.onItemLeave) == null || E.call(h))
          }),
          onKeyDown: $e(u.onKeyDown, P => {
            var j;
            ((j = h.searchRef) == null ? void 0 : j.current) !== "" && P.key === " " || (l3.includes(P.key) && k(), P.key === " " && P.preventDefault())
          })
        })
      })
    })
  });
i1.displayName = Ac;
var ia = "SelectItemText",
  a1 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      className: s,
      style: i,
      ...c
    } = e, u = as(ia, n), f = ls(ia, n), h = o1(ia, n), m = f3(ia, n), [g, v] = x.useState(null), S = Ve(t, k => v(k), h.onItemTextChange, k => {
      var P;
      return (P = f.itemTextRefCallback) == null ? void 0 : P.call(f, k, h.value, h.disabled)
    }), _ = g == null ? void 0 : g.textContent, C = x.useMemo(() => l.jsx("option", {
      value: h.value,
      disabled: h.disabled,
      children: _
    }, h.value), [h.disabled, h.value, _]), {
      onNativeOptionAdd: b,
      onNativeOptionRemove: w
    } = m;
    return Mt(() => (b(C), () => w(C)), [b, w, C]), l.jsxs(l.Fragment, {
      children: [l.jsx(De.span, {
        id: h.textId,
        ...c,
        ref: S
      }), h.isSelected && u.valueNode && !u.valueNodeHasChildren ? Sa.createPortal(c.children, u.valueNode) : null]
    })
  });
a1.displayName = ia;
var l1 = "SelectItemIndicator",
  c1 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      ...s
    } = e;
    return o1(l1, n).isSelected ? l.jsx(De.span, {
      "aria-hidden": !0,
      ...s,
      ref: t
    }) : null
  });
c1.displayName = l1;
var kh = "SelectScrollUpButton",
  u1 = x.forwardRef((e, t) => {
    const n = ls(kh, e.__scopeSelect),
      s = wp(kh, e.__scopeSelect),
      [i, c] = x.useState(!1),
      u = Ve(t, s.onScrollButtonChange);
    return Mt(() => {
      if (n.viewport && n.isPositioned) {
        let f = function() {
          const m = h.scrollTop > 0;
          c(m)
        };
        const h = n.viewport;
        return f(), h.addEventListener("scroll", f), () => h.removeEventListener("scroll", f)
      }
    }, [n.viewport, n.isPositioned]), i ? l.jsx(f1, {
      ...e,
      ref: u,
      onAutoScroll: () => {
        const {
          viewport: f,
          selectedItem: h
        } = n;
        f && h && (f.scrollTop = f.scrollTop - h.offsetHeight)
      }
    }) : null
  });
u1.displayName = kh;
var jh = "SelectScrollDownButton",
  d1 = x.forwardRef((e, t) => {
    const n = ls(jh, e.__scopeSelect),
      s = wp(jh, e.__scopeSelect),
      [i, c] = x.useState(!1),
      u = Ve(t, s.onScrollButtonChange);
    return Mt(() => {
      if (n.viewport && n.isPositioned) {
        let f = function() {
          const m = h.scrollHeight - h.clientHeight,
            g = Math.ceil(h.scrollTop) < m;
          c(g)
        };
        const h = n.viewport;
        return f(), h.addEventListener("scroll", f), () => h.removeEventListener("scroll", f)
      }
    }, [n.viewport, n.isPositioned]), i ? l.jsx(f1, {
      ...e,
      ref: u,
      onAutoScroll: () => {
        const {
          viewport: f,
          selectedItem: h
        } = n;
        f && h && (f.scrollTop = f.scrollTop + h.offsetHeight)
      }
    }) : null
  });
d1.displayName = jh;
var f1 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      onAutoScroll: s,
      ...i
    } = e, c = ls("SelectScrollButton", n), u = x.useRef(null), f = iu(n), h = x.useCallback(() => {
      u.current !== null && (window.clearInterval(u.current), u.current = null)
    }, []);
    return x.useEffect(() => () => h(), [h]), Mt(() => {
      var g;
      const m = f().find(v => v.ref.current === document.activeElement);
      (g = m == null ? void 0 : m.ref.current) == null || g.scrollIntoView({
        block: "nearest"
      })
    }, [f]), l.jsx(De.div, {
      "aria-hidden": !0,
      ...i,
      ref: t,
      style: {
        flexShrink: 0,
        ...i.style
      },
      onPointerDown: $e(i.onPointerDown, () => {
        u.current === null && (u.current = window.setInterval(s, 50))
      }),
      onPointerMove: $e(i.onPointerMove, () => {
        var m;
        (m = c.onItemLeave) == null || m.call(c), u.current === null && (u.current = window.setInterval(s, 50))
      }),
      onPointerLeave: $e(i.onPointerLeave, () => {
        h()
      })
    })
  }),
  N3 = "SelectSeparator",
  h1 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      ...s
    } = e;
    return l.jsx(De.div, {
      "aria-hidden": !0,
      ...s,
      ref: t
    })
  });
h1.displayName = N3;
var Eh = "SelectArrow",
  C3 = x.forwardRef((e, t) => {
    const {
      __scopeSelect: n,
      ...s
    } = e, i = au(n), c = as(Eh, n), u = ls(Eh, n);
    return c.open && u.position === "popper" ? l.jsx(f4, {
      ...i,
      ...s,
      ref: t
    }) : null
  });
C3.displayName = Eh;
var k3 = "SelectBubbleInput",
  p1 = x.forwardRef(({
    __scopeSelect: e,
    value: t,
    ...n
  }, s) => {
    const i = x.useRef(null),
      c = Ve(s, i),
      u = Yc(t);
    return x.useEffect(() => {
      const f = i.current;
      if (!f) return;
      const h = window.HTMLSelectElement.prototype,
        g = Object.getOwnPropertyDescriptor(h, "value").set;
      if (u !== t && g) {
        const v = new Event("change", {
          bubbles: !0
        });
        g.call(f, t), f.dispatchEvent(v)
      }
    }, [u, t]), l.jsx(De.select, {
      ...n,
      style: {
        ...Mb,
        ...n.style
      },
      ref: c,
      defaultValue: t
    })
  });
p1.displayName = k3;

function m1(e) {
  return e === "" || e === void 0
}

function g1(e) {
  const t = zs(e),
    n = x.useRef(""),
    s = x.useRef(0),
    i = x.useCallback(u => {
      const f = n.current + u;
      t(f), (function h(m) {
        n.current = m, window.clearTimeout(s.current), m !== "" && (s.current = window.setTimeout(() => h(""), 1e3))
      })(f)
    }, [t]),
    c = x.useCallback(() => {
      n.current = "", window.clearTimeout(s.current)
    }, []);
  return x.useEffect(() => () => window.clearTimeout(s.current), []), [n, i, c]
}

function y1(e, t, n) {
  const i = t.length > 1 && Array.from(t).every(m => m === t[0]) ? t[0] : t,
    c = n ? e.indexOf(n) : -1;
  let u = j3(e, Math.max(c, 0));
  i.length === 1 && (u = u.filter(m => m !== n));
  const h = u.find(m => m.textValue.toLowerCase().startsWith(i.toLowerCase()));
  return h !== n ? h : void 0
}

function j3(e, t) {
  return e.map((n, s) => e[(t + s) % e.length])
}
var E3 = Vb,
  v1 = Hb,
  P3 = Qb,
  R3 = Yb,
  T3 = Gb,
  x1 = Xb,
  O3 = t1,
  w1 = s1,
  b1 = i1,
  A3 = a1,
  M3 = c1,
  S1 = u1,
  _1 = d1,
  N1 = h1;
const ca = E3,
  xc = P3,
  Oo = x.forwardRef(({
    className: e,
    children: t,
    ...n
  }, s) => l.jsxs(v1, {
    ref: s,
    className: Ee("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", e),
    ...n,
    children: [t, l.jsx(R3, {
      asChild: !0,
      children: l.jsx(Ds, {
        className: "h-4 w-4 opacity-50"
      })
    })]
  }));
Oo.displayName = v1.displayName;
const C1 = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx(S1, {
  ref: n,
  className: Ee("flex cursor-default items-center justify-center py-1", e),
  ...t,
  children: l.jsx(TN, {
    className: "h-4 w-4"
  })
}));
C1.displayName = S1.displayName;
const k1 = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx(_1, {
  ref: n,
  className: Ee("flex cursor-default items-center justify-center py-1", e),
  ...t,
  children: l.jsx(Ds, {
    className: "h-4 w-4"
  })
}));
k1.displayName = _1.displayName;
const Ao = x.forwardRef(({
  className: e,
  children: t,
  position: n = "popper",
  ...s
}, i) => l.jsx(T3, {
  children: l.jsxs(x1, {
    ref: i,
    className: Ee("relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
    position: n,
    ...s,
    children: [l.jsx(C1, {}), l.jsx(O3, {
      className: Ee("p-1", n === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
      children: t
    }), l.jsx(k1, {})]
  })
}));
Ao.displayName = x1.displayName;
const L3 = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx(w1, {
  ref: n,
  className: Ee("px-2 py-1.5 text-sm font-semibold", e),
  ...t
}));
L3.displayName = w1.displayName;
const Is = x.forwardRef(({
  className: e,
  children: t,
  ...n
}, s) => l.jsxs(b1, {
  ref: s,
  className: Ee("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
  ...n,
  children: [l.jsx("span", {
    className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
    children: l.jsx(M3, {
      children: l.jsx(Fx, {
        className: "h-4 w-4"
      })
    })
  }), l.jsx(A3, {
    children: t
  })]
}));
Is.displayName = b1.displayName;
const I3 = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx(N1, {
  ref: n,
  className: Ee("-mx-1 my-1 h-px bg-muted", e),
  ...t
}));
I3.displayName = N1.displayName;
var lu = "Switch",
  [D3] = Gs(lu),
  [F3, B3] = D3(lu),
  j1 = x.forwardRef((e, t) => {
    const {
      __scopeSwitch: n,
      name: s,
      checked: i,
      defaultChecked: c,
      required: u,
      disabled: f,
      value: h = "on",
      onCheckedChange: m,
      form: g,
      ...v
    } = e, [S, _] = x.useState(null), C = Ve(t, E => _(E)), b = x.useRef(!1), w = S ? g || !!S.closest("form") : !0, [k, P] = Ko({
      prop: i,
      defaultProp: c ?? !1,
      onChange: m,
      caller: lu
    });
    return l.jsxs(F3, {
      scope: n,
      checked: k,
      disabled: f,
      children: [l.jsx(De.button, {
        type: "button",
        role: "switch",
        "aria-checked": k,
        "aria-required": u,
        "data-state": T1(k),
        "data-disabled": f ? "" : void 0,
        disabled: f,
        value: h,
        ...v,
        ref: C,
        onClick: $e(e.onClick, E => {
          P(j => !j), w && (b.current = E.isPropagationStopped(), b.current || E.stopPropagation())
        })
      }), w && l.jsx(R1, {
        control: S,
        bubbles: !b.current,
        name: s,
        value: h,
        checked: k,
        required: u,
        disabled: f,
        form: g,
        style: {
          transform: "translateX(-100%)"
        }
      })]
    })
  });
j1.displayName = lu;
var E1 = "SwitchThumb",
  P1 = x.forwardRef((e, t) => {
    const {
      __scopeSwitch: n,
      ...s
    } = e, i = B3(E1, n);
    return l.jsx(De.span, {
      "data-state": T1(i.checked),
      "data-disabled": i.disabled ? "" : void 0,
      ...s,
      ref: t
    })
  });
P1.displayName = E1;
var $3 = "SwitchBubbleInput",
  R1 = x.forwardRef(({
    __scopeSwitch: e,
    control: t,
    checked: n,
    bubbles: s = !0,
    ...i
  }, c) => {
    const u = x.useRef(null),
      f = Ve(u, c),
      h = Yc(n),
      m = Gc(t);
    return x.useEffect(() => {
      const g = u.current;
      if (!g) return;
      const v = window.HTMLInputElement.prototype,
        _ = Object.getOwnPropertyDescriptor(v, "checked").set;
      if (h !== n && _) {
        const C = new Event("click", {
          bubbles: s
        });
        _.call(g, n), g.dispatchEvent(C)
      }
    }, [h, n, s]), l.jsx("input", {
      type: "checkbox",
      "aria-hidden": !0,
      defaultChecked: n,
      ...i,
      tabIndex: -1,
      ref: f,
      style: {
        ...i.style,
        ...m,
        position: "absolute",
        pointerEvents: "none",
        opacity: 0,
        margin: 0
      }
    })
  });
R1.displayName = $3;

function T1(e) {
  return e ? "checked" : "unchecked"
}
var O1 = j1,
  U3 = P1;
const Ph = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx(O1, {
  className: Ee("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", e),
  ...t,
  ref: n,
  children: l.jsx(U3, {
    className: Ee("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0")
  })
}));
Ph.displayName = O1.displayName;

function z3(e) {
  const t = q3(e),
    n = x.forwardRef((s, i) => {
      const {
        children: c,
        ...u
      } = s, f = x.Children.toArray(c), h = f.find(W3);
      if (h) {
        const m = h.props.children,
          g = f.map(v => v === h ? x.Children.count(m) > 1 ? x.Children.only(null) : x.isValidElement(m) ? m.props.children : null : v);
        return l.jsx(t, {
          ...u,
          ref: i,
          children: x.isValidElement(m) ? x.cloneElement(m, void 0, g) : null
        })
      }
      return l.jsx(t, {
        ...u,
        ref: i,
        children: c
      })
    });
  return n.displayName = `${e}.Slot`, n
}

function q3(e) {
  const t = x.forwardRef((n, s) => {
    const {
      children: i,
      ...c
    } = n;
    if (x.isValidElement(i)) {
      const u = K3(i),
        f = H3(c, i.props);
      return i.type !== x.Fragment && (f.ref = s ? oi(s, u) : u), x.cloneElement(i, f)
    }
    return x.Children.count(i) > 1 ? x.Children.only(null) : null
  });
  return t.displayName = `${e}.SlotClone`, t
}
var V3 = Symbol("radix.slottable");

function W3(e) {
  return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === V3
}

function H3(e, t) {
  const n = {
    ...t
  };
  for (const s in t) {
    const i = e[s],
      c = t[s];
    /^on[A-Z]/.test(s) ? i && c ? n[s] = (...f) => {
      const h = c(...f);
      return i(...f), h
    } : i && (n[s] = i) : s === "style" ? n[s] = {
      ...i,
      ...c
    } : s === "className" && (n[s] = [i, c].filter(Boolean).join(" "))
  }
  return {
    ...e,
    ...n
  }
}

function K3(e) {
  var s, i;
  let t = (s = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : s.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var cu = "Dialog",
  [A1] = Gs(cu),
  [Q3, An] = A1(cu),
  M1 = e => {
    const {
      __scopeDialog: t,
      children: n,
      open: s,
      defaultOpen: i,
      onOpenChange: c,
      modal: u = !0
    } = e, f = x.useRef(null), h = x.useRef(null), [m, g] = Ko({
      prop: s,
      defaultProp: i ?? !1,
      onChange: c,
      caller: cu
    });
    return l.jsx(Q3, {
      scope: t,
      triggerRef: f,
      contentRef: h,
      contentId: Po(),
      titleId: Po(),
      descriptionId: Po(),
      open: m,
      onOpenChange: g,
      onOpenToggle: x.useCallback(() => g(v => !v), [g]),
      modal: u,
      children: n
    })
  };
M1.displayName = cu;
var L1 = "DialogTrigger",
  Y3 = x.forwardRef((e, t) => {
    const {
      __scopeDialog: n,
      ...s
    } = e, i = An(L1, n), c = Ve(t, i.triggerRef);
    return l.jsx(De.button, {
      type: "button",
      "aria-haspopup": "dialog",
      "aria-expanded": i.open,
      "aria-controls": i.contentId,
      "data-state": _p(i.open),
      ...s,
      ref: c,
      onClick: $e(e.onClick, i.onOpenToggle)
    })
  });
Y3.displayName = L1;
var bp = "DialogPortal",
  [G3, I1] = A1(bp, {
    forceMount: void 0
  }),
  D1 = e => {
    const {
      __scopeDialog: t,
      forceMount: n,
      children: s,
      container: i
    } = e, c = An(bp, t);
    return l.jsx(G3, {
      scope: t,
      forceMount: n,
      children: x.Children.map(s, u => l.jsx(Ra, {
        present: n || c.open,
        children: l.jsx(vp, {
          asChild: !0,
          container: i,
          children: u
        })
      }))
    })
  };
D1.displayName = bp;
var Mc = "DialogOverlay",
  F1 = x.forwardRef((e, t) => {
    const n = I1(Mc, e.__scopeDialog),
      {
        forceMount: s = n.forceMount,
        ...i
      } = e,
      c = An(Mc, e.__scopeDialog);
    return c.modal ? l.jsx(Ra, {
      present: s || c.open,
      children: l.jsx(J3, {
        ...i,
        ref: t
      })
    }) : null
  });
F1.displayName = Mc;
var X3 = z3("DialogOverlay.RemoveScroll"),
  J3 = x.forwardRef((e, t) => {
    const {
      __scopeDialog: n,
      ...s
    } = e, i = An(Mc, n);
    return l.jsx(xp, {
      as: X3,
      allowPinchZoom: !0,
      shards: [i.contentRef],
      children: l.jsx(De.div, {
        "data-state": _p(i.open),
        ...s,
        ref: t,
        style: {
          pointerEvents: "auto",
          ...s.style
        }
      })
    })
  }),
  Hs = "DialogContent",
  B1 = x.forwardRef((e, t) => {
    const n = I1(Hs, e.__scopeDialog),
      {
        forceMount: s = n.forceMount,
        ...i
      } = e,
      c = An(Hs, e.__scopeDialog);
    return l.jsx(Ra, {
      present: s || c.open,
      children: c.modal ? l.jsx(Z3, {
        ...i,
        ref: t
      }) : l.jsx(eM, {
        ...i,
        ref: t
      })
    })
  });
B1.displayName = Hs;
var Z3 = x.forwardRef((e, t) => {
    const n = An(Hs, e.__scopeDialog),
      s = x.useRef(null),
      i = Ve(t, n.contentRef, s);
    return x.useEffect(() => {
      const c = s.current;
      if (c) return Ib(c)
    }, []), l.jsx($1, {
      ...e,
      ref: i,
      trapFocus: n.open,
      disableOutsidePointerEvents: !0,
      onCloseAutoFocus: $e(e.onCloseAutoFocus, c => {
        var u;
        c.preventDefault(), (u = n.triggerRef.current) == null || u.focus()
      }),
      onPointerDownOutside: $e(e.onPointerDownOutside, c => {
        const u = c.detail.originalEvent,
          f = u.button === 0 && u.ctrlKey === !0;
        (u.button === 2 || f) && c.preventDefault()
      }),
      onFocusOutside: $e(e.onFocusOutside, c => c.preventDefault())
    })
  }),
  eM = x.forwardRef((e, t) => {
    const n = An(Hs, e.__scopeDialog),
      s = x.useRef(!1),
      i = x.useRef(!1);
    return l.jsx($1, {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: c => {
        var u, f;
        (u = e.onCloseAutoFocus) == null || u.call(e, c), c.defaultPrevented || (s.current || (f = n.triggerRef.current) == null || f.focus(), c.preventDefault()), s.current = !1, i.current = !1
      },
      onInteractOutside: c => {
        var h, m;
        (h = e.onInteractOutside) == null || h.call(e, c), c.defaultPrevented || (s.current = !0, c.detail.originalEvent.type === "pointerdown" && (i.current = !0));
        const u = c.target;
        ((m = n.triggerRef.current) == null ? void 0 : m.contains(u)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && i.current && c.preventDefault()
      }
    })
  }),
  $1 = x.forwardRef((e, t) => {
    const {
      __scopeDialog: n,
      trapFocus: s,
      onOpenAutoFocus: i,
      onCloseAutoFocus: c,
      ...u
    } = e, f = An(Hs, n), h = x.useRef(null), m = Ve(t, h);
    return ub(), l.jsxs(l.Fragment, {
      children: [l.jsx(cp, {
        asChild: !0,
        loop: !0,
        trapped: s,
        onMountAutoFocus: i,
        onUnmountAutoFocus: c,
        children: l.jsx(lp, {
          role: "dialog",
          id: f.contentId,
          "aria-describedby": f.descriptionId,
          "aria-labelledby": f.titleId,
          "data-state": _p(f.open),
          ...u,
          ref: m,
          onDismiss: () => f.onOpenChange(!1)
        })
      }), l.jsxs(l.Fragment, {
        children: [l.jsx(tM, {
          titleId: f.titleId
        }), l.jsx(rM, {
          contentRef: h,
          descriptionId: f.descriptionId
        })]
      })]
    })
  }),
  Sp = "DialogTitle",
  U1 = x.forwardRef((e, t) => {
    const {
      __scopeDialog: n,
      ...s
    } = e, i = An(Sp, n);
    return l.jsx(De.h2, {
      id: i.titleId,
      ...s,
      ref: t
    })
  });
U1.displayName = Sp;
var z1 = "DialogDescription",
  q1 = x.forwardRef((e, t) => {
    const {
      __scopeDialog: n,
      ...s
    } = e, i = An(z1, n);
    return l.jsx(De.p, {
      id: i.descriptionId,
      ...s,
      ref: t
    })
  });
q1.displayName = z1;
var V1 = "DialogClose",
  W1 = x.forwardRef((e, t) => {
    const {
      __scopeDialog: n,
      ...s
    } = e, i = An(V1, n);
    return l.jsx(De.button, {
      type: "button",
      ...s,
      ref: t,
      onClick: $e(e.onClick, () => i.onOpenChange(!1))
    })
  });
W1.displayName = V1;

function _p(e) {
  return e ? "open" : "closed"
}
var H1 = "DialogTitleWarning",
  [Z5, K1] = yT(H1, {
    contentName: Hs,
    titleName: Sp,
    docsSlug: "dialog"
  }),
  tM = ({
    titleId: e
  }) => {
    const t = K1(H1),
      n = `\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;
    return x.useEffect(() => {
      e && (document.getElementById(e) || console.error(n))
    }, [n, e]), null
  },
  nM = "DialogDescriptionWarning",
  rM = ({
    contentRef: e,
    descriptionId: t
  }) => {
    const s = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${K1(nM).contentName}}.`;
    return x.useEffect(() => {
      var c;
      const i = (c = e.current) == null ? void 0 : c.getAttribute("aria-describedby");
      t && i && (document.getElementById(t) || console.warn(s))
    }, [s, e, t]), null
  },
  sM = M1,
  oM = D1,
  Q1 = F1,
  Y1 = B1,
  G1 = U1,
  X1 = q1,
  iM = W1;
const Np = sM,
  aM = oM,
  J1 = x.forwardRef(({
    className: e,
    ...t
  }, n) => l.jsx(Q1, {
    ref: n,
    className: Ee("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", e),
    ...t
  }));
J1.displayName = Q1.displayName;
const uu = x.forwardRef(({
  className: e,
  children: t,
  ...n
}, s) => l.jsxs(aM, {
  children: [l.jsx(J1, {}), l.jsxs(Y1, {
    ref: s,
    className: Ee("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg", e),
    ...n,
    children: [t, l.jsxs(iM, {
      className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
      children: [l.jsx(Jo, {
        className: "h-4 w-4"
      }), l.jsx("span", {
        className: "sr-only",
        children: "Close"
      })]
    })]
  })]
}));
uu.displayName = Y1.displayName;
const du = ({
  className: e,
  ...t
}) => l.jsx("div", {
  className: Ee("flex flex-col space-y-1.5 text-center sm:text-left", e),
  ...t
});
du.displayName = "DialogHeader";
const fu = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx(G1, {
  ref: n,
  className: Ee("text-lg font-semibold leading-none tracking-tight", e),
  ...t
}));
fu.displayName = G1.displayName;
const lM = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx(X1, {
  ref: n,
  className: Ee("text-sm text-muted-foreground", e),
  ...t
}));
lM.displayName = X1.displayName;
const Oa = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("div", {
  className: "relative w-full overflow-auto",
  children: l.jsx("table", {
    ref: n,
    className: Ee("w-full caption-bottom text-sm", e),
    ...t
  })
}));
Oa.displayName = "Table";
const Aa = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("thead", {
  ref: n,
  className: Ee("[&_tr]:border-b", e),
  ...t
}));
Aa.displayName = "TableHeader";
const Ma = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("tbody", {
  ref: n,
  className: Ee("[&_tr:last-child]:border-0", e),
  ...t
}));
Ma.displayName = "TableBody";
const cM = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("tfoot", {
  ref: n,
  className: Ee("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", e),
  ...t
}));
cM.displayName = "TableFooter";
const rn = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("tr", {
  ref: n,
  className: Ee("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", e),
  ...t
}));
rn.displayName = "TableRow";
const tt = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("th", {
  ref: n,
  className: Ee("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", e),
  ...t
}));
tt.displayName = "TableHead";
const Qe = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("td", {
  ref: n,
  className: Ee("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", e),
  ...t
}));
Qe.displayName = "TableCell";
const uM = x.forwardRef(({
  className: e,
  ...t
}, n) => l.jsx("caption", {
  ref: n,
  className: Ee("mt-4 text-sm text-muted-foreground", e),
  ...t
}));
uM.displayName = "TableCaption";
const hn = [{
  code: "en",
  label: "English",
  flag: "🇬🇧"
}, {
  code: "fr",
  label: "Français",
  flag: "🇫🇷"
}, {
  code: "es",
  label: "Español",
  flag: "🇪🇸"
}, {
  code: "ar",
  label: "العربية",
  flag: "🇸🇦",
  rtl: !0
}, {
  code: "de",
  label: "Deutsch",
  flag: "🇩🇪"
}, {
  code: "it",
  label: "Italiano",
  flag: "🇮🇹"
}];

function Z1({
  translations: e = {},
  onChange: t,
  fields: n = ["name", "description"],
  defaultName: s = ""
}) {
  var v, S, _, C, b, w, k, P, E, j, I;
  const [i, c] = x.useState("en"), [u, f] = x.useState(!1), h = (D, A, F) => {
    const Q = {
      ...e,
      [D]: {
        ...e[D] || {},
        [A]: F
      }
    };
    t(Q)
  }, m = async () => {
    var D;
    if (!s) {
      ut.error("Enter a default name first");
      return
    }
    f(!0);
    try {
      const A = await ve.integrations.Core.InvokeLLM({
          prompt: `Translate the following product/category name and description into these languages: French, Spanish, Arabic, German, Italian.
Name: "${s}"

Return a JSON object with language codes as keys (fr, es, ar, de, it), each containing "name" and "description" fields.
For description, create a short 1-sentence professional description based on the name.
Arabic should be in Arabic script. All translations should be natural and professional.`,
          response_json_schema: {
            type: "object",
            properties: {
              fr: {
                type: "object",
                properties: {
                  name: {
                    type: "string"
                  },
                  description: {
                    type: "string"
                  }
                }
              },
              es: {
                type: "object",
                properties: {
                  name: {
                    type: "string"
                  },
                  description: {
                    type: "string"
                  }
                }
              },
              ar: {
                type: "object",
                properties: {
                  name: {
                    type: "string"
                  },
                  description: {
                    type: "string"
                  }
                }
              },
              de: {
                type: "object",
                properties: {
                  name: {
                    type: "string"
                  },
                  description: {
                    type: "string"
                  }
                }
              },
              it: {
                type: "object",
                properties: {
                  name: {
                    type: "string"
                  },
                  description: {
                    type: "string"
                  }
                }
              }
            }
          }
        }),
        F = {
          ...e
        };
      for (const [Q, te] of Object.entries(A)) F[Q] = {
        ...F[Q] || {},
        ...te
      };
      (D = F.en) != null && D.name || (F.en = {
        ...F.en || {},
        name: s
      }), t(F), ut.success("Auto-translated into 5 languages!")
    } catch {
      ut.error("Translation failed")
    }
    f(!1)
  }, g = e[i] || {};
  return l.jsxs("div", {
    className: "border border-blue-200 rounded-xl overflow-hidden bg-blue-50/30",
    children: [l.jsxs("div", {
      className: "bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 flex items-center justify-between",
      children: [l.jsx("span", {
        className: "text-white font-bold text-sm flex items-center gap-2",
        children: "🌍 Translations"
      }), l.jsxs(Ue, {
        type: "button",
        size: "sm",
        variant: "secondary",
        onClick: m,
        disabled: u,
        className: "h-7 text-xs bg-white/20 text-white border-white/30 hover:bg-white/30",
        children: [u ? l.jsx(QN, {
          className: "w-3 h-3 mr-1 animate-spin"
        }) : l.jsx(zC, {
          className: "w-3 h-3 mr-1"
        }), "Auto Translate"]
      })]
    }), l.jsx("div", {
      className: "flex border-b border-blue-200 bg-white overflow-x-auto",
      children: hn.map(D => l.jsxs("button", {
        type: "button",
        onClick: () => c(D.code),
        className: `flex items-center gap-1.5 px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${i===D.code?"border-blue-600 text-blue-700 bg-blue-50":"border-transparent text-slate-500 hover:text-slate-700"}`,
        children: [l.jsx("span", {
          children: D.flag
        }), " ", D.label]
      }, D.code))
    }), l.jsxs("div", {
      className: "p-4 space-y-3",
      dir: (v = hn.find(D => D.code === i)) != null && v.rtl ? "rtl" : "ltr",
      children: [n.includes("name") && l.jsxs("div", {
        children: [l.jsxs(Re, {
          className: "text-xs text-slate-600",
          children: ["Name (", (S = hn.find(D => D.code === i)) == null ? void 0 : S.label, ")"]
        }), l.jsx(Ye, {
          value: g.name || "",
          onChange: D => h(i, "name", D.target.value),
          placeholder: `Name in ${(_=hn.find(D=>D.code===i))==null?void 0:_.label}...`,
          className: "mt-1",
          dir: (C = hn.find(D => D.code === i)) != null && C.rtl ? "rtl" : "ltr"
        })]
      }), n.includes("description") && l.jsxs("div", {
        children: [l.jsxs(Re, {
          className: "text-xs text-slate-600",
          children: ["Description (", (b = hn.find(D => D.code === i)) == null ? void 0 : b.label, ")"]
        }), l.jsx(Us, {
          value: g.description || "",
          onChange: D => h(i, "description", D.target.value),
          placeholder: `Description in ${(w=hn.find(D=>D.code===i))==null?void 0:w.label}...`,
          rows: 2,
          className: "mt-1 resize-none",
          dir: (k = hn.find(D => D.code === i)) != null && k.rtl ? "rtl" : "ltr"
        })]
      }), n.includes("title") && l.jsxs("div", {
        children: [l.jsxs(Re, {
          className: "text-xs text-slate-600",
          children: ["Title (", (P = hn.find(D => D.code === i)) == null ? void 0 : P.label, ")"]
        }), l.jsx(Ye, {
          value: g.title || "",
          onChange: D => h(i, "title", D.target.value),
          className: "mt-1",
          dir: (E = hn.find(D => D.code === i)) != null && E.rtl ? "rtl" : "ltr"
        })]
      }), n.includes("subtitle") && l.jsxs("div", {
        children: [l.jsxs(Re, {
          className: "text-xs text-slate-600",
          children: ["Subtitle (", (j = hn.find(D => D.code === i)) == null ? void 0 : j.label, ")"]
        }), l.jsx(Us, {
          value: g.subtitle || "",
          onChange: D => h(i, "subtitle", D.target.value),
          rows: 2,
          className: "mt-1 resize-none",
          dir: (I = hn.find(D => D.code === i)) != null && I.rtl ? "rtl" : "ltr"
        })]
      })]
    })]
  })
}
const hx = {
    name: "",
    description: "",
    price: 0,
    images: [],
    category_id: "",
    subcategory_id: "",
    brand: "",
    specifications: [],
    is_featured: !1,
    is_new: !1,
    is_bestseller: !1,
    in_slider: !1,
    slider_badge: "best_offer",
    stock: 0,
    sku: "",
    translations: {}
  },
  dM = [{
    value: "best_offer",
    label: "Best Offer"
  }, {
    value: "new",
    label: "New"
  }, {
    value: "popular",
    label: "Popular"
  }, {
    value: "featured",
    label: "Featured"
  }];

function fM() {
  const [e, t] = x.useState(!1), [n, s] = x.useState(null), [i, c] = x.useState(hx), [u, f] = x.useState(""), [h, m] = x.useState(""), [g, v] = x.useState(!1), S = Tn(), {
    data: _ = [],
    isLoading: C
  } = nt({
    queryKey: ["adminProducts"],
    queryFn: () => ve.entities.Product.list("-created_date", 200),
    initialData: []
  }), {
    data: b = []
  } = nt({
    queryKey: ["categories"],
    queryFn: () => ve.entities.Category.list(),
    initialData: []
  }), w = b.filter(B => !B.parent_id), k = i.category_id ? b.filter(B => B.parent_id === i.category_id) : [], P = hr({
    mutationFn: async B => {
      n ? await ve.entities.Product.update(n.id, B) : await ve.entities.Product.create(B)
    },
    onSuccess: () => {
      S.invalidateQueries({
        queryKey: ["adminProducts"]
      }), S.invalidateQueries({
        queryKey: ["allProducts"]
      }), t(!1), ut.success(n ? "Product updated" : "Product created")
    }
  }), E = hr({
    mutationFn: B => ve.entities.Product.delete(B),
    onSuccess: () => {
      S.invalidateQueries({
        queryKey: ["adminProducts"]
      }), S.invalidateQueries({
        queryKey: ["allProducts"]
      }), ut.success("Product deleted")
    }
  }), j = () => {
    s(null), c(hx), v(!1), t(!0)
  }, I = B => {
    s(B), c({
      name: B.name || "",
      description: B.description || "",
      price: B.price || 0,
      images: B.images || [],
      category_id: B.category_id || "",
      subcategory_id: B.subcategory_id || "",
      brand: B.brand || "",
      specifications: B.specifications || [],
      is_featured: B.is_featured || !1,
      is_new: B.is_new || !1,
      is_bestseller: B.is_bestseller || !1,
      in_slider: B.in_slider || !1,
      slider_badge: B.slider_badge || "best_offer",
      stock: B.stock || 0,
      sku: B.sku || "",
      translations: B.translations || {}
    }), v(!1), t(!0)
  }, D = async B => {
    const Z = B.target.files[0];
    if (!Z) return;
    const {
      file_url: ce
    } = await ve.integrations.Core.UploadFile({
      file: Z
    });
    c(J => ({
      ...J,
      images: [...J.images, ce]
    })), ut.success("Image uploaded")
  }, A = B => {
    c(Z => ({
      ...Z,
      images: Z.images.filter((ce, J) => J !== B)
    }))
  }, F = () => {
    !u || !h || (c(B => ({
      ...B,
      specifications: [...B.specifications, {
        label: u,
        value: h
      }]
    })), f(""), m(""))
  }, Q = B => {
    c(Z => ({
      ...Z,
      specifications: Z.specifications.filter((ce, J) => J !== B)
    }))
  }, te = () => {
    var Z;
    if (!i.name) {
      ut.error("Product name is required");
      return
    }
    const B = {
      ...i.translations
    };
    (Z = B.en) != null && Z.name || (B.en = {
      ...B.en || {},
      name: i.name,
      description: i.description
    }), P.mutate({
      ...i,
      translations: B
    })
  }, X = B => {
    const Z = b.find(J => J.id === B.category_id),
      ce = b.find(J => J.id === B.subcategory_id);
    return Z && ce ? `${Z.name} › ${ce.name}` : (Z == null ? void 0 : Z.name) || "—"
  }, ae = B => B.translations && Object.keys(B.translations).length > 0;
  return l.jsxs("div", {
    children: [l.jsxs("div", {
      className: "flex items-center justify-between mb-6",
      children: [l.jsxs("h2", {
        className: "font-bold text-xl",
        children: ["Products (", _.length, ")"]
      }), l.jsxs(Ue, {
        onClick: j,
        className: "bg-green-600 hover:bg-green-700",
        children: [l.jsx(Bc, {
          className: "w-4 h-4 mr-2"
        }), " Add Product"]
      })]
    }), l.jsx("div", {
      className: "bg-white rounded-xl border border-border overflow-hidden",
      children: l.jsxs(Oa, {
        children: [l.jsx(Aa, {
          children: l.jsxs(rn, {
            children: [l.jsx(tt, {
              children: "Image"
            }), l.jsx(tt, {
              children: "Name"
            }), l.jsx(tt, {
              children: "Price"
            }), l.jsx(tt, {
              children: "Stock"
            }), l.jsx(tt, {
              children: "Category"
            }), l.jsx(tt, {
              children: "Flags"
            }), l.jsx(tt, {
              children: "Actions"
            })]
          })
        }), l.jsxs(Ma, {
          children: [_.map(B => {
            var Z, ce;
            return l.jsxs(rn, {
              children: [l.jsx(Qe, {
                children: l.jsx("div", {
                  className: "w-10 h-10 bg-muted rounded overflow-hidden",
                  children: (Z = B.images) != null && Z[0] ? l.jsx("img", {
                    src: B.images[0],
                    alt: "",
                    className: "w-full h-full object-cover"
                  }) : l.jsx("div", {
                    className: "w-full h-full flex items-center justify-center text-xs",
                    children: "📦"
                  })
                })
              }), l.jsxs(Qe, {
                className: "font-medium max-w-[180px]",
                children: [l.jsx("div", {
                  className: "truncate",
                  children: B.name
                }), ae(B) && l.jsxs("span", {
                  className: "text-[10px] text-blue-600 flex items-center gap-0.5 mt-0.5",
                  children: [l.jsx(ua, {
                    className: "w-2.5 h-2.5"
                  }), " Multilingual"]
                })]
              }), l.jsxs(Qe, {
                children: ["$", (ce = B.price) == null ? void 0 : ce.toFixed(2)]
              }), l.jsx(Qe, {
                children: B.stock || 0
              }), l.jsx(Qe, {
                className: "text-sm text-muted-foreground",
                children: X(B)
              }), l.jsx(Qe, {
                children: l.jsxs("div", {
                  className: "flex gap-1 flex-wrap",
                  children: [B.is_bestseller && l.jsx("span", {
                    className: "text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-full font-bold",
                    children: "BS"
                  }), B.is_new && l.jsx("span", {
                    className: "text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-bold",
                    children: "NEW"
                  }), B.is_featured && l.jsx("span", {
                    className: "text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-bold",
                    children: "FT"
                  }), B.in_slider && l.jsx("span", {
                    className: "text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-full font-bold",
                    children: "SL"
                  })]
                })
              }), l.jsx(Qe, {
                children: l.jsxs("div", {
                  className: "flex gap-1",
                  children: [l.jsx(Ue, {
                    variant: "ghost",
                    size: "icon",
                    onClick: () => I(B),
                    children: l.jsx(Hx, {
                      className: "w-4 h-4"
                    })
                  }), l.jsx(Ue, {
                    variant: "ghost",
                    size: "icon",
                    className: "text-destructive",
                    onClick: () => E.mutate(B.id),
                    children: l.jsx(Eo, {
                      className: "w-4 h-4"
                    })
                  })]
                })
              })]
            }, B.id)
          }), _.length === 0 && !C && l.jsx(rn, {
            children: l.jsx(Qe, {
              colSpan: 7,
              className: "text-center py-8 text-muted-foreground",
              children: "No products yet"
            })
          })]
        })]
      })
    }), l.jsx(Np, {
      open: e,
      onOpenChange: t,
      children: l.jsxs(uu, {
        className: "max-w-2xl max-h-[90vh] overflow-y-auto",
        children: [l.jsx(du, {
          children: l.jsx(fu, {
            children: n ? "Edit Product" : "Add Product"
          })
        }), l.jsxs("div", {
          className: "space-y-4 mt-4",
          children: [l.jsxs("div", {
            className: "grid md:grid-cols-2 gap-4",
            children: [l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Product Name * (Default)"
              }), l.jsx(Ye, {
                value: i.name,
                onChange: B => c({
                  ...i,
                  name: B.target.value
                })
              })]
            }), l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "SKU"
              }), l.jsx(Ye, {
                value: i.sku,
                onChange: B => c({
                  ...i,
                  sku: B.target.value
                })
              })]
            }), l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Price *"
              }), l.jsx(Ye, {
                type: "number",
                step: "0.01",
                value: i.price,
                onChange: B => c({
                  ...i,
                  price: parseFloat(B.target.value) || 0
                })
              })]
            }), l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Stock"
              }), l.jsx(Ye, {
                type: "number",
                value: i.stock,
                onChange: B => c({
                  ...i,
                  stock: parseInt(B.target.value) || 0
                })
              })]
            }), l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Main Category"
              }), l.jsxs(ca, {
                value: i.category_id,
                onValueChange: B => c({
                  ...i,
                  category_id: B,
                  subcategory_id: ""
                }),
                children: [l.jsx(Oo, {
                  children: l.jsx(xc, {
                    placeholder: "Select main category"
                  })
                }), l.jsx(Ao, {
                  children: w.map(B => l.jsx(Is, {
                    value: B.id,
                    children: B.name
                  }, B.id))
                })]
              })]
            }), l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Subcategory"
              }), l.jsxs(ca, {
                value: i.subcategory_id,
                onValueChange: B => c({
                  ...i,
                  subcategory_id: B
                }),
                disabled: !i.category_id || k.length === 0,
                children: [l.jsx(Oo, {
                  children: l.jsx(xc, {
                    placeholder: k.length === 0 ? "No subcategories" : "Select subcategory"
                  })
                }), l.jsx(Ao, {
                  children: k.map(B => l.jsx(Is, {
                    value: B.id,
                    children: B.name
                  }, B.id))
                })]
              }), i.category_id && k.length === 0 && l.jsxs("p", {
                className: "text-xs text-muted-foreground mt-1 flex items-center gap-1",
                children: [l.jsx(Bx, {
                  className: "w-3 h-3"
                }), " Add subcategories in the Categories page"]
              })]
            }), l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Brand"
              }), l.jsx(Ye, {
                value: i.brand,
                onChange: B => c({
                  ...i,
                  brand: B.target.value
                })
              })]
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Description (Default)"
            }), l.jsx(Us, {
              value: i.description,
              onChange: B => c({
                ...i,
                description: B.target.value
              }),
              rows: 3
            })]
          }), l.jsxs("div", {
            children: [l.jsxs("button", {
              type: "button",
              onClick: () => v(!g),
              className: "flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors",
              children: [l.jsx(ua, {
                className: "w-4 h-4"
              }), g ? "▼ Hide" : "▶ Show", " Multilingual Translations", l.jsx("span", {
                className: "text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-normal",
                children: "6 languages"
              })]
            }), g && l.jsx("div", {
              className: "mt-3",
              children: l.jsx(Z1, {
                translations: i.translations || {},
                onChange: B => c({
                  ...i,
                  translations: B
                }),
                fields: ["name", "description"],
                defaultName: i.name
              })
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Images"
            }), l.jsxs("div", {
              className: "flex flex-wrap gap-2 mt-2",
              children: [i.images.map((B, Z) => l.jsxs("div", {
                className: "relative w-20 h-20 rounded-lg overflow-hidden border border-border group",
                children: [l.jsx("img", {
                  src: B,
                  alt: "",
                  className: "w-full h-full object-cover"
                }), l.jsx("button", {
                  onClick: () => A(Z),
                  className: "absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",
                  children: l.jsx(Eo, {
                    className: "w-4 h-4"
                  })
                })]
              }, Z)), l.jsxs("label", {
                className: "w-20 h-20 rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-green-600 transition-colors",
                children: [l.jsx(Mh, {
                  className: "w-5 h-5 text-muted-foreground"
                }), l.jsx("input", {
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: D
                })]
              })]
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Specifications"
            }), l.jsxs("div", {
              className: "flex gap-2 mt-2",
              children: [l.jsx(Ye, {
                placeholder: "Label",
                value: u,
                onChange: B => f(B.target.value),
                className: "flex-1"
              }), l.jsx(Ye, {
                placeholder: "Value",
                value: h,
                onChange: B => m(B.target.value),
                className: "flex-1"
              }), l.jsx(Ue, {
                type: "button",
                variant: "outline",
                onClick: F,
                children: "Add"
              })]
            }), i.specifications.map((B, Z) => l.jsxs("div", {
              className: "flex items-center gap-2 mt-1 text-sm",
              children: [l.jsxs("span", {
                className: "text-muted-foreground",
                children: [B.label, ":"]
              }), l.jsx("span", {
                children: B.value
              }), l.jsx(Ue, {
                variant: "ghost",
                size: "icon",
                className: "h-6 w-6",
                onClick: () => Q(Z),
                children: l.jsx(Eo, {
                  className: "w-3 h-3"
                })
              })]
            }, Z))]
          }), l.jsxs("div", {
            className: "border border-slate-200 rounded-lg p-4 bg-slate-50",
            children: [l.jsx("p", {
              className: "text-sm font-semibold text-slate-700 mb-3",
              children: "Homepage & Display"
            }), l.jsx("div", {
              className: "flex flex-wrap gap-6",
              children: [{
                key: "is_featured",
                label: "Featured"
              }, {
                key: "is_new",
                label: "New Product"
              }, {
                key: "is_bestseller",
                label: "Best Seller"
              }].map(({
                key: B,
                label: Z
              }) => l.jsxs("div", {
                className: "flex items-center gap-2",
                children: [l.jsx(Ph, {
                  checked: i[B],
                  onCheckedChange: ce => c({
                    ...i,
                    [B]: ce
                  })
                }), l.jsx(Re, {
                  children: Z
                })]
              }, B))
            })]
          }), l.jsxs("div", {
            className: "border border-purple-200 rounded-lg p-4 bg-purple-50",
            children: [l.jsxs("div", {
              className: "flex items-center justify-between mb-3",
              children: [l.jsx("p", {
                className: "text-sm font-semibold text-purple-800",
                children: "Homepage Slider"
              }), l.jsxs("div", {
                className: "flex items-center gap-2",
                children: [l.jsx(Ph, {
                  checked: i.in_slider,
                  onCheckedChange: B => c({
                    ...i,
                    in_slider: B
                  })
                }), l.jsx(Re, {
                  className: "text-purple-700",
                  children: "Show in Slider"
                })]
              })]
            }), i.in_slider && l.jsxs("div", {
              children: [l.jsx(Re, {
                children: "Slider Badge"
              }), l.jsxs(ca, {
                value: i.slider_badge,
                onValueChange: B => c({
                  ...i,
                  slider_badge: B
                }),
                children: [l.jsx(Oo, {
                  className: "mt-1",
                  children: l.jsx(xc, {})
                }), l.jsx(Ao, {
                  children: dM.map(B => l.jsx(Is, {
                    value: B.value,
                    children: B.label
                  }, B.value))
                })]
              })]
            })]
          }), l.jsx(Ue, {
            onClick: te,
            className: "w-full bg-green-600 hover:bg-green-700",
            disabled: P.isPending,
            children: P.isPending ? "Saving..." : n ? "Update Product" : "Create Product"
          })]
        })]
      })
    })]
  })
}
const px = {
  name: "",
  description: "",
  image_url: "",
  sort_order: 0,
  parent_id: "",
  translations: {}
};

function hM() {
  const [e, t] = x.useState(!1), [n, s] = x.useState(null), [i, c] = x.useState(px), [u, f] = x.useState("all"), [h, m] = x.useState(!1), g = Tn(), {
    data: v = []
  } = nt({
    queryKey: ["categories"],
    queryFn: () => ve.entities.Category.list("sort_order"),
    initialData: []
  }), S = v.filter(A => !A.parent_id), _ = v.filter(A => !!A.parent_id), C = hr({
    mutationFn: async A => {
      var te;
      const F = {
        ...A.translations
      };
      (te = F.en) != null && te.name || (F.en = {
        ...F.en || {},
        name: A.name,
        description: A.description
      });
      const Q = {
        ...A,
        parent_id: A.parent_id || null,
        translations: F
      };
      n ? await ve.entities.Category.update(n.id, Q) : await ve.entities.Category.create(Q)
    },
    onSuccess: () => {
      g.invalidateQueries({
        queryKey: ["categories"]
      }), t(!1), ut.success(n ? "Category updated" : "Category created")
    }
  }), b = hr({
    mutationFn: A => ve.entities.Category.delete(A),
    onSuccess: () => {
      g.invalidateQueries({
        queryKey: ["categories"]
      }), ut.success("Category deleted")
    }
  }), w = (A = "") => {
    s(null), c({
      ...px,
      parent_id: A
    }), m(!1), t(!0)
  }, k = A => {
    s(A), c({
      name: A.name,
      description: A.description || "",
      image_url: A.image_url || "",
      sort_order: A.sort_order || 0,
      parent_id: A.parent_id || "",
      translations: A.translations || {}
    }), m(!1), t(!0)
  }, P = async A => {
    const F = A.target.files[0];
    if (!F) return;
    const {
      file_url: Q
    } = await ve.integrations.Core.UploadFile({
      file: F
    });
    c(te => ({
      ...te,
      image_url: Q
    })), ut.success("Image uploaded")
  }, E = () => {
    if (!i.name) {
      ut.error("Name is required");
      return
    }
    C.mutate(i)
  }, j = A => {
    const F = v.find(Q => Q.id === A.parent_id);
    return (F == null ? void 0 : F.name) || "—"
  }, I = A => A.translations && Object.keys(A.translations).length > 0, D = u === "parent" ? S : u === "sub" ? _ : v;
  return l.jsxs("div", {
    children: [l.jsxs("div", {
      className: "flex items-center justify-between mb-6 flex-wrap gap-3",
      children: [l.jsxs("div", {
        children: [l.jsxs("h2", {
          className: "font-bold text-xl",
          children: ["Categories (", v.length, ")"]
        }), l.jsxs("p", {
          className: "text-sm text-muted-foreground mt-0.5",
          children: [S.length, " main · ", _.length, " subcategories"]
        })]
      }), l.jsxs("div", {
        className: "flex gap-2",
        children: [l.jsxs(Ue, {
          variant: "outline",
          onClick: () => w(""),
          children: [l.jsx(Ah, {
            className: "w-4 h-4 mr-2"
          }), " Add Main"]
        }), l.jsxs(Ue, {
          onClick: () => {
            var A;
            return w(((A = S[0]) == null ? void 0 : A.id) || "")
          },
          className: "bg-green-600 hover:bg-green-700",
          children: [l.jsx($N, {
            className: "w-4 h-4 mr-2"
          }), " Add Sub"]
        })]
      })]
    }), l.jsx("div", {
      className: "flex gap-2 mb-4",
      children: ["all", "parent", "sub"].map(A => l.jsx("button", {
        onClick: () => f(A),
        className: `px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ${u===A?"bg-green-600 text-white":"bg-slate-100 text-slate-600 hover:bg-slate-200"}`,
        children: A === "all" ? `All (${v.length})` : A === "parent" ? `Main (${S.length})` : `Sub (${_.length})`
      }, A))
    }), l.jsx("div", {
      className: "bg-white rounded-xl border border-border overflow-hidden",
      children: l.jsxs(Oa, {
        children: [l.jsx(Aa, {
          children: l.jsxs(rn, {
            children: [l.jsx(tt, {
              children: "Image"
            }), l.jsx(tt, {
              children: "Name"
            }), l.jsx(tt, {
              children: "Type"
            }), l.jsx(tt, {
              children: "Parent"
            }), l.jsx(tt, {
              children: "Langs"
            }), l.jsx(tt, {
              children: "Order"
            }), l.jsx(tt, {
              children: "Actions"
            })]
          })
        }), l.jsxs(Ma, {
          children: [D.map(A => l.jsxs(rn, {
            children: [l.jsx(Qe, {
              children: l.jsx("div", {
                className: "w-10 h-10 bg-muted rounded overflow-hidden",
                children: A.image_url ? l.jsx("img", {
                  src: A.image_url,
                  alt: "",
                  className: "w-full h-full object-cover"
                }) : l.jsx("div", {
                  className: "w-full h-full flex items-center justify-center",
                  children: "⚙️"
                })
              })
            }), l.jsx(Qe, {
              className: "font-medium",
              children: A.name
            }), l.jsx(Qe, {
              children: A.parent_id ? l.jsx("span", {
                className: "text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold",
                children: "SUB"
              }) : l.jsx("span", {
                className: "text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold",
                children: "MAIN"
              })
            }), l.jsx(Qe, {
              className: "text-sm text-muted-foreground",
              children: A.parent_id ? j(A) : "—"
            }), l.jsx(Qe, {
              children: I(A) ? l.jsxs("span", {
                className: "flex items-center gap-1 text-xs text-blue-600",
                children: [l.jsx(ua, {
                  className: "w-3 h-3"
                }), Object.keys(A.translations).length, " langs"]
              }) : l.jsx("span", {
                className: "text-xs text-slate-400",
                children: "—"
              })
            }), l.jsx(Qe, {
              children: A.sort_order || 0
            }), l.jsx(Qe, {
              children: l.jsxs("div", {
                className: "flex gap-1",
                children: [l.jsx(Ue, {
                  variant: "ghost",
                  size: "icon",
                  onClick: () => k(A),
                  children: l.jsx(Hx, {
                    className: "w-4 h-4"
                  })
                }), l.jsx(Ue, {
                  variant: "ghost",
                  size: "icon",
                  className: "text-destructive",
                  onClick: () => b.mutate(A.id),
                  children: l.jsx(Eo, {
                    className: "w-4 h-4"
                  })
                })]
              })
            })]
          }, A.id)), D.length === 0 && l.jsx(rn, {
            children: l.jsx(Qe, {
              colSpan: 7,
              className: "text-center py-8 text-muted-foreground",
              children: "No categories yet"
            })
          })]
        })]
      })
    }), l.jsx(Np, {
      open: e,
      onOpenChange: t,
      children: l.jsxs(uu, {
        className: "max-w-lg max-h-[90vh] overflow-y-auto",
        children: [l.jsx(du, {
          children: l.jsx(fu, {
            children: n ? "Edit Category" : i.parent_id ? "Add Subcategory" : "Add Main Category"
          })
        }), l.jsxs("div", {
          className: "space-y-4 mt-4",
          children: [l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Parent Category (leave empty for main)"
            }), l.jsxs(ca, {
              value: i.parent_id,
              onValueChange: A => c({
                ...i,
                parent_id: A === "none" ? "" : A
              }),
              children: [l.jsx(Oo, {
                children: l.jsx(xc, {
                  placeholder: "None (Main Category)"
                })
              }), l.jsxs(Ao, {
                children: [l.jsx(Is, {
                  value: "none",
                  children: "None (Main Category)"
                }), S.map(A => l.jsx(Is, {
                  value: A.id,
                  children: A.name
                }, A.id))]
              })]
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Name * (Default)"
            }), l.jsx(Ye, {
              value: i.name,
              onChange: A => c({
                ...i,
                name: A.target.value
              })
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Description (Default)"
            }), l.jsx(Us, {
              value: i.description,
              onChange: A => c({
                ...i,
                description: A.target.value
              }),
              rows: 2
            })]
          }), l.jsxs("div", {
            children: [l.jsxs("button", {
              type: "button",
              onClick: () => m(!h),
              className: "flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800",
              children: [l.jsx(ua, {
                className: "w-4 h-4"
              }), h ? "▼ Hide" : "▶ Show", " Multilingual Translations"]
            }), h && l.jsx("div", {
              className: "mt-3",
              children: l.jsx(Z1, {
                translations: i.translations || {},
                onChange: A => c({
                  ...i,
                  translations: A
                }),
                fields: ["name", "description"],
                defaultName: i.name
              })
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Sort Order"
            }), l.jsx(Ye, {
              type: "number",
              value: i.sort_order,
              onChange: A => c({
                ...i,
                sort_order: parseInt(A.target.value) || 0
              })
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              children: "Image"
            }), i.image_url && l.jsx("img", {
              src: i.image_url,
              alt: "",
              className: "w-20 h-20 object-cover rounded-lg mt-2"
            }), l.jsxs("label", {
              className: "mt-2 flex items-center gap-2 cursor-pointer text-sm text-green-700",
              children: [l.jsx(Mh, {
                className: "w-4 h-4"
              }), " Upload Image", l.jsx("input", {
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: P
              })]
            })]
          }), l.jsx(Ue, {
            onClick: E,
            className: "w-full bg-green-600 hover:bg-green-700",
            disabled: C.isPending,
            children: C.isPending ? "Saving..." : n ? "Update" : "Create"
          })]
        })]
      })
    })]
  })
}

function Mn(e) {
  const t = Object.prototype.toString.call(e);
  return e instanceof Date || typeof e == "object" && t === "[object Date]" ? new e.constructor(+e) : typeof e == "number" || t === "[object Number]" || typeof e == "string" || t === "[object String]" ? new Date(e) : new Date(NaN)
}

function Ks(e, t) {
  return e instanceof Date ? new e.constructor(t) : new Date(t)
}
const eS = 6048e5,
  pM = 864e5;
let mM = {};

function hu() {
  return mM
}

function ga(e, t) {
  var f, h, m, g;
  const n = hu(),
    s = (t == null ? void 0 : t.weekStartsOn) ?? ((h = (f = t == null ? void 0 : t.locale) == null ? void 0 : f.options) == null ? void 0 : h.weekStartsOn) ?? n.weekStartsOn ?? ((g = (m = n.locale) == null ? void 0 : m.options) == null ? void 0 : g.weekStartsOn) ?? 0,
    i = Mn(e),
    c = i.getDay(),
    u = (c < s ? 7 : 0) + c - s;
  return i.setDate(i.getDate() - u), i.setHours(0, 0, 0, 0), i
}

function Lc(e) {
  return ga(e, {
    weekStartsOn: 1
  })
}

function tS(e) {
  const t = Mn(e),
    n = t.getFullYear(),
    s = Ks(e, 0);
  s.setFullYear(n + 1, 0, 4), s.setHours(0, 0, 0, 0);
  const i = Lc(s),
    c = Ks(e, 0);
  c.setFullYear(n, 0, 4), c.setHours(0, 0, 0, 0);
  const u = Lc(c);
  return t.getTime() >= i.getTime() ? n + 1 : t.getTime() >= u.getTime() ? n : n - 1
}

function mx(e) {
  const t = Mn(e);
  return t.setHours(0, 0, 0, 0), t
}

function gx(e) {
  const t = Mn(e),
    n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
  return n.setUTCFullYear(t.getFullYear()), +e - +n
}

function gM(e, t) {
  const n = mx(e),
    s = mx(t),
    i = +n - gx(n),
    c = +s - gx(s);
  return Math.round((i - c) / pM)
}

function yM(e) {
  const t = tS(e),
    n = Ks(e, 0);
  return n.setFullYear(t, 0, 4), n.setHours(0, 0, 0, 0), Lc(n)
}

function vM(e) {
  return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]"
}

function xM(e) {
  if (!vM(e) && typeof e != "number") return !1;
  const t = Mn(e);
  return !isNaN(Number(t))
}

function wM(e) {
  const t = Mn(e),
    n = Ks(e, 0);
  return n.setFullYear(t.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n
}
const bM = {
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
  },
  SM = (e, t, n) => {
    let s;
    const i = bM[e];
    return typeof i == "string" ? s = i : t === 1 ? s = i.one : s = i.other.replace("{{count}}", t.toString()), n != null && n.addSuffix ? n.comparison && n.comparison > 0 ? "in " + s : s + " ago" : s
  };

function Lf(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth]
  }
}
const _M = {
    full: "EEEE, MMMM do, y",
    long: "MMMM do, y",
    medium: "MMM d, y",
    short: "MM/dd/yyyy"
  },
  NM = {
    full: "h:mm:ss a zzzz",
    long: "h:mm:ss a z",
    medium: "h:mm:ss a",
    short: "h:mm a"
  },
  CM = {
    full: "{{date}} 'at' {{time}}",
    long: "{{date}} 'at' {{time}}",
    medium: "{{date}}, {{time}}",
    short: "{{date}}, {{time}}"
  },
  kM = {
    date: Lf({
      formats: _M,
      defaultWidth: "full"
    }),
    time: Lf({
      formats: NM,
      defaultWidth: "full"
    }),
    dateTime: Lf({
      formats: CM,
      defaultWidth: "full"
    })
  },
  jM = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: "P"
  },
  EM = (e, t, n, s) => jM[e];

function ea(e) {
  return (t, n) => {
    const s = n != null && n.context ? String(n.context) : "standalone";
    let i;
    if (s === "formatting" && e.formattingValues) {
      const u = e.defaultFormattingWidth || e.defaultWidth,
        f = n != null && n.width ? String(n.width) : u;
      i = e.formattingValues[f] || e.formattingValues[u]
    } else {
      const u = e.defaultWidth,
        f = n != null && n.width ? String(n.width) : e.defaultWidth;
      i = e.values[f] || e.values[u]
    }
    const c = e.argumentCallback ? e.argumentCallback(t) : t;
    return i[c]
  }
}
const PM = {
    narrow: ["B", "A"],
    abbreviated: ["BC", "AD"],
    wide: ["Before Christ", "Anno Domini"]
  },
  RM = {
    narrow: ["1", "2", "3", "4"],
    abbreviated: ["Q1", "Q2", "Q3", "Q4"],
    wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
  },
  TM = {
    narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
    abbreviated: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    wide: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  },
  OM = {
    narrow: ["S", "M", "T", "W", "T", "F", "S"],
    short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    wide: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  },
  AM = {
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
  },
  MM = {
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
  },
  LM = (e, t) => {
    const n = Number(e),
      s = n % 100;
    if (s > 20 || s < 10) switch (s % 10) {
      case 1:
        return n + "st";
      case 2:
        return n + "nd";
      case 3:
        return n + "rd"
    }
    return n + "th"
  },
  IM = {
    ordinalNumber: LM,
    era: ea({
      values: PM,
      defaultWidth: "wide"
    }),
    quarter: ea({
      values: RM,
      defaultWidth: "wide",
      argumentCallback: e => e - 1
    }),
    month: ea({
      values: TM,
      defaultWidth: "wide"
    }),
    day: ea({
      values: OM,
      defaultWidth: "wide"
    }),
    dayPeriod: ea({
      values: AM,
      defaultWidth: "wide",
      formattingValues: MM,
      defaultFormattingWidth: "wide"
    })
  };

function ta(e) {
  return (t, n = {}) => {
    const s = n.width,
      i = s && e.matchPatterns[s] || e.matchPatterns[e.defaultMatchWidth],
      c = t.match(i);
    if (!c) return null;
    const u = c[0],
      f = s && e.parsePatterns[s] || e.parsePatterns[e.defaultParseWidth],
      h = Array.isArray(f) ? FM(f, v => v.test(u)) : DM(f, v => v.test(u));
    let m;
    m = e.valueCallback ? e.valueCallback(h) : h, m = n.valueCallback ? n.valueCallback(m) : m;
    const g = t.slice(u.length);
    return {
      value: m,
      rest: g
    }
  }
}

function DM(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n
}

function FM(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n])) return n
}

function BM(e) {
  return (t, n = {}) => {
    const s = t.match(e.matchPattern);
    if (!s) return null;
    const i = s[0],
      c = t.match(e.parsePattern);
    if (!c) return null;
    let u = e.valueCallback ? e.valueCallback(c[0]) : c[0];
    u = n.valueCallback ? n.valueCallback(u) : u;
    const f = t.slice(i.length);
    return {
      value: u,
      rest: f
    }
  }
}
const $M = /^(\d+)(th|st|nd|rd)?/i,
  UM = /\d+/i,
  zM = {
    narrow: /^(b|a)/i,
    abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
    wide: /^(before christ|before common era|anno domini|common era)/i
  },
  qM = {
    any: [/^b/i, /^(a|c)/i]
  },
  VM = {
    narrow: /^[1234]/i,
    abbreviated: /^q[1234]/i,
    wide: /^[1234](th|st|nd|rd)? quarter/i
  },
  WM = {
    any: [/1/i, /2/i, /3/i, /4/i]
  },
  HM = {
    narrow: /^[jfmasond]/i,
    abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
    wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
  },
  KM = {
    narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
    any: [/^ja/i, /^f/i, /^mar/i, /^ap/i, /^may/i, /^jun/i, /^jul/i, /^au/i, /^s/i, /^o/i, /^n/i, /^d/i]
  },
  QM = {
    narrow: /^[smtwf]/i,
    short: /^(su|mo|tu|we|th|fr|sa)/i,
    abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
    wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
  },
  YM = {
    narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
    any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
  },
  GM = {
    narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
    any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
  },
  XM = {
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
  },
  JM = {
    ordinalNumber: BM({
      matchPattern: $M,
      parsePattern: UM,
      valueCallback: e => parseInt(e, 10)
    }),
    era: ta({
      matchPatterns: zM,
      defaultMatchWidth: "wide",
      parsePatterns: qM,
      defaultParseWidth: "any"
    }),
    quarter: ta({
      matchPatterns: VM,
      defaultMatchWidth: "wide",
      parsePatterns: WM,
      defaultParseWidth: "any",
      valueCallback: e => e + 1
    }),
    month: ta({
      matchPatterns: HM,
      defaultMatchWidth: "wide",
      parsePatterns: KM,
      defaultParseWidth: "any"
    }),
    day: ta({
      matchPatterns: QM,
      defaultMatchWidth: "wide",
      parsePatterns: YM,
      defaultParseWidth: "any"
    }),
    dayPeriod: ta({
      matchPatterns: GM,
      defaultMatchWidth: "any",
      parsePatterns: XM,
      defaultParseWidth: "any"
    })
  },
  ZM = {
    code: "en-US",
    formatDistance: SM,
    formatLong: kM,
    formatRelative: EM,
    localize: IM,
    match: JM,
    options: {
      weekStartsOn: 0,
      firstWeekContainsDate: 1
    }
  };

function e5(e) {
  const t = Mn(e);
  return gM(t, wM(t)) + 1
}

function t5(e) {
  const t = Mn(e),
    n = +Lc(t) - +yM(t);
  return Math.round(n / eS) + 1
}

function nS(e, t) {
  var g, v, S, _;
  const n = Mn(e),
    s = n.getFullYear(),
    i = hu(),
    c = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((v = (g = t == null ? void 0 : t.locale) == null ? void 0 : g.options) == null ? void 0 : v.firstWeekContainsDate) ?? i.firstWeekContainsDate ?? ((_ = (S = i.locale) == null ? void 0 : S.options) == null ? void 0 : _.firstWeekContainsDate) ?? 1,
    u = Ks(e, 0);
  u.setFullYear(s + 1, 0, c), u.setHours(0, 0, 0, 0);
  const f = ga(u, t),
    h = Ks(e, 0);
  h.setFullYear(s, 0, c), h.setHours(0, 0, 0, 0);
  const m = ga(h, t);
  return n.getTime() >= f.getTime() ? s + 1 : n.getTime() >= m.getTime() ? s : s - 1
}

function n5(e, t) {
  var f, h, m, g;
  const n = hu(),
    s = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((h = (f = t == null ? void 0 : t.locale) == null ? void 0 : f.options) == null ? void 0 : h.firstWeekContainsDate) ?? n.firstWeekContainsDate ?? ((g = (m = n.locale) == null ? void 0 : m.options) == null ? void 0 : g.firstWeekContainsDate) ?? 1,
    i = nS(e, t),
    c = Ks(e, 0);
  return c.setFullYear(i, 0, s), c.setHours(0, 0, 0, 0), ga(c, t)
}

function r5(e, t) {
  const n = Mn(e),
    s = +ga(n, t) - +n5(n, t);
  return Math.round(s / eS) + 1
}

function Ke(e, t) {
  const n = e < 0 ? "-" : "",
    s = Math.abs(e).toString().padStart(t, "0");
  return n + s
}
const $r = {
    y(e, t) {
      const n = e.getFullYear(),
        s = n > 0 ? n : 1 - n;
      return Ke(t === "yy" ? s % 100 : s, t.length)
    },
    M(e, t) {
      const n = e.getMonth();
      return t === "M" ? String(n + 1) : Ke(n + 1, 2)
    },
    d(e, t) {
      return Ke(e.getDate(), t.length)
    },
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
          return n === "am" ? "a.m." : "p.m."
      }
    },
    h(e, t) {
      return Ke(e.getHours() % 12 || 12, t.length)
    },
    H(e, t) {
      return Ke(e.getHours(), t.length)
    },
    m(e, t) {
      return Ke(e.getMinutes(), t.length)
    },
    s(e, t) {
      return Ke(e.getSeconds(), t.length)
    },
    S(e, t) {
      const n = t.length,
        s = e.getMilliseconds(),
        i = Math.trunc(s * Math.pow(10, n - 3));
      return Ke(i, t.length)
    }
  },
  jo = {
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  yx = {
    G: function(e, t, n) {
      const s = e.getFullYear() > 0 ? 1 : 0;
      switch (t) {
        case "G":
        case "GG":
        case "GGG":
          return n.era(s, {
            width: "abbreviated"
          });
        case "GGGGG":
          return n.era(s, {
            width: "narrow"
          });
        case "GGGG":
        default:
          return n.era(s, {
            width: "wide"
          })
      }
    },
    y: function(e, t, n) {
      if (t === "yo") {
        const s = e.getFullYear(),
          i = s > 0 ? s : 1 - s;
        return n.ordinalNumber(i, {
          unit: "year"
        })
      }
      return $r.y(e, t)
    },
    Y: function(e, t, n, s) {
      const i = nS(e, s),
        c = i > 0 ? i : 1 - i;
      if (t === "YY") {
        const u = c % 100;
        return Ke(u, 2)
      }
      return t === "Yo" ? n.ordinalNumber(c, {
        unit: "year"
      }) : Ke(c, t.length)
    },
    R: function(e, t) {
      const n = tS(e);
      return Ke(n, t.length)
    },
    u: function(e, t) {
      const n = e.getFullYear();
      return Ke(n, t.length)
    },
    Q: function(e, t, n) {
      const s = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case "Q":
          return String(s);
        case "QQ":
          return Ke(s, 2);
        case "Qo":
          return n.ordinalNumber(s, {
            unit: "quarter"
          });
        case "QQQ":
          return n.quarter(s, {
            width: "abbreviated",
            context: "formatting"
          });
        case "QQQQQ":
          return n.quarter(s, {
            width: "narrow",
            context: "formatting"
          });
        case "QQQQ":
        default:
          return n.quarter(s, {
            width: "wide",
            context: "formatting"
          })
      }
    },
    q: function(e, t, n) {
      const s = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case "q":
          return String(s);
        case "qq":
          return Ke(s, 2);
        case "qo":
          return n.ordinalNumber(s, {
            unit: "quarter"
          });
        case "qqq":
          return n.quarter(s, {
            width: "abbreviated",
            context: "standalone"
          });
        case "qqqqq":
          return n.quarter(s, {
            width: "narrow",
            context: "standalone"
          });
        case "qqqq":
        default:
          return n.quarter(s, {
            width: "wide",
            context: "standalone"
          })
      }
    },
    M: function(e, t, n) {
      const s = e.getMonth();
      switch (t) {
        case "M":
        case "MM":
          return $r.M(e, t);
        case "Mo":
          return n.ordinalNumber(s + 1, {
            unit: "month"
          });
        case "MMM":
          return n.month(s, {
            width: "abbreviated",
            context: "formatting"
          });
        case "MMMMM":
          return n.month(s, {
            width: "narrow",
            context: "formatting"
          });
        case "MMMM":
        default:
          return n.month(s, {
            width: "wide",
            context: "formatting"
          })
      }
    },
    L: function(e, t, n) {
      const s = e.getMonth();
      switch (t) {
        case "L":
          return String(s + 1);
        case "LL":
          return Ke(s + 1, 2);
        case "Lo":
          return n.ordinalNumber(s + 1, {
            unit: "month"
          });
        case "LLL":
          return n.month(s, {
            width: "abbreviated",
            context: "standalone"
          });
        case "LLLLL":
          return n.month(s, {
            width: "narrow",
            context: "standalone"
          });
        case "LLLL":
        default:
          return n.month(s, {
            width: "wide",
            context: "standalone"
          })
      }
    },
    w: function(e, t, n, s) {
      const i = r5(e, s);
      return t === "wo" ? n.ordinalNumber(i, {
        unit: "week"
      }) : Ke(i, t.length)
    },
    I: function(e, t, n) {
      const s = t5(e);
      return t === "Io" ? n.ordinalNumber(s, {
        unit: "week"
      }) : Ke(s, t.length)
    },
    d: function(e, t, n) {
      return t === "do" ? n.ordinalNumber(e.getDate(), {
        unit: "date"
      }) : $r.d(e, t)
    },
    D: function(e, t, n) {
      const s = e5(e);
      return t === "Do" ? n.ordinalNumber(s, {
        unit: "dayOfYear"
      }) : Ke(s, t.length)
    },
    E: function(e, t, n) {
      const s = e.getDay();
      switch (t) {
        case "E":
        case "EE":
        case "EEE":
          return n.day(s, {
            width: "abbreviated",
            context: "formatting"
          });
        case "EEEEE":
          return n.day(s, {
            width: "narrow",
            context: "formatting"
          });
        case "EEEEEE":
          return n.day(s, {
            width: "short",
            context: "formatting"
          });
        case "EEEE":
        default:
          return n.day(s, {
            width: "wide",
            context: "formatting"
          })
      }
    },
    e: function(e, t, n, s) {
      const i = e.getDay(),
        c = (i - s.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case "e":
          return String(c);
        case "ee":
          return Ke(c, 2);
        case "eo":
          return n.ordinalNumber(c, {
            unit: "day"
          });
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
          })
      }
    },
    c: function(e, t, n, s) {
      const i = e.getDay(),
        c = (i - s.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case "c":
          return String(c);
        case "cc":
          return Ke(c, t.length);
        case "co":
          return n.ordinalNumber(c, {
            unit: "day"
          });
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
          })
      }
    },
    i: function(e, t, n) {
      const s = e.getDay(),
        i = s === 0 ? 7 : s;
      switch (t) {
        case "i":
          return String(i);
        case "ii":
          return Ke(i, t.length);
        case "io":
          return n.ordinalNumber(i, {
            unit: "day"
          });
        case "iii":
          return n.day(s, {
            width: "abbreviated",
            context: "formatting"
          });
        case "iiiii":
          return n.day(s, {
            width: "narrow",
            context: "formatting"
          });
        case "iiiiii":
          return n.day(s, {
            width: "short",
            context: "formatting"
          });
        case "iiii":
        default:
          return n.day(s, {
            width: "wide",
            context: "formatting"
          })
      }
    },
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
          })
      }
    },
    b: function(e, t, n) {
      const s = e.getHours();
      let i;
      switch (s === 12 ? i = jo.noon : s === 0 ? i = jo.midnight : i = s / 12 >= 1 ? "pm" : "am", t) {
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
          })
      }
    },
    B: function(e, t, n) {
      const s = e.getHours();
      let i;
      switch (s >= 17 ? i = jo.evening : s >= 12 ? i = jo.afternoon : s >= 4 ? i = jo.morning : i = jo.night, t) {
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
          })
      }
    },
    h: function(e, t, n) {
      if (t === "ho") {
        let s = e.getHours() % 12;
        return s === 0 && (s = 12), n.ordinalNumber(s, {
          unit: "hour"
        })
      }
      return $r.h(e, t)
    },
    H: function(e, t, n) {
      return t === "Ho" ? n.ordinalNumber(e.getHours(), {
        unit: "hour"
      }) : $r.H(e, t)
    },
    K: function(e, t, n) {
      const s = e.getHours() % 12;
      return t === "Ko" ? n.ordinalNumber(s, {
        unit: "hour"
      }) : Ke(s, t.length)
    },
    k: function(e, t, n) {
      let s = e.getHours();
      return s === 0 && (s = 24), t === "ko" ? n.ordinalNumber(s, {
        unit: "hour"
      }) : Ke(s, t.length)
    },
    m: function(e, t, n) {
      return t === "mo" ? n.ordinalNumber(e.getMinutes(), {
        unit: "minute"
      }) : $r.m(e, t)
    },
    s: function(e, t, n) {
      return t === "so" ? n.ordinalNumber(e.getSeconds(), {
        unit: "second"
      }) : $r.s(e, t)
    },
    S: function(e, t) {
      return $r.S(e, t)
    },
    X: function(e, t, n) {
      const s = e.getTimezoneOffset();
      if (s === 0) return "Z";
      switch (t) {
        case "X":
          return xx(s);
        case "XXXX":
        case "XX":
          return _s(s);
        case "XXXXX":
        case "XXX":
        default:
          return _s(s, ":")
      }
    },
    x: function(e, t, n) {
      const s = e.getTimezoneOffset();
      switch (t) {
        case "x":
          return xx(s);
        case "xxxx":
        case "xx":
          return _s(s);
        case "xxxxx":
        case "xxx":
        default:
          return _s(s, ":")
      }
    },
    O: function(e, t, n) {
      const s = e.getTimezoneOffset();
      switch (t) {
        case "O":
        case "OO":
        case "OOO":
          return "GMT" + vx(s, ":");
        case "OOOO":
        default:
          return "GMT" + _s(s, ":")
      }
    },
    z: function(e, t, n) {
      const s = e.getTimezoneOffset();
      switch (t) {
        case "z":
        case "zz":
        case "zzz":
          return "GMT" + vx(s, ":");
        case "zzzz":
        default:
          return "GMT" + _s(s, ":")
      }
    },
    t: function(e, t, n) {
      const s = Math.trunc(e.getTime() / 1e3);
      return Ke(s, t.length)
    },
    T: function(e, t, n) {
      const s = e.getTime();
      return Ke(s, t.length)
    }
  };

function vx(e, t = "") {
  const n = e > 0 ? "-" : "+",
    s = Math.abs(e),
    i = Math.trunc(s / 60),
    c = s % 60;
  return c === 0 ? n + String(i) : n + String(i) + t + Ke(c, 2)
}

function xx(e, t) {
  return e % 60 === 0 ? (e > 0 ? "-" : "+") + Ke(Math.abs(e) / 60, 2) : _s(e, t)
}

function _s(e, t = "") {
  const n = e > 0 ? "-" : "+",
    s = Math.abs(e),
    i = Ke(Math.trunc(s / 60), 2),
    c = Ke(s % 60, 2);
  return n + i + t + c
}
const wx = (e, t) => {
    switch (e) {
      case "P":
        return t.date({
          width: "short"
        });
      case "PP":
        return t.date({
          width: "medium"
        });
      case "PPP":
        return t.date({
          width: "long"
        });
      case "PPPP":
      default:
        return t.date({
          width: "full"
        })
    }
  },
  rS = (e, t) => {
    switch (e) {
      case "p":
        return t.time({
          width: "short"
        });
      case "pp":
        return t.time({
          width: "medium"
        });
      case "ppp":
        return t.time({
          width: "long"
        });
      case "pppp":
      default:
        return t.time({
          width: "full"
        })
    }
  },
  s5 = (e, t) => {
    const n = e.match(/(P+)(p+)?/) || [],
      s = n[1],
      i = n[2];
    if (!i) return wx(e, t);
    let c;
    switch (s) {
      case "P":
        c = t.dateTime({
          width: "short"
        });
        break;
      case "PP":
        c = t.dateTime({
          width: "medium"
        });
        break;
      case "PPP":
        c = t.dateTime({
          width: "long"
        });
        break;
      case "PPPP":
      default:
        c = t.dateTime({
          width: "full"
        });
        break
    }
    return c.replace("{{date}}", wx(s, t)).replace("{{time}}", rS(i, t))
  },
  o5 = {
    p: rS,
    P: s5
  },
  i5 = /^D+$/,
  a5 = /^Y+$/,
  l5 = ["D", "DD", "YY", "YYYY"];

function c5(e) {
  return i5.test(e)
}

function u5(e) {
  return a5.test(e)
}

function d5(e, t, n) {
  const s = f5(e, t, n);
  if (console.warn(s), l5.includes(e)) throw new RangeError(s)
}

function f5(e, t, n) {
  const s = e[0] === "Y" ? "years" : "days of the month";
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${s} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`
}
const h5 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  p5 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  m5 = /^'([^]*?)'?$/,
  g5 = /''/g,
  y5 = /[a-zA-Z]/;

function v5(e, t, n) {
  var g, v, S, _;
  const s = hu(),
    i = s.locale ?? ZM,
    c = s.firstWeekContainsDate ?? ((v = (g = s.locale) == null ? void 0 : g.options) == null ? void 0 : v.firstWeekContainsDate) ?? 1,
    u = s.weekStartsOn ?? ((_ = (S = s.locale) == null ? void 0 : S.options) == null ? void 0 : _.weekStartsOn) ?? 0,
    f = Mn(e);
  if (!xM(f)) throw new RangeError("Invalid time value");
  let h = t.match(p5).map(C => {
    const b = C[0];
    if (b === "p" || b === "P") {
      const w = o5[b];
      return w(C, i.formatLong)
    }
    return C
  }).join("").match(h5).map(C => {
    if (C === "''") return {
      isToken: !1,
      value: "'"
    };
    const b = C[0];
    if (b === "'") return {
      isToken: !1,
      value: x5(C)
    };
    if (yx[b]) return {
      isToken: !0,
      value: C
    };
    if (b.match(y5)) throw new RangeError("Format string contains an unescaped latin alphabet character `" + b + "`");
    return {
      isToken: !1,
      value: C
    }
  });
  i.localize.preprocessor && (h = i.localize.preprocessor(f, h));
  const m = {
    firstWeekContainsDate: c,
    weekStartsOn: u,
    locale: i
  };
  return h.map(C => {
    if (!C.isToken) return C.value;
    const b = C.value;
    (u5(b) || c5(b)) && d5(b, t, String(e));
    const w = yx[b[0]];
    return w(f, b, i.localize, m)
  }).join("")
}

function x5(e) {
  const t = e.match(m5);
  return t ? t[1].replace(g5, "'") : e
}
const bx = {
  pending: "bg-amber-100 text-amber-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700"
};

function w5() {
  var c, u;
  const [e, t] = x.useState(null), n = Tn(), {
    data: s
  } = nt({
    queryKey: ["adminOrders"],
    queryFn: () => ve.entities.Order.list("-created_date", 200),
    initialData: []
  }), i = hr({
    mutationFn: ({
      id: f,
      status: h
    }) => ve.entities.Order.update(f, {
      status: h
    }),
    onSuccess: () => {
      n.invalidateQueries({
        queryKey: ["adminOrders"]
      }), ut.success("Status updated")
    }
  });
  return l.jsxs("div", {
    children: [l.jsxs("h2", {
      className: "font-inter font-bold text-xl mb-6",
      children: ["Orders (", s.length, ")"]
    }), l.jsx("div", {
      className: "bg-card rounded-xl border border-border overflow-hidden",
      children: l.jsxs(Oa, {
        children: [l.jsx(Aa, {
          children: l.jsxs(rn, {
            children: [l.jsx(tt, {
              children: "Date"
            }), l.jsx(tt, {
              children: "Customer"
            }), l.jsx(tt, {
              children: "Items"
            }), l.jsx(tt, {
              children: "Total"
            }), l.jsx(tt, {
              children: "Status"
            })]
          })
        }), l.jsxs(Ma, {
          children: [s.map(f => {
            var h, m;
            return l.jsxs(rn, {
              className: "cursor-pointer hover:bg-muted/50",
              onClick: () => t(f),
              children: [l.jsx(Qe, {
                className: "text-sm",
                children: f.created_date ? v5(new Date(f.created_date), "MMM d, yyyy") : "—"
              }), l.jsxs(Qe, {
                children: [l.jsx("p", {
                  className: "font-medium text-sm",
                  children: f.customer_name
                }), l.jsx("p", {
                  className: "text-xs text-muted-foreground",
                  children: f.customer_email
                })]
              }), l.jsxs(Qe, {
                className: "text-sm",
                children: [((h = f.items) == null ? void 0 : h.length) || 0, " items"]
              }), l.jsxs(Qe, {
                className: "font-semibold",
                children: ["$", (m = f.total) == null ? void 0 : m.toFixed(2)]
              }), l.jsx(Qe, {
                children: l.jsxs(ca, {
                  value: f.status || "pending",
                  onValueChange: g => {
                    i.mutate({
                      id: f.id,
                      status: g
                    })
                  },
                  children: [l.jsx(Oo, {
                    className: "w-32 h-8",
                    onClick: g => g.stopPropagation(),
                    children: l.jsx(Qo, {
                      className: `${bx[f.status||"pending"]} border-0 text-xs`,
                      children: f.status || "pending"
                    })
                  }), l.jsx(Ao, {
                    children: ["pending", "processing", "shipped", "delivered", "cancelled"].map(g => l.jsx(Is, {
                      value: g,
                      children: g.charAt(0).toUpperCase() + g.slice(1)
                    }, g))
                  })]
                })
              })]
            }, f.id)
          }), s.length === 0 && l.jsx(rn, {
            children: l.jsx(Qe, {
              colSpan: 5,
              className: "text-center py-8 text-muted-foreground",
              children: "No orders yet"
            })
          })]
        })]
      })
    }), l.jsx(Np, {
      open: !!e,
      onOpenChange: () => t(null),
      children: l.jsxs(uu, {
        className: "max-w-lg",
        children: [l.jsx(du, {
          children: l.jsx(fu, {
            children: "Order Details"
          })
        }), e && l.jsxs("div", {
          className: "space-y-4 mt-4",
          children: [l.jsxs("div", {
            className: "grid grid-cols-2 gap-3 text-sm",
            children: [l.jsxs("div", {
              children: [l.jsx("span", {
                className: "text-muted-foreground",
                children: "Customer:"
              }), l.jsx("p", {
                className: "font-medium",
                children: e.customer_name
              })]
            }), l.jsxs("div", {
              children: [l.jsx("span", {
                className: "text-muted-foreground",
                children: "Email:"
              }), l.jsx("p", {
                className: "font-medium",
                children: e.customer_email
              })]
            }), l.jsxs("div", {
              children: [l.jsx("span", {
                className: "text-muted-foreground",
                children: "Phone:"
              }), l.jsx("p", {
                className: "font-medium",
                children: e.customer_phone || "—"
              })]
            }), l.jsxs("div", {
              children: [l.jsx("span", {
                className: "text-muted-foreground",
                children: "Status:"
              }), l.jsx("p", {
                children: l.jsx(Qo, {
                  className: `${bx[e.status||"pending"]} border-0`,
                  children: e.status
                })
              })]
            }), l.jsxs("div", {
              className: "col-span-2",
              children: [l.jsx("span", {
                className: "text-muted-foreground",
                children: "Address:"
              }), l.jsx("p", {
                className: "font-medium",
                children: e.shipping_address || "—"
              })]
            })]
          }), l.jsxs("div", {
            children: [l.jsx("h4", {
              className: "font-semibold text-sm mb-2",
              children: "Items"
            }), l.jsx("div", {
              className: "space-y-2",
              children: (c = e.items) == null ? void 0 : c.map((f, h) => {
                var m;
                return l.jsxs("div", {
                  className: "flex justify-between text-sm border-b border-border pb-2",
                  children: [l.jsxs("div", {
                    children: [l.jsx("p", {
                      className: "font-medium",
                      children: f.product_name
                    }), l.jsxs("p", {
                      className: "text-muted-foreground",
                      children: ["Qty: ", f.quantity, " × $", (m = f.price) == null ? void 0 : m.toFixed(2)]
                    })]
                  }), l.jsxs("p", {
                    className: "font-semibold",
                    children: ["$", (f.price * f.quantity).toFixed(2)]
                  })]
                }, h)
              })
            }), l.jsxs("div", {
              className: "flex justify-between font-bold mt-3 pt-2 border-t border-border",
              children: [l.jsx("span", {
                children: "Total"
              }), l.jsxs("span", {
                children: ["$", (u = e.total) == null ? void 0 : u.toFixed(2)]
              })]
            })]
          })]
        })]
      })
    })]
  })
}
const If = "devilsdt2@gmail.com";

function b5() {
  const [e, t] = x.useState(""), {
    isSuperAdmin: n
  } = np(), s = Tn(), {
    data: i
  } = nt({
    queryKey: ["adminUsers"],
    queryFn: () => ve.entities.User.list(),
    initialData: []
  }), c = i.filter(m => m.role === "admin" || m.email === If), u = hr({
    mutationFn: async m => {
      const g = i.find(v => v.email === m);
      g ? await ve.entities.User.update(g.id, {
        role: "admin"
      }) : await ve.users.inviteUser(m, "admin")
    },
    onSuccess: () => {
      s.invalidateQueries({
        queryKey: ["adminUsers"]
      }), t(""), ut.success("Admin added")
    }
  }), f = hr({
    mutationFn: async m => {
      await ve.entities.User.update(m, {
        role: "user"
      })
    },
    onSuccess: () => {
      s.invalidateQueries({
        queryKey: ["adminUsers"]
      }), ut.success("Admin removed")
    }
  }), h = () => {
    e.trim() && u.mutate(e.trim())
  };
  return l.jsxs("div", {
    children: [l.jsx("h2", {
      className: "font-inter font-bold text-xl mb-6",
      children: "Admin Management"
    }), l.jsxs("div", {
      className: "bg-card rounded-xl border border-border p-5 mb-6",
      children: [l.jsx(Re, {
        className: "text-sm font-semibold mb-2 block",
        children: "Add New Admin"
      }), l.jsxs("div", {
        className: "flex gap-3",
        children: [l.jsx(Ye, {
          placeholder: "Enter email address",
          type: "email",
          value: e,
          onChange: m => t(m.target.value),
          className: "flex-1"
        }), l.jsxs(Ue, {
          onClick: h,
          disabled: u.isPending,
          children: [l.jsx(Bc, {
            className: "w-4 h-4 mr-2"
          }), " Add Admin"]
        })]
      })]
    }), l.jsx("div", {
      className: "bg-card rounded-xl border border-border overflow-hidden",
      children: l.jsxs(Oa, {
        children: [l.jsx(Aa, {
          children: l.jsxs(rn, {
            children: [l.jsx(tt, {
              children: "Name"
            }), l.jsx(tt, {
              children: "Email"
            }), l.jsx(tt, {
              children: "Role"
            }), l.jsx(tt, {
              children: "Actions"
            })]
          })
        }), l.jsxs(Ma, {
          children: [c.map(m => l.jsxs(rn, {
            children: [l.jsx(Qe, {
              className: "font-medium",
              children: m.full_name || "—"
            }), l.jsx(Qe, {
              children: m.email
            }), l.jsx(Qe, {
              children: m.email === If ? l.jsxs(Qo, {
                className: "bg-amber-100 text-amber-700 border-0",
                children: [l.jsx(bc, {
                  className: "w-3 h-3 mr-1"
                }), " Super Admin"]
              }) : l.jsx(Qo, {
                variant: "secondary",
                children: "Admin"
              })
            }), l.jsx(Qe, {
              children: m.email !== If && n && l.jsx(Ue, {
                variant: "ghost",
                size: "icon",
                className: "text-destructive",
                onClick: () => f.mutate(m.id),
                children: l.jsx(Eo, {
                  className: "w-4 h-4"
                })
              })
            })]
          }, m.id)), c.length === 0 && l.jsx(rn, {
            children: l.jsx(Qe, {
              colSpan: 4,
              className: "text-center py-8 text-muted-foreground",
              children: "No admins"
            })
          })]
        })]
      })
    })]
  })
}

function S5() {
  const e = Tn(),
    {
      data: t
    } = nt({
      queryKey: ["siteSettingsList"],
      queryFn: () => ve.entities.SiteSettings.list(),
      initialData: []
    }),
    n = t[0],
    [s, i] = x.useState({
      site_name: "ElevatorParts Pro",
      logo_url: "",
      hero_title: "Premium Elevator Components & Spare Parts",
      hero_subtitle: "Your trusted partner for high-quality elevator parts.",
      hero_image_url: "",
      contact_email: "info@elevatorparts.com",
      contact_phone: "+1 (555) 123-4567",
      address: "123 Industrial Ave, Manufacturing District"
    });
  x.useEffect(() => {
    n && i({
      site_name: n.site_name || s.site_name,
      logo_url: n.logo_url || "",
      hero_title: n.hero_title || s.hero_title,
      hero_subtitle: n.hero_subtitle || s.hero_subtitle,
      hero_image_url: n.hero_image_url || "",
      contact_email: n.contact_email || s.contact_email,
      contact_phone: n.contact_phone || s.contact_phone,
      address: n.address || s.address
    })
  }, [n]);
  const c = hr({
      mutationFn: async f => {
        n ? await ve.entities.SiteSettings.update(n.id, f) : await ve.entities.SiteSettings.create(f)
      },
      onSuccess: () => {
        e.invalidateQueries({
          queryKey: ["siteSettings"]
        }), e.invalidateQueries({
          queryKey: ["siteSettingsList"]
        }), ut.success("Settings saved")
      }
    }),
    u = async f => {
      const h = f.target.files[0];
      if (!h) return;
      const {
        file_url: m
      } = await ve.integrations.Core.UploadFile({
        file: h
      });
      i(g => ({
        ...g,
        logo_url: m
      }))
    };
  return l.jsxs("div", {
    children: [l.jsx("h2", {
      className: "font-inter font-bold text-xl mb-6",
      children: "Site Settings"
    }), l.jsxs("div", {
      className: "bg-card rounded-xl border border-border p-6 space-y-6 max-w-2xl",
      children: [l.jsxs("div", {
        className: "grid md:grid-cols-2 gap-4",
        children: [l.jsxs("div", {
          children: [l.jsx(Re, {
            children: "Site Name"
          }), l.jsx(Ye, {
            value: s.site_name,
            onChange: f => i({
              ...s,
              site_name: f.target.value
            })
          })]
        }), l.jsxs("div", {
          children: [l.jsx(Re, {
            children: "Logo"
          }), l.jsxs("div", {
            className: "flex items-center gap-3 mt-1",
            children: [s.logo_url && l.jsx("img", {
              src: s.logo_url,
              alt: "Logo",
              className: "h-10"
            }), l.jsxs("label", {
              className: "cursor-pointer text-sm text-primary flex items-center gap-1",
              children: [l.jsx(Mh, {
                className: "w-4 h-4"
              }), " Upload", l.jsx("input", {
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: u
              })]
            })]
          })]
        })]
      }), l.jsxs("div", {
        children: [l.jsx(Re, {
          children: "Hero Title"
        }), l.jsx(Ye, {
          value: s.hero_title,
          onChange: f => i({
            ...s,
            hero_title: f.target.value
          })
        })]
      }), l.jsxs("div", {
        children: [l.jsx(Re, {
          children: "Hero Subtitle"
        }), l.jsx(Ye, {
          value: s.hero_subtitle,
          onChange: f => i({
            ...s,
            hero_subtitle: f.target.value
          })
        })]
      }), l.jsxs("div", {
        className: "grid md:grid-cols-2 gap-4",
        children: [l.jsxs("div", {
          children: [l.jsx(Re, {
            children: "Contact Email"
          }), l.jsx(Ye, {
            value: s.contact_email,
            onChange: f => i({
              ...s,
              contact_email: f.target.value
            })
          })]
        }), l.jsxs("div", {
          children: [l.jsx(Re, {
            children: "Contact Phone"
          }), l.jsx(Ye, {
            value: s.contact_phone,
            onChange: f => i({
              ...s,
              contact_phone: f.target.value
            })
          })]
        })]
      }), l.jsxs("div", {
        children: [l.jsx(Re, {
          children: "Address"
        }), l.jsx(Ye, {
          value: s.address,
          onChange: f => i({
            ...s,
            address: f.target.value
          })
        })]
      }), l.jsx(Ue, {
        onClick: () => c.mutate(s),
        disabled: c.isPending,
        className: "w-full",
        children: c.isPending ? "Saving..." : "Save Settings"
      })]
    })]
  })
}
const _5 = [{
    label: "Inter (Modern)",
    value: "Inter"
  }, {
    label: "Cairo (Arabic)",
    value: "Cairo"
  }, {
    label: "Roboto (Clean)",
    value: "Roboto"
  }, {
    label: "Playfair Display (Elegant)",
    value: "Playfair Display"
  }, {
    label: "Poppins (Friendly)",
    value: "Poppins"
  }, {
    label: "Montserrat (Bold)",
    value: "Montserrat"
  }],
  N5 = [{
    label: "Square",
    value: "0rem"
  }, {
    label: "Slight",
    value: "0.25rem"
  }, {
    label: "Normal",
    value: "0.375rem"
  }, {
    label: "Rounded",
    value: "0.75rem"
  }, {
    label: "Full",
    value: "1.5rem"
  }],
  C5 = [{
    label: "Emerald",
    primary: "#16a34a",
    secondary: "#1d4ed8",
    accent: "#f97316"
  }, {
    label: "Sapphire",
    primary: "#2563eb",
    secondary: "#7c3aed",
    accent: "#f59e0b"
  }, {
    label: "Ruby",
    primary: "#dc2626",
    secondary: "#1e293b",
    accent: "#f97316"
  }, {
    label: "Amethyst",
    primary: "#7c3aed",
    secondary: "#0f766e",
    accent: "#f59e0b"
  }, {
    label: "Midnight",
    primary: "#1e293b",
    secondary: "#0f172a",
    accent: "#6366f1"
  }, {
    label: "Ocean",
    primary: "#0891b2",
    secondary: "#0284c7",
    accent: "#f59e0b"
  }],
  k5 = [{
    id: "colors",
    label: "Colors & Theme",
    icon: lC
  }, {
    id: "typography",
    label: "Typography",
    icon: IC
  }, {
    id: "hero",
    label: "Hero Section",
    icon: Df
  }, {
    id: "layout",
    label: "Layout & Shape",
    icon: Wx
  }];

function j5(e) {
  const t = document.documentElement;
  if (e.primary_color && t.style.setProperty("--theme-primary", e.primary_color), e.accent_color && t.style.setProperty("--theme-accent", e.accent_color), e.secondary_color && t.style.setProperty("--theme-secondary", e.secondary_color), e.border_radius && t.style.setProperty("--radius", e.border_radius), e.font_family) {
    const n = e.font_family === "Cairo" ? "'Cairo', sans-serif" : `'${e.font_family}', sans-serif`;
    t.style.setProperty("--theme-font", n), document.body.style.fontFamily = "var(--theme-font)"
  }
}

function E5() {
  const e = Tn(),
    [t, n] = x.useState("colors"),
    [s, i] = x.useState("desktop"),
    {
      data: c = []
    } = nt({
      queryKey: ["siteSettings"],
      queryFn: () => ve.entities.SiteSettings.list(),
      initialData: []
    }),
    u = c[0],
    [f, h] = x.useState({
      primary_color: "#16a34a",
      secondary_color: "#1d4ed8",
      accent_color: "#f97316",
      font_family: "Inter",
      border_radius: "0.375rem"
    }),
    [m, g] = x.useState({}),
    [v, S] = x.useState({
      site_name: "ElevatorParts Pro",
      logo_url: "",
      hero_image_url: "",
      contact_email: "",
      contact_phone: ""
    });
  x.useEffect(() => {
    u && (u.theme && h({
      ...f,
      ...u.theme
    }), u.hero_translations && g(u.hero_translations), S({
      site_name: u.site_name || "ElevatorParts Pro",
      logo_url: u.logo_url || "",
      hero_image_url: u.hero_image_url || "",
      contact_email: u.contact_email || "",
      contact_phone: u.contact_phone || ""
    }))
  }, [u == null ? void 0 : u.id]), x.useEffect(() => {
    j5(f)
  }, [f]);
  const _ = hr({
      mutationFn: async () => {
        const w = {
          ...v,
          theme: f,
          hero_translations: m
        };
        u ? await ve.entities.SiteSettings.update(u.id, w) : await ve.entities.SiteSettings.create(w)
      },
      onSuccess: () => {
        e.invalidateQueries({
          queryKey: ["siteSettings"]
        }), ut.success("✅ Changes saved & applied to all users!")
      }
    }),
    C = async w => {
      const k = w.target.files[0];
      if (!k) return;
      const {
        file_url: P
      } = await ve.integrations.Core.UploadFile({
        file: k
      });
      S(E => ({
        ...E,
        logo_url: P
      })), ut.success("Logo uploaded")
    }, b = async w => {
      const k = w.target.files[0];
      if (!k) return;
      const {
        file_url: P
      } = await ve.integrations.Core.UploadFile({
        file: k
      });
      S(E => ({
        ...E,
        hero_image_url: P
      })), ut.success("Hero image uploaded")
    };
  return l.jsxs("div", {
    className: "flex h-[calc(100vh-120px)] min-h-0 gap-0 overflow-hidden rounded-xl border border-border shadow-lg",
    children: [l.jsxs("div", {
      className: "w-72 flex-shrink-0 bg-slate-900 text-white flex flex-col overflow-hidden",
      children: [l.jsxs("div", {
        className: "p-4 border-b border-slate-700 bg-gradient-to-r from-indigo-900 to-slate-900",
        children: [l.jsxs("h2", {
          className: "font-bold text-base flex items-center gap-2",
          children: [l.jsx(Wx, {
            className: "w-4 h-4 text-indigo-400"
          }), "Visual Editor"]
        }), l.jsx("p", {
          className: "text-xs text-slate-400 mt-0.5",
          children: "Changes apply live to all users"
        })]
      }), l.jsx("div", {
        className: "flex border-b border-slate-700 overflow-x-auto",
        children: k5.map(w => l.jsxs("button", {
          onClick: () => n(w.id),
          className: `flex flex-col items-center gap-1 px-3 py-2.5 text-[10px] font-semibold flex-1 transition-colors ${t===w.id?"bg-indigo-600 text-white":"text-slate-400 hover:text-white hover:bg-slate-800"}`,
          children: [l.jsx(w.icon, {
            className: "w-3.5 h-3.5"
          }), w.label.split(" ")[0]]
        }, w.id))
      }), l.jsxs("div", {
        className: "flex-1 overflow-y-auto p-4 space-y-5",
        children: [t === "colors" && l.jsxs("div", {
          className: "space-y-5",
          children: [l.jsxs("div", {
            children: [l.jsx("p", {
              className: "text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",
              children: "Quick Presets"
            }), l.jsx("div", {
              className: "grid grid-cols-3 gap-2",
              children: C5.map(w => l.jsxs("button", {
                onClick: () => h(k => ({
                  ...k,
                  primary_color: w.primary,
                  secondary_color: w.secondary,
                  accent_color: w.accent
                })),
                className: "group relative rounded-lg overflow-hidden border border-slate-600 hover:border-white transition-all",
                title: w.label,
                children: [l.jsxs("div", {
                  className: "flex h-8",
                  children: [l.jsx("div", {
                    className: "flex-1",
                    style: {
                      backgroundColor: w.primary
                    }
                  }), l.jsx("div", {
                    className: "flex-1",
                    style: {
                      backgroundColor: w.accent
                    }
                  }), l.jsx("div", {
                    className: "flex-1",
                    style: {
                      backgroundColor: w.secondary
                    }
                  })]
                }), l.jsx("p", {
                  className: "text-[9px] text-slate-300 text-center py-0.5 bg-slate-800",
                  children: w.label
                })]
              }, w.label))
            })]
          }), l.jsxs("div", {
            className: "space-y-3",
            children: [l.jsx("p", {
              className: "text-xs font-bold text-slate-300 uppercase tracking-wider",
              children: "Custom Colors"
            }), [{
              key: "primary_color",
              label: "Primary (Main)",
              emoji: "🟢"
            }, {
              key: "secondary_color",
              label: "Secondary",
              emoji: "🔵"
            }, {
              key: "accent_color",
              label: "Accent / CTA",
              emoji: "🟠"
            }].map(({
              key: w,
              label: k,
              emoji: P
            }) => l.jsxs("div", {
              className: "flex items-center gap-3",
              children: [l.jsx("div", {
                className: "relative",
                children: l.jsx("div", {
                  className: "w-9 h-9 rounded-lg border-2 border-white/20 cursor-pointer overflow-hidden",
                  style: {
                    backgroundColor: f[w]
                  },
                  children: l.jsx("input", {
                    type: "color",
                    value: f[w],
                    onChange: E => h(j => ({
                      ...j,
                      [w]: E.target.value
                    })),
                    className: "absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  })
                })
              }), l.jsxs("div", {
                className: "flex-1",
                children: [l.jsxs("p", {
                  className: "text-xs text-slate-300",
                  children: [P, " ", k]
                }), l.jsx(Ye, {
                  value: f[w],
                  onChange: E => h(j => ({
                    ...j,
                    [w]: E.target.value
                  })),
                  className: "h-6 text-[10px] bg-slate-800 border-slate-600 text-slate-200 mt-0.5"
                })]
              })]
            }, w))]
          })]
        }), t === "typography" && l.jsx("div", {
          className: "space-y-4",
          children: l.jsxs("div", {
            children: [l.jsx("p", {
              className: "text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",
              children: "Font Family"
            }), l.jsx("div", {
              className: "space-y-1.5",
              children: _5.map(w => l.jsx("button", {
                onClick: () => h(k => ({
                  ...k,
                  font_family: w.value
                })),
                className: `w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${f.font_family===w.value?"bg-indigo-600 text-white":"text-slate-300 hover:bg-slate-700"}`,
                style: {
                  fontFamily: `'${w.value}', sans-serif`
                },
                children: w.label
              }, w.value))
            })]
          })
        }), t === "hero" && l.jsxs("div", {
          className: "space-y-4",
          children: [l.jsxs("div", {
            children: [l.jsx(Re, {
              className: "text-xs text-slate-300",
              children: "Site Name"
            }), l.jsx(Ye, {
              value: v.site_name,
              onChange: w => S(k => ({
                ...k,
                site_name: w.target.value
              })),
              className: "mt-1 bg-slate-800 border-slate-600 text-white text-sm"
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              className: "text-xs text-slate-300",
              children: "Logo"
            }), l.jsxs("div", {
              className: "mt-1 flex items-center gap-2",
              children: [v.logo_url && l.jsx("img", {
                src: v.logo_url,
                alt: "logo",
                className: "h-8 rounded bg-white p-0.5"
              }), l.jsxs("label", {
                className: "cursor-pointer text-xs text-indigo-300 hover:text-indigo-200 flex items-center gap-1",
                children: [l.jsx(Df, {
                  className: "w-3 h-3"
                }), " Upload Logo", l.jsx("input", {
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: C
                })]
              })]
            })]
          }), l.jsxs("div", {
            children: [l.jsx(Re, {
              className: "text-xs text-slate-300",
              children: "Hero Background Image"
            }), l.jsxs("div", {
              className: "mt-1",
              children: [v.hero_image_url && l.jsx("img", {
                src: v.hero_image_url,
                alt: "hero",
                className: "w-full h-20 object-cover rounded-lg mb-2"
              }), l.jsxs("label", {
                className: "cursor-pointer text-xs text-indigo-300 hover:text-indigo-200 flex items-center gap-1",
                children: [l.jsx(Df, {
                  className: "w-3 h-3"
                }), " Upload Hero Image", l.jsx("input", {
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: b
                })]
              })]
            })]
          }), l.jsxs("div", {
            className: "border border-slate-700 rounded-lg p-3 bg-slate-800/50",
            children: [l.jsx("p", {
              className: "text-xs font-bold text-indigo-300 mb-2",
              children: "🌍 Hero Text Translations"
            }), l.jsx("div", {
              className: "space-y-2",
              children: [{
                code: "en",
                flag: "🇬🇧",
                label: "English"
              }, {
                code: "fr",
                flag: "🇫🇷",
                label: "Français"
              }, {
                code: "es",
                flag: "🇪🇸",
                label: "Español"
              }, {
                code: "ar",
                flag: "🇸🇦",
                label: "العربية",
                rtl: !0
              }, {
                code: "de",
                flag: "🇩🇪",
                label: "Deutsch"
              }, {
                code: "it",
                flag: "🇮🇹",
                label: "Italiano"
              }].map(w => {
                var k, P;
                return l.jsxs("div", {
                  className: "border border-slate-600 rounded-lg p-2.5 bg-slate-800",
                  children: [l.jsxs("p", {
                    className: "text-[10px] font-bold text-slate-300 mb-1.5",
                    children: [w.flag, " ", w.label]
                  }), l.jsx(Ye, {
                    placeholder: "Hero title...",
                    value: ((k = m[w.code]) == null ? void 0 : k.title) || "",
                    onChange: E => g(j => ({
                      ...j,
                      [w.code]: {
                        ...j[w.code],
                        title: E.target.value
                      }
                    })),
                    className: "h-7 text-xs bg-slate-700 border-slate-500 text-white mb-1",
                    dir: w.rtl ? "rtl" : "ltr"
                  }), l.jsx(Ye, {
                    placeholder: "Hero subtitle...",
                    value: ((P = m[w.code]) == null ? void 0 : P.subtitle) || "",
                    onChange: E => g(j => ({
                      ...j,
                      [w.code]: {
                        ...j[w.code],
                        subtitle: E.target.value
                      }
                    })),
                    className: "h-7 text-xs bg-slate-700 border-slate-500 text-white",
                    dir: w.rtl ? "rtl" : "ltr"
                  })]
                }, w.code)
              })
            })]
          })]
        }), t === "layout" && l.jsx("div", {
          className: "space-y-4",
          children: l.jsxs("div", {
            children: [l.jsx("p", {
              className: "text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",
              children: "Border Radius"
            }), l.jsx("div", {
              className: "grid grid-cols-5 gap-1.5",
              children: N5.map(w => l.jsxs("button", {
                onClick: () => h(k => ({
                  ...k,
                  border_radius: w.value
                })),
                className: `flex flex-col items-center gap-1 py-2 rounded-lg text-[9px] transition-colors ${f.border_radius===w.value?"bg-indigo-600 text-white":"text-slate-400 hover:bg-slate-700"}`,
                children: [l.jsx("div", {
                  className: "w-6 h-6 border-2 border-current",
                  style: {
                    borderRadius: w.value === "1.5rem" ? "9999px" : w.value
                  }
                }), w.label]
              }, w.value))
            })]
          })
        })]
      }), l.jsxs("div", {
        className: "p-4 border-t border-slate-700",
        children: [l.jsx(Ue, {
          onClick: () => _.mutate(),
          disabled: _.isPending,
          className: "w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold",
          children: _.isPending ? l.jsxs(l.Fragment, {
            children: [l.jsx(pC, {
              className: "w-4 h-4 mr-2 animate-spin"
            }), " Saving..."]
          }) : l.jsxs(l.Fragment, {
            children: [l.jsx(gC, {
              className: "w-4 h-4 mr-2"
            }), " Save & Publish"]
          })
        }), l.jsx("p", {
          className: "text-[10px] text-slate-500 text-center mt-1.5",
          children: "Changes apply to ALL users instantly"
        })]
      })]
    }), l.jsxs("div", {
      className: "flex-1 min-w-0 flex flex-col bg-slate-100",
      children: [l.jsxs("div", {
        className: "bg-white border-b border-border px-4 py-2 flex items-center gap-3",
        children: [l.jsx("span", {
          className: "text-xs font-semibold text-slate-500",
          children: "LIVE PREVIEW"
        }), l.jsx("div", {
          className: "flex gap-1 ml-auto",
          children: [{
            mode: "desktop",
            icon: sC,
            label: "Desktop"
          }, {
            mode: "tablet",
            icon: EC,
            label: "Tablet"
          }, {
            mode: "mobile",
            icon: eC,
            label: "Mobile"
          }].map(({
            mode: w,
            icon: k,
            label: P
          }) => l.jsx("button", {
            onClick: () => i(w),
            className: `p-1.5 rounded text-xs transition-colors flex items-center gap-1 ${s===w?"bg-indigo-100 text-indigo-700":"text-slate-400 hover:text-slate-700"}`,
            title: P,
            children: l.jsx(k, {
              className: "w-3.5 h-3.5"
            })
          }, w))
        }), l.jsxs("a", {
          href: "/",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-xs text-indigo-600 hover:underline flex items-center gap-1",
          children: [l.jsx(DN, {
            className: "w-3 h-3"
          }), " Open Site"]
        })]
      }), l.jsx("div", {
        className: "flex-1 overflow-auto flex items-start justify-center p-4",
        children: l.jsx("div", {
          className: "bg-white shadow-2xl rounded-lg overflow-hidden transition-all duration-300",
          style: {
            width: s === "desktop" ? "100%" : s === "tablet" ? "768px" : "390px",
            height: "100%",
            minHeight: 500
          },
          children: l.jsx("iframe", {
            src: "/",
            className: "w-full h-full border-0",
            style: {
              minHeight: 500
            },
            title: "Site Preview"
          })
        })
      })]
    })]
  })
}
const P5 = () => {
  const {
    isLoadingAuth: e,
    isLoadingPublicSettings: t,
    authError: n,
    navigateToLogin: s
  } = Qc();
  if (t || e) return l.jsx("div", {
    className: "fixed inset-0 flex items-center justify-center",
    children: l.jsx("div", {
      className: "w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"
    })
  });
  if (n) {
    if (n.type === "user_not_registered") return l.jsx(LR, {});
    if (n.type === "auth_required") return s(), null
  }
  return l.jsx(FR, {
    children: l.jsxs(pj, {
      children: [l.jsxs(xt, {
        element: l.jsx(WR, {}),
        children: [l.jsx(xt, {
          path: "/",
          element: l.jsx(rT, {})
        }), l.jsx(xt, {
          path: "/products",
          element: l.jsx(cO, {})
        }), l.jsx(xt, {
          path: "/product/:id",
          element: l.jsx(gO, {})
        }), l.jsx(xt, {
          path: "/categories",
          element: l.jsx(yO, {})
        }), l.jsx(xt, {
          path: "/cart",
          element: l.jsx(vO, {})
        }), l.jsx(xt, {
          path: "/checkout",
          element: l.jsx(xO, {})
        }), l.jsx(xt, {
          path: "/contact",
          element: l.jsx(wO, {})
        }), l.jsx(xt, {
          path: "/wishlist",
          element: l.jsx(bO, {})
        })]
      }), l.jsxs(xt, {
        path: "/admin",
        element: l.jsx(_O, {}),
        children: [l.jsx(xt, {
          index: !0,
          element: l.jsx(kO, {})
        }), l.jsx(xt, {
          path: "products",
          element: l.jsx(fM, {})
        }), l.jsx(xt, {
          path: "categories",
          element: l.jsx(hM, {})
        }), l.jsx(xt, {
          path: "orders",
          element: l.jsx(w5, {})
        }), l.jsx(xt, {
          path: "editor",
          element: l.jsx(E5, {})
        }), l.jsx(xt, {
          path: "admins",
          element: l.jsx(b5, {})
        }), l.jsx(xt, {
          path: "settings",
          element: l.jsx(S5, {})
        })]
      }), l.jsx(xt, {
        path: "*",
        element: l.jsx(AR, {})
      })]
    })
  })
};

function R5() {
  return l.jsx(MR, {
    children: l.jsxs(a2, {
      client: x2,
      children: [l.jsx(bj, {
        children: l.jsx(P5, {})
      }), l.jsx(Ik, {})]
    })
  })
}
cN.createRoot(document.getElementById("root")).render(l.jsx(R5, {}));