/**
 * @file 本地存储工具函数
 * @description 封装 localStorage 和 sessionStorage 的常用操作
 * @memberof wjs-js-toolkit
 */

/**
 * 设置 localStorage 存储项
 * @param {string} key - 键名
 * @param {*} value - 值（可以是对象、数组等）
 * @param {number} expires - 过期时间（毫秒），可选
 * @returns {boolean} 是否成功
 * wjs created by 2017-03-15
 */
function wjs_localSet(key, value, expires) {
  try {
    var data = {
      value: value,
      timestamp: Date.now(),
      expires: expires || null
    }
    localStorage.setItem('wjs_' + key, JSON.stringify(data))
    return true
  } catch (e) {
    console.warn('Storage set error:', e)
    return false
  }
}

/**
 * 获取 localStorage 存储项
 * @param {string} key - 键名
 * @param {*} defaultValue - 默认值
 * @returns {*} 存储的值
 * wjs created by 2017-03-20
 */
function wjs_localGet(key, defaultValue) {
  try {
    var raw = localStorage.getItem('wjs_' + key)
    if (!raw) return defaultValue !== undefined ? defaultValue : null

    var data = JSON.parse(raw)

    if (data.expires && Date.now() - data.timestamp > data.expires) {
      wjs_localRemove(key)
      return defaultValue !== undefined ? defaultValue : null
    }

    return data.value
  } catch (e) {
    console.warn('Storage get error:', e)
    return defaultValue !== undefined ? defaultValue : null
  }
}

/**
 * 删除 localStorage 存储项
 * @param {string} key - 键名
 * @returns {boolean} 是否成功
 * wjs created by 2017-04-01
 */
function wjs_localRemove(key) {
  try {
    localStorage.removeItem('wjs_' + key)
    return true
  } catch (e) {
    console.warn('Storage remove error:', e)
    return false
  }
}

/**
 * 清空所有 localStorage 存储（只清空带前缀的）
 * @returns {boolean} 是否成功
 * wjs created by 2017-04-05
 */
function wjs_localClear() {
  try {
    var keys = []
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i)
      if (key.indexOf('wjs_') === 0) {
        keys.push(key)
      }
    }
    keys.forEach(function(k) {
      localStorage.removeItem(k)
    })
    return true
  } catch (e) {
    console.warn('Storage clear error:', e)
    return false
  }
}

/**
 * 检查 localStorage 是否存在指定键
 * @param {string} key - 键名
 * @returns {boolean} 是否存在
 * wjs created by 2017-04-10
 */
function wjs_localHas(key) {
  return localStorage.getItem('wjs_' + key) !== null
}

/**
 * 获取 localStorage 所有键
 * @returns {Array} 键名数组（去除前缀）
 * wjs created by 2017-05-01
 */
function wjs_localKeys() {
  var keys = []
  for (var i = 0; i < localStorage.length; i++) {
    var key = localStorage.key(i)
    if (key.indexOf('wjs_') === 0) {
      keys.push(key.replace('wjs_', ''))
    }
  }
  return keys
}

/**
 * 获取 localStorage 存储数量
 * @returns {number} 存储数量
 * wjs created by 2017-05-05
 */
function wjs_localSize() {
  return wjs_localKeys().length
}

/**
 * 设置 localStorage 过期时间
 * @param {string} key - 键名
 * @param {number} expires - 过期时间（毫秒）
 * @returns {void}
 * wjs created by 2017-06-01
 */
function wjs_localSetExpires(key, expires) {
  var value = wjs_localGet(key)
  if (value !== null) {
    wjs_localSet(key, value, expires)
  }
}

/**
 * 获取 localStorage 剩余过期时间
 * @param {string} key - 键名
 * @returns {number|null} 剩余毫秒数，没有过期设置返回null
 * wjs created by 2017-06-05
 */
function wjs_localGetRemainingTime(key) {
  try {
    var raw = localStorage.getItem('wjs_' + key)
    if (!raw) return null

    var data = JSON.parse(raw)
    if (!data.expires) return null

    var remaining = data.expires - (Date.now() - data.timestamp)
    return remaining > 0 ? remaining : 0
  } catch (e) {
    return null
  }
}

/**
 * 设置 sessionStorage 存储项
 * @param {string} key - 键名
 * @param {*} value - 值
 * @returns {boolean} 是否成功
 * wjs created by 2017-07-01
 */
function wjs_sessionSet(key, value) {
  try {
    sessionStorage.setItem('wjs_' + key, JSON.stringify({
      value: value,
      timestamp: Date.now()
    }))
    return true
  } catch (e) {
    console.warn('SessionStorage set error:', e)
    return false
  }
}

/**
 * 获取 sessionStorage 存储项
 * @param {string} key - 键名
 * @param {*} defaultValue - 默认值
 * @returns {*} 存储的值
 * wjs created by 2017-07-05
 */
function wjs_sessionGet(key, defaultValue) {
  try {
    var raw = sessionStorage.getItem('wjs_' + key)
    if (!raw) return defaultValue !== undefined ? defaultValue : null
    var data = JSON.parse(raw)
    return data.value
  } catch (e) {
    console.warn('SessionStorage get error:', e)
    return defaultValue !== undefined ? defaultValue : null
  }
}

/**
 * 删除 sessionStorage 存储项
 * @param {string} key - 键名
 * @returns {boolean} 是否成功
 * wjs created by 2017-07-10
 */
function wjs_sessionRemove(key) {
  try {
    sessionStorage.removeItem('wjs_' + key)
    return true
  } catch (e) {
    console.warn('SessionStorage remove error:', e)
    return false
  }
}

/**
 * 清空所有 sessionStorage 存储
 * @returns {boolean} 是否成功
 * wjs created by 2017-08-01
 */
function wjs_sessionClear() {
  try {
    var keys = []
    for (var i = 0; i < sessionStorage.length; i++) {
      var key = sessionStorage.key(i)
      if (key.indexOf('wjs_') === 0) {
        keys.push(key)
      }
    }
    keys.forEach(function(k) {
      sessionStorage.removeItem(k)
    })
    return true
  } catch (e) {
    console.warn('SessionStorage clear error:', e)
    return false
  }
}

/**
 * 检查 sessionStorage 是否存在指定键
 * @param {string} key - 键名
 * @returns {boolean} 是否存在
 * wjs created by 2017-08-05
 */
function wjs_sessionHas(key) {
  return sessionStorage.getItem('wjs_' + key) !== null
}

/**
 * 获取 sessionStorage 所有键
 * @returns {Array} 键名数组
 * wjs created by 2017-08-10
 */
function wjs_sessionKeys() {
  var keys = []
  for (var i = 0; i < sessionStorage.length; i++) {
    var key = sessionStorage.key(i)
    if (key.indexOf('wjs_') === 0) {
      keys.push(key.replace('wjs_', ''))
    }
  }
  return keys
}

/**
 * 获取 sessionStorage 存储数量
 * @returns {number} 存储数量
 * wjs created by 2017-09-01
 */
function wjs_sessionSize() {
  return wjs_sessionKeys().length
}

/**
 * 设置 localStorage 存储（有效期为一天）
 * @param {string} key - 键名
 * @param {*} value - 值
 * @returns {boolean} 是否成功
 * wjs created by 2018-01-01
 */
function wjs_localSetDay(key, value) {
  return wjs_localSet(key, value, 24 * 60 * 60 * 1000)
}

/**
 * 设置 localStorage 存储（有效期为一小时）
 * @param {string} key - 键名
 * @param {*} value - 值
 * @returns {boolean} 是否成功
 * wjs created by 2018-02-01
 */
function wjs_localSetHour(key, value) {
  return wjs_localSet(key, value, 60 * 60 * 1000)
}

/**
 * 设置 localStorage 存储（有效期为十分钟）
 * @param {string} key - 键名
 * @param {*} value - 值
 * @returns {boolean} 是否成功
 * wjs created by 2018-03-01
 */
function wjs_localSetMinute(key, value) {
  return wjs_localSet(key, value, 10 * 60 * 1000)
}

/**
 * 获取 localStorage 存储的所有数据
 * @returns {Object} 所有存储数据
 * wjs created by 2019-01-01
 */
function wjs_localGetAll() {
  var result = {}
  var keys = wjs_localKeys()
  keys.forEach(function(key) {
    result[key] = wjs_localGet(key)
  })
  return result
}

/**
 * 获取 sessionStorage 存储的所有数据
 * @returns {Object} 所有存储数据
 * wjs created by 2019-02-01
 */
function wjs_sessionGetAll() {
  var result = {}
  var keys = wjs_sessionKeys()
  keys.forEach(function(key) {
    result[key] = wjs_sessionGet(key)
  })
  return result
}

/**
 * 判断 localStorage 是否可用
 * @returns {boolean} 是否可用
 * wjs created by 2020-01-01
 */
function wjs_localStorageAvailable() {
  try {
    var key = 'wjs_test_' + Date.now()
    localStorage.setItem(key, 'test')
    localStorage.removeItem(key)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 判断 sessionStorage 是否可用
 * @returns {boolean} 是否可用
 * wjs created by 2020-02-01
 */
function wjs_sessionStorageAvailable() {
  try {
    var key = 'wjs_test_' + Date.now()
    sessionStorage.setItem(key, 'test')
    sessionStorage.removeItem(key)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 从 localStorage 获取并删除（一次性读取）
 * @param {string} key - 键名
 * @param {*} defaultValue - 默认值
 * @returns {*} 存储的值
 * wjs created by 2021-01-01
 */
function wjs_localGetAndRemove(key, defaultValue) {
  var value = wjs_localGet(key, defaultValue)
  wjs_localRemove(key)
  return value
}

/**
 * 从 sessionStorage 获取并删除（一次性读取）
 * @param {string} key - 键名
 * @param {*} defaultValue - 默认值
 * @returns {*} 存储的值
 * wjs created by 2021-02-01
 */
function wjs_sessionGetAndRemove(key, defaultValue) {
  var value = wjs_sessionGet(key, defaultValue)
  wjs_sessionRemove(key)
  return value
}

/**
 * localStorage 存储计数器递增
 * @param {string} key - 键名
 * @param {number} step - 步长
 * @returns {number} 递增后的值
 * wjs created by 2022-01-01
 */
function wjs_localIncrement(key, step) {
  var current = wjs_localGet(key, 0)
  var next = current + (step || 1)
  wjs_localSet(key, next)
  return next
}

/**
 * localStorage 存储计数器递减
 * @param {string} key - 键名
 * @param {number} step - 步长
 * @returns {number} 递减后的值
 * wjs created by 2022-02-01
 */
function wjs_localDecrement(key, step) {
  var current = wjs_localGet(key, 0)
  var next = current - (step || 1)
  wjs_localSet(key, next)
  return next
}

/**
 * 获取 localStorage 存储占用空间（字节）
 * @returns {number} 占用字节数
 * wjs created by 2023-01-01
 */
function wjs_localStorageSize() {
  var total = 0
  for (var i = 0; i < localStorage.length; i++) {
    var key = localStorage.key(i)
    if (key.indexOf('wjs_') === 0) {
      var value = localStorage.getItem(key)
      total += key.length + value.length
    }
  }
  return total
}

/**
 * 获取 localStorage 存储占用空间（可读格式）
 * @returns {string} 占用空间（如 "1.5KB"）
 * wjs created by 2023-02-01
 */
function wjs_localStorageSizeFormatted() {
  var bytes = wjs_localStorageSize()
  if (bytes < 1024) return bytes + 'B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB'
  return (bytes / (1024 * 1024)).toFixed(1) + 'MB'
}

/**
 * 监听 localStorage 变化
 * @param {Function} callback - 回调函数
 * @returns {Function} 取消监听函数
 * wjs created by 2024-01-01
 */
function wjs_localStorageWatch(callback) {
  function listener(e) {
    if (e.key && e.key.indexOf('wjs_') === 0) {
      var key = e.key.replace('wjs_', '')
      callback(key, e.newValue ? JSON.parse(e.newValue) : null)
    }
  }
  window.addEventListener('storage', listener)
  return function() {
    window.removeEventListener('storage', listener)
  }
}

/**
 * 存储对象属性（部分更新）
 * @param {string} key - 键名
 * @param {Object} values - 属性值对象
 * @returns {boolean} 是否成功
 * wjs created by 2025-01-01
 */
function wjs_localUpdate(key, values) {
  var current = wjs_localGet(key, {})
  var updated = { ...current, ...values }
  return wjs_localSet(key, updated)
}

/**
 * 存储数组追加元素
 * @param {string} key - 键名
 * @param {*} item - 元素
 * @returns {boolean} 是否成功
 * wjs created by 2026-01-01
 */
function wjs_localPush(key, item) {
  var current = wjs_localGet(key, [])
  current.push(item)
  return wjs_localSet(key, current)
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_localSet,
    wjs_localGet,
    wjs_localRemove,
    wjs_localClear,
    wjs_localHas,
    wjs_localKeys,
    wjs_localSize,
    wjs_localSetExpires,
    wjs_localGetRemainingTime,
    wjs_sessionSet,
    wjs_sessionGet,
    wjs_sessionRemove,
    wjs_sessionClear,
    wjs_sessionHas,
    wjs_sessionKeys,
    wjs_sessionSize,
    wjs_localSetDay,
    wjs_localSetHour,
    wjs_localSetMinute,
    wjs_localGetAll,
    wjs_sessionGetAll,
    wjs_localStorageAvailable,
    wjs_sessionStorageAvailable,
    wjs_localGetAndRemove,
    wjs_sessionGetAndRemove,
    wjs_localIncrement,
    wjs_localDecrement,
    wjs_localStorageSize,
    wjs_localStorageSizeFormatted,
    wjs_localStorageWatch,
    wjs_localUpdate,
    wjs_localPush
  }
}
