/**
 * @file 类型判断工具函数 - 包含各种数据类型的检测和判断函数
 * @memberof wjs-js-toolkit
 */

/**
 * 判断是否为 undefined
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为 undefined
 * wjs created by 2015-06-10
 */
function wjs_isUndefined(value) {
  return typeof value === 'undefined'
}

/**
 * 判断是否为 null
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为 null
 * wjs created by 2015-06-10
 */
function wjs_isNull(value) {
  return value === null
}

/**
 * 判断是否为 undefined 或 null
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为空
 * wjs created by 2015-06-15
 */
function wjs_isEmpty(value) {
  return wjs_isUndefined(value) || wjs_isNull(value)
}

/**
 * 判断是否为布尔值
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为布尔值
 * wjs created by 2015-06-20
 */
function wjs_isBoolean(value) {
  return typeof value === 'boolean'
}

/**
 * 判断是否为数字
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为数字
 * wjs created by 2015-06-20
 */
function wjs_isNumber(value) {
  return typeof value === 'number' && !isNaN(value) && isFinite(value)
}

/**
 * 判断是否为整数
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为整数
 * wjs created by 2015-07-05
 */
function wjs_isInteger(value) {
  return wjs_isNumber(value) && Math.floor(value) === value
}

/**
 * 判断是否为字符串
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为字符串
 * wjs created by 2015-07-10
 */
function wjs_isString(value) {
  return typeof value === 'string'
}

/**
 * 判断是否为函数
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为函数
 * wjs created by 2015-07-15
 */
function wjs_isFunction(value) {
  return typeof value === 'function'
}

/**
 * 判断是否为对象
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为对象
 * wjs created by 2015-07-20
 */
function wjs_isObject(value) {
  return value !== null && typeof value === 'object'
}

/**
 * 判断是否为数组
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为数组
 * wjs created by 2015-08-01
 */
function wjs_isArray(value) {
  if (Array.isArray) {
    return Array.isArray(value)
  }
  return Object.prototype.toString.call(value) === '[object Array]'
}

/**
 * 判断是否为日期对象
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为日期对象
 * wjs created by 2015-08-10
 */
function wjs_isDate(value) {
  return Object.prototype.toString.call(value) === '[object Date]'
}

/**
 * 判断是否为正则表达式
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为正则表达式
 * wjs created by 2015-08-15
 */
function wjs_isRegExp(value) {
  return Object.prototype.toString.call(value) === '[object RegExp]'
}

/**
 * 判断是否为 Error 对象
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为 Error 对象
 * wjs created by 2015-09-01
 */
function wjs_isError(value) {
  return Object.prototype.toString.call(value) === '[object Error]'
}

/**
 * 判断是否为 Symbol
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为 Symbol
 * wjs created by 2018-03-15
 */
function wjs_isSymbol(value) {
  return typeof value === 'symbol'
}

/**
 * 判断是否为 Map
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为 Map
 * wjs created by 2018-04-01
 */
function wjs_isMap(value) {
  return Object.prototype.toString.call(value) === '[object Map]'
}

/**
 * 判断是否为 Set
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为 Set
 * wjs created by 2018-04-05
 */
function wjs_isSet(value) {
  return Object.prototype.toString.call(value) === '[object Set]'
}

/**
 * 判断是否为 Promise
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为 Promise
 * wjs created by 2018-05-10
 */
function wjs_isPromise(value) {
  return wjs_isObject(value) && wjs_isFunction(value.then) && wjs_isFunction(value.catch)
}

/**
 * 判断是否为原始值类型
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为原始值
 * wjs created by 2019-02-20
 */
function wjs_isPrimitive(value) {
  return (
    wjs_isUndefined(value) ||
    wjs_isNull(value) ||
    wjs_isBoolean(value) ||
    wjs_isNumber(value) ||
    wjs_isString(value) ||
    wjs_isSymbol(value)
  )
}

/**
 * 判断是否为纯对象（普通对象）
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为纯对象
 * wjs created by 2019-03-01
 */
function wjs_isPlainObject(value) {
  if (!wjs_isObject(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === null || proto === Object.prototype
}

/**
 * 获取数据类型的字符串表示
 * @param {*} value - 待检测值
 * @returns {string} 类型字符串
 * wjs created by 2020-01-15
 */
function wjs_getType(value) {
  if (wjs_isUndefined(value)) return 'undefined'
  if (wjs_isNull(value)) return 'null'
  if (wjs_isBoolean(value)) return 'boolean'
  if (wjs_isNumber(value)) return 'number'
  if (wjs_isString(value)) return 'string'
  if (wjs_isSymbol(value)) return 'symbol'
  if (wjs_isArray(value)) return 'array'
  if (wjs_isDate(value)) return 'date'
  if (wjs_isRegExp(value)) return 'regexp'
  if (wjs_isError(value)) return 'error'
  if (wjs_isMap(value)) return 'map'
  if (wjs_isSet(value)) return 'set'
  if (wjs_isPromise(value)) return 'promise'
  if (wjs_isPlainObject(value)) return 'object'
  if (wjs_isFunction(value)) return 'function'
  return 'unknown'
}

/**
 * 判断是否为空值（undefined/null/空字符串/空数组/空对象）
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为空值
 * wjs created by 2021-05-20
 */
function wjs_isBlank(value) {
  if (wjs_isEmpty(value)) return true
  if (wjs_isString(value)) return value.trim() === ''
  if (wjs_isArray(value)) return value.length === 0
  if (wjs_isPlainObject(value)) return Object.keys(value).length === 0
  if (wjs_isMap(value) || wjs_isSet(value)) return value.size === 0
  return false
}

/**
 * 判断两个值是否相等（浅层比较）
 * @param {*} a - 第一个值
 * @param {*} b - 第二个值
 * @returns {boolean} 是否相等
 * wjs created by 2022-03-10
 */
function wjs_isEqual(a, b) {
  if (a === b) return true
  if (wjs_isNaN(a) && wjs_isNaN(b)) return true
  return false
}

/**
 * 判断是否为 JSON 字符串
 * @param {string} str - 待检测字符串
 * @returns {boolean} 是否为 JSON 字符串
 * wjs created by 2023-08-25
 */
function wjs_isJsonString(str) {
  if (!wjs_isString(str)) return false
  try {
    JSON.parse(str)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 判断是否为 DOM 元素
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为 DOM 元素
 * wjs created by 2024-01-15
 */
function wjs_isElement(value) {
  return wjs_isObject(value) && value.nodeType === 1
}

/**
 * 判断是否为类数组对象
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为类数组
 * wjs created by 2025-06-30
 */
function wjs_isArrayLike(value) {
  if (!wjs_isObject(value)) return false
  const length = value.length
  return wjs_isNumber(length) && length >= 0 && length < Infinity
}

/**
 * 判断是否为异步函数
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为异步函数
 * wjs created by 2026-02-10
 */
function wjs_isAsyncFunction(value) {
  return Object.prototype.toString.call(value) === '[object AsyncFunction]'
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_isUndefined,
    wjs_isNull,
    wjs_isEmpty,
    wjs_isBoolean,
    wjs_isNumber,
    wjs_isInteger,
    wjs_isString,
    wjs_isFunction,
    wjs_isObject,
    wjs_isArray,
    wjs_isDate,
    wjs_isRegExp,
    wjs_isError,
    wjs_isSymbol,
    wjs_isMap,
    wjs_isSet,
    wjs_isPromise,
    wjs_isPrimitive,
    wjs_isPlainObject,
    wjs_getType,
    wjs_isBlank,
    wjs_isEqual,
    wjs_isJsonString,
    wjs_isElement,
    wjs_isArrayLike,
    wjs_isAsyncFunction
  }
}
