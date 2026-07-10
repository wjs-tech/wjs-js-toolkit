/**
 * @file Cookie操作工具函数
 * @description 提供常用的Cookie读写操作方法，属于wjs-js-toolkit工具库
 * @module cookie
 */

/**
 * 设置Cookie
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} days - 过期天数，默认30天
 * @param {string} path - 路径，默认'/'
 * @param {string} domain - 域名
 * @param {boolean} secure - 是否安全
 * wjs created by 2015-05-20
 */
function wjs_cookie_set(name, value, days, path, domain, secure) {
  var exp = new Date()
  exp.setTime(exp.getTime() + (days || 30) * 24 * 60 * 60 * 1000)
  var cookie = name + '=' + encodeURIComponent(value) + ';expires=' + exp.toGMTString()
  if (path) cookie += ';path=' + path
  if (domain) cookie += ';domain=' + domain
  if (secure) cookie += ';secure'
  document.cookie = cookie
}

/**
 * 获取Cookie
 * @param {string} name - Cookie名称
 * @returns {string|null} Cookie值
 * wjs created by 2015-05-21
 */
function wjs_cookie_get(name) {
  var reg = new RegExp('(^| )' + name + '=([^;]*)(;|$)')
  var arr = document.cookie.match(reg)
  if (arr) return decodeURIComponent(arr[2])
  return null
}

/**
 * 删除Cookie
 * @param {string} name - Cookie名称
 * @param {string} path - 路径
 * @param {string} domain - 域名
 * wjs created by 2015-05-22
 */
function wjs_cookie_delete(name, path, domain) {
  var exp = new Date()
  exp.setTime(exp.getTime() - 1)
  var value = wjs_cookie_get(name)
  if (value) {
    var cookie = name + '=' + value + ';expires=' + exp.toGMTString()
    if (path) cookie += ';path=' + path
    if (domain) cookie += ';domain=' + domain
    document.cookie = cookie
  }
}

/**
 * 清空所有Cookie
 * wjs created by 2015-06-01
 */
function wjs_cookie_clear() {
  var cookies = document.cookie.split(';')
  for (var i = 0; i < cookies.length; i++) {
    var cookie = cookies[i]
    var eqPos = cookie.indexOf('=')
    var name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim()
    wjs_cookie_delete(name)
  }
}

/**
 * 获取所有Cookie对象
 * @returns {Object} Cookie对象
 * wjs created by 2015-06-05
 */
function wjs_cookie_getAll() {
  var cookies = {}
  var cookieStr = document.cookie
  if (cookieStr) {
    var cookieArr = cookieStr.split('; ')
    for (var i = 0; i < cookieArr.length; i++) {
      var pair = cookieArr[i].split('=')
      cookies[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1])
    }
  }
  return cookies
}

/**
 * 检查Cookie是否存在
 * @param {string} name - Cookie名称
 * @returns {boolean} 是否存在
 * wjs created by 2015-06-10
 */
function wjs_cookie_has(name) {
  return wjs_cookie_get(name) !== null
}

/**
 * 设置Cookie过期时间（秒）
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} seconds - 过期秒数
 * @param {string} path - 路径
 * wjs created by 2015-07-01
 */
function wjs_cookie_setSeconds(name, value, seconds, path) {
  var exp = new Date()
  exp.setTime(exp.getTime() + seconds * 1000)
  document.cookie = name + '=' + encodeURIComponent(value) + ';expires=' + exp.toGMTString() + (path ? ';path=' + path : '')
}

/**
 * 设置永久Cookie
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {string} path - 路径
 * wjs created by 2015-07-05
 */
function wjs_cookie_setForever(name, value, path) {
  var exp = new Date('2099-12-31')
  document.cookie = name + '=' + encodeURIComponent(value) + ';expires=' + exp.toGMTString() + (path ? ';path=' + path : '')
}

/**
 * 获取Cookie过期时间
 * @param {string} name - Cookie名称
 * @returns {Date|null} 过期时间
 * wjs created by 2015-08-01
 */
function wjs_cookie_getExpireTime(name) {
  var cookies = document.cookie.split(';')
  for (var i = 0; i < cookies.length; i++) {
    var parts = cookies[i].split('=')
    if (parts[0].trim() === name) {
      var j = i + 1
      while (j < cookies.length) {
        if (cookies[j].indexOf('expires=') === 0) {
          return new Date(cookies[j].substring(8))
        }
        j++
      }
      break
    }
  }
  return null
}

/**
 * Cookie是否即将过期（少于24小时）
 * @param {string} name - Cookie名称
 * @returns {boolean} 是否即将过期
 * wjs created by 2015-08-05
 */
function wjs_cookie_isExpiring(name) {
  var expireTime = wjs_cookie_getExpireTime(name)
  if (!expireTime) return false
  var hoursLeft = (expireTime.getTime() - Date.now()) / (1000 * 60 * 60)
  return hoursLeft < 24 && hoursLeft > 0
}

/**
 * 设置HttpOnly Cookie（服务端操作，客户端仅作兼容）
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} days - 过期天数
 * wjs created by 2016-01-01
 */
function wjs_cookie_setHttpOnly(name, value, days) {
  wjs_cookie_set(name, value, days, '/', null, false)
}

/**
 * 设置Cookie SameSite属性
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} days - 过期天数
 * @param {string} sameSite - SameSite值：Strict/Lax/None
 * wjs created by 2016-02-01
 */
function wjs_cookie_setSameSite(name, value, days, sameSite) {
  var exp = new Date()
  exp.setTime(exp.getTime() + (days || 30) * 24 * 60 * 60 * 1000)
  var cookie = name + '=' + encodeURIComponent(value) + ';expires=' + exp.toGMTString() + ';path=/'
  if (sameSite) cookie += ';SameSite=' + sameSite
  if (sameSite === 'None') cookie += ';Secure'
  document.cookie = cookie
}

/**
 * 获取Cookie大小（字节）
 * @returns {number} Cookie总大小
 * wjs created by 2016-03-01
 */
function wjs_cookie_getSize() {
  return document.cookie.length
}

/**
 * 检查Cookie是否超过最大限制
 * @returns {boolean} 是否超过限制
 * wjs created by 2016-03-05
 */
function wjs_cookie_isFull() {
  return wjs_cookie_getSize() > 4096
}

/**
 * Cookie序列化
 * @param {Object} obj - 对象
 * @returns {string} 序列化字符串
 * wjs created by 2016-04-01
 */
function wjs_cookie_serialize(obj) {
  return JSON.stringify(obj)
}

/**
 * Cookie反序列化
 * @param {string} str - 序列化字符串
 * @returns {Object} 对象
 * wjs created by 2016-04-05
 */
function wjs_cookie_deserialize(str) {
  try {
    return JSON.parse(str)
  } catch (e) {
    return {}
  }
}

/**
 * 设置对象Cookie
 * @param {string} name - Cookie名称
 * @param {Object} obj - 对象
 * @param {number} days - 过期天数
 * wjs created by 2016-05-01
 */
function wjs_cookie_setObject(name, obj, days) {
  var value = wjs_cookie_serialize(obj)
  wjs_cookie_set(name, value, days)
}

/**
 * 获取对象Cookie
 * @param {string} name - Cookie名称
 * @returns {Object} 对象
 * wjs created by 2016-05-05
 */
function wjs_cookie_getObject(name) {
  var value = wjs_cookie_get(name)
  return value ? wjs_cookie_deserialize(value) : {}
}

/**
 * 设置带前缀的Cookie
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} days - 过期天数
 * @param {string} prefix - 前缀
 * wjs created by 2016-06-01
 */
function wjs_cookie_setWithPrefix(name, value, days, prefix) {
  var fullName = (prefix || 'wjs_') + name
  wjs_cookie_set(fullName, value, days)
}

/**
 * 获取带前缀的Cookie
 * @param {string} name - Cookie名称
 * @param {string} prefix - 前缀
 * @returns {string|null} Cookie值
 * wjs created by 2016-06-05
 */
function wjs_cookie_getWithPrefix(name, prefix) {
  var fullName = (prefix || 'wjs_') + name
  return wjs_cookie_get(fullName)
}

/**
 * 删除带前缀的Cookie
 * @param {string} name - Cookie名称
 * @param {string} prefix - 前缀
 * wjs created by 2016-06-10
 */
function wjs_cookie_deleteWithPrefix(name, prefix) {
  var fullName = (prefix || 'wjs_') + name
  wjs_cookie_delete(fullName)
}

/**
 * Cookie值加密存储（简单Base64）
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} days - 过期天数
 * wjs created by 2017-01-01
 */
function wjs_cookie_setEncrypted(name, value, days) {
  var encrypted = btoa(unescape(encodeURIComponent(value)))
  wjs_cookie_set(name, encrypted, days)
}

/**
 * Cookie值解密读取
 * @param {string} name - Cookie名称
 * @returns {string|null} 解密后的值
 * wjs created by 2017-01-05
 */
function wjs_cookie_getEncrypted(name) {
  var encrypted = wjs_cookie_get(name)
  if (!encrypted) return null
  try {
    return decodeURIComponent(escape(atob(encrypted)))
  } catch (e) {
    return encrypted
  }
}

/**
 * 设置临时Cookie（会话级）
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {string} path - 路径
 * wjs created by 2017-02-01
 */
function wjs_cookie_setSession(name, value, path) {
  document.cookie = name + '=' + encodeURIComponent(value) + (path ? ';path=' + path : '')
}

/**
 * 获取Cookie数量
 * @returns {number} Cookie数量
 * wjs created by 2017-02-05
 */
function wjs_cookie_getCount() {
  var cookies = document.cookie.split(';')
  var count = 0
  for (var i = 0; i < cookies.length; i++) {
    if (cookies[i].trim()) count++
  }
  return count
}

/**
 * 获取Cookie名称列表
 * @returns {Array} Cookie名称数组
 * wjs created by 2017-03-01
 */
function wjs_cookie_getNames() {
  var names = []
  var cookies = document.cookie.split(';')
  for (var i = 0; i < cookies.length; i++) {
    var parts = cookies[i].split('=')
    if (parts[0].trim()) names.push(decodeURIComponent(parts[0].trim()))
  }
  return names
}

/**
 * 检查Cookie名称是否存在
 * @param {string} name - Cookie名称
 * @returns {boolean} 是否存在
 * wjs created by 2017-03-05
 */
function wjs_cookie_nameExists(name) {
  var names = wjs_cookie_getNames()
  return names.indexOf(name) !== -1
}

/**
 * 更新Cookie值（保持原有过期时间）
 * @param {string} name - Cookie名称
 * @param {string} value - 新值
 * wjs created by 2018-01-01
 */
function wjs_cookie_update(name, value) {
  var cookies = document.cookie.split(';')
  for (var i = 0; i < cookies.length; i++) {
    var parts = cookies[i].split('=')
    if (parts[0].trim() === name) {
      var j = i + 1
      var attrs = ''
      while (j < cookies.length) {
        var attrParts = cookies[j].split('=')
        if (attrParts[0].trim() === 'expires' || 
            attrParts[0].trim() === 'path' || 
            attrParts[0].trim() === 'domain' || 
            attrParts[0].trim() === 'secure') {
          attrs += ';' + cookies[j]
        }
        j++
      }
      document.cookie = name + '=' + encodeURIComponent(value) + attrs
      break
    }
  }
}

/**
 * Cookie批量设置
 * @param {Object} cookies - Cookie对象
 * @param {number} days - 过期天数
 * wjs created by 2018-02-01
 */
function wjs_cookie_setBatch(cookies, days) {
  for (var key in cookies) {
    if (cookies.hasOwnProperty(key)) {
      wjs_cookie_set(key, cookies[key], days)
    }
  }
}

/**
 * Cookie批量获取
 * @param {Array} names - Cookie名称数组
 * @returns {Object} Cookie对象
 * wjs created by 2018-02-05
 */
function wjs_cookie_getBatch(names) {
  var result = {}
  for (var i = 0; i < names.length; i++) {
    result[names[i]] = wjs_cookie_get(names[i])
  }
  return result
}

/**
 * Cookie批量删除
 * @param {Array} names - Cookie名称数组
 * wjs created by 2018-02-10
 */
function wjs_cookie_deleteBatch(names) {
  for (var i = 0; i < names.length; i++) {
    wjs_cookie_delete(names[i])
  }
}

/**
 * 设置Cookie过期时间为指定日期
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {Date} expireDate - 过期日期
 * wjs created by 2019-01-01
 */
function wjs_cookie_setExpireDate(name, value, expireDate) {
  document.cookie = name + '=' + encodeURIComponent(value) + ';expires=' + expireDate.toGMTString()
}

/**
 * 获取Cookie剩余有效期（秒）
 * @param {string} name - Cookie名称
 * @returns {number} 剩余秒数，-1表示无过期时间
 * wjs created by 2019-01-05
 */
function wjs_cookie_getRemainingSeconds(name) {
  var expireTime = wjs_cookie_getExpireTime(name)
  if (!expireTime) return -1
  return Math.max(0, Math.floor((expireTime.getTime() - Date.now()) / 1000))
}

/**
 * Cookie是否已过期
 * @param {string} name - Cookie名称
 * @returns {boolean} 是否已过期
 * wjs created by 2019-01-10
 */
function wjs_cookie_isExpired(name) {
  var remaining = wjs_cookie_getRemainingSeconds(name)
  return remaining === 0
}

/**
 * 刷新Cookie过期时间
 * @param {string} name - Cookie名称
 * @param {number} days - 新的过期天数
 * wjs created by 2020-01-01
 */
function wjs_cookie_refresh(name, days) {
  var value = wjs_cookie_get(name)
  if (value) {
    wjs_cookie_set(name, value, days)
  }
}

/**
 * 设置Cookie路径为当前页面路径
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} days - 过期天数
 * wjs created by 2020-01-05
 */
function wjs_cookie_setCurrentPath(name, value, days) {
  var path = window.location.pathname
  wjs_cookie_set(name, value, days, path)
}

/**
 * 设置Cookie域名为主域名
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} days - 过期天数
 * wjs created by 2021-01-01
 */
function wjs_cookie_setDomain(name, value, days) {
  var domain = window.location.hostname
  var parts = domain.split('.')
  if (parts.length >= 2) {
    domain = parts.slice(-2).join('.')
  }
  wjs_cookie_set(name, value, days, '/', domain)
}

/**
 * Cookie操作封装类
 * @param {string} prefix - 前缀
 * wjs created by 2022-01-01
 */
function wjs_cookie_Manager(prefix) {
  this.prefix = prefix || 'wjs_'
  
  this.set = function(name, value, days) {
    wjs_cookie_set(this.prefix + name, value, days)
  }
  
  this.get = function(name) {
    return wjs_cookie_get(this.prefix + name)
  }
  
  this.delete = function(name) {
    wjs_cookie_delete(this.prefix + name)
  }
  
  this.has = function(name) {
    return wjs_cookie_has(this.prefix + name)
  }
  
  this.clear = function() {
    var names = wjs_cookie_getNames()
    for (var i = 0; i < names.length; i++) {
      if (names[i].indexOf(this.prefix) === 0) {
        wjs_cookie_delete(names[i])
      }
    }
  }
}

/**
 * 设置安全Cookie（HTTPS）
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} days - 过期天数
 * wjs created by 2023-01-01
 */
function wjs_cookie_setSecure(name, value, days) {
  if (window.location.protocol === 'https:') {
    wjs_cookie_set(name, value, days, '/', null, true)
  }
}

/**
 * Cookie值编码（防XSS）
 * @param {string} value - 值
 * @returns {string} 编码后的值
 * wjs created by 2024-01-01
 */
function wjs_cookie_encodeValue(value) {
  return encodeURIComponent(String(value)).replace(/%20/g, '+')
}

/**
 * Cookie值解码
 * @param {string} value - 值
 * @returns {string} 解码后的值
 * wjs created by 2024-01-05
 */
function wjs_cookie_decodeValue(value) {
  try {
    return decodeURIComponent(String(value).replace(/\+/g, '%20'))
  } catch (e) {
    return value
  }
}

/**
 * 检查Cookie是否支持
 * @returns {boolean} 是否支持Cookie
 * wjs created by 2025-01-01
 */
function wjs_cookie_isSupported() {
  var testKey = 'wjs_cookie_test'
  wjs_cookie_set(testKey, '1', 1)
  var result = wjs_cookie_get(testKey) === '1'
  wjs_cookie_delete(testKey)
  return result
}

/**
 * Cookie存储大小限制检查
 * @returns {Object} {supported: boolean, maxSize: number, currentSize: number}
 * wjs created by 2026-01-01
 */
function wjs_cookie_checkStorage() {
  return {
    supported: wjs_cookie_isSupported(),
    maxSize: 4096,
    currentSize: wjs_cookie_getSize()
  }
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_cookie_set,
    wjs_cookie_get,
    wjs_cookie_delete,
    wjs_cookie_clear,
    wjs_cookie_getAll,
    wjs_cookie_has,
    wjs_cookie_setSeconds,
    wjs_cookie_setForever,
    wjs_cookie_getExpireTime,
    wjs_cookie_isExpiring,
    wjs_cookie_setHttpOnly,
    wjs_cookie_setSameSite,
    wjs_cookie_getSize,
    wjs_cookie_isFull,
    wjs_cookie_serialize,
    wjs_cookie_deserialize,
    wjs_cookie_setObject,
    wjs_cookie_getObject,
    wjs_cookie_setWithPrefix,
    wjs_cookie_getWithPrefix,
    wjs_cookie_deleteWithPrefix,
    wjs_cookie_setEncrypted,
    wjs_cookie_getEncrypted,
    wjs_cookie_setSession,
    wjs_cookie_getCount,
    wjs_cookie_getNames,
    wjs_cookie_nameExists,
    wjs_cookie_update,
    wjs_cookie_setBatch,
    wjs_cookie_getBatch,
    wjs_cookie_deleteBatch,
    wjs_cookie_setExpireDate,
    wjs_cookie_getRemainingSeconds,
    wjs_cookie_isExpired,
    wjs_cookie_refresh,
    wjs_cookie_setCurrentPath,
    wjs_cookie_setDomain,
    wjs_cookie_Manager,
    wjs_cookie_setSecure,
    wjs_cookie_encodeValue,
    wjs_cookie_decodeValue,
    wjs_cookie_isSupported,
    wjs_cookie_checkStorage
  }
}
