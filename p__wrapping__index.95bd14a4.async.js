"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([[807],{

/***/ 41557:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var decimal_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(76582);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(74159);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(74848);





var NumberFormat = function NumberFormat(props) {
  var prefix = props.prefix,
    suffix = props.suffix;
  var beautyNumber = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(function () {
    var value = props.value,
      _props$precision = props.precision,
      precision = _props$precision === void 0 ? 16 : _props$precision,
      kmt = props.kmt,
      _props$isBig = props.isBig,
      isBig = _props$isBig === void 0 ? false : _props$isBig,
      decimal = props.decimal,
      _props$tiny = props.tiny,
      tiny = _props$tiny === void 0 ? false : _props$tiny,
      _props$floor = props.floor,
      floor = _props$floor === void 0 ? false : _props$floor,
      _props$minDig = props.minDig,
      minDig = _props$minDig === void 0 ? 0 : _props$minDig;
    var _value = value;
    if (Number.isNaN(Number(_value))) return '--';
    if (isBig && decimal) {
      if (String(_value).indexOf('.') > -1) {
        _value = new decimal_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A(new decimal_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A(_value).times(1e8)).div(Math.pow(10, Number(decimal) + 8));
      } else {
        _value = new decimal_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A(_value).div(Math.pow(10, Number(decimal)));
      }
    }
    try {
      if (tiny && Number(_value) < 0.0000001 && Number(_value) > 0) {
        var string = String(parseFloat(String(_value)));
        var ret = string.replace('.', '').match(/(\d+)e-(\d+)/);
        var left = '';
        var dex = '';
        if (ret && ret[1] && ret[2]) {
          left = ret[1].substring(0, precision);
          dex = String(Number(ret[2]) - 1);
        }
        return {
          type: 'tiny',
          left: left,
          dex: dex
        };
      }
    } catch (err) {
      return '--';
    }
    if (floor) {
      _value = Math.floor(Number(_value) * Math.pow(10, precision)) / Math.pow(10, precision);
    }
    return Number(_value).toLocaleString(undefined, {
      minimumFractionDigits: minDig,
      maximumFractionDigits: precision
    });
  }, [props]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
    children: [prefix, typeof beautyNumber === 'string' ? beautyNumber : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
      children: ["0.0", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        style: {
          fontSize: '0.8em',
          top: "0.2em",
          position: "relative"
        },
        children: beautyNumber.dex
      }), beautyNumber.left]
    }), suffix]
  });
};
/* harmony default export */ __webpack_exports__.A = (NumberFormat);

/***/ }),

/***/ 15434:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: function() { return /* binding */ ResponPopup; }
});

// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectSpread2.js
var objectSpread2 = __webpack_require__(1974);
var objectSpread2_default = /*#__PURE__*/__webpack_require__.n(objectSpread2);
// EXTERNAL MODULE: ./node_modules/antd/es/grid/index.js
var grid = __webpack_require__(40372);
// EXTERNAL MODULE: ./node_modules/antd/es/modal/index.js + 29 modules
var modal = __webpack_require__(54615);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(74159);
;// ./src/components/ResponPopup/index.less
// extracted by mini-css-extract-plugin

// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
;// ./src/components/ResponPopup/index.tsx





var useBreakpoint = grid/* default */.Ay.useBreakpoint;
var Popup = function Popup(_ref) {
  var show = _ref.show,
    modalWidth = _ref.modalWidth,
    onClose = _ref.onClose,
    children = _ref.children,
    _ref$closable = _ref.closable,
    closable = _ref$closable === void 0 ? false : _ref$closable,
    _ref$maskClosable = _ref.maskClosable,
    maskClosable = _ref$maskClosable === void 0 ? true : _ref$maskClosable,
    _ref$title = _ref.title,
    title = _ref$title === void 0 ? null : _ref$title,
    _ref$style = _ref.style,
    style = _ref$style === void 0 ? {} : _ref$style,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? "" : _ref$className,
    _ref$bodyStyle = _ref.bodyStyle,
    bodyStyle = _ref$bodyStyle === void 0 ? {} : _ref$bodyStyle;
  // const { md } = useBreakpoint()
  // return (<>
  //     {true ?
  //         <Modal
  //             open={show}
  //             onCancel={onClose}
  //             width={modalWidth || 420}
  //             title={title}
  //             footer={null}
  //             closable={closable}
  //             maskClosable={maskClosable}
  //             style={{padding:0,...style}}
  //             className={'hayPopup'+' '+className}

  //             getContainer={false}
  //         >
  //             {children}
  //         </Modal> :
  //         <Drawer title={title} open={show} placement="bottom" onClose={onClose} closable={closable}  maskClosable={maskClosable} style={{ height: 'auto',...style }} bodyStyle={{ height: 'auto',maxHeight:'90vh',padding:10,...bodyStyle }} contentWrapperStyle={{ height: 'auto' }}>
  //             {children}
  //         </Drawer>
  //     }

  // </>)
  return /*#__PURE__*/(0,jsx_runtime.jsx)(modal/* default */.A, {
    open: show,
    onCancel: onClose,
    width: modalWidth || 420,
    title: title,
    footer: null,
    closable: closable,
    maskClosable: maskClosable,
    style: objectSpread2_default()({
      padding: 0
    }, style),
    className: "hayPopup" + " " + className,
    getContainer: false,
    children: children
  });
};
/* harmony default export */ var ResponPopup = (Popup);

/***/ }),

/***/ 94816:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ pages_wrapping; }
});

// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectSpread2.js
var objectSpread2 = __webpack_require__(1974);
var objectSpread2_default = /*#__PURE__*/__webpack_require__.n(objectSpread2);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/toConsumableArray.js
var toConsumableArray = __webpack_require__(45647);
var toConsumableArray_default = /*#__PURE__*/__webpack_require__.n(toConsumableArray);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/slicedToArray.js
var slicedToArray = __webpack_require__(11604);
var slicedToArray_default = /*#__PURE__*/__webpack_require__.n(slicedToArray);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/regeneratorRuntime.js
var regeneratorRuntime = __webpack_require__(55420);
var regeneratorRuntime_default = /*#__PURE__*/__webpack_require__.n(regeneratorRuntime);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(98312);
var asyncToGenerator_default = /*#__PURE__*/__webpack_require__.n(asyncToGenerator);
// EXTERNAL MODULE: ./node_modules/antd/es/grid/index.js
var grid = __webpack_require__(40372);
// EXTERNAL MODULE: ./node_modules/antd/es/theme/index.js + 6 modules
var theme = __webpack_require__(59522);
// EXTERNAL MODULE: ./node_modules/antd/es/message/index.js + 12 modules
var message = __webpack_require__(49110);
// EXTERNAL MODULE: ./node_modules/antd/es/alert/index.js + 4 modules
var es_alert = __webpack_require__(98695);
// EXTERNAL MODULE: ./node_modules/antd/es/segmented/index.js + 3 modules
var segmented = __webpack_require__(41654);
// EXTERNAL MODULE: ./node_modules/antd/es/card/index.js + 4 modules
var card = __webpack_require__(56952);
// EXTERNAL MODULE: ./node_modules/antd/es/spin/index.js + 6 modules
var spin = __webpack_require__(52188);
// EXTERNAL MODULE: ./node_modules/antd/es/space/index.js + 6 modules
var space = __webpack_require__(52771);
// EXTERNAL MODULE: ./node_modules/antd/es/dropdown/index.js + 24 modules
var dropdown = __webpack_require__(3253);
// EXTERNAL MODULE: ./node_modules/antd/es/input-number/index.js + 18 modules
var input_number = __webpack_require__(49625);
// EXTERNAL MODULE: ./node_modules/antd/es/tooltip/index.js + 8 modules
var tooltip = __webpack_require__(3618);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/DownOutlined.js + 1 modules
var DownOutlined = __webpack_require__(75389);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/EditOutlined.js + 1 modules
var EditOutlined = __webpack_require__(67424);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/QuestionCircleOutlined.js + 1 modules
var QuestionCircleOutlined = __webpack_require__(96805);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(74159);
;// ./src/pages/wrapping/index.less
// extracted by mini-css-extract-plugin

// EXTERNAL MODULE: ./src/.umi-production/exports.ts + 33 modules
var _umi_production_exports = __webpack_require__(46297);
// EXTERNAL MODULE: ./node_modules/decimal.js/decimal.mjs
var decimal = __webpack_require__(76582);
;// ./src/assets/history.svg
/* unused harmony import specifier */ var React;
var __defProp = Object.defineProperty;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};

const SvgHistory = (props) => /* @__PURE__ */ React.createElement("svg", __spreadValues({ xmlns: "http://www.w3.org/2000/svg", fill: "none", width: 23.997, height: 24 }, props), /* @__PURE__ */ React.createElement("path", { d: "M18.998 8.75a3.751 3.751 0 0 1 0-7.5 3.751 3.751 0 0 1 0 7.5Zm0-6c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25-1.01-2.25-2.25-2.25ZM11.999 13.75h-5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75ZM15.998 17.75H7c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h9c.41 0 .75.34.75.75s-.34.75-.75.75Z", fill: "#C1C0C0" }), /* @__PURE__ */ React.createElement("path", { d: "M14.998 22.75H9c-5.43 0-7.75-2.32-7.75-7.75V9c0-5.43 2.32-7.75 7.75-7.75h5c.41 0 .75.34.75.75s-.34.75-.75.75h-5c-4.61 0-6.25 1.64-6.25 6.25v6c0 4.61 1.64 6.25 6.25 6.25h6c4.609 0 6.249-1.64 6.249-6.25v-5c0-.41.34-.75.75-.75s.75.34.75.75v5c0 5.43-2.32 7.75-7.75 7.75Z", fill: "#C1C0C0" }));

/* harmony default export */ var assets_history = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHdpZHRoPSIyMy45OTciIGhlaWdodD0iMjQiPjxwYXRoIGQ9Ik0xOC45OTggOC43NWEzLjc1MSAzLjc1MSAwIDAgMSAwLTcuNSAzLjc1MSAzLjc1MSAwIDAgMSAwIDcuNVptMC02Yy0xLjI0IDAtMi4yNSAxLjAxLTIuMjUgMi4yNXMxLjAxIDIuMjUgMi4yNSAyLjI1IDIuMjUtMS4wMSAyLjI1LTIuMjUtMS4wMS0yLjI1LTIuMjUtMi4yNVpNMTEuOTk5IDEzLjc1aC01Yy0uNDEgMC0uNzUtLjM0LS43NS0uNzVzLjM0LS43NS43NS0uNzVoNWMuNDEgMCAuNzUuMzQuNzUuNzVzLS4zNC43NS0uNzUuNzVaTTE1Ljk5OCAxNy43NUg3Yy0uNDEgMC0uNzUtLjM0LS43NS0uNzVzLjM0LS43NS43NS0uNzVoOWMuNDEgMCAuNzUuMzQuNzUuNzVzLS4zNC43NS0uNzUuNzVaIiBmaWxsPSIjQzFDMEMwIi8+PHBhdGggZD0iTTE0Ljk5OCAyMi43NUg5Yy01LjQzIDAtNy43NS0yLjMyLTcuNzUtNy43NVY5YzAtNS40MyAyLjMyLTcuNzUgNy43NS03Ljc1aDVjLjQxIDAgLjc1LjM0Ljc1Ljc1cy0uMzQuNzUtLjc1Ljc1aC01Yy00LjYxIDAtNi4yNSAxLjY0LTYuMjUgNi4yNXY2YzAgNC42MSAxLjY0IDYuMjUgNi4yNSA2LjI1aDZjNC42MDkgMCA2LjI0OS0xLjY0IDYuMjQ5LTYuMjV2LTVjMC0uNDEuMzQtLjc1Ljc1LS43NXMuNzUuMzQuNzUuNzV2NWMwIDUuNDMtMi4zMiA3Ljc1LTcuNzUgNy43NVoiIGZpbGw9IiNDMUMwQzAiLz48L3N2Zz4=");

// EXTERNAL MODULE: ./src/utils/utils.ts + 1 modules
var utils = __webpack_require__(79502);
// EXTERNAL MODULE: ./src/components/ResponPopup/index.tsx + 1 modules
var ResponPopup = __webpack_require__(15434);
// EXTERNAL MODULE: ./node_modules/antd/es/tabs/index.js + 26 modules
var tabs = __webpack_require__(92528);
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
;// ./src/components/TokenIcon/index.tsx


var TokenIcon = function TokenIcon(_ref) {
  var _ref$size = _ref.size,
    size = _ref$size === void 0 ? 25 : _ref$size,
    src = _ref.src,
    _ref$symbol = _ref.symbol,
    symbol = _ref$symbol === void 0 ? "" : _ref$symbol;
  return /*#__PURE__*/(0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
    children: src ? /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
      src: src,
      alt: symbol,
      style: {
        height: size,
        width: size,
        borderRadius: "50%"
      },
      className: "icon"
    }) : /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: "icon",
      style: {
        width: size,
        height: size,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#000"
      },
      children: symbol && symbol[0].toUpperCase()
    })
  });
};
/* harmony default export */ var components_TokenIcon = (TokenIcon);
// EXTERNAL MODULE: ./src/servies/api.ts
var api = __webpack_require__(28651);
// EXTERNAL MODULE: ./src/assets/btc.png
var btc = __webpack_require__(39039);
// EXTERNAL MODULE: ./src/assets/mvc.png
var mvc = __webpack_require__(49118);
;// ./src/assets/arrowRight.png
var arrowRight_namespaceObject = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAQ1SURBVGiBzZrNThtnFIaf8w2Q2NB4CssokitV3ca5gpArCKy7gGwsbyCT5gICF5DGlEVRVCmwyDrkCupcAc62qhRLUZbQMQp2MJnvdOF/Y4xnPLZ5NtaMZ8687/cz388ZIQa8XDWNNRkV8xA0g+IqpAG3cYkvgo9KEaEkoh+5PXuYz4s/6rNlFNFB4Cwbw5oqy5EeLlKwqu+d5Ox+VDOhDXi5alrVedEQnY7y0D74oDsmOZcPaySUgc3s+RbIGvEJ78UH3fnj9a2tYW8YyoCXq6atdf5mfMK7ECiKCVbze4nSddea6y7wsucr1jpHTEg8gELGWufIy9XWr7t2oIHN7PmWRd7RfptMEtda3mxka96gi65sQhvZmifwKn5dUdDtq/pFXwNerrZuLW/GqikkBl3Nv7512Hv+koFGhz1iOs1mEL4xwYPejn2pD6h1ptXmr8NtvAm76DKwmT3fUshMTlNo0vWxqE2rCXmeurZy8YmbWfqdlIwJHjWbUqsGbKXmcfPFA6RVnRfNAwP10gd5GjZSyhVS7tWD+d17wsbzGRLJSEKvRJVlL1dNQ8NAULlYJ2Tpp1zhTgrupOhr4u49YeO3GX7+pf4bs4l0EDjL0DBgRB6PEq2fiWoFqlUF2mYWlyLP3i9hDGsA0ui8/0UJ0qyFJqdlKPvaOl5cEjaeOy3hJ8fK7suAk2PtDRUJY4KfDN8uVqIGKPvKabl93FsTvYJ7DY2MNRmjKvdHiVH2tatEJ2lCxTw06OjT5LOvTMmEZgyisYy8UzGhuEY1vsGrn4kfF8dnQiFtiHn0PfsKZ2dtEws/wPxC+/+TY+XtftA6XlwSfl13oj7OvXZJGZb5BZifb5foabluqkmv4F5DYTHAyJtLTeYX6GoOExgXfCNQii65zRTEI4JvkNFrYBriAVApGpDiKDFSrkxHPIBQMqL2Q9T7pz0XEtGPMxhbxIZ/jYUV/+Wz8tef8YkH4PbsocnvJUoiFEaJ0yseIJGERKItfvf377GKF5FCPi++AbCWg7ABmjPRfuKhLfrff+q/1UoMqjuwqu8BZgAcJyhY65QIuf/ZT3gnXz4ruy+/R1M4GN9Jzu5DY0UWRzOaLLrTzCO0phIiwTYxDWpjxjfJuXzzoGWgvs+iofvC5GmXPvTZG93M1j4xwVxAGASKO6/nHnSeuzQbNSZ4RIwTvBjxxQSrvScvGcjvJUoGfTIZTcNjDM/6pZz6rgfq+/C6PXZVQ6LwLL83t9/vv4FruZuRpbk6OwNDZCkb2ZpXTH7j1zfok35ZmU6GTrOqdd5NMHfQtYU+iCiJ7qeMrzZKoAexJ7o7qe+l1ryYjZREKIgE28OUeifRP/bw1A0qF+tG5LGqLkeJIULBWg4cJyiEFd6KEeWmXjxPXb5drKjKfZQ0opnGhln7cxso1dffUhS1HzC2GFV0J/8DnkUxXDTLDKwAAAAASUVORK5CYII=";
// EXTERNAL MODULE: ./node_modules/antd/es/empty/index.js + 3 modules
var empty = __webpack_require__(68936);
// EXTERNAL MODULE: ./node_modules/antd/es/progress/index.js + 13 modules
var progress = __webpack_require__(43907);
// EXTERNAL MODULE: ./node_modules/antd/es/skeleton/index.js + 10 modules
var skeleton = __webpack_require__(8656);
// EXTERNAL MODULE: ./node_modules/antd/es/button/index.js + 10 modules
var es_button = __webpack_require__(71277);
;// ./src/pages/wrapping/components/index.less
// extracted by mini-css-extract-plugin

;// ./src/assets/empty.png
var empty_namespaceObject = "data:image/png;base64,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";
// EXTERNAL MODULE: ./src/hooks/useIntervalAsync.ts
var useIntervalAsync = __webpack_require__(26524);
;// ./src/pages/wrapping/components/HistoryPanel.tsx



















var size = 10;
/* harmony default export */ var HistoryPanel = (function (_ref) {
  var type = _ref.type;
  var _useModel = (0,_umi_production_exports.useModel)("wallet"),
    mvcAddress = _useModel.mvcAddress,
    network = _useModel.network;
  var _useModel2 = (0,_umi_production_exports.useModel)("wrapping"),
    AssetsInfo = _useModel2.AssetsInfo;
  var _useState = (0,react.useState)(0),
    _useState2 = slicedToArray_default()(_useState, 2),
    page = _useState2[0],
    setPage = _useState2[1];
  var _useState3 = (0,react.useState)([]),
    _useState4 = slicedToArray_default()(_useState3, 2),
    list = _useState4[0],
    setList = _useState4[1];
  var _useState5 = (0,react.useState)(false),
    _useState6 = slicedToArray_default()(_useState5, 2),
    isEnd = _useState6[0],
    setIsEnd = _useState6[1];
  var _useState7 = (0,react.useState)(false),
    _useState8 = slicedToArray_default()(_useState7, 2),
    loading = _useState8[0],
    setLoading = _useState8[1];
  var trimmedAddress = (mvcAddress || "").trim();
  (0,react.useEffect)(function () {
    setPage(0);
    setList([]);
    setIsEnd(false);
  }, [trimmedAddress, type, network]);
  var formatTxItems = (0,react.useCallback)(function (txList) {
    if (!AssetsInfo) return [];
    return txList.map(function (raw) {
      var item = objectSpread2_default()({}, raw);
      if (type === "btcToMvc" || type === "mrc20ToMvc") {
        item.originNetwork = "BTC";
        item.targetNetwork = "MVC";
      }
      if (type === "mvcToBtc" || type === "mvcToMrc20") {
        item.originNetwork = "MVC";
        item.targetNetwork = "BTC";
      }
      var rawTs = Number(item.timestamp);
      var timeD = (new Date().getTime() - rawTs * 1000) / 1000 / 60 / 20 * 100;
      var isManualReviewPending = item.status === "doing" && (item.stage === "pending_manual_review" || item.manualReviewStatus === "pending");
      item.progess = item.status === "success" ? 100 : isManualReviewPending ? 65 : timeD > 98 ? 98 : Math.max(5, Math.ceil(timeD));
      item.progess = item.status === "failed" ? 0 : item.progess;
      item.timestamp = (0,utils/* prettyTimestamp */.V7)(rawTs, true);
      var currentToken = AssetsInfo.assetList.find(function (token) {
        return token.originTokenId === item.originTokenId && token.targetTokenId === item.targetTokenId;
      });
      if (currentToken) {
        item.amount = String((0,utils/* formatUnitToBtc */.Iz)(Number(item.amount), item.originNetwork === "BTC" || item.originNetwork === "MVC" && item.decimals <= 8 ? item.decimals : item.decimals - currentToken.trimDecimals));
        item.symbol = item.symbol || currentToken.originSymbol || currentToken.originName;
      }
      return item;
    });
  }, [AssetsInfo, type]);
  var loadPage = (0,react.useCallback)( /*#__PURE__*/function () {
    var _ref2 = asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee(targetPage, mode) {
      var _yield$getBridgeHisto, txList, formatted;
      return regeneratorRuntime_default()().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (!(!AssetsInfo || !trimmedAddress)) {
              _context.next = 3;
              break;
            }
            if (!trimmedAddress) {
              setList([]);
              setIsEnd(true);
            }
            return _context.abrupt("return");
          case 3:
            _context.prev = 3;
            setLoading(true);
            _context.next = 7;
            return (0,api/* getBridgeHistory */.yl)(network, {
              type: type,
              cursor: targetPage * size,
              size: size,
              order: "desc",
              address: trimmedAddress
            });
          case 7:
            _yield$getBridgeHisto = _context.sent;
            txList = _yield$getBridgeHisto.txList;
            formatted = formatTxItems(txList || []);
            if (mode === "append" || targetPage === 0) {
              if (formatted.length < size) {
                setIsEnd(true);
              }
            }
            setList(function (prev) {
              if (mode === "refreshTop") {
                var freshMap = new Map(formatted.map(function (item) {
                  return [item.originTxid, item];
                }));
                var updatedPrev = prev.map(function (old) {
                  return freshMap.get(old.originTxid) || old;
                });
                var _prevIds = new Set(updatedPrev.map(function (i) {
                  return i.originTxid;
                }));
                var brandNew = formatted.filter(function (item) {
                  return !_prevIds.has(item.originTxid);
                });
                return prev.length === 0 ? formatted : [].concat(toConsumableArray_default()(brandNew), toConsumableArray_default()(updatedPrev));
              }
              var prevIds = new Set(prev.map(function (i) {
                return i.originTxid;
              }));
              var olderItems = formatted.filter(function (item) {
                return !prevIds.has(item.originTxid);
              });
              return [].concat(toConsumableArray_default()(prev), toConsumableArray_default()(olderItems));
            });
            _context.next = 17;
            break;
          case 14:
            _context.prev = 14;
            _context.t0 = _context["catch"](3);
            console.log(_context.t0);
          case 17:
            _context.prev = 17;
            setLoading(false);
            return _context.finish(17);
          case 20:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[3, 14, 17, 20]]);
    }));
    return function (_x, _x2) {
      return _ref2.apply(this, arguments);
    };
  }(), [AssetsInfo, trimmedAddress, network, type, formatTxItems]);
  var pollLatest = (0,react.useCallback)( /*#__PURE__*/asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee2() {
    return regeneratorRuntime_default()().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.next = 2;
          return loadPage(0, "refreshTop");
        case 2:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  })), [loadPage]);
  (0,useIntervalAsync/* default */.A)(pollLatest, 30 * 1000);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    style: {
      minHeight: 500,
      height: 500,
      overflowY: "scroll"
    },
    className: "historyPanel",
    children: [list.length === 0 && !loading && /*#__PURE__*/(0,jsx_runtime.jsx)(empty/* default */.A, {
      description: "No Transfers yet",
      image: empty_namespaceObject,
      imageStyle: {
        width: 60,
        height: 60,
        margin: "0 auto"
      }
    }), list.map(function (item) {
      return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "historyCard",
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "top",
          style: {
            gap: 16
          },
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "left",
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "net",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
                src: item.originNetwork === "BTC" ? btc : mvc,
                size: 24,
                symbol: item.originNetwork
              }), item.originNetwork]
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
              src: arrowRight_namespaceObject,
              className: "arrow",
              alt: ""
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "net",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
                src: item.targetNetwork === "BTC" ? btc : mvc,
                size: 24,
                symbol: item.targetNetwork
              }), item.targetNetwork]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "right",
            style: {
              color: item.status === "success" ? "#8CFF95" : item.status === "failed" ? "#ff4d4f" : item.stage === "pending_manual_review" || item.manualReviewStatus === "pending" ? "#FAAD14" : "#F7931A",
              flexGrow: 1,
              textAlign: "right"
            },
            children: [item.status === "doing" && (item.stage === "pending_manual_review" || item.manualReviewStatus === "pending") ? "Pending Manual Review" : item.status === "failed" && item.manualReviewStatus === "rejected" ? "Rejected" : item.status === "doing" ? "pending" : item.status, /*#__PURE__*/(0,jsx_runtime.jsx)(progress/* default */.A, {
              percent: item.progess,
              size: "small",
              strokeColor: item.status === "doing" && (item.stage === "pending_manual_review" || item.manualReviewStatus === "pending") ? "#FAAD14" : undefined,
              status: item.status === "failed" ? "exception" : item.status === "success" ? "success" : "active"
            })]
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: "divider"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "bottom",
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "left",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
              src: "",
              size: 24,
              symbol: item.symbol
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
              className: "info",
              children: [item.amount, " ", item.symbol, " "]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: "right",
            children: item.timestamp
          })]
        })]
      }, item.originTxid);
    }), loading && /*#__PURE__*/(0,jsx_runtime.jsx)(skeleton/* default */.A, {
      active: true
    }), list.length > 0 && isEnd && /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
      children: "no More"
    }), list.length > 0 && !isEnd && /*#__PURE__*/(0,jsx_runtime.jsx)(es_button/* default */.A, {
      type: "link",
      disabled: loading,
      onClick: function onClick() {
        var nextPage = page + 1;
        setPage(nextPage);
        loadPage(nextPage, "append");
      },
      children: "load More"
    })]
  });
});
__webpack_require__.dn(HistoryPanel);
;// ./src/pages/wrapping/components/History.tsx







var MVC2BTCItems = [{
  key: "mvcToBtc",
  label: "BTC",
  children: /*#__PURE__*/(0,jsx_runtime.jsx)(HistoryPanel, {
    type: "mvcToBtc"
  }),
  destroyInactiveTabPane: true
}, {
  key: "mvcToMrc20",
  label: "MRC-20",
  children: /*#__PURE__*/(0,jsx_runtime.jsx)(HistoryPanel, {
    type: "mvcToMrc20"
  }),
  destroyInactiveTabPane: true
}];
var BTC2MVCItems = [{
  key: "btcToMvc",
  label: "BTC",
  children: /*#__PURE__*/(0,jsx_runtime.jsx)(HistoryPanel, {
    type: "btcToMvc"
  }),
  destroyInactiveTabPane: true
}, {
  key: "mrc20ToMvc",
  label: "MRC-20",
  children: /*#__PURE__*/(0,jsx_runtime.jsx)(HistoryPanel, {
    type: "mrc20ToMvc"
  }),
  destroyInactiveTabPane: true
}];
/* harmony default export */ var History = (function (_ref) {
  var show = _ref.show,
    onClose = _ref.onClose,
    protocolType = _ref.protocolType,
    bridgeType = _ref.bridgeType;
  var _useState = (0,react.useState)("BTC TO MVC"),
    _useState2 = slicedToArray_default()(_useState, 2),
    segmentedValue = _useState2[0],
    setSegmentedValue = _useState2[1];
  var _useState3 = (0,react.useState)("btcToMvc"),
    _useState4 = slicedToArray_default()(_useState3, 2),
    activeKey = _useState4[0],
    setActiveKey = _useState4[1];
  var _useState5 = (0,react.useState)("mvcToBtc"),
    _useState6 = slicedToArray_default()(_useState5, 2),
    mvc2btcKey = _useState6[0],
    setMvc2BtcKey = _useState6[1];
  (0,react.useEffect)(function () {
    if (bridgeType === "redeem") {
      setSegmentedValue("MVC TO BTC");
      setMvc2BtcKey(protocolType === "mrc20" ? "mvcToMrc20" : "mvcToBtc");
    } else {
      setSegmentedValue("BTC TO MVC");
      setActiveKey(protocolType === "mrc20" ? "mrc20ToMvc" : "btcToMvc");
    }
  }, [protocolType, bridgeType]);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(ResponPopup/* default */.A, {
    title: "History",
    modalWidth: 520,
    show: show,
    onClose: onClose,
    closable: true,
    className: "historyWrap",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(segmented/* default */.A, {
      options: ["BTC TO MVC", "MVC TO BTC"],
      block: true,
      value: segmentedValue,
      onChange: function onChange(value) {
        setSegmentedValue(String(value));
      }
    }), segmentedValue === "BTC TO MVC" ? /*#__PURE__*/(0,jsx_runtime.jsx)(tabs/* default */.A, {
      activeKey: activeKey,
      items: BTC2MVCItems,
      onChange: setActiveKey
    }) : /*#__PURE__*/(0,jsx_runtime.jsx)(tabs/* default */.A, {
      activeKey: mvc2btcKey,
      items: MVC2BTCItems,
      onChange: setMvc2BtcKey
    })]
  });
});
__webpack_require__.dn(History);
;// ./src/components/FormButton/index.less
// extracted by mini-css-extract-plugin

;// ./src/components/FormButton/index.tsx







function checkConditions(conditions) {
  for (var i = 0; i < conditions.length; i++) {
    var condition = conditions[i].condition;
    if (condition) {
      return conditions[i];
    }
  }
  return null;
}
var FormButton = function FormButton(_ref) {
  var _ref$conditions = _ref.conditions,
    conditions = _ref$conditions === void 0 ? [] : _ref$conditions,
    children = _ref.children,
    onClick = _ref.onClick,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? "" : _ref$className,
    _ref$wrapClassName = _ref.wrapClassName,
    wrapClassName = _ref$wrapClassName === void 0 ? "" : _ref$wrapClassName,
    _ref$loading = _ref.loading,
    loading = _ref$loading === void 0 ? false : _ref$loading;
  var _theme$useToken = theme/* default */.A.useToken(),
    _theme$useToken$token = _theme$useToken.token,
    colorPrimary = _theme$useToken$token.colorPrimary,
    boxShadow = _theme$useToken$token.boxShadow,
    colorInfoBg = _theme$useToken$token.colorInfoBg,
    colorBgContainer = _theme$useToken$token.colorBgContainer,
    colorText = _theme$useToken$token.colorText,
    colorTextSecondary = _theme$useToken$token.colorTextSecondary;
  var _useState = (0,react.useState)("primary"),
    _useState2 = slicedToArray_default()(_useState, 2),
    type = _useState2[0],
    setType = _useState2[1];
  var _useState3 = (0,react.useState)(false),
    _useState4 = slicedToArray_default()(_useState3, 2),
    danger = _useState4[0],
    setDanger = _useState4[1];
  var _useState5 = (0,react.useState)(""),
    _useState6 = slicedToArray_default()(_useState5, 2),
    text = _useState6[0],
    setText = _useState6[1];
  var _useModel = (0,_umi_production_exports.useModel)("wallet"),
    connected = _useModel.connected,
    setLoginModalShow = _useModel.setLoginModalShow,
    network = _useModel.network;
  var combineConditions = (0,react.useMemo)(function () {
    return [{
      condition: !connected,
      text: "Connect Wallet",
      type: "primary",
      danger: false,
      onClick: function onClick() {
        setLoginModalShow(true);
      }
    }].concat(toConsumableArray_default()(conditions));
  }, [conditions, connected]);
  (0,react.useEffect)(function () {
    var check = checkConditions(combineConditions);
    if (check) {
      var _text = check.text,
        _type = check.type,
        _danger = check.danger;
      setText(_text);
      setType(_type);
      setDanger(_danger);
    } else {
      setText("");
      setType("primary");
      setDanger(false);
    }
  }, [combineConditions]);
  var handleClick = function handleClick() {
    var check = checkConditions(combineConditions);
    if (check) {
      var _onClick = check.onClick;
      if (_onClick) _onClick();
      return;
    }
    onClick();
  };
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: "FormButtonWrap ".concat(className, " ").concat(type, " ").concat(danger ? "danger" : ""),
    children: /*#__PURE__*/(0,jsx_runtime.jsx)(es_button/* default */.A, {
      type: type,
      danger: danger,
      className: "FormButton ".concat(className),
      onClick: handleClick,
      block: true,
      loading: loading,
      children: text ? text : children
    })
  });
};
/* harmony default export */ var components_FormButton = (FormButton);
;// ./src/assets/metaid_b_y.png
var metaid_b_y_namespaceObject = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAA4CAYAAACohjseAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAUsSURBVGiB5Zs/bBpXHMc/gLGBpOEMiTo4yjHYkqeLN3dCbFUHVEuRMmHVSzxZaRarkbowNEOSIWrVyRmiCmeJZCkVUtNsEV3ClOSyVHIkcpE9OCr4UCogxkc6vLuDAxwbDAbTr/ST4PHeu9/39/u93/tzDxf9QQyYAy4DEVMkUwB0U96a8gp4Brzskz49wQLwANgFPnUpu2YfMerGGCgiQBLI0T2pz5FNMkCiyQMUO/VEl+iPxw6THGIY9BX3BkCsWe7RB29GGIzXDpIXpk4jSa4xZI9NcljJ9YTksJM7FkkJEeeDVr4Tkh1hGLJlp3LvqOQWhkDZbmXpMHISp2PcHSS5ZkKepu83OYHVQh8hAS7EzqTtj8fZCQyTRCxS7gaCNxiSLUoPsNRcMErec4xFy4NzjI73QIToAtQJfjcwVfqHb0FkHBDhOUoeBHHmM+lm9MLTggTE3IgDnlHFnBtxtNdXKBe9PLoW4u6VYL8f1YzLY7TZaqwlJolOj5N+XWF1o+j47dG1EMqUF3W7ytX7Bbt8cT5AXPERDLhRt6r8+uxftLwhnjLlJa74ULerLM4H0AoGmc2PdS0uerkU8iD5Rc7TyzXSagU57EEOjQGQ2fyI5HcTV3x2O71cQ93eR8vvH0Qw0pZgdHocOexhJXbGoWh0ZsJ+gLZr2PXvXgmyEjvjaJ+YD/D1L/+gblXtcmXKy1pCIpUtk9n8iBz28PT6eeSQc8Wo5Q3SaoXo9ARrCZEeZpPvTeO3pou0WmF5XUcv11oIujkkwfz4zRdtP8uTQqm44rPJpbIlltd11O0qkt/Fo2uhlv60vEGxXEPyux3ktLxhG/IoaKwfV3zcuXKuXTWpLUE5XLfo4nwAOewhOjNBdGbcLg8G3GbnfvHAgsG7goEc9pDZ3BP9hEQ7C5k3e8wmd1jdKBJXfMghD3r5E7PJHWaTOyw/1I9M0Gpz9f6uQ89mgmMtJf768jSzuUd0Zpy1xKRYAAHqdhVlyovkdzmMIYc8Dg8fBqtdWq105LlmpNUyWv4cctiDMuVt6WsMMSHaXrQ8A7D8cJe/k18Sna57bnld5/kPF0wlxyiWRNxrBYP1bKlFAa2wT9AyhplI9HINvSQs1hgV3UDyu22d3xVaDKW7TYINDYQyevkTWt4g1aB0KlviVUPSkPwu0mrFVh7E2Lhkfv7pjw9oeYO/NvfQCgZyyMPT78PEFR/p12W73dPr51mJnXVkyMOwOB9gJXaW5zcvIPldaAXDoZtFcAzx+ipilQTNELU8c+vJB6LTExQrNW49+WCTkMMegn43qWwJ5aKXldiZlhB9tVUlrVbQyzVWN4qsJSZRprzEFb+d+dYSEtGZ8Y492ZhNtYLhmLIa8NYiWKdcrpHKlnlX2LfJzCZ3HK3Srytmx6LO6kYRdatqz4Nafp91cyqw26gVvrr9npXYWTQzlFLZElrBsBOOFWqNYZ/Klh1lmTd7Dl2a59xmgiA2uoPev/VLbrgZ8reqx8Sz/8V2CeDxIDXpEx5DfUf/+wAV6Rd+ay7IMfik0Cuxh1zjsWEL41OMn2lawICY7Adt+Z56D5xH9zriECrWka2GD7eBPz9X4TSPxRxHmO6WhkDRbuXIL45G+gWohdwQKH1UeUEXK7HIKSGZY4RvWhyL3LCT7Am5RpLDdK2kp+QsSAxHdu04W3aKBQZ3nXKp3+QsSIhLqif12jt5EqTaoZ9Ec2bfkZOh8nlIiEX6A3pzKb1nd3Vch1fpCnMIwp38reAlB1zgOQ7+A5NDO7enKiAKAAAAAElFTkSuQmCC";
;// ./src/pages/wrapping/components/Options.tsx





var SegOptions = [{
  label: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    style: {
      padding: 4,
      minWidth: 90
    },
    className: "SegmentedItem",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
      symbol: "btc",
      src: btc,
      size: 28
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
      children: "BTC"
    })]
  }),
  value: "btc"
}, {
  label: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    style: {
      padding: 4
    },
    className: "SegmentedItem",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
      symbol: "MRC20",
      src: metaid_b_y_namespaceObject,
      size: 28
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
      children: "MRC20"
    })]
  }),
  value: "mrc20"
}];
// EXTERNAL MODULE: ./src/servies/wrapping.ts + 8 modules
var wrapping = __webpack_require__(99737);
;// ./src/components/SelectAsset/index.less
// extracted by mini-css-extract-plugin

// EXTERNAL MODULE: ./node_modules/antd/es/input/index.js + 20 modules
var input = __webpack_require__(5416);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/SearchOutlined.js + 1 modules
var SearchOutlined = __webpack_require__(59758);
;// ./src/components/SelectAsset/index.tsx









var Search = input/* default */.A.Search;
/* harmony default export */ var SelectAsset = (function (_ref) {
  var onChange = _ref.onChange,
    type = _ref.type;
  var _useModel = (0,_umi_production_exports.useModel)("wrapping"),
    chains = _useModel.chains,
    assets = _useModel.assets,
    asset = _useModel.asset;
  var _useState = (0,react.useState)(""),
    _useState2 = slicedToArray_default()(_useState, 2),
    searchWord = _useState2[0],
    setSerachWord = _useState2[1];
  var _useState3 = (0,react.useState)([]),
    _useState4 = slicedToArray_default()(_useState3, 2),
    list = _useState4[0],
    setList = _useState4[1];
  (0,react.useEffect)(function () {
    if (searchWord) {
      var kw = searchWord.trim().toUpperCase();
      var _list = assets.filter(function (item) {
        return [item.originName, item.originSymbol, item.targetName, item.targetSymbol].filter(Boolean).some(function (s) {
          return s.toUpperCase().includes(kw);
        });
      });
      setList(_list);
    } else {
      setList(assets);
    }
  }, [searchWord, assets]);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: "selectAssetWrap",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: "title",
      children: "Select Asset"
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "assetWrap",
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: "inputWrap",
        children: /*#__PURE__*/(0,jsx_runtime.jsx)(input/* default */.A, {
          placeholder: "input symbol",
          onChange: function onChange(e) {
            return setSerachWord(e.target.value);
          },
          allowClear: true,
          variant: "filled",
          size: "large",
          suffix: /*#__PURE__*/(0,jsx_runtime.jsx)(SearchOutlined/* default */.A, {}),
          style: {
            height: 48
          }
        })
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: "list",
        children: list.map(function (item) {
          return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item ".concat((asset === null || asset === void 0 ? void 0 : asset.originTokenId) === item.originTokenId ? "selected" : ""),
            onClick: function onClick() {
              return onChange(item);
            },
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
              size: 30,
              src: "",
              symbol: type === "origin" ? item.originName || item.originSymbol : item.targetName || item.targetSymbol
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "symbol",
              children: type === "origin" ? item.originName : item.targetName
            })]
          }, item.targetTokenId);
        })
      })]
    })]
  });
});
__webpack_require__.dn(SelectAsset);
;// ./src/assets/arrowRight.svg
/* unused harmony import specifier */ var arrowRight_React;
var arrowRight_defProp = Object.defineProperty;
var arrowRight_getOwnPropSymbols = Object.getOwnPropertySymbols;
var arrowRight_hasOwnProp = Object.prototype.hasOwnProperty;
var arrowRight_propIsEnum = Object.prototype.propertyIsEnumerable;
var arrowRight_defNormalProp = (obj, key, value) => key in obj ? arrowRight_defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var arrowRight_spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (arrowRight_hasOwnProp.call(b, prop))
      arrowRight_defNormalProp(a, prop, b[prop]);
  if (arrowRight_getOwnPropSymbols)
    for (var prop of arrowRight_getOwnPropSymbols(b)) {
      if (arrowRight_propIsEnum.call(b, prop))
        arrowRight_defNormalProp(a, prop, b[prop]);
    }
  return a;
};

const SvgArrowRight = (props) => /* @__PURE__ */ arrowRight_React.createElement("svg", arrowRight_spreadValues({ xmlns: "http://www.w3.org/2000/svg", fill: "none", width: 32, height: 32 }, props), /* @__PURE__ */ arrowRight_React.createElement("defs", null, /* @__PURE__ */ arrowRight_React.createElement("clipPath", { id: "arrowRight_svg__a" }, /* @__PURE__ */ arrowRight_React.createElement("rect", { x: 12, y: 43, width: 9, height: 10, rx: 0 }))), /* @__PURE__ */ arrowRight_React.createElement("circle", { cx: 16, cy: 48, fill: "#302D8C", r: 16, transform: "rotate(-90 0 32)" }), /* @__PURE__ */ arrowRight_React.createElement("g", { clipPath: "url(#arrowRight_svg__a)", transform: "rotate(-90 0 32)" }, /* @__PURE__ */ arrowRight_React.createElement("path", { d: "M16.5 45.354 12.915 41.5l-.914.982 4.5 4.837 4.5-4.837-.914-.982-3.586 3.854Z", fill: "#FFF", fillOpacity: 0.2 }), /* @__PURE__ */ arrowRight_React.createElement("path", { d: "m16.5 51.034-3.586-3.852-.914.981L16.5 53l4.5-4.837-.914-.981-3.586 3.852Z", fill: "#FFF" })));

/* harmony default export */ var arrowRight = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiI+PGRlZnM+PGNsaXBQYXRoIGlkPSJhIj48cmVjdCB4PSIxMiIgeT0iNDMiIHdpZHRoPSI5IiBoZWlnaHQ9IjEwIiByeD0iMCIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjE2IiBjeT0iNDgiIGZpbGw9IiMzMDJEOEMiIHI9IjE2IiB0cmFuc2Zvcm09InJvdGF0ZSgtOTAgMCAzMikiLz48ZyBjbGlwLXBhdGg9InVybCgjYSkiIHRyYW5zZm9ybT0icm90YXRlKC05MCAwIDMyKSI+PHBhdGggZD0iTTE2LjUgNDUuMzU0IDEyLjkxNSA0MS41bC0uOTE0Ljk4MiA0LjUgNC44MzcgNC41LTQuODM3LS45MTQtLjk4Mi0zLjU4NiAzLjg1NFoiIGZpbGw9IiNGRkYiIGZpbGwtb3BhY2l0eT0iLjIiLz48cGF0aCBkPSJtMTYuNSA1MS4wMzQtMy41ODYtMy44NTItLjkxNC45ODFMMTYuNSA1M2w0LjUtNC44MzctLjkxNC0uOTgxLTMuNTg2IDMuODUyWiIgZmlsbD0iI0ZGRiIvPjwvZz48L3N2Zz4=");

;// ./src/pages/wrapping/components/Summary.tsx










var MinerFeeBreakdownOverlay = function MinerFeeBreakdownOverlay(_ref) {
  var items = _ref.items,
    total = _ref.total;
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: "minerFeeTooltipContent",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: "tooltipHeader",
      children: "Network Miner Fee & Postage Breakdown"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: "tooltipRows",
      children: items.map(function (row) {
        return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "tooltipRow",
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            className: "tooltipRowLabel",
            children: row.label
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
            className: "tooltipRowVal",
            children: [row.value, row.sub ? /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
              className: "tooltipRowSub",
              children: [" (", row.sub, ")"]
            }) : null]
          })]
        }, row.label);
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "tooltipFooter",
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        children: "Est. Miner & Postage Total"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        children: total
      })]
    })]
  });
};
/* harmony default export */ var Summary = (function (_ref2) {
  var show = _ref2.show,
    onClose = _ref2.onClose,
    _ref2$amount = _ref2.amount,
    amount = _ref2$amount === void 0 ? "0" : _ref2$amount,
    _ref2$reciveAmount = _ref2.reciveAmount,
    reciveAmount = _ref2$reciveAmount === void 0 ? "0" : _ref2$reciveAmount,
    _ref2$bridgeFee = _ref2.bridgeFee,
    bridgeFee = _ref2$bridgeFee === void 0 ? "0" : _ref2$bridgeFee,
    _ref2$totalFee = _ref2.totalFee,
    totalFee = _ref2$totalFee === void 0 ? "0" : _ref2$totalFee,
    _ref2$minerFee = _ref2.minerFee,
    minerFee = _ref2$minerFee === void 0 ? "0" : _ref2$minerFee,
    serviceFeeTooltip = _ref2.serviceFeeTooltip,
    minerFeeBreakdown = _ref2.minerFeeBreakdown,
    handleSubmit = _ref2.handleSubmit,
    _ref2$submitting = _ref2.submitting,
    submitting = _ref2$submitting === void 0 ? false : _ref2$submitting;
  var _useModel = (0,_umi_production_exports.useModel)("wrapping"),
    asset = _useModel.asset,
    fromChain = _useModel.fromChain,
    toChain = _useModel.toChain;
  var _useModel2 = (0,_umi_production_exports.useModel)("wallet"),
    feeRate = _useModel2.feeRate,
    feeRateType = _useModel2.feeRateType;
  if (!asset) return null;
  return /*#__PURE__*/(0,jsx_runtime.jsx)(ResponPopup/* default */.A, {
    title: "Summary",
    modalWidth: 520,
    show: show,
    onClose: onClose,
    closable: true,
    children: /*#__PURE__*/(0,jsx_runtime.jsx)(spin/* default */.A, {
      spinning: submitting,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "summaryWrap",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
          symbol: (asset === null || asset === void 0 ? void 0 : asset.originName) || (asset === null || asset === void 0 ? void 0 : asset.originSymbol),
          src: "",
          size: 80
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
          className: "symbol",
          children: [asset.originName || asset.originSymbol, "-", asset.targetName || asset.targetSymbol]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "netWrap",
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: "amount",
              children: amount
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "chain",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
                size: 16,
                src: fromChain.icon,
                symbol: fromChain.label
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: fromChain.label
              })]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
            src: arrowRight,
            alt: "",
            className: "arrow"
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: "amount",
              children: reciveAmount
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "chain",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
                size: 16,
                src: toChain.icon,
                symbol: toChain.label
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: toChain.label
              })]
            })]
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "feeList",
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "label",
              children: "Token Deduction"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "value",
              children: "0 (1:1 Full Arrival)"
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "label",
              children: "Network Fee Rate"
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
              className: "value",
              children: ["BTC ", feeRate, " sat/vB \xB7 MVC 1 sat/B"]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item",
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
              className: "label feeLabelWithHelp",
              children: ["Bridge Service Fee", serviceFeeTooltip ? /*#__PURE__*/(0,jsx_runtime.jsx)(tooltip/* default */.A, {
                trigger: ["hover", "click"],
                title: serviceFeeTooltip,
                overlayInnerStyle: {
                  maxWidth: "min(330px, calc(100vw - 24px))",
                  background: "#14124a",
                  border: "1px solid rgba(110, 102, 250, 0.45)",
                  fontSize: 12
                },
                children: /*#__PURE__*/(0,jsx_runtime.jsx)(QuestionCircleOutlined/* default */.A, {
                  className: "feeHelpIcon"
                })
              }) : null]
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "value",
              children: bridgeFee
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item",
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
              className: "label feeLabelWithHelp",
              children: ["Est. Miner Fee", minerFeeBreakdown && minerFeeBreakdown.length > 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)(tooltip/* default */.A, {
                trigger: ["hover", "click"],
                title: /*#__PURE__*/(0,jsx_runtime.jsx)(MinerFeeBreakdownOverlay, {
                  items: minerFeeBreakdown,
                  total: minerFee
                }),
                overlayInnerStyle: {
                  maxWidth: "min(360px, calc(100vw - 24px))",
                  background: "#14124a",
                  border: "1px solid rgba(110, 102, 250, 0.45)",
                  padding: "10px 12px"
                },
                children: /*#__PURE__*/(0,jsx_runtime.jsx)(QuestionCircleOutlined/* default */.A, {
                  className: "feeHelpIcon"
                })
              }) : null]
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "value",
              children: minerFee
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "label",
              children: "Est. Total Outlay"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "value",
              children: totalFee
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "item",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "label",
              children: "Estimated Receipt Time"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "value",
              children: "~20 minutes"
            })]
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: "submitWrap",
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_FormButton, {
            conditions: [],
            onClick: handleSubmit,
            children: "Confirm bridge"
          })
        })]
      })
    })
  });
});
__webpack_require__.dn(Summary);
;// ./src/components/SuccessModel/index.less
// extracted by mini-css-extract-plugin

;// ./src/assets/check-fill.svg
/* unused harmony import specifier */ var check_fill_React;
var check_fill_defProp = Object.defineProperty;
var check_fill_getOwnPropSymbols = Object.getOwnPropertySymbols;
var check_fill_hasOwnProp = Object.prototype.hasOwnProperty;
var check_fill_propIsEnum = Object.prototype.propertyIsEnumerable;
var check_fill_defNormalProp = (obj, key, value) => key in obj ? check_fill_defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var check_fill_spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (check_fill_hasOwnProp.call(b, prop))
      check_fill_defNormalProp(a, prop, b[prop]);
  if (check_fill_getOwnPropSymbols)
    for (var prop of check_fill_getOwnPropSymbols(b)) {
      if (check_fill_propIsEnum.call(b, prop))
        check_fill_defNormalProp(a, prop, b[prop]);
    }
  return a;
};

const SvgCheckFill = (props) => /* @__PURE__ */ check_fill_React.createElement("svg", check_fill_spreadValues({ xmlns: "http://www.w3.org/2000/svg", fill: "none", width: 90, height: 90 }, props), /* @__PURE__ */ check_fill_React.createElement("defs", null, /* @__PURE__ */ check_fill_React.createElement("clipPath", { id: "check-fill_svg__a" }, /* @__PURE__ */ check_fill_React.createElement("rect", { x: 23, y: 23, width: 45, height: 45, rx: 0 }))), /* @__PURE__ */ check_fill_React.createElement("circle", { cx: 45, cy: 45, fill: "#6E66FA", r: 45 }), /* @__PURE__ */ check_fill_React.createElement("g", { clipPath: "url(#check-fill_svg__a)" }, /* @__PURE__ */ check_fill_React.createElement("rect", { x: 23, y: 23, width: 45, height: 45, rx: 0, fill: "#6E66FA" }), /* @__PURE__ */ check_fill_React.createElement("path", { d: "m43.062 60.07 19.125-23.288a.5.5 0 0 0-.063-.7l-5.033-4.254a.5.5 0 0 0-.709.064l-14.18 17.267-7.011-7.114a.5.5 0 0 0-.712 0l-4.633 4.7a.5.5 0 0 0 0 .703l12.473 12.656a.5.5 0 0 0 .742-.033", fillRule: "evenodd", fill: "#FFF" })));

/* harmony default export */ var check_fill = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHdpZHRoPSI5MCIgaGVpZ2h0PSI5MCI+PGRlZnM+PGNsaXBQYXRoIGlkPSJhIj48cmVjdCB4PSIyMyIgeT0iMjMiIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSIgcng9IjAiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSI0NSIgY3k9IjQ1IiBmaWxsPSIjNkU2NkZBIiByPSI0NSIvPjxnIGNsaXAtcGF0aD0idXJsKCNhKSI+PHJlY3QgeD0iMjMiIHk9IjIzIiB3aWR0aD0iNDUiIGhlaWdodD0iNDUiIHJ4PSIwIiBmaWxsPSIjNkU2NkZBIi8+PHBhdGggZD0ibTQzLjA2MiA2MC4wNyAxOS4xMjUtMjMuMjg4YS41LjUgMCAwIDAtLjA2My0uN2wtNS4wMzMtNC4yNTRhLjUuNSAwIDAgMC0uNzA5LjA2NGwtMTQuMTggMTcuMjY3LTcuMDExLTcuMTE0YS41LjUgMCAwIDAtLjcxMiAwbC00LjYzMyA0LjdhLjUuNSAwIDAgMCAwIC43MDNsMTIuNDczIDEyLjY1NmEuNS41IDAgMCAwIC43NDItLjAzMyIgZmlsbC1ydWxlPSJldmVub2RkIiBmaWxsPSIjRkZGIi8+PC9nPjwvc3ZnPg==");

;// ./src/components/SuccessModel/index.tsx






/* harmony default export */ var SuccessModel = (function (_ref) {
  var show = _ref.show,
    onClose = _ref.onClose;
  return /*#__PURE__*/(0,jsx_runtime.jsx)(ResponPopup/* default */.A, {
    title: "",
    modalWidth: 390,
    show: show,
    onClose: onClose,
    closable: false,
    bodyStyle: {
      padding: "28px 25px"
    },
    className: "successModal",
    children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "successWrap",
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("img", {
        src: check_fill,
        alt: "",
        className: "icon"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: "desc",
        children: "Success"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(es_button/* default */.A, {
        className: "item",
        type: "primary",
        onClick: onClose,
        style: {
          width: 324,
          height: 68
        },
        children: "OK"
      })]
    })
  });
});
__webpack_require__.dn(SuccessModel);
// EXTERNAL MODULE: ./node_modules/antd/es/tag/index.js + 5 modules
var tag = __webpack_require__(46654);
;// ./src/assets/switch.svg
/* unused harmony import specifier */ var switch_React;
var switch_defProp = Object.defineProperty;
var switch_getOwnPropSymbols = Object.getOwnPropertySymbols;
var switch_hasOwnProp = Object.prototype.hasOwnProperty;
var switch_propIsEnum = Object.prototype.propertyIsEnumerable;
var switch_defNormalProp = (obj, key, value) => key in obj ? switch_defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var switch_spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (switch_hasOwnProp.call(b, prop))
      switch_defNormalProp(a, prop, b[prop]);
  if (switch_getOwnPropSymbols)
    for (var prop of switch_getOwnPropSymbols(b)) {
      if (switch_propIsEnum.call(b, prop))
        switch_defNormalProp(a, prop, b[prop]);
    }
  return a;
};

const SvgSwitch = (props) => /* @__PURE__ */ switch_React.createElement("svg", switch_spreadValues({ xmlns: "http://www.w3.org/2000/svg", fill: "none", width: 32, height: 32 }, props), /* @__PURE__ */ switch_React.createElement("defs", null, /* @__PURE__ */ switch_React.createElement("clipPath", { id: "switch_svg__a" }, /* @__PURE__ */ switch_React.createElement("rect", { x: 8, y: 7, width: 16, height: 18, rx: 0 }))), /* @__PURE__ */ switch_React.createElement("circle", { cx: 16, cy: 48, fill: "#6E66FA", r: 16, transform: "rotate(-90 0 32)" }), /* @__PURE__ */ switch_React.createElement("g", { clipPath: "url(#switch_svg__a)" }, /* @__PURE__ */ switch_React.createElement("path", { d: "M21.223 17.323H10.99c-.065 0-.118.06-.118.133v.993c0 .072.053.131.118.131h8.9l-2.122 3.028a.147.147 0 0 0-.013.14c.02.045.06.075.105.075h1.067c.072 0 .14-.037.185-.1l2.482-3.543a.584.584 0 0 0 .053-.559.47.47 0 0 0-.423-.298Z", fill: "#FFF" }), /* @__PURE__ */ switch_React.createElement("path", { d: "M10.973 13.82a.584.584 0 0 0-.054.558.47.47 0 0 0 .423.298h10.235c.065 0 .118-.059.118-.132v-.993c0-.073-.053-.133-.118-.133h-8.899l2.123-3.027a.147.147 0 0 0 .012-.14.118.118 0 0 0-.107-.075H13.64a.227.227 0 0 0-.185.1l-2.482 3.544Z", fill: "#FFF", fillOpacity: 0.5 })));

/* harmony default export */ var assets_switch = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiI+PGRlZnM+PGNsaXBQYXRoIGlkPSJhIj48cmVjdCB4PSI4IiB5PSI3IiB3aWR0aD0iMTYiIGhlaWdodD0iMTgiIHJ4PSIwIi8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTYiIGN5PSI0OCIgZmlsbD0iIzZFNjZGQSIgcj0iMTYiIHRyYW5zZm9ybT0icm90YXRlKC05MCAwIDMyKSIvPjxnIGNsaXAtcGF0aD0idXJsKCNhKSI+PHBhdGggZD0iTTIxLjIyMyAxNy4zMjNIMTAuOTljLS4wNjUgMC0uMTE4LjA2LS4xMTguMTMzdi45OTNjMCAuMDcyLjA1My4xMzEuMTE4LjEzMWg4LjlsLTIuMTIyIDMuMDI4YS4xNDcuMTQ3IDAgMCAwLS4wMTMuMTRjLjAyLjA0NS4wNi4wNzUuMTA1LjA3NWgxLjA2N2MuMDcyIDAgLjE0LS4wMzcuMTg1LS4xbDIuNDgyLTMuNTQzYS41ODQuNTg0IDAgMCAwIC4wNTMtLjU1OS40Ny40NyAwIDAgMC0uNDIzLS4yOThaIiBmaWxsPSIjRkZGIi8+PHBhdGggZD0iTTEwLjk3MyAxMy44MmEuNTg0LjU4NCAwIDAgMC0uMDU0LjU1OC40Ny40NyAwIDAgMCAuNDIzLjI5OGgxMC4yMzVjLjA2NSAwIC4xMTgtLjA1OS4xMTgtLjEzMnYtLjk5M2MwLS4wNzMtLjA1My0uMTMzLS4xMTgtLjEzM2gtOC44OTlsMi4xMjMtMy4wMjdhLjE0Ny4xNDcgMCAwIDAgLjAxMi0uMTQuMTE4LjExOCAwIDAgMC0uMTA3LS4wNzVIMTMuNjRhLjIyNy4yMjcgMCAwIDAtLjE4NS4xbC0yLjQ4MiAzLjU0NFoiIGZpbGw9IiNGRkYiIGZpbGwtb3BhY2l0eT0iLjUiLz48L2c+PC9zdmc+");

;// ./src/pages/wrapping/components/SwitchChain.tsx






var METAID_BRIDGE_URL = "https://metaid.market/bridge";
/* harmony default export */ var SwitchChain = (function () {
  var _theme$useToken = theme/* default */.A.useToken(),
    _theme$useToken$token = _theme$useToken.token,
    colorBgBase = _theme$useToken$token.colorBgBase,
    borderRadius = _theme$useToken$token.borderRadius;
  var _useModel = (0,_umi_production_exports.useModel)("wrapping"),
    fromChain = _useModel.fromChain,
    toChain = _useModel.toChain;
  var notifySunsetRedeemOnly = function notifySunsetRedeemOnly() {
    message/* default */.Ay.info({
      content: /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
        children: ["Octopus Bridge is in redeem-only sunset mode (MVC \u2192 BTC). For BTC \u2192 MVC bridging (MBTC & MRC20), please use", " ", /*#__PURE__*/(0,jsx_runtime.jsx)("a", {
          href: METAID_BRIDGE_URL,
          target: "_blank",
          rel: "noreferrer",
          style: {
            textDecoration: "underline"
          },
          children: "metaid.market/bridge"
        }), "."]
      }),
      duration: 5
    });
  };
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: "chains",
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "from chain",
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: "label",
        children: "From (Redeem Only)"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(es_button/* default */.A, {
        type: "text",
        className: "selectWrap",
        style: {
          background: colorBgBase,
          borderRadius: borderRadius,
          cursor: "default"
        },
        onClick: notifySunsetRedeemOnly,
        children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center"
          },
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
            size: 30,
            src: fromChain.icon,
            symbol: fromChain.label
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
            style: {
              margin: "0 10px 0 5px",
              position: "relative"
            },
            children: [fromChain.label, fromChain.key !== "btc" && /*#__PURE__*/(0,jsx_runtime.jsx)(tag/* default */.A, {
              bordered: false,
              style: {
                borderRadius: 6,
                fontSize: 8,
                lineHeight: "12px",
                position: "absolute",
                left: 0,
                bottom: -12,
                color: "#F7931A",
                background: "rgba(247, 147, 26, 0.2)"
              },
              children: "Bitcoin sidechain"
            })]
          })]
        })
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(tooltip/* default */.A, {
      title: "Redeem-only mode (MVC \u2192 BTC). Use metaid.market/bridge for BTC \u2192 MVC.",
      children: /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
        src: assets_switch,
        alt: "Redeem only",
        className: "switchIcon",
        style: {
          opacity: 0.45,
          cursor: "not-allowed"
        },
        onClick: notifySunsetRedeemOnly
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "to chain",
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: "label",
        children: "To"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(es_button/* default */.A, {
        type: "text",
        className: "selectWrap",
        style: {
          background: colorBgBase,
          borderRadius: borderRadius,
          cursor: "default"
        },
        onClick: notifySunsetRedeemOnly,
        children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center"
          },
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
            size: 30,
            src: toChain.icon,
            symbol: toChain.label
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
            style: {
              margin: "0 10px 0 5px",
              position: "relative"
            },
            children: [toChain.label, toChain.key !== "btc" && /*#__PURE__*/(0,jsx_runtime.jsx)(tag/* default */.A, {
              bordered: false,
              style: {
                borderRadius: 6,
                fontSize: 8,
                lineHeight: "12px",
                position: "absolute",
                left: 0,
                bottom: -12,
                color: "#F7931A",
                background: "rgba(247, 147, 26, 0.2)"
              },
              children: "Bitcoin sidechain"
            })]
          })]
        })
      })]
    })]
  });
});
__webpack_require__.dn(SwitchChain);
;// ./src/pages/wrapping/components/InputToken.tsx





var InputToken = function InputToken(_ref) {
  var position = _ref.position,
    asset = _ref.asset,
    bridgeType = _ref.bridgeType;
  var symbol = (0,react.useMemo)(function () {
    if (position === 'send') {
      return bridgeType === 'mint' ? asset.originName || asset.originSymbol : asset.targetName || asset.targetSymbol;
    } else {
      return bridgeType === 'mint' ? asset.targetName || asset.targetSymbol : asset.originName || asset.originSymbol;
    }
  }, [asset, bridgeType, position]);
  if (!asset) return /*#__PURE__*/(0,jsx_runtime.jsx)(jsx_runtime.Fragment, {});
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_TokenIcon, {
      size: 40,
      src: "",
      symbol: symbol
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "assetName",
      children: [symbol, " "]
    })]
  });
};
/* harmony default export */ var components_InputToken = (InputToken);
// EXTERNAL MODULE: ./src/components/NumberFormat/index.tsx
var NumberFormat = __webpack_require__(41557);
// EXTERNAL MODULE: ./src/utils/psbtBuild.ts
var psbtBuild = __webpack_require__(66268);
;// ./src/pages/wrapping/index.tsx




























var defaultConfirmProps = {
  show: false,
  amount: "",
  reciveAmount: "",
  bridgeFee: "",
  totalFee: "",
  minerFee: "",
  handleSubmit: function () {
    var _handleSubmit = asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee() {
      return regeneratorRuntime_default()().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    function handleSubmit() {
      return _handleSubmit.apply(this, arguments);
    }
    return handleSubmit;
  }(),
  onClose: function onClose() {}
};
var useBreakpoint = grid/* default */.Ay.useBreakpoint;
/* harmony default export */ var pages_wrapping = (function () {
  var _userBal$btcSats2, _userBal$btcSats3;
  var _theme$useToken = theme/* default */.A.useToken(),
    _theme$useToken$token = _theme$useToken.token,
    colorBgBase = _theme$useToken$token.colorBgBase,
    borderRadius = _theme$useToken$token.borderRadius,
    borderRadiusSM = _theme$useToken$token.borderRadiusSM;
  var screens = useBreakpoint();
  var _useState = (0,react.useState)(false),
    _useState2 = slicedToArray_default()(_useState, 2),
    historyVisible = _useState2[0],
    setHistoryVisible = _useState2[1];
  var _useModel = (0,_umi_production_exports.useModel)("wallet"),
    userBal = _useModel.userBal,
    connected = _useModel.connected,
    btcAddress = _useModel.btcAddress,
    network = _useModel.network,
    getBal = _useModel.getBal,
    feeRates = _useModel.feeRates,
    feeRate = _useModel.feeRate,
    feeRateType = _useModel.feeRateType,
    selectFeeRatePlan = _useModel.selectFeeRatePlan,
    setFeeRateModalVisible = _useModel.setFeeRateModalVisible;
  var _useModel2 = (0,_umi_production_exports.useModel)("wrapping"),
    asset = _useModel2.asset,
    protocolType = _useModel2.protocolType,
    AssetsInfo = _useModel2.AssetsInfo,
    feeQuote = _useModel2.feeQuote,
    setProtocolType = _useModel2.setProtocolType,
    setAsset = _useModel2.setAsset,
    resetInput = _useModel2.resetInput,
    amount = _useModel2.amount,
    setAmount = _useModel2.setAmount,
    reciveAmount = _useModel2.reciveAmount,
    setReciveAmount = _useModel2.setReciveAmount,
    feeInfo = _useModel2.feeInfo,
    setFeeInfo = _useModel2.setFeeInfo,
    ErrorMsg = _useModel2.ErrorMsg,
    setErrorMsg = _useModel2.setErrorMsg,
    bridgeType = _useModel2.bridgeType,
    hasMrc20Assets = _useModel2.hasMrc20Assets,
    mrc20Info = _useModel2.mrc20Info,
    setMrc20Info = _useModel2.setMrc20Info;
  var _useState3 = (0,react.useState)(),
    _useState4 = slicedToArray_default()(_useState3, 2),
    selectAssetVisible = _useState4[0],
    setSelectAssetVisible = _useState4[1];
  var _useState5 = (0,react.useState)(false),
    _useState6 = slicedToArray_default()(_useState5, 2),
    successVisible = _useState6[0],
    setSuccessVisible = _useState6[1];
  var _useState7 = (0,react.useState)(defaultConfirmProps),
    _useState8 = slicedToArray_default()(_useState7, 2),
    confrimProps = _useState8[0],
    setConfirmProps = _useState8[1];
  var _useState9 = (0,react.useState)(false),
    _useState10 = slicedToArray_default()(_useState9, 2),
    loadingInput = _useState10[0],
    setLoadingInput = _useState10[1];
  var _useState11 = (0,react.useState)(false),
    _useState12 = slicedToArray_default()(_useState11, 2),
    submitting = _useState12[0],
    setSubmitting = _useState12[1];
  var handleHistory = function handleHistory() {
    if (connected) {
      setHistoryVisible(true);
    } else {
      message/* default */.Ay.warning("please connect wallet");
    }
  };
  var sendBal = (0,react.useMemo)(function () {
    if (!asset) return "0";
    if (bridgeType === "redeem") {
      return userBal[asset.targetTokenGenesis] || "0";
    }
    if (protocolType === "btc") {
      return userBal["btc"] || "0";
    }
    if (protocolType === "mrc20") {
      var find = mrc20Info === null || mrc20Info === void 0 ? void 0 : mrc20Info.find(function (item) {
        return item.mrc20Id === asset.originTokenId;
      });
      return find ? find.balance : "0";
    }
    return "0";
  }, [protocolType, bridgeType, asset, userBal, mrc20Info]);
  var actionType = (0,react.useMemo)(function () {
    return bridgeType + protocolType;
  }, [bridgeType, protocolType]);
  var assetMaxDecimals = (0,react.useMemo)(function () {
    if (!asset) return 8;
    return asset.network === "BTC" ? asset.decimals : Math.max(0, asset.decimals - asset.trimDecimals);
  }, [asset]);
  var recomputeFeeAndReceive = (0,react.useCallback)(function (val) {
    if (val === null || val === undefined || val === "") {
      setReciveAmount("");
      setErrorMsg("");
      return;
    }
    if (AssetsInfo && asset) {
      try {
        var info = bridgeType === "mint" ? (0,utils/* calcMintInfo */.uo)(val, AssetsInfo, asset, feeQuote, feeRate) : (0,utils/* calcRedeemInfo */.gz)(val, AssetsInfo, asset, feeQuote, feeRate);
        if (Number(info.receiveAmount) <= 0) {
          throw new Error("Low send amount");
        }
        setErrorMsg("");
        setReciveAmount(info.receiveAmount);
        setFeeInfo(info);
      } catch (err) {
        setReciveAmount("");
        setErrorMsg(err.message || "Invalid amount");
      }
    }
  }, [AssetsInfo, asset, bridgeType, feeQuote, feeRate, setErrorMsg, setFeeInfo, setReciveAmount]);
  var onInputChange = function onInputChange(value) {
    if (value === null || value === undefined || value === "") {
      setAmount("");
      setReciveAmount("");
      setErrorMsg("");
      return;
    }
    setAmount(value);
    recomputeFeeAndReceive(value);
  };
  (0,react.useEffect)(function () {
    if (amount !== "" && amount !== undefined && amount !== null) {
      recomputeFeeAndReceive(amount);
    }
  }, [feeQuote, feeRate, recomputeFeeAndReceive]);
  var mrc20OriginTokenId = (0,react.useMemo)(function () {
    if (asset && asset.network === "MRC20" && asset.originTokenId) {
      return asset.originTokenId;
    }
    return undefined;
  }, [asset]);
  (0,react.useEffect)(function () {
    if (!connected || !btcAddress) {
      setMrc20Info([]);
      setLoadingInput(false);
      return;
    }
    if (!network || actionType !== "mintmrc20" || !mrc20OriginTokenId) {
      return;
    }
    var didCancel = false;
    var fetchMrcBalances = /*#__PURE__*/function () {
      var _ref = asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee2() {
        var list, i, _ret$data, ret;
        return regeneratorRuntime_default()().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              setLoadingInput(true);
              _context2.prev = 1;
              list = [];
              i = 0;
            case 4:
              if (!(i < 10)) {
                _context2.next = 18;
                break;
              }
              _context2.next = 7;
              return (0,api/* getUserMrc20Balances */.hL)(btcAddress, network, i, 50);
            case 7:
              ret = _context2.sent;
              if (!(ret.code === 0 && Array.isArray((_ret$data = ret.data) === null || _ret$data === void 0 ? void 0 : _ret$data.list))) {
                _context2.next = 14;
                break;
              }
              list = [].concat(toConsumableArray_default()(list), toConsumableArray_default()(ret.data.list));
              if (!(ret.data.list.length < 50)) {
                _context2.next = 12;
                break;
              }
              return _context2.abrupt("break", 18);
            case 12:
              _context2.next = 15;
              break;
            case 14:
              return _context2.abrupt("break", 18);
            case 15:
              i++;
              _context2.next = 4;
              break;
            case 18:
              if (!didCancel) {
                setMrc20Info(list);
              }
              _context2.next = 25;
              break;
            case 21:
              _context2.prev = 21;
              _context2.t0 = _context2["catch"](1);
              console.log(_context2.t0);
              if (!didCancel) {
                setMrc20Info([]);
              }
            case 25:
              _context2.prev = 25;
              if (!didCancel) setLoadingInput(false);
              return _context2.finish(25);
            case 28:
            case "end":
              return _context2.stop();
          }
        }, _callee2, null, [[1, 21, 25, 28]]);
      }));
      return function fetchMrcBalances() {
        return _ref.apply(this, arguments);
      };
    }();
    fetchMrcBalances();
    return function () {
      didCancel = true;
    };
  }, [connected, actionType, network, btcAddress, mrc20OriginTokenId, setMrc20Info]);
  var inputRange = (0,react.useMemo)(function () {
    var minAmount = 0;
    var maxAmount = 0;
    if (AssetsInfo && asset) {
      try {
        var _calculateQuantityLim = (0,utils/* calculateQuantityLimitRange */.II)(AssetsInfo, asset);
        var _calculateQuantityLim2 = slicedToArray_default()(_calculateQuantityLim, 2);
        minAmount = _calculateQuantityLim2[0];
        maxAmount = _calculateQuantityLim2[1];
      } catch (_unused) {}
    }
    return {
      maxAmount: maxAmount,
      minAmount: minAmount
    };
  }, [asset, AssetsInfo]);
  var orderedQuickTiers = (0,react.useMemo)(function () {
    var slow = feeRates.find(function (t) {
      return t.label === "Slow";
    });
    var avg = feeRates.find(function (t) {
      return t.label === "Avg";
    });
    var fast = feeRates.find(function (t) {
      return t.label === "Fast";
    });
    return [slow, avg, fast].filter(Boolean);
  }, [feeRates]);
  var liveFeeBreakdown = (0,react.useMemo)(function () {
    return (0,utils/* computeScenarioFeeBreakdown */.LE)({
      protocolType: protocolType,
      bridgeType: bridgeType,
      userBtcFeeRate: feeRate,
      quote: feeQuote,
      defaultBtcRate: AssetsInfo === null || AssetsInfo === void 0 ? void 0 : AssetsInfo.feeBtc
    });
  }, [protocolType, bridgeType, feeRate, feeQuote, AssetsInfo]);

  /**
   * Dual-chain native gas & bridge fee pre-flight check:
   * - Mint: checks BTC (and MRC20 token balance); allows 0 SPACE new users.
   * - Redeem: checks MVC FT balance AND MVC SPACE balance AND BTC balance before allowing Submit!
   */
  var balCheck = (0,react.useMemo)(function () {
    var _userBal$btcSats, _userBal$spaceSats;
    if (!connected || !asset || !amount || Number(amount) <= 0) return "";
    var decAmount;
    try {
      decAmount = new decimal/* default */.A(String(amount));
      if (decAmount.lte(0)) return "";
    } catch (_unused2) {
      return "";
    }
    var btcSats = Number((_userBal$btcSats = userBal.btcSats) !== null && _userBal$btcSats !== void 0 ? _userBal$btcSats : 0);
    var spaceSats = Number((_userBal$spaceSats = userBal.spaceSats) !== null && _userBal$spaceSats !== void 0 ? _userBal$spaceSats : 0);
    var btcRate = liveFeeBreakdown.btcRate,
      btcServiceFeeSats = liveFeeBreakdown.btcServiceFeeSats,
      mvcServiceFeeSats = liveFeeBreakdown.mvcServiceFeeSats,
      estMinerBtcSats = liveFeeBreakdown.estMinerBtcSats,
      estMinerMvcSats = liveFeeBreakdown.estMinerMvcSats,
      totalOutlayBtcSats = liveFeeBreakdown.totalOutlayBtcSats,
      totalOutlayMvcSats = liveFeeBreakdown.totalOutlayMvcSats;
    if (bridgeType === "mint") {
      if (protocolType === "btc") {
        var principalSats = Number((0,utils/* amountRaw */.Zc)(decAmount.toFixed(), 8));
        var requiredBtcSats = principalSats + totalOutlayBtcSats;
        if (btcSats < requiredBtcSats) {
          return "Insufficient BTC balance: need ~".concat((0,utils/* formatSat */.Q0)(requiredBtcSats, 8), " BTC (amount + ").concat((0,utils/* formatSatsInt */.sD)(btcServiceFeeSats), " Sats service fee + ~").concat((0,utils/* formatSatsInt */.sD)(estMinerBtcSats), " Sats miner fee @ ").concat(btcRate, " sat/vB), available ").concat(userBal.btc || "0", " BTC.");
        }
        return "";
      }
      if (protocolType === "mrc20") {
        if (decAmount.gt(new decimal/* default */.A(String(sendBal || "0")))) {
          return "Insufficient ".concat(asset.originSymbol, " balance.");
        }
        var _requiredBtcSats = totalOutlayBtcSats;
        if (btcSats < _requiredBtcSats) {
          return "Insufficient BTC for fees: need ~".concat((0,utils/* formatSatsInt */.sD)(_requiredBtcSats), " Sats (").concat((0,utils/* formatSatsInt */.sD)(btcServiceFeeSats), " Sats service fee + ~").concat((0,utils/* formatSatsInt */.sD)(estMinerBtcSats), " Sats miner fee & postage @ ").concat(btcRate, " sat/vB), available ").concat((0,utils/* formatSatsInt */.sD)(btcSats), " Sats.");
        }
        return "";
      }
    }
    if (bridgeType === "redeem") {
      if (decAmount.gt(new decimal/* default */.A(String(sendBal || "0")))) {
        return "Insufficient ".concat(asset.targetSymbol, " balance.");
      }
      var requiredSpaceSats = totalOutlayMvcSats;
      if (spaceSats < requiredSpaceSats) {
        return "Insufficient MVC SPACE for Redeem: need ~".concat((0,utils/* formatSat */.Q0)(requiredSpaceSats, 8), " SPACE (").concat((0,utils/* formatSat */.Q0)(mvcServiceFeeSats, 8), " SPACE service fee + ~").concat((0,utils/* formatSat */.Q0)(estMinerMvcSats, 8), " SPACE network miner fee), available ").concat(userBal.space || "0", " SPACE.");
      }
      var _requiredBtcSats2 = totalOutlayBtcSats;
      if (btcSats < _requiredBtcSats2) {
        return "Insufficient BTC for Redeem: need ~".concat((0,utils/* formatSatsInt */.sD)(_requiredBtcSats2), " Sats (").concat((0,utils/* formatSatsInt */.sD)(btcServiceFeeSats), " Sats service fee + ~").concat((0,utils/* formatSatsInt */.sD)(estMinerBtcSats), " Sats miner fee & postage @ ").concat(btcRate, " sat/vB), available ").concat((0,utils/* formatSatsInt */.sD)(btcSats), " Sats.");
      }
    }
    return "";
  }, [connected, asset, amount, userBal, liveFeeBreakdown, bridgeType, protocolType, sendBal]);
  var handleQuickPercent = function handleQuickPercent(ratio) {
    if (!asset) return;
    var total = new decimal/* default */.A(String(sendBal || "0"));
    if (total.lte(0)) {
      onInputChange("0");
      return;
    }
    if (bridgeType === "mint" && protocolType === "btc" && ratio === 1) {
      var reserveBtc = new decimal/* default */.A(liveFeeBreakdown.btcServiceFeeSats + Math.ceil(180 * liveFeeBreakdown.btcRate)).div(1e8);
      var maxSend = decimal/* default */.A.max(0, total.minus(reserveBtc));
      onInputChange(maxSend.toDP(assetMaxDecimals, decimal/* default */.A.ROUND_DOWN).toString());
      return;
    }
    var target = total.mul(ratio).toDP(assetMaxDecimals, decimal/* default */.A.ROUND_DOWN).toString();
    onInputChange(target);
  };
  var unsupportedBtcAddrMsg = (0,react.useMemo)(function () {
    if (!connected || !btcAddress) return "";
    try {
      var addrType = (0,utils/* determineAddressInfo */.AG)(btcAddress).toUpperCase();
      if (!wrapping/* supportRedeemAddressType */.EX.includes(addrType)) {
        return "Unsupported BTC address type (Nested Segwit / P2SH 3...). Please switch your BTC address in Metalet to Native Segwit (bc1q...), Taproot (bc1p...), or Legacy (1...).";
      }
    } catch (_unused3) {
      return "Invalid or unsupported BTC wallet address.";
    }
    return "";
  }, [connected, btcAddress]);
  var singleMintCapMsg = (0,react.useMemo)(function () {
    if (bridgeType !== "mint" || protocolType !== "mrc20" || !asset || !amount || Number(amount) <= 0) {
      return "";
    }
    var capStr = feeQuote === null || feeQuote === void 0 ? void 0 : feeQuote.maxSingleMintAmount;
    if (capStr === undefined || capStr === null || capStr === "") return "";
    try {
      var decAmt = new decimal/* default */.A(String(amount));
      var decCap = new decimal/* default */.A(String(capStr));
      if (decAmt.gt(decCap)) {
        return "Single-order Mint limit is ".concat(capStr, " ").concat(asset.originSymbol, " (current lock-pool UTXO cap). Please split into smaller orders.");
      }
    } catch (_unused4) {}
    return "";
  }, [bridgeType, protocolType, asset, amount, feeQuote === null || feeQuote === void 0 ? void 0 : feeQuote.maxSingleMintAmount]);
  var isRedeemPaused = (0,react.useMemo)(function () {
    return bridgeType === "redeem" && (asset === null || asset === void 0 ? void 0 : asset.isEnableRedeem) === false;
  }, [bridgeType, asset]);
  var redeemPausedMessage = "系统升级中，请稍后再试";
  var redeem = /*#__PURE__*/function () {
    var _ref2 = asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee3() {
      var _yield$checkWalletAdd, status, addrErr, addressInfo, addressType, errMsg, replenishMsg;
      return regeneratorRuntime_default()().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            if (!isRedeemPaused) {
              _context3.next = 3;
              break;
            }
            message/* default */.Ay.warning(redeemPausedMessage);
            return _context3.abrupt("return");
          case 3:
            if (!(!btcAddress || !asset || !network)) {
              _context3.next = 5;
              break;
            }
            return _context3.abrupt("return");
          case 5:
            _context3.prev = 5;
            setSubmitting(true);
            _context3.next = 9;
            return (0,psbtBuild/* checkWalletAddress */.SB)(btcAddress);
          case 9:
            _yield$checkWalletAdd = _context3.sent;
            status = _yield$checkWalletAdd.status;
            addrErr = _yield$checkWalletAdd.message;
            if (status) {
              _context3.next = 14;
              break;
            }
            throw new Error(addrErr);
          case 14:
            addressInfo = (0,utils/* determineAddressInfo */.AG)(btcAddress);
            addressType = addressInfo.toUpperCase();
            if (wrapping/* supportRedeemAddressType */.EX.includes(addressType)) {
              _context3.next = 18;
              break;
            }
            throw new Error("Unsupported BTC address type (P2SH/3...). Please switch to Native Segwit (bc1q), Taproot (bc1p), or Legacy (1...) in Metalet.");
          case 18:
            if (!(protocolType === "btc")) {
              _context3.next = 23;
              break;
            }
            _context3.next = 21;
            return (0,wrapping/* redeemBtc */.qO)((0,utils/* amountRaw */.Zc)(String(amount), asset.decimals), asset, addressType, network, AssetsInfo, feeRate);
          case 21:
            _context3.next = 26;
            break;
          case 23:
            if (!(protocolType === "mrc20")) {
              _context3.next = 26;
              break;
            }
            _context3.next = 26;
            return (0,wrapping/* redeemMrc20 */.rP)((0,utils/* amountRaw */.Zc)(String(amount), asset.decimals - asset.trimDecimals), asset, addressType, network, AssetsInfo, feeRate);
          case 26:
            setSuccessVisible(true);
            _context3.next = 29;
            return getBal(true);
          case 29:
            _context3.next = 45;
            break;
          case 31:
            _context3.prev = 31;
            _context3.t0 = _context3["catch"](5);
            console.log(_context3.t0);
            errMsg = (0,wrapping/* extractApiErrorMessage */.VR)(_context3.t0);
            if (!(errMsg === "canceled")) {
              _context3.next = 38;
              break;
            }
            message/* default */.Ay.info("Signing canceled");
            return _context3.abrupt("return");
          case 38:
            replenishMsg = (feeQuote === null || feeQuote === void 0 ? void 0 : feeQuote.hotVaultReplenishingMessage) || "系统冷钱包正在补充中，请稍后尝试";
            if (!(errMsg === replenishMsg || errMsg.includes("冷钱包正在补充"))) {
              _context3.next = 44;
              break;
            }
            setConfirmProps(defaultConfirmProps);
            setErrorMsg(errMsg);
            message/* default */.Ay.warning(errMsg);
            return _context3.abrupt("return");
          case 44:
            message/* default */.Ay.error(errMsg);
          case 45:
            _context3.prev = 45;
            setSubmitting(false);
            return _context3.finish(45);
          case 48:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[5, 31, 45, 48]]);
    }));
    return function redeem() {
      return _ref2.apply(this, arguments);
    };
  }();

  // Full Sunset Mode on octopus.space: ALL BTC -> MVC minting (BTC & MRC20) is permanently disabled.
  // Only MVC -> BTC redemption (WBTC -> BTC and legacy MVC FT -> MRC20) remains open here.
  var isMintPaused = (0,react.useMemo)(function () {
    if (bridgeType === "mint") return true;
    return false;
  }, [bridgeType]);
  var mintPausedMessage = (0,react.useMemo)(function () {
    return (AssetsInfo === null || AssetsInfo === void 0 ? void 0 : AssetsInfo.mintPausedMessage) || "Octopus Bridge is in redeem-only sunset mode. All BTC → MVC bridging has migrated to metaid.market/bridge.";
  }, [AssetsInfo]);
  var mint = /*#__PURE__*/function () {
    var _ref3 = asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee4() {
      var _yield$checkWalletAdd2, status, addrErr, addressInfo, addressType, errMsg;
      return regeneratorRuntime_default()().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (!isMintPaused) {
              _context4.next = 3;
              break;
            }
            message/* default */.Ay.warning(mintPausedMessage);
            return _context4.abrupt("return");
          case 3:
            if (!(!btcAddress || !asset || !network || !AssetsInfo)) {
              _context4.next = 5;
              break;
            }
            return _context4.abrupt("return");
          case 5:
            _context4.prev = 5;
            setSubmitting(true);
            _context4.next = 9;
            return (0,psbtBuild/* checkWalletAddress */.SB)(btcAddress);
          case 9:
            _yield$checkWalletAdd2 = _context4.sent;
            status = _yield$checkWalletAdd2.status;
            addrErr = _yield$checkWalletAdd2.message;
            if (status) {
              _context4.next = 14;
              break;
            }
            throw new Error(addrErr);
          case 14:
            addressInfo = (0,utils/* determineAddressInfo */.AG)(btcAddress);
            addressType = addressInfo.toUpperCase();
            if (wrapping/* supportRedeemAddressType */.EX.includes(addressType)) {
              _context4.next = 18;
              break;
            }
            throw new Error("Unsupported BTC address type (P2SH/3...). Please switch to Native Segwit (bc1q), Taproot (bc1p), or Legacy (1...) in Metalet.");
          case 18:
            if (!(protocolType === "btc")) {
              _context4.next = 23;
              break;
            }
            _context4.next = 21;
            return (0,wrapping/* mintBtc */.gb)((0,utils/* amountRaw */.Zc)(String(amount), 8), asset, addressType, network, AssetsInfo, feeRate);
          case 21:
            _context4.next = 26;
            break;
          case 23:
            if (!(protocolType === "mrc20")) {
              _context4.next = 26;
              break;
            }
            _context4.next = 26;
            return (0,wrapping/* mintMrc20 */.l8)(String(amount), asset, addressType, network, AssetsInfo, feeRate);
          case 26:
            setSuccessVisible(true);
            _context4.next = 29;
            return getBal(true);
          case 29:
            _context4.next = 39;
            break;
          case 31:
            _context4.prev = 31;
            _context4.t0 = _context4["catch"](5);
            console.log(_context4.t0);
            errMsg = (0,wrapping/* extractApiErrorMessage */.VR)(_context4.t0);
            if (!(errMsg === "canceled")) {
              _context4.next = 38;
              break;
            }
            message/* default */.Ay.info("Signing canceled");
            return _context4.abrupt("return");
          case 38:
            message/* default */.Ay.error(errMsg);
          case 39:
            _context4.prev = 39;
            setSubmitting(false);
            return _context4.finish(39);
          case 42:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[5, 31, 39, 42]]);
    }));
    return function mint() {
      return _ref3.apply(this, arguments);
    };
  }();
  var conditions = (0,react.useMemo)(function () {
    return [{
      condition: isMintPaused,
      text: mintPausedMessage,
      type: "primary",
      onClick: function onClick() {
        message/* default */.Ay.warning(mintPausedMessage);
      }
    }, {
      condition: isRedeemPaused,
      text: redeemPausedMessage,
      type: "primary",
      onClick: function onClick() {
        message/* default */.Ay.warning(redeemPausedMessage);
      }
    }, {
      condition: Boolean(unsupportedBtcAddrMsg),
      text: "Switch BTC Address Type",
      type: "primary",
      danger: true,
      onClick: function onClick() {
        message/* default */.Ay.warning(unsupportedBtcAddrMsg);
      }
    }, {
      condition: !amount || Number(amount) <= 0,
      text: "Enter Amount",
      type: "primary",
      onClick: function onClick() {}
    }, {
      condition: Boolean(ErrorMsg),
      text: ErrorMsg,
      type: "primary",
      onClick: function onClick() {
        message/* default */.Ay.warning(ErrorMsg);
      }
    }, {
      condition: Boolean(singleMintCapMsg),
      text: "Exceeds Single-Order Limit",
      type: "primary",
      danger: true,
      onClick: function onClick() {
        message/* default */.Ay.warning(singleMintCapMsg);
      }
    }, {
      condition: Boolean(balCheck),
      text: "Insufficient Balance",
      type: "primary",
      danger: true,
      onClick: function onClick() {
        message/* default */.Ay.warning(balCheck);
      }
    }];
  }, [ErrorMsg, amount, balCheck, isMintPaused, isRedeemPaused, mintPausedMessage, singleMintCapMsg, unsupportedBtcAddrMsg]);
  var handleSubmit = function handleSubmit() {
    if (bridgeType === "mint") return mint();
    if (bridgeType === "redeem") return redeem();
  };
  var handleConfirm = function handleConfirm() {
    if (isMintPaused) {
      message/* default */.Ay.warning(mintPausedMessage);
      return;
    }
    if (isRedeemPaused) {
      message/* default */.Ay.warning(redeemPausedMessage);
      return;
    }
    if (unsupportedBtcAddrMsg) {
      message/* default */.Ay.warning(unsupportedBtcAddrMsg);
      return;
    }
    if (singleMintCapMsg) {
      message/* default */.Ay.warning(singleMintCapMsg);
      return;
    }
    if (balCheck) {
      message/* default */.Ay.warning(balCheck);
      return;
    }
    setConfirmProps({
      show: true,
      amount: amount,
      reciveAmount: String(reciveAmount),
      minerFee: String(feeInfo.minerFee || liveFeeBreakdown.minerFeeText),
      bridgeFee: String(feeInfo.bridgeFee || liveFeeBreakdown.serviceFeeText),
      totalFee: String(feeInfo.totalFee || liveFeeBreakdown.totalFeeText),
      serviceFeeTooltip: feeInfo.serviceFeeTooltip || liveFeeBreakdown.serviceFeeTooltip,
      minerFeeBreakdown: feeInfo.minerFeeBreakdown || liveFeeBreakdown.minerFeeBreakdown,
      handleSubmit: handleSubmit,
      onClose: function onClose() {
        setConfirmProps(defaultConfirmProps);
      }
    });
  };
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: "wrapPage",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(es_alert/* default */.A, {
      type: "warning",
      showIcon: true,
      style: {
        maxWidth: 580,
        width: "100%",
        margin: "0 auto 16px",
        borderRadius: 12,
        background: "rgba(247, 147, 26, 0.12)",
        border: "1px solid rgba(247, 147, 26, 0.45)"
      },
      message: /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        style: {
          fontWeight: 600,
          color: "#FFD180"
        },
        children: "Octopus Bridge Sunset Notice \u2014 WBTC v3 Redeem-Only Mode (MVC \u2192 BTC)"
      }),
      description: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        style: {
          color: "rgba(255,255,255,0.85)",
          fontSize: 13,
          lineHeight: 1.55
        },
        children: ["All ", /*#__PURE__*/(0,jsx_runtime.jsx)("b", {
          children: "BTC \u2192 MVC"
        }), " and ", /*#__PURE__*/(0,jsx_runtime.jsx)("b", {
          children: "MRC20"
        }), " bridging has permanently migrated to", " ", /*#__PURE__*/(0,jsx_runtime.jsx)("a", {
          href: "https://metaid.market/bridge",
          target: "_blank",
          rel: "noreferrer",
          style: {
            color: "#d4f66b",
            fontWeight: 600,
            textDecoration: "underline"
          },
          children: "metaid.market/bridge"
        }), ". Existing ", /*#__PURE__*/(0,jsx_runtime.jsx)("b", {
          children: "WBTC (v3)"
        }), " holders can redeem ", /*#__PURE__*/(0,jsx_runtime.jsx)("b", {
          children: "WBTC \u2192 BTC (1:1)"
        }), " here. For sunset security, every redemption requires ", /*#__PURE__*/(0,jsx_runtime.jsx)("b", {
          children: "manual operator review"
        }), " after MVC confirmation before BTC payout is broadcast."]
      })
    }), hasMrc20Assets && /*#__PURE__*/(0,jsx_runtime.jsx)(segmented/* default */.A, {
      className: "protocolSegmented",
      value: protocolType,
      onChange: function onChange(value) {
        setProtocolType(value);
        resetInput();
      },
      options: SegOptions,
      size: screens.xs ? "middle" : "large",
      block: true
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(card/* default */.A, {
      className: "wrappingCard",
      id: "wrapping",
      loading: !AssetsInfo,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)(spin/* default */.A, {
        spinning: !AssetsInfo,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "title",
          children: [hasMrc20Assets ? "Legacy Redemption (MVC → BTC)" : "WBTC v3 Redemption (MVC → BTC)", /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: "imgwrap",
            style: {
              background: colorBgBase,
              borderRadius: borderRadius
            },
            onClick: handleHistory,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
              src: assets_history,
              alt: ""
            })
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(SwitchChain, {}), asset && /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "assets",
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "send inputCardWrap",
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "label",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "You send"
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)(space/* default */.A, {
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "tag",
                  style: {
                    background: colorBgBase,
                    borderRadius: borderRadiusSM
                  },
                  onClick: function onClick() {
                    return handleQuickPercent(0.25);
                  },
                  children: "25%"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "tag",
                  style: {
                    background: colorBgBase,
                    borderRadius: borderRadiusSM
                  },
                  onClick: function onClick() {
                    return handleQuickPercent(0.5);
                  },
                  children: "50%"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "tag",
                  style: {
                    background: colorBgBase,
                    borderRadius: borderRadiusSM
                  },
                  onClick: function onClick() {
                    return handleQuickPercent(1);
                  },
                  children: "Max"
                })]
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "inputCard",
              style: {
                background: colorBgBase,
                borderRadius: borderRadius
              },
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dropdown/* default */.A, {
                dropdownRender: function dropdownRender() {
                  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                    style: {
                      marginTop: -100,
                      paddingTop: 100
                    },
                    onMouseLeave: function onMouseLeave() {
                      return setSelectAssetVisible(undefined);
                    },
                    children: /*#__PURE__*/(0,jsx_runtime.jsx)(SelectAsset, {
                      type: bridgeType === "mint" ? "origin" : "target",
                      onChange: function onChange(_asset) {
                        setAsset(_asset);
                        setSelectAssetVisible(undefined);
                        resetInput();
                      }
                    })
                  });
                },
                open: selectAssetVisible === "send",
                placement: "bottomLeft",
                autoAdjustOverflow: false,
                children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  onClick: function onClick() {
                    setSelectAssetVisible("send");
                  },
                  style: {
                    cursor: "pointer"
                  },
                  className: "tokenInputWrap",
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_InputToken, {
                    asset: asset,
                    position: "send",
                    bridgeType: bridgeType
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                    className: selectAssetVisible === "send" ? "spanRotate" : "spanReset",
                    children: /*#__PURE__*/(0,jsx_runtime.jsx)(DownOutlined/* default */.A, {})
                  })]
                })
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: "inputWrap",
                children: /*#__PURE__*/(0,jsx_runtime.jsx)(input_number/* default */.A, {
                  className: "input",
                  onChange: onInputChange,
                  value: amount,
                  stringMode: true,
                  variant: "borderless",
                  controls: false
                })
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "bal",
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                className: "balPrimary",
                children: ["Balance: ", /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: loadingInput ? "..." : sendBal
                }), " ", bridgeType === "mint" ? asset.originSymbol : asset.targetSymbol]
              }), connected && bridgeType === "redeem" && /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                className: "balGasTag",
                children: ["Gas: ", userBal.space || "0", " SPACE \xB7", " ", (0,utils/* formatSatsInt */.sD)((_userBal$btcSats2 = userBal.btcSats) !== null && _userBal$btcSats2 !== void 0 ? _userBal$btcSats2 : 0), " Sats"]
              }), connected && bridgeType === "mint" && protocolType === "mrc20" && /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                className: "balGasTag",
                children: ["BTC Gas: ", (0,utils/* formatSatsInt */.sD)((_userBal$btcSats3 = userBal.btcSats) !== null && _userBal$btcSats3 !== void 0 ? _userBal$btcSats3 : 0), " Sats"]
              })]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "recive inputCardWrap",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: "label",
              children: /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "You receive (1:1 Full Amount)"
              })
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "inputCard",
              style: {
                background: colorBgBase,
                borderRadius: borderRadius
              },
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dropdown/* default */.A, {
                dropdownRender: function dropdownRender() {
                  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                    style: {
                      marginTop: -100,
                      paddingTop: 100
                    },
                    onMouseLeave: function onMouseLeave() {
                      return setSelectAssetVisible(undefined);
                    },
                    children: /*#__PURE__*/(0,jsx_runtime.jsx)(SelectAsset, {
                      type: bridgeType === "redeem" ? "origin" : "target",
                      onChange: function onChange(_asset) {
                        setAsset(_asset);
                        setSelectAssetVisible(undefined);
                        resetInput();
                      }
                    })
                  });
                },
                open: selectAssetVisible === "recive",
                placement: "bottomLeft",
                autoAdjustOverflow: false,
                children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  onClick: function onClick() {
                    setSelectAssetVisible("recive");
                  },
                  style: {
                    cursor: "pointer"
                  },
                  className: "tokenInputWrap",
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_InputToken, {
                    asset: asset,
                    position: "recive",
                    bridgeType: bridgeType
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                    className: selectAssetVisible === "recive" ? "spanRotate" : "spanReset",
                    children: /*#__PURE__*/(0,jsx_runtime.jsx)(DownOutlined/* default */.A, {})
                  })]
                })
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: "inputWrap",
                children: /*#__PURE__*/(0,jsx_runtime.jsx)(input_number/* default */.A, {
                  className: "input",
                  value: reciveAmount,
                  stringMode: true,
                  variant: "borderless",
                  controls: false,
                  disabled: true
                })
              })]
            })]
          })]
        }), asset && /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "range",
          children: [inputRange.maxAmount > 0 && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "item",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "label",
                children: "Minimum Bridging Quantity"
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                className: "value",
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)(NumberFormat/* default */.A, {
                  value: inputRange.minAmount,
                  precision: assetMaxDecimals
                }), " ", bridgeType === "mint" ? asset.originSymbol : asset.targetSymbol]
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "item",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "label",
                children: "Maximum Bridging Quantity"
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                className: "value",
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)(NumberFormat/* default */.A, {
                  value: inputRange.maxAmount,
                  precision: assetMaxDecimals
                }), " ", bridgeType === "mint" ? asset.originSymbol : asset.targetSymbol]
              })]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "feeSelectorBox",
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "feeSelectorHeader",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "feeSelectorTitle",
                children: "BTC Fee Rate"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "mvcSubBadge",
                children: "MVC \xB7 1 sat/B"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "feeChipGroup",
              children: [orderedQuickTiers.map(function (tier) {
                var active = feeRateType === tier.label;
                return /*#__PURE__*/(0,jsx_runtime.jsxs)("button", {
                  type: "button",
                  className: "feeChip ".concat(active ? "active" : ""),
                  onClick: function onClick() {
                    return selectFeeRatePlan(tier.label);
                  },
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "chipLabel",
                    children: tier.label
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "chipVal",
                    children: tier.value
                  })]
                }, tier.label);
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("button", {
                type: "button",
                className: "feeChip customChip ".concat(feeRateType === "Custom" ? "active" : ""),
                onClick: function onClick() {
                  return setFeeRateModalVisible(true);
                },
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "chipLabel",
                  children: "Custom"
                }), feeRateType === "Custom" ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "chipVal",
                  children: feeRate
                }) : /*#__PURE__*/(0,jsx_runtime.jsx)(EditOutlined/* default */.A, {
                  className: "chipEditIcon"
                })]
              })]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "feeInfoBox",
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "item feeRow",
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                className: "label feeLabelWithHelp",
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "desktopFeeLabel",
                  children: "Bridge Service Fee"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "mobileFeeLabel",
                  children: "Service Fee"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)(tooltip/* default */.A, {
                  trigger: ["hover", "click"],
                  title: liveFeeBreakdown.serviceFeeTooltip,
                  overlayInnerStyle: {
                    maxWidth: "min(330px, calc(100vw - 24px))",
                    background: "#14124a",
                    border: "1px solid rgba(110, 102, 250, 0.45)",
                    fontSize: 12
                  },
                  children: /*#__PURE__*/(0,jsx_runtime.jsx)(QuestionCircleOutlined/* default */.A, {
                    className: "feeHelpIcon"
                  })
                })]
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "value feeValue",
                children: liveFeeBreakdown.serviceFeeText
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "item feeRow",
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                className: "label feeLabelWithHelp",
                children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                  className: "desktopFeeLabel",
                  children: ["Est. Network Miner Fee (", liveFeeBreakdown.btcRate, " sat/vB)"]
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                  className: "mobileFeeLabel",
                  children: ["Miner Fee (", liveFeeBreakdown.btcRate, " sat/vB)"]
                }), /*#__PURE__*/(0,jsx_runtime.jsx)(tooltip/* default */.A, {
                  trigger: ["hover", "click"],
                  title: /*#__PURE__*/(0,jsx_runtime.jsx)(MinerFeeBreakdownOverlay, {
                    items: liveFeeBreakdown.minerFeeBreakdown,
                    total: liveFeeBreakdown.minerFeeText
                  }),
                  overlayInnerStyle: {
                    maxWidth: "min(360px, calc(100vw - 24px))",
                    background: "#14124a",
                    border: "1px solid rgba(110, 102, 250, 0.45)",
                    padding: "10px 12px"
                  },
                  children: /*#__PURE__*/(0,jsx_runtime.jsx)(QuestionCircleOutlined/* default */.A, {
                    className: "feeHelpIcon"
                  })
                })]
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "value feeValue",
                children: liveFeeBreakdown.minerFeeText
              })]
            })]
          })]
        }), bridgeType === "redeem" && protocolType === "btc" && (feeQuote === null || feeQuote === void 0 ? void 0 : feeQuote.manualReviewRequired) && /*#__PURE__*/(0,jsx_runtime.jsx)(es_alert/* default */.A, {
          message: "Manual Review Payout",
          description: feeQuote.manualReviewPendingMessage || "Your WBTC v3 redemption will enter manual security review after MVC confirmation. BTC will be sent to your address once approved by operators.",
          type: "info",
          style: {
            marginTop: 20
          },
          showIcon: true
        }), isMintPaused && /*#__PURE__*/(0,jsx_runtime.jsx)(es_alert/* default */.A, {
          message: mintPausedMessage,
          type: "warning",
          style: {
            marginTop: 20
          },
          showIcon: true
        }), isRedeemPaused && /*#__PURE__*/(0,jsx_runtime.jsx)(es_alert/* default */.A, {
          message: redeemPausedMessage,
          type: "warning",
          style: {
            marginTop: 20
          },
          showIcon: true
        }), unsupportedBtcAddrMsg && /*#__PURE__*/(0,jsx_runtime.jsx)(es_alert/* default */.A, {
          message: unsupportedBtcAddrMsg,
          type: "warning",
          style: {
            marginTop: 20
          },
          showIcon: true
        }), singleMintCapMsg && /*#__PURE__*/(0,jsx_runtime.jsx)(es_alert/* default */.A, {
          message: singleMintCapMsg,
          type: "warning",
          style: {
            marginTop: 20
          },
          showIcon: true
        }), balCheck && /*#__PURE__*/(0,jsx_runtime.jsx)(es_alert/* default */.A, {
          message: balCheck,
          type: "warning",
          style: {
            marginTop: 20
          },
          showIcon: true
        }), ErrorMsg && /*#__PURE__*/(0,jsx_runtime.jsx)(es_alert/* default */.A, {
          message: ErrorMsg,
          type: "warning",
          style: {
            marginTop: 20
          },
          showIcon: true
        }), asset && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: "submitWrap",
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_FormButton, {
            conditions: conditions,
            onClick: handleConfirm,
            children: "Bridge"
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(History, {
          show: historyVisible,
          onClose: function onClose() {
            return setHistoryVisible(false);
          },
          protocolType: protocolType,
          bridgeType: bridgeType
        })]
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(Summary, objectSpread2_default()(objectSpread2_default()({}, confrimProps), {}, {
      handleSubmit: handleSubmit,
      submitting: submitting
    })), /*#__PURE__*/(0,jsx_runtime.jsx)(SuccessModel, {
      show: successVisible,
      onClose: function onClose() {
        setSuccessVisible(false);
        resetInput();
        setConfirmProps(defaultConfirmProps);
        setHistoryVisible(true);
      }
    })]
  });
});
__webpack_require__.dn(pages_wrapping);

/***/ })

}]);