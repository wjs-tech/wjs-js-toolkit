/**
 * wjs-js-toolkit - 对象处理工具函数库
 * 
 * 包含对象操作、转换、遍历等常用功能
 * 
 * @module object
 * @memberof wjs-js-toolkit
 */

/**
 * 获取对象的所有键
 * @param {Object} obj - 对象
 * @returns {Array} 键数组
 * 
 * wjs created by 2015-09-01
 */
function wjs_objectKeys(obj) {
  return typeof obj === 'object' && obj !== null ? Object.keys(obj) : []
}

/**
 * 获取对象的所有值
 * @param {Object} obj - 对象
 * @returns {Array} 值数组
 * 
 * wjs created by 2015-09-05
 */
function wjs_objectValues(obj) {
  return typeof obj === 'object' && obj !== null ? Object.values(obj) : []
}

/**
 * 获取对象的所有键值对
 * @param {Object} obj - 对象
 * @returns {Array} 键值对数组
 * 
 * wjs created by 2015-09-10
 */
function wjs_objectEntries(obj) {
  return typeof obj === 'object' && obj !== null ? Object.entries(obj) : []
}

/**
 * 判断对象是否为空
 * @param {Object} obj - 对象
 * @returns {boolean} 是否为空
 * 
 * wjs created by 2015-09-15
 */
function wjs_isEmptyObject(obj) {
  return typeof obj !== 'object' || obj === null || Object.keys(obj).length === 0
}

/**
 * 获取对象的长度（属性数量）
 * @param {Object} obj - 对象
 * @returns {number} 属性数量
 * 
 * wjs created by 2015-10-01
 */
function wjs_objectLength(obj) {
  return typeof obj === 'object' && obj !== null ? Object.keys(obj).length : 0
}

/**
 * 对象浅拷贝
 * @param {Object} obj - 对象
 * @returns {Object} 拷贝后的对象
 * 
 * wjs created by 2015-10-05
 */
function wjs_objectClone(obj) {
  if (typeof obj !== 'object' || obj === null) return obj
  if (Array.isArray(obj)) return [...obj]
  return { ...obj }
}

/**
 * 对象合并（浅合并）
 * @param {...Object} objs - 多个对象
 * @returns {Object} 合并后的对象
 * 
 * wjs created by 2015-10-10
 */
function wjs_objectMerge(...objs) {
  return objs.reduce((acc, obj) => {
    if (typeof obj === 'object' && obj !== null) {
      Object.keys(obj).forEach(key => {
        acc[key] = obj[key]
      })
    }
    return acc
  }, {})
}

/**
 * 对象深拷贝
 * @param {Object} obj - 对象
 * @returns {Object} 拷贝后的对象
 * 
 * wjs created by 2015-10-15
 */
function wjs_deepClone(obj) {
  if (typeof obj !== 'object' || obj === null) return obj
  if (obj instanceof Date) return new Date(obj.getTime())
  if (obj instanceof RegExp) return new RegExp(obj)
  if (Array.isArray(obj)) {
    return obj.map(item => wjs_deepClone(item))
  }
  const result = {}
  Object.keys(obj).forEach(key => {
    result[key] = wjs_deepClone(obj[key])
  })
  return result
}

/**
 * 获取对象指定路径的值
 * @param {Object} obj - 对象
 * @param {string} path - 路径（如 'a.b.c'）
 * @returns {*} 指定路径的值
 * 
 * wjs created by 2015-11-01
 */
function wjs_get(obj, path) {
  if (typeof obj !== 'object' || obj === null) return undefined
  const keys = path.split('.')
  let result = obj
  for (const key of keys) {
    if (result === null || result === undefined) return undefined
    result = result[key]
  }
  return result
}

/**
 * 设置对象指定路径的值
 * @param {Object} obj - 对象
 * @param {string} path - 路径
 * @param {*} value - 值
 * @returns {Object} 修改后的对象
 * 
 * wjs created by 2015-11-05
 */
function wjs_set(obj, path, value) {
  if (typeof obj !== 'object' || obj === null) return obj
  const keys = path.split('.')
  const result = wjs_deepClone(obj)
  let current = result
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i]
    if (!current[key]) current[key] = {}
    current = current[key]
  }
  current[keys[keys.length - 1]] = value
  return result
}

/**
 * 判断对象是否包含指定键
 * @param {Object} obj - 对象
 * @param {string} key - 键
 * @returns {boolean} 是否包含
 * 
 * wjs created by 2015-11-10
 */
function wjs_hasKey(obj, key) {
  return typeof obj === 'object' && obj !== null && key in obj
}

/**
 * 对象遍历
 * @param {Object} obj - 对象
 * @param {function} callback - 回调函数
 * 
 * wjs created by 2015-11-15
 */
function wjs_forEachObject(obj, callback) {
  if (typeof obj === 'object' && obj !== null && typeof callback === 'function') {
    Object.keys(obj).forEach(key => {
      callback(key, obj[key], obj)
    })
  }
}

/**
 * 对象映射
 * @param {Object} obj - 对象
 * @param {function} transform - 映射函数
 * @returns {Object} 映射后的对象
 * 
 * wjs created by 2015-12-01
 */
function wjs_mapObject(obj, transform) {
  if (typeof obj !== 'object' || obj === null || typeof transform !== 'function') return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    result[key] = transform(obj[key], key, obj)
  })
  return result
}

/**
 * 对象过滤
 * @param {Object} obj - 对象
 * @param {function} predicate - 过滤函数
 * @returns {Object} 过滤后的对象
 * 
 * wjs created by 2015-12-05
 */
function wjs_filterObject(obj, predicate) {
  if (typeof obj !== 'object' || obj === null || typeof predicate !== 'function') return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    if (predicate(obj[key], key, obj)) {
      result[key] = obj[key]
    }
  })
  return result
}

/**
 * 对象转换为查询字符串
 * @param {Object} obj - 对象
 * @returns {string} 查询字符串
 * 
 * wjs created by 2015-12-10
 */
function wjs_objectToQueryString(obj) {
  if (typeof obj !== 'object' || obj === null) return ''
  const pairs = []
  Object.keys(obj).forEach(key => {
    const value = obj[key]
    if (value !== undefined && value !== null) {
      pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    }
  })
  return pairs.join('&')
}

/**
 * 查询字符串转换为对象
 * @param {string} queryString - 查询字符串
 * @returns {Object} 对象
 * 
 * wjs created by 2015-12-15
 */
function wjs_queryStringToObject(queryString) {
  if (typeof queryString !== 'string') return {}
  const result = {}
  const pairs = queryString.replace(/^\?/, '').split('&')
  pairs.forEach(pair => {
    const [key, value] = pair.split('=')
    if (key) {
      result[decodeURIComponent(key)] = decodeURIComponent(value || '')
    }
  })
  return result
}

/**
 * 对象删除指定键
 * @param {Object} obj - 对象
 * @param {string|Array} keys - 键或键数组
 * @returns {Object} 删除后的对象
 * 
 * wjs created by 2016-01-01
 */
function wjs_removeKeys(obj, keys) {
  if (typeof obj !== 'object' || obj === null) return {}
  const keyArray = Array.isArray(keys) ? keys : [keys]
  const result = { ...obj }
  keyArray.forEach(key => {
    delete result[key]
  })
  return result
}

/**
 * 对象仅保留指定键
 * @param {Object} obj - 对象
 * @param {string|Array} keys - 键或键数组
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-01-05
 */
function wjs_pickKeys(obj, keys) {
  if (typeof obj !== 'object' || obj === null) return {}
  const keyArray = Array.isArray(keys) ? keys : [keys]
  const result = {}
  keyArray.forEach(key => {
    if (key in obj) {
      result[key] = obj[key]
    }
  })
  return result
}

/**
 * 对象获取指定键的值（支持默认值）
 * @param {Object} obj - 对象
 * @param {string} key - 键
 * @param {*} defaultValue - 默认值
 * @returns {*} 值
 * 
 * wjs created by 2016-01-10
 */
function wjs_getValue(obj, key, defaultValue) {
  if (typeof obj !== 'object' || obj === null) return defaultValue
  return obj[key] !== undefined ? obj[key] : defaultValue
}

/**
 * 对象转换为数组
 * @param {Object} obj - 对象
 * @param {string} keyName - 键名
 * @param {string} valueName - 值名
 * @returns {Array} 数组
 * 
 * wjs created by 2016-02-01
 */
function wjs_objectToArray(obj, keyName = 'key', valueName = 'value') {
  if (typeof obj !== 'object' || obj === null) return []
  return Object.keys(obj).map(key => ({
    [keyName]: key,
    [valueName]: obj[key]
  }))
}

/**
 * 数组转换为对象
 * @param {Array} arr - 数组
 * @param {string} key - 键名
 * @param {string} value - 值名
 * @returns {Object} 对象
 * 
 * wjs created by 2016-02-05
 */
function wjs_arrayToObject(arr, key, value) {
  if (!Array.isArray(arr)) return {}
  const result = {}
  arr.forEach(item => {
    const itemKey = key ? item[key] : item
    const itemValue = value ? item[value] : item
    result[itemKey] = itemValue
  })
  return result
}

/**
 * 对象比较（浅比较）
 * @param {Object} obj1 - 第一个对象
 * @param {Object} obj2 - 第二个对象
 * @returns {boolean} 是否相等
 * 
 * wjs created by 2016-02-10
 */
function wjs_objectEquals(obj1, obj2) {
  if (obj1 === obj2) return true
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false
  if (obj1 === null || obj2 === null) return false
  
  const keys1 = Object.keys(obj1)
  const keys2 = Object.keys(obj2)
  
  if (keys1.length !== keys2.length) return false
  
  return keys1.every(key => obj1[key] === obj2[key])
}

/**
 * 对象深比较
 * @param {Object} obj1 - 第一个对象
 * @param {Object} obj2 - 第二个对象
 * @returns {boolean} 是否相等
 * 
 * wjs created by 2016-02-15
 */
function wjs_deepEquals(obj1, obj2) {
  if (obj1 === obj2) return true
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false
  if (obj1 === null || obj2 === null) return false
  
  if (Array.isArray(obj1) && Array.isArray(obj2)) {
    if (obj1.length !== obj2.length) return false
    return obj1.every((item, index) => wjs_deepEquals(item, obj2[index]))
  }
  
  const keys1 = Object.keys(obj1)
  const keys2 = Object.keys(obj2)
  
  if (keys1.length !== keys2.length) return false
  
  return keys1.every(key => wjs_deepEquals(obj1[key], obj2[key]))
}

/**
 * 对象转换为JSON字符串
 * @param {Object} obj - 对象
 * @returns {string} JSON字符串
 * 
 * wjs created by 2016-03-01
 */
function wjs_stringify(obj) {
  try {
    return JSON.stringify(obj)
  } catch (e) {
    return ''
  }
}

/**
 * JSON字符串转换为对象
 * @param {string} json - JSON字符串
 * @returns {Object} 对象
 * 
 * wjs created by 2016-03-05
 */
function wjs_parseJson(json) {
  try {
    return JSON.parse(json)
  } catch (e) {
    return null
  }
}

/**
 * 对象获取所有嵌套的键路径
 * @param {Object} obj - 对象
 * @param {string} parentPath - 父路径
 * @returns {Array} 路径数组
 * 
 * wjs created by 2016-03-10
 */
function wjs_getAllPaths(obj, parentPath = '') {
  if (typeof obj !== 'object' || obj === null) return []
  const paths = []
  Object.keys(obj).forEach(key => {
    const currentPath = parentPath ? `${parentPath}.${key}` : key
    paths.push(currentPath)
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      paths.push(...wjs_getAllPaths(obj[key], currentPath))
    }
  })
  return paths
}

/**
 * 对象扁平化
 * @param {Object} obj - 对象
 * @param {string} parentKey - 父键
 * @returns {Object} 扁平化后的对象
 * 
 * wjs created by 2016-04-01
 */
function wjs_flattenObject(obj, parentKey = '') {
  if (typeof obj !== 'object' || obj === null) return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    const currentKey = parentKey ? `${parentKey}.${key}` : key
    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
      Object.assign(result, wjs_flattenObject(obj[key], currentKey))
    } else {
      result[currentKey] = obj[key]
    }
  })
  return result
}

/**
 * 对象根据键排序
 * @param {Object} obj - 对象
 * @param {boolean} ascending - 是否升序
 * @returns {Object} 排序后的对象
 * 
 * wjs created by 2016-04-05
 */
function wjs_sortObjectByKey(obj, ascending = true) {
  if (typeof obj !== 'object' || obj === null) return {}
  const sortedKeys = Object.keys(obj).sort((a, b) => {
    return ascending ? a.localeCompare(b) : b.localeCompare(a)
  })
  const result = {}
  sortedKeys.forEach(key => {
    result[key] = obj[key]
  })
  return result
}

/**
 * 对象获取属性值数组（按指定键列表）
 * @param {Object} obj - 对象
 * @param {Array} keys - 键列表
 * @returns {Array} 值数组
 * 
 * wjs created by 2016-05-01
 */
function wjs_getValues(obj, keys) {
  if (typeof obj !== 'object' || obj === null) return []
  return keys.map(key => obj[key])
}

/**
 * 对象批量设置属性值
 * @param {Object} obj - 对象
 * @param {Object} values - 属性值对象
 * @returns {Object} 修改后的对象
 * 
 * wjs created by 2016-05-05
 */
function wjs_setValues(obj, values) {
  if (typeof obj !== 'object' || obj === null) return {}
  return { ...obj, ...values }
}

/**
 * 对象移除空值属性
 * @param {Object} obj - 对象
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-05-10
 */
function wjs_removeEmpty(obj) {
  if (typeof obj !== 'object' || obj === null) return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    const value = obj[key]
    if (value !== undefined && value !== null && value !== '' && value !== 0) {
      result[key] = value
    }
  })
  return result
}

/**
 * 对象移除undefined属性
 * @param {Object} obj - 对象
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-06-01
 */
function wjs_removeUndefined(obj) {
  if (typeof obj !== 'object' || obj === null) return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    if (obj[key] !== undefined) {
      result[key] = obj[key]
    }
  })
  return result
}

/**
 * 对象移除null属性
 * @param {Object} obj - 对象
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-06-05
 */
function wjs_removeNull(obj) {
  if (typeof obj !== 'object' || obj === null) return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    if (obj[key] !== null) {
      result[key] = obj[key]
    }
  })
  return result
}

/**
 * 对象属性重命名
 * @param {Object} obj - 对象
 * @param {Object} mappings - 映射对象
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-07-01
 */
function wjs_renameKeys(obj, mappings) {
  if (typeof obj !== 'object' || obj === null) return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    const newKey = mappings[key] || key
    result[newKey] = obj[key]
  })
  return result
}

/**
 * 对象属性类型转换
 * @param {Object} obj - 对象
 * @param {Object} converters - 转换函数对象
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-07-05
 */
function wjs_convertTypes(obj, converters) {
  if (typeof obj !== 'object' || obj === null) return {}
  const result = { ...obj }
  Object.keys(converters).forEach(key => {
    if (key in result && typeof converters[key] === 'function') {
      result[key] = converters[key](result[key])
    }
  })
  return result
}

/**
 * 对象属性值转换（批量）
 * @param {Object} obj - 对象
 * @param {function} converter - 转换函数
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-08-01
 */
function wjs_transformValues(obj, converter) {
  if (typeof obj !== 'object' || obj === null || typeof converter !== 'function') return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    result[key] = converter(obj[key], key)
  })
  return result
}

/**
 * 对象属性值转大写
 * @param {Object} obj - 对象
 * @param {Array} keys - 键列表（不传则全部）
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-08-05
 */
function wjs_upperCaseValues(obj, keys) {
  if (typeof obj !== 'object' || obj === null) return {}
  const targetKeys = keys || Object.keys(obj)
  const result = { ...obj }
  targetKeys.forEach(key => {
    if (key in result && typeof result[key] === 'string') {
      result[key] = result[key].toUpperCase()
    }
  })
  return result
}

/**
 * 对象属性值转小写
 * @param {Object} obj - 对象
 * @param {Array} keys - 键列表（不传则全部）
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-08-10
 */
function wjs_lowerCaseValues(obj, keys) {
  if (typeof obj !== 'object' || obj === null) return {}
  const targetKeys = keys || Object.keys(obj)
  const result = { ...obj }
  targetKeys.forEach(key => {
    if (key in result && typeof result[key] === 'string') {
      result[key] = result[key].toLowerCase()
    }
  })
  return result
}

/**
 * 对象属性值去除空格
 * @param {Object} obj - 对象
 * @param {Array} keys - 键列表（不传则全部）
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2016-09-01
 */
function wjs_trimValues(obj, keys) {
  if (typeof obj !== 'object' || obj === null) return {}
  const targetKeys = keys || Object.keys(obj)
  const result = { ...obj }
  targetKeys.forEach(key => {
    if (key in result && typeof result[key] === 'string') {
      result[key] = result[key].trim()
    }
  })
  return result
}

/**
 * 对象属性值加密
 * @param {Object} obj - 对象
 * @param {Array} keys - 键列表（不传则全部）
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2017-01-01
 */
function wjs_encryptValues(obj, keys) {
  if (typeof obj !== 'object' || obj === null) return {}
  const targetKeys = keys || Object.keys(obj)
  const result = { ...obj }
  targetKeys.forEach(key => {
    if (key in result && typeof result[key] === 'string') {
      result[key] = btoa(result[key])
    }
  })
  return result
}

/**
 * 对象属性值解密
 * @param {Object} obj - 对象
 * @param {Array} keys - 键列表（不传则全部）
 * @returns {Object} 处理后的对象
 * 
 * wjs created by 2017-01-05
 */
function wjs_decryptValues(obj, keys) {
  if (typeof obj !== 'object' || obj === null) return {}
  const targetKeys = keys || Object.keys(obj)
  const result = { ...obj }
  targetKeys.forEach(key => {
    if (key in result && typeof result[key] === 'string') {
      try {
        result[key] = atob(result[key])
      } catch (e) {}
    }
  })
  return result
}

/**
 * 对象获取属性值的类型
 * @param {Object} obj - 对象
 * @returns {Object} 类型对象
 * 
 * wjs created by 2017-02-01
 */
function wjs_getTypes(obj) {
  if (typeof obj !== 'object' || obj === null) return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    result[key] = typeof obj[key]
  })
  return result
}

/**
 * 对象根据条件过滤属性
 * @param {Object} obj - 对象
 * @param {function} predicate - 过滤函数
 * @returns {Object} 过滤后的对象
 * 
 * wjs created by 2018-01-01
 */
function wjs_filterObjectByValue(obj, predicate) {
  if (typeof obj !== 'object' || obj === null || typeof predicate !== 'function') return {}
  const result = {}
  Object.keys(obj).forEach(key => {
    if (predicate(obj[key], key)) {
      result[key] = obj[key]
    }
  })
  return result
}

/**
 * 对象合并（深度）
 * @param {...Object} objs - 多个对象
 * @returns {Object} 合并后的对象
 * 
 * wjs created by 2018-02-01
 */
function wjs_deepMerge(...objs) {
  return objs.reduce((acc, obj) => {
    if (typeof obj !== 'object' || obj === null) return acc
    const result = wjs_deepClone(acc)
    Object.keys(obj).forEach(key => {
      if (typeof obj[key] === 'object' && obj[key] !== null && typeof result[key] === 'object' && result[key] !== null) {
        result[key] = wjs_deepMerge(result[key], obj[key])
      } else {
        result[key] = obj[key]
      }
    })
    return result
  }, {})
}

/**
 * 对象获取与另一对象的差异
 * @param {Object} obj1 - 对象1
 * @param {Object} obj2 - 对象2
 * @returns {Object} 差异对象
 * 
 * wjs created by 2019-01-01
 */
function wjs_objectDiff(obj1, obj2) {
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return {}
  const result = {}
  const allKeys = new Set([...Object.keys(obj1), ...Object.keys(obj2)])
  allKeys.forEach(key => {
    if (!wjs_deepEquals(obj1[key], obj2[key])) {
      result[key] = { old: obj1[key], new: obj2[key] }
    }
  })
  return result
}

/**
 * 对象获取与另一对象的相同属性
 * @param {Object} obj1 - 对象1
 * @param {Object} obj2 - 对象2
 * @returns {Object} 相同属性对象
 * 
 * wjs created by 2020-01-01
 */
function wjs_objectIntersection(obj1, obj2) {
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return {}
  const result = {}
  Object.keys(obj1).forEach(key => {
    if (key in obj2) {
      result[key] = obj1[key]
    }
  })
  return result
}

/**
 * 对象获取与另一对象的差异属性
 * @param {Object} obj1 - 对象1
 * @param {Object} obj2 - 对象2
 * @returns {Object} 差异属性对象
 * 
 * wjs created by 2021-01-01
 */
function wjs_objectDifference(obj1, obj2) {
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return {}
  const result = {}
  Object.keys(obj1).forEach(key => {
    if (!(key in obj2)) {
      result[key] = obj1[key]
    }
  })
  return result
}

/**
 * 对象属性值统计
 * @param {Object} obj - 对象
 * @returns {Object} 统计信息
 * 
 * wjs created by 2022-01-01
 */
function wjs_objectStats(obj) {
  if (typeof obj !== 'object' || obj === null) return { count: 0, types: {} }
  const stats = { count: 0, types: {} }
  Object.keys(obj).forEach(key => {
    stats.count++
    const type = typeof obj[key]
    stats.types[type] = (stats.types[type] || 0) + 1
  })
  return stats
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_objectKeys,
    wjs_objectValues,
    wjs_objectEntries,
    wjs_isEmptyObject,
    wjs_objectLength,
    wjs_objectClone,
    wjs_objectMerge,
    wjs_deepClone,
    wjs_get,
    wjs_set,
    wjs_hasKey,
    wjs_forEachObject,
    wjs_mapObject,
    wjs_filterObject,
    wjs_objectToQueryString,
    wjs_queryStringToObject,
    wjs_removeKeys,
    wjs_pickKeys,
    wjs_getValue,
    wjs_objectToArray,
    wjs_arrayToObject,
    wjs_objectEquals,
    wjs_deepEquals,
    wjs_stringify,
    wjs_parseJson,
    wjs_getAllPaths,
    wjs_flattenObject,
    wjs_sortObjectByKey,
    wjs_getValues,
    wjs_setValues,
    wjs_removeEmpty,
    wjs_removeUndefined,
    wjs_removeNull,
    wjs_renameKeys,
    wjs_convertTypes,
    wjs_transformValues,
    wjs_upperCaseValues,
    wjs_lowerCaseValues,
    wjs_trimValues,
    wjs_encryptValues,
    wjs_decryptValues,
    wjs_getTypes,
    wjs_filterObjectByValue,
    wjs_deepMerge,
    wjs_objectDiff,
    wjs_objectIntersection,
    wjs_objectDifference,
    wjs_objectStats
  }
}
