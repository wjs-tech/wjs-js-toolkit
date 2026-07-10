/**
 * 深拷贝与深度操作工具函数
 * 
 * wjs-js-toolkit 工具库
 * 包含深拷贝、深比较、深度遍历、深度合并等深度操作工具函数
 * 
 * @module deep
 * @author wjs
 */

/**
 * 深拷贝（JSON方式）
 * @param {*} obj - 待拷贝对象
 * @returns {*} - 拷贝后的对象
 *
 * wjs created by 2015-07-01
 */
function wjs_deepCloneJson(obj) {
  return JSON.parse(JSON.stringify(obj))
}

/**
 * 深拷贝（递归方式）
 * @param {*} obj - 待拷贝对象
 * @param {WeakMap} cache - 缓存
 * @returns {*} - 拷贝后的对象
 *
 * wjs created by 2015-07-10
 */
function wjs_deepClone(obj, cache) {
  cache = cache || new WeakMap()
  
  if (obj === null || typeof obj !== 'object') {
    return obj
  }
  
  if (cache.has(obj)) {
    return cache.get(obj)
  }
  
  var clone
  if (obj instanceof Date) {
    clone = new Date(obj.getTime())
  } else if (obj instanceof RegExp) {
    clone = new RegExp(obj.source, obj.flags)
  } else if (Array.isArray(obj)) {
    clone = []
    cache.set(obj, clone)
    for (var i = 0; i < obj.length; i++) {
      clone[i] = wjs_deepClone(obj[i], cache)
    }
  } else {
    clone = {}
    cache.set(obj, clone)
    for (var key in obj) {
      if (obj.hasOwnProperty(key)) {
        clone[key] = wjs_deepClone(obj[key], cache)
      }
    }
  }
  
  return clone
}

/**
 * 深拷贝（处理循环引用）
 * @param {*} obj - 待拷贝对象
 * @returns {*} - 拷贝后的对象
 *
 * wjs created by 2015-07-15
 */
function wjs_deepCloneWithCircular(obj) {
  var cache = new WeakMap()
  
  return (function clone(o) {
    if (o === null || typeof o !== 'object') return o
    if (cache.has(o)) return cache.get(o)
    
    var result
    if (Array.isArray(o)) {
      result = []
    } else if (o instanceof Date) {
      result = new Date(o.getTime())
    } else if (o instanceof RegExp) {
      result = new RegExp(o.source, o.flags)
    } else {
      result = {}
    }
    
    cache.set(o, result)
    
    for (var key in o) {
      if (o.hasOwnProperty(key)) {
        result[key] = clone(o[key])
      }
    }
    
    return result
  })(obj)
}

/**
 * 深比较（判断两个对象是否相等）
 * @param {*} obj1 - 第一个对象
 * @param {*} obj2 - 第二个对象
 * @returns {boolean} - 是否相等
 *
 * wjs created by 2015-08-01
 */
function wjs_deepEqual(obj1, obj2) {
  if (obj1 === obj2) return true
  
  if (obj1 === null || obj2 === null) return obj1 === obj2
  
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false
  
  if (obj1.constructor !== obj2.constructor) return false
  
  if (obj1 instanceof Date) {
    return obj1.getTime() === obj2.getTime()
  }
  
  if (obj1 instanceof RegExp) {
    return obj1.source === obj2.source && obj1.flags === obj2.flags
  }
  
  if (Array.isArray(obj1)) {
    if (obj1.length !== obj2.length) return false
    for (var i = 0; i < obj1.length; i++) {
      if (!wjs_deepEqual(obj1[i], obj2[i])) return false
    }
    return true
  }
  
  var keys1 = Object.keys(obj1)
  var keys2 = Object.keys(obj2)
  
  if (keys1.length !== keys2.length) return false
  
  for (var key of keys1) {
    if (!keys2.includes(key)) return false
    if (!wjs_deepEqual(obj1[key], obj2[key])) return false
  }
  
  return true
}

/**
 * 深合并（合并两个对象）
 * @param {Object} target - 目标对象
 * @param {Object} source - 源对象
 * @returns {Object} - 合并后的对象
 *
 * wjs created by 2015-08-10
 */
function wjs_deepMerge(target, source) {
  var result = wjs_deepClone(target)
  
  for (var key in source) {
    if (source.hasOwnProperty(key)) {
      if (typeof source[key] === 'object' && source[key] !== null) {
        if (typeof result[key] === 'object' && result[key] !== null) {
          result[key] = wjs_deepMerge(result[key], source[key])
        } else {
          result[key] = wjs_deepClone(source[key])
        }
      } else {
        result[key] = source[key]
      }
    }
  }
  
  return result
}

/**
 * 深冻结（冻结对象及其所有子对象）
 * @param {Object} obj - 对象
 * @returns {Object} - 冻结后的对象
 *
 * wjs created by 2015-09-01
 */
function wjs_deepFreeze(obj) {
  Object.freeze(obj)
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key) && obj[key] !== null && typeof obj[key] === 'object') {
      wjs_deepFreeze(obj[key])
    }
  }
  
  return obj
}

/**
 * 深遍历对象
 * @param {Object} obj - 对象
 * @param {Function} callback - 回调函数
 *
 * wjs created by 2015-09-10
 */
function wjs_deepForEach(obj, callback) {
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      callback(obj[key], key, obj)
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        wjs_deepForEach(obj[key], callback)
      }
    }
  }
}

/**
 * 深查找对象中的值
 * @param {Object} obj - 对象
 * @param {Function} predicate - 条件函数
 * @returns {*} - 找到的值
 *
 * wjs created by 2015-09-15
 */
function wjs_deepFind(obj, predicate) {
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      if (predicate(obj[key], key)) {
        return obj[key]
      }
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        var result = wjs_deepFind(obj[key], predicate)
        if (result !== undefined) return result
      }
    }
  }
}

/**
 * 深过滤对象
 * @param {Object} obj - 对象
 * @param {Function} predicate - 条件函数
 * @returns {Object} - 过滤后的对象
 *
 * wjs created by 2015-10-01
 */
function wjs_deepFilter(obj, predicate) {
  var result = Array.isArray(obj) ? [] : {}
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        var filtered = wjs_deepFilter(obj[key], predicate)
        if (Array.isArray(filtered) && filtered.length > 0) {
          result[key] = filtered
        } else if (!Array.isArray(filtered) && Object.keys(filtered).length > 0) {
          result[key] = filtered
        }
      } else if (predicate(obj[key], key)) {
        result[key] = obj[key]
      }
    }
  }
  
  return result
}

/**
 * 深映射对象
 * @param {Object} obj - 对象
 * @param {Function} mapper - 映射函数
 * @returns {Object} - 映射后的对象
 *
 * wjs created by 2015-10-10
 */
function wjs_deepMap(obj, mapper) {
  if (typeof obj !== 'object' || obj === null) {
    return mapper(obj)
  }
  
  var result = Array.isArray(obj) ? [] : {}
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[key] = wjs_deepMap(obj[key], mapper)
    }
  }
  
  return result
}

/**
 * 获取对象的深度
 * @param {Object} obj - 对象
 * @returns {number} - 深度
 *
 * wjs created by 2015-11-01
 */
function wjs_getObjectDepth(obj) {
  if (typeof obj !== 'object' || obj === null) {
    return 0
  }
  
  var maxDepth = 0
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      var depth = wjs_getObjectDepth(obj[key]) + 1
      if (depth > maxDepth) {
        maxDepth = depth
      }
    }
  }
  
  return maxDepth
}

/**
 * 深拷贝数组
 * @param {Array} arr - 数组
 * @returns {Array} - 拷贝后的数组
 *
 * wjs created by 2015-11-10
 */
function wjs_deepCloneArray(arr) {
  return arr.map(function(item) {
    return typeof item === 'object' && item !== null ? wjs_deepClone(item) : item
  })
}

/**
 * 深比较数组
 * @param {Array} arr1 - 第一个数组
 * @param {Array} arr2 - 第二个数组
 * @returns {boolean} - 是否相等
 *
 * wjs created by 2015-11-15
 */
function wjs_deepEqualArray(arr1, arr2) {
  if (arr1.length !== arr2.length) return false
  for (var i = 0; i < arr1.length; i++) {
    if (!wjs_deepEqual(arr1[i], arr2[i])) return false
  }
  return true
}

/**
 * 深扁平化对象
 * @param {Object} obj - 对象
 * @param {string} prefix - 前缀
 * @returns {Object} - 扁平化后的对象
 *
 * wjs created by 2016-01-01
 */
function wjs_deepFlatten(obj, prefix) {
  prefix = prefix || ''
  var result = {}
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      var newKey = prefix ? prefix + '.' + key : key
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        var flattened = wjs_deepFlatten(obj[key], newKey)
        for (var fKey in flattened) {
          result[fKey] = flattened[fKey]
        }
      } else {
        result[newKey] = obj[key]
      }
    }
  }
  
  return result
}

/**
 * 深展开对象（扁平化的逆操作）
 * @param {Object} obj - 扁平化对象
 * @returns {Object} - 展开后的对象
 *
 * wjs created by 2016-01-10
 */
function wjs_deepExpand(obj) {
  var result = {}
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      var keys = key.split('.')
      var current = result
      
      for (var i = 0; i < keys.length; i++) {
        if (i === keys.length - 1) {
          current[keys[i]] = obj[key]
        } else {
          current[keys[i]] = current[keys[i]] || {}
          current = current[keys[i]]
        }
      }
    }
  }
  
  return result
}

/**
 * 深获取对象属性
 * @param {Object} obj - 对象
 * @param {string} path - 属性路径
 * @param {*} defaultValue - 默认值
 * @returns {*} - 属性值
 *
 * wjs created by 2016-02-01
 */
function wjs_deepGet(obj, path, defaultValue) {
  var keys = path.split('.')
  var current = obj
  
  for (var i = 0; i < keys.length; i++) {
    if (current === null || current === undefined) {
      return defaultValue
    }
    current = current[keys[i]]
  }
  
  return current !== undefined ? current : defaultValue
}

/**
 * 深设置对象属性
 * @param {Object} obj - 对象
 * @param {string} path - 属性路径
 * @param {*} value - 值
 *
 * wjs created by 2016-02-10
 */
function wjs_deepSet(obj, path, value) {
  var keys = path.split('.')
  var current = obj
  
  for (var i = 0; i < keys.length; i++) {
    if (i === keys.length - 1) {
      current[keys[i]] = value
    } else {
      current[keys[i]] = current[keys[i]] || {}
      current = current[keys[i]]
    }
  }
  
  return obj
}

/**
 * 深删除对象属性
 * @param {Object} obj - 对象
 * @param {string} path - 属性路径
 * @returns {boolean} - 是否删除成功
 *
 * wjs created by 2016-02-15
 */
function wjs_deepDelete(obj, path) {
  var keys = path.split('.')
  var current = obj
  
  for (var i = 0; i < keys.length; i++) {
    if (current === null || current === undefined) {
      return false
    }
    if (i === keys.length - 1) {
      delete current[keys[i]]
      return true
    }
    current = current[keys[i]]
  }
  
  return false
}

/**
 * 深查找属性路径
 * @param {Object} obj - 对象
 * @param {Function} predicate - 条件函数
 * @returns {string|null} - 属性路径
 *
 * wjs created by 2016-03-01
 */
function wjs_deepFindPath(obj, predicate) {
  return (function find(o, path) {
    for (var key in o) {
      if (o.hasOwnProperty(key)) {
        var newPath = path ? path + '.' + key : key
        if (predicate(o[key], key)) {
          return newPath
        }
        if (typeof o[key] === 'object' && o[key] !== null) {
          var result = find(o[key], newPath)
          if (result) return result
        }
      }
    }
    return null
  })(obj, '')
}

/**
 * 深获取所有属性路径
 * @param {Object} obj - 对象
 * @returns {Array} - 属性路径数组
 *
 * wjs created by 2016-03-10
 */
function wjs_deepGetPaths(obj) {
  var paths = []
  
  (function collect(o, path) {
    for (var key in o) {
      if (o.hasOwnProperty(key)) {
        var newPath = path ? path + '.' + key : key
        paths.push(newPath)
        if (typeof o[key] === 'object' && o[key] !== null) {
          collect(o[key], newPath)
        }
      }
    }
  })(obj, '')
  
  return paths
}

/**
 * 深统计对象属性数量
 * @param {Object} obj - 对象
 * @returns {number} - 属性数量
 *
 * wjs created by 2016-04-01
 */
function wjs_deepCountProperties(obj) {
  var count = 0
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      count++
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        count += wjs_deepCountProperties(obj[key])
      }
    }
  }
  
  return count
}

/**
 * 深检查对象是否包含属性
 * @param {Object} obj - 对象
 * @param {string} path - 属性路径
 * @returns {boolean} - 是否包含
 *
 * wjs created by 2016-04-10
 */
function wjs_deepHasProperty(obj, path) {
  var keys = path.split('.')
  var current = obj
  
  for (var i = 0; i < keys.length; i++) {
    if (current === null || current === undefined || !current.hasOwnProperty(keys[i])) {
      return false
    }
    current = current[keys[i]]
  }
  
  return true
}

/**
 * 深拷贝（保留原型链）
 * @param {Object} obj - 待拷贝对象
 * @returns {Object} - 拷贝后的对象
 *
 * wjs created by 2016-05-01
 */
function wjs_deepCloneWithPrototype(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }
  
  var clone = Object.create(Object.getPrototypeOf(obj))
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = typeof obj[key] === 'object' && obj[key] !== null
        ? wjs_deepCloneWithPrototype(obj[key])
        : obj[key]
    }
  }
  
  return clone
}

/**
 * 深合并（带数组处理策略）
 * @param {Object} target - 目标对象
 * @param {Object} source - 源对象
 * @param {string} arrayStrategy - 数组策略（'replace' | 'merge' | 'concat'）
 * @returns {Object} - 合并后的对象
 *
 * wjs created by 2016-05-15
 */
function wjs_deepMergeWithArrayStrategy(target, source, arrayStrategy) {
  arrayStrategy = arrayStrategy || 'replace'
  var result = wjs_deepClone(target)
  
  for (var key in source) {
    if (source.hasOwnProperty(key)) {
      if (Array.isArray(source[key]) && Array.isArray(result[key])) {
        if (arrayStrategy === 'merge') {
          result[key] = wjs_deepMergeArrays(result[key], source[key])
        } else if (arrayStrategy === 'concat') {
          result[key] = result[key].concat(source[key])
        } else {
          result[key] = wjs_deepClone(source[key])
        }
      } else if (typeof source[key] === 'object' && source[key] !== null) {
        if (typeof result[key] === 'object' && result[key] !== null) {
          result[key] = wjs_deepMergeWithArrayStrategy(result[key], source[key], arrayStrategy)
        } else {
          result[key] = wjs_deepClone(source[key])
        }
      } else {
        result[key] = source[key]
      }
    }
  }
  
  return result
}

/**
 * 深合并数组
 * @param {Array} arr1 - 第一个数组
 * @param {Array} arr2 - 第二个数组
 * @returns {Array} - 合并后的数组
 *
 * wjs created by 2016-06-01
 */
function wjs_deepMergeArrays(arr1, arr2) {
  var result = wjs_deepClone(arr1)
  
  for (var i = 0; i < arr2.length; i++) {
    var found = false
    for (var j = 0; j < result.length; j++) {
      if (result[j] && arr2[i] && result[j].id === arr2[i].id) {
        result[j] = wjs_deepMerge(result[j], arr2[i])
        found = true
        break
      }
    }
    if (!found) {
      result.push(wjs_deepClone(arr2[i]))
    }
  }
  
  return result
}

/**
 * 深去重数组
 * @param {Array} arr - 数组
 * @returns {Array} - 去重后的数组
 *
 * wjs created by 2016-06-10
 */
function wjs_deepUniqueArray(arr) {
  var seen = new Set()
  
  return arr.filter(function(item) {
    var key = JSON.stringify(item)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/**
 * 深转换对象中的值
 * @param {Object} obj - 对象
 * @param {Function} transformer - 转换函数
 * @param {string} keyMatch - 键匹配模式
 * @returns {Object} - 转换后的对象
 *
 * wjs created by 2016-07-01
 */
function wjs_deepTransform(obj, transformer, keyMatch) {
  var result = Array.isArray(obj) ? [] : {}
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        result[key] = wjs_deepTransform(obj[key], transformer, keyMatch)
      } else {
        if (!keyMatch || keyMatch === key || (keyMatch instanceof RegExp && keyMatch.test(key))) {
          result[key] = transformer(obj[key], key)
        } else {
          result[key] = obj[key]
        }
      }
    }
  }
  
  return result
}

/**
 * 深过滤数组
 * @param {Array} arr - 数组
 * @param {Function} predicate - 条件函数
 * @returns {Array} - 过滤后的数组
 *
 * wjs created by 2016-07-10
 */
function wjs_deepFilterArray(arr, predicate) {
  return arr.filter(function(item) {
    return predicate(item)
  }).map(function(item) {
    return typeof item === 'object' && item !== null ? wjs_deepClone(item) : item
  })
}

/**
 * 深映射数组
 * @param {Array} arr - 数组
 * @param {Function} mapper - 映射函数
 * @returns {Array} - 映射后的数组
 *
 * wjs created by 2016-08-01
 */
function wjs_deepMapArray(arr, mapper) {
  return arr.map(function(item) {
    var mapped = mapper(item)
    return typeof mapped === 'object' && mapped !== null ? wjs_deepClone(mapped) : mapped
  })
}

/**
 * 深排序数组
 * @param {Array} arr - 数组
 * @param {Function} comparator - 比较函数
 * @returns {Array} - 排序后的数组
 *
 * wjs created by 2016-08-10
 */
function wjs_deepSortArray(arr, comparator) {
  return wjs_deepClone(arr).sort(comparator)
}

/**
 * 深切片数组
 * @param {Array} arr - 数组
 * @param {number} start - 起始位置
 * @param {number} end - 结束位置
 * @returns {Array} - 切片后的数组
 *
 * wjs created by 2016-09-01
 */
function wjs_deepSliceArray(arr, start, end) {
  return arr.slice(start, end).map(function(item) {
    return typeof item === 'object' && item !== null ? wjs_deepClone(item) : item
  })
}

/**
 * 深拼接数组
 * @param {...Array} arrs - 数组列表
 * @returns {Array} - 拼接后的数组
 *
 * wjs created by 2016-09-10
 */
function wjs_deepConcatArray() {
  var result = []
  for (var i = 0; i < arguments.length; i++) {
    if (Array.isArray(arguments[i])) {
      arguments[i].forEach(function(item) {
        result.push(typeof item === 'object' && item !== null ? wjs_deepClone(item) : item)
      })
    }
  }
  return result
}

/**
 * 深反转数组
 * @param {Array} arr - 数组
 * @returns {Array} - 反转后的数组
 *
 * wjs created by 2016-10-01
 */
function wjs_deepReverseArray(arr) {
  return wjs_deepClone(arr).reverse()
}

/**
 * 深获取数组元素
 * @param {Array} arr - 数组
 * @param {number} index - 索引
 * @returns {*} - 元素
 *
 * wjs created by 2016-10-10
 */
function wjs_deepGetArrayElement(arr, index) {
  return typeof arr[index] === 'object' && arr[index] !== null ? wjs_deepClone(arr[index]) : arr[index]
}

/**
 * 深设置数组元素
 * @param {Array} arr - 数组
 * @param {number} index - 索引
 * @param {*} value - 值
 *
 * wjs created by 2016-11-01
 */
function wjs_deepSetArrayElement(arr, index, value) {
  arr[index] = typeof value === 'object' && value !== null ? wjs_deepClone(value) : value
  return arr
}

/**
 * 深删除数组元素
 * @param {Array} arr - 数组
 * @param {number} index - 索引
 * @returns {Array} - 删除后的数组
 *
 * wjs created by 2016-11-10
 */
function wjs_deepDeleteArrayElement(arr, index) {
  var result = wjs_deepClone(arr)
  result.splice(index, 1)
  return result
}

/**
 * 深插入数组元素
 * @param {Array} arr - 数组
 * @param {number} index - 索引
 * @param {*} value - 值
 * @returns {Array} - 插入后的数组
 *
 * wjs created by 2016-12-01
 */
function wjs_deepInsertArrayElement(arr, index, value) {
  var result = wjs_deepClone(arr)
  result.splice(index, 0, typeof value === 'object' && value !== null ? wjs_deepClone(value) : value)
  return result
}

/**
 * 深比较两个对象的差异
 * @param {Object} obj1 - 第一个对象
 * @param {Object} obj2 - 第二个对象
 * @returns {Object} - 差异对象
 *
 * wjs created by 2017-01-01
 */
function wjs_deepDiff(obj1, obj2) {
  var diff = {}
  
  for (var key in obj1) {
    if (obj1.hasOwnProperty(key)) {
      if (!obj2.hasOwnProperty(key)) {
        diff[key] = { type: 'removed', value: obj1[key] }
      } else if (!wjs_deepEqual(obj1[key], obj2[key])) {
        if (typeof obj1[key] === 'object' && typeof obj2[key] === 'object' && obj1[key] !== null && obj2[key] !== null) {
          var nestedDiff = wjs_deepDiff(obj1[key], obj2[key])
          if (Object.keys(nestedDiff).length > 0) {
            diff[key] = { type: 'nested', value: nestedDiff }
          }
        } else {
          diff[key] = { type: 'changed', oldValue: obj1[key], newValue: obj2[key] }
        }
      }
    }
  }
  
  for (var key in obj2) {
    if (obj2.hasOwnProperty(key) && !obj1.hasOwnProperty(key)) {
      diff[key] = { type: 'added', value: obj2[key] }
    }
  }
  
  return diff
}

/**
 * 深应用差异到对象
 * @param {Object} obj - 对象
 * @param {Object} diff - 差异对象
 * @returns {Object} - 应用差异后的对象
 *
 * wjs created by 2017-02-10
 */
function wjs_deepApplyDiff(obj, diff) {
  var result = wjs_deepClone(obj)
  
  for (var key in diff) {
    if (diff.hasOwnProperty(key)) {
      var change = diff[key]
      if (change.type === 'added') {
        result[key] = change.value
      } else if (change.type === 'removed') {
        delete result[key]
      } else if (change.type === 'changed') {
        result[key] = change.newValue
      } else if (change.type === 'nested') {
        result[key] = wjs_deepApplyDiff(result[key], change.value)
      }
    }
  }
  
  return result
}

/**
 * 深克隆对象（仅克隆自有属性）
 * @param {Object} obj - 对象
 * @returns {Object} - 克隆后的对象
 *
 * wjs created by 2017-03-15
 */
function wjs_deepCloneOwnProperties(obj) {
  var result = Array.isArray(obj) ? [] : {}
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[key] = typeof obj[key] === 'object' && obj[key] !== null
        ? wjs_deepCloneOwnProperties(obj[key])
        : obj[key]
    }
  }
  
  return result
}

/**
 * 深遍历对象（带路径）
 * @param {Object} obj - 对象
 * @param {Function} callback - 回调函数
 * @param {string} path - 当前路径
 *
 * wjs created by 2017-04-20
 */
function wjs_deepForEachWithPath(obj, callback, path) {
  path = path || ''
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      var newPath = path ? path + '.' + key : key
      callback(obj[key], key, newPath, obj)
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        wjs_deepForEachWithPath(obj[key], callback, newPath)
      }
    }
  }
}

/**
 * 深查找对象中的所有匹配值
 * @param {Object} obj - 对象
 * @param {Function} predicate - 条件函数
 * @returns {Array} - 匹配值数组
 *
 * wjs created by 2017-05-10
 */
function wjs_deepFindAll(obj, predicate) {
  var results = []
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      if (predicate(obj[key], key)) {
        results.push(obj[key])
      }
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        results = results.concat(wjs_deepFindAll(obj[key], predicate))
      }
    }
  }
  
  return results
}

/**
 * 深过滤对象（保留结构）
 * @param {Object} obj - 对象
 * @param {Function} predicate - 条件函数
 * @returns {Object} - 过滤后的对象
 *
 * wjs created by 2018-01-15
 */
function wjs_deepFilterPreserveStructure(obj, predicate) {
  if (typeof obj !== 'object' || obj === null) {
    return predicate(obj) ? obj : undefined
  }
  
  var result = Array.isArray(obj) ? [] : {}
  var hasValue = false
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      var filtered = wjs_deepFilterPreserveStructure(obj[key], predicate)
      if (filtered !== undefined) {
        result[key] = filtered
        hasValue = true
      }
    }
  }
  
  return hasValue ? result : undefined
}

/**
 * 深映射对象（带路径）
 * @param {Object} obj - 对象
 * @param {Function} mapper - 映射函数
 * @param {string} path - 当前路径
 * @returns {Object} - 映射后的对象
 *
 * wjs created by 2018-02-10
 */
function wjs_deepMapWithPath(obj, mapper, path) {
  path = path || ''
  
  if (typeof obj !== 'object' || obj === null) {
    return mapper(obj, path)
  }
  
  var result = Array.isArray(obj) ? [] : {}
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      var newPath = path ? path + '.' + key : key
      result[key] = wjs_deepMapWithPath(obj[key], mapper, newPath)
    }
  }
  
  return result
}

/**
 * 深转换对象为字符串
 * @param {Object} obj - 对象
 * @param {number} indent - 缩进
 * @returns {string} - 字符串
 *
 * wjs created by 2018-03-15
 */
function wjs_deepToString(obj, indent) {
  indent = indent || 2
  return JSON.stringify(obj, null, indent)
}

/**
 * 深解析字符串为对象
 * @param {string} str - 字符串
 * @returns {*} - 对象
 *
 * wjs created by 2018-04-20
 */
function wjs_deepFromString(str) {
  try {
    return JSON.parse(str)
  } catch (e) {
    return null
  }
}

/**
 * 深克隆对象（处理Symbol属性）
 * @param {Object} obj - 对象
 * @returns {Object} - 克隆后的对象
 *
 * wjs created by 2019-01-15
 */
function wjs_deepCloneWithSymbols(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }
  
  var result = Array.isArray(obj) ? [] : {}
  
  var ownSymbols = Object.getOwnPropertySymbols(obj)
  for (var i = 0; i < ownSymbols.length; i++) {
    var symbol = ownSymbols[i]
    result[symbol] = typeof obj[symbol] === 'object' && obj[symbol] !== null
      ? wjs_deepCloneWithSymbols(obj[symbol])
      : obj[symbol]
  }
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[key] = typeof obj[key] === 'object' && obj[key] !== null
        ? wjs_deepCloneWithSymbols(obj[key])
        : obj[key]
    }
  }
  
  return result
}

/**
 * 深比较（处理Symbol属性）
 * @param {*} obj1 - 第一个对象
 * @param {*} obj2 - 第二个对象
 * @returns {boolean} - 是否相等
 *
 * wjs created by 2019-02-20
 */
function wjs_deepEqualWithSymbols(obj1, obj2) {
  if (obj1 === obj2) return true
  
  if (obj1 === null || obj2 === null) return obj1 === obj2
  
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false
  
  var symbols1 = Object.getOwnPropertySymbols(obj1)
  var symbols2 = Object.getOwnPropertySymbols(obj2)
  
  if (symbols1.length !== symbols2.length) return false
  
  for (var i = 0; i < symbols1.length; i++) {
    if (!symbols2.includes(symbols1[i]) || !wjs_deepEqual(obj1[symbols1[i]], obj2[symbols1[i]])) {
      return false
    }
  }
  
  return wjs_deepEqual(obj1, obj2)
}

/**
 * 深合并（处理Symbol属性）
 * @param {Object} target - 目标对象
 * @param {Object} source - 源对象
 * @returns {Object} - 合并后的对象
 *
 * wjs created by 2019-03-10
 */
function wjs_deepMergeWithSymbols(target, source) {
  var result = wjs_deepCloneWithSymbols(target)
  
  var symbols = Object.getOwnPropertySymbols(source)
  for (var i = 0; i < symbols.length; i++) {
    var symbol = symbols[i]
    if (typeof source[symbol] === 'object' && source[symbol] !== null) {
      if (typeof result[symbol] === 'object' && result[symbol] !== null) {
        result[symbol] = wjs_deepMergeWithSymbols(result[symbol], source[symbol])
      } else {
        result[symbol] = wjs_deepCloneWithSymbols(source[symbol])
      }
    } else {
      result[symbol] = source[symbol]
    }
  }
  
  return wjs_deepMerge(result, source)
}

/**
 * 深遍历对象（迭代器方式）
 * @param {Object} obj - 对象
 * @returns {Iterator} - 迭代器
 *
 * wjs created by 2020-01-15
 */
function wjs_deepIterator(obj) {
  var stack = [[obj, '']]
  
  return {
    [Symbol.iterator]: function() {
      return this
    },
    next: function() {
      if (stack.length === 0) {
        return { done: true }
      }
      
      var [current, path] = stack.pop()
      
      if (typeof current === 'object' && current !== null) {
        var keys = Object.keys(current)
        for (var i = keys.length - 1; i >= 0; i--) {
          var key = keys[i]
          var newPath = path ? path + '.' + key : key
          stack.push([current[key], newPath])
        }
      }
      
      return { done: false, value: { value: current, path: path } }
    }
  }
}

/**
 * 深克隆对象（使用WeakRef处理大型对象）
 * @param {Object} obj - 对象
 * @returns {Object} - 克隆后的对象
 *
 * wjs created by 2021-01-15
 */
function wjs_deepCloneLarge(obj) {
  var cache = new WeakMap()
  
  var clone = function(o) {
    if (o === null || typeof o !== 'object') return o
    if (cache.has(o)) return cache.get(o)
    
    var result
    if (Array.isArray(o)) {
      result = []
    } else if (o instanceof Date) {
      result = new Date(o.getTime())
    } else if (o instanceof RegExp) {
      result = new RegExp(o.source, o.flags)
    } else {
      result = {}
    }
    
    cache.set(o, result)
    
    for (var key in o) {
      if (o.hasOwnProperty(key)) {
        result[key] = clone(o[key])
      }
    }
    
    return result
  }
  
  return clone(obj)
}

/**
 * 深比较（性能优化版）
 * @param {*} obj1 - 第一个对象
 * @param {*} obj2 - 第二个对象
 * @param {Set} seen - 已比较对象集合
 * @returns {boolean} - 是否相等
 *
 * wjs created by 2022-01-10
 */
function wjs_deepEqualOptimized(obj1, obj2, seen) {
  seen = seen || new Set()
  
  if (obj1 === obj2) return true
  
  if (obj1 === null || obj2 === null) return obj1 === obj2
  
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false
  
  if (seen.has(obj1) && seen.has(obj2)) return true
  
  seen.add(obj1)
  seen.add(obj2)
  
  if (obj1.constructor !== obj2.constructor) return false
  
  if (obj1 instanceof Date) {
    return obj1.getTime() === obj2.getTime()
  }
  
  if (obj1 instanceof RegExp) {
    return obj1.source === obj2.source && obj1.flags === obj2.flags
  }
  
  if (Array.isArray(obj1)) {
    if (obj1.length !== obj2.length) return false
    for (var i = 0; i < obj1.length; i++) {
      if (!wjs_deepEqualOptimized(obj1[i], obj2[i], seen)) return false
    }
    return true
  }
  
  var keys1 = Object.keys(obj1)
  var keys2 = Object.keys(obj2)
  
  if (keys1.length !== keys2.length) return false
  
  for (var key of keys1) {
    if (!keys2.includes(key)) return false
    if (!wjs_deepEqualOptimized(obj1[key], obj2[key], seen)) return false
  }
  
  return true
}

/**
 * 深合并（性能优化版）
 * @param {Object} target - 目标对象
 * @param {Object} source - 源对象
 * @param {WeakMap} cache - 缓存
 * @returns {Object} - 合并后的对象
 *
 * wjs created by 2023-01-10
 */
function wjs_deepMergeOptimized(target, source, cache) {
  cache = cache || new WeakMap()
  
  if (cache.has(target)) return cache.get(target)
  
  var result = Array.isArray(target) ? [] : {}
  cache.set(target, result)
  
  for (var key in target) {
    if (target.hasOwnProperty(key)) {
      if (typeof target[key] === 'object' && target[key] !== null) {
        if (source.hasOwnProperty(key) && typeof source[key] === 'object' && source[key] !== null) {
          result[key] = wjs_deepMergeOptimized(target[key], source[key], cache)
        } else {
          result[key] = wjs_deepClone(target[key])
        }
      } else {
        result[key] = target[key]
      }
    }
  }
  
  for (var key in source) {
    if (source.hasOwnProperty(key) && !target.hasOwnProperty(key)) {
      if (typeof source[key] === 'object' && source[key] !== null) {
        result[key] = wjs_deepClone(source[key])
      } else {
        result[key] = source[key]
      }
    }
  }
  
  return result
}

/**
 * 深克隆对象（支持Map和Set）
 * @param {*} obj - 对象
 * @returns {*} - 克隆后的对象
 *
 * wjs created by 2024-01-15
 */
function wjs_deepCloneWithMapSet(obj) {
  if (obj === null || typeof obj !== 'object') return obj
  
  if (obj instanceof Map) {
    var map = new Map()
    obj.forEach(function(value, key) {
      map.set(key, wjs_deepCloneWithMapSet(value))
    })
    return map
  }
  
  if (obj instanceof Set) {
    var set = new Set()
    obj.forEach(function(value) {
      set.add(wjs_deepCloneWithMapSet(value))
    })
    return set
  }
  
  return wjs_deepClone(obj)
}

/**
 * 深比较（支持Map和Set）
 * @param {*} obj1 - 第一个对象
 * @param {*} obj2 - 第二个对象
 * @returns {boolean} - 是否相等
 *
 * wjs created by 2024-02-20
 */
function wjs_deepEqualWithMapSet(obj1, obj2) {
  if (obj1 === obj2) return true
  
  if (obj1 instanceof Map && obj2 instanceof Map) {
    if (obj1.size !== obj2.size) return false
    var equal = true
    obj1.forEach(function(value, key) {
      if (!obj2.has(key) || !wjs_deepEqualWithMapSet(value, obj2.get(key))) {
        equal = false
      }
    })
    return equal
  }
  
  if (obj1 instanceof Set && obj2 instanceof Set) {
    if (obj1.size !== obj2.size) return false
    var equal = true
    obj1.forEach(function(value) {
      if (!obj2.has(value)) {
        equal = false
      }
    })
    return equal
  }
  
  return wjs_deepEqual(obj1, obj2)
}

/**
 * 深合并（支持Map和Set）
 * @param {Object} target - 目标对象
 * @param {Object} source - 源对象
 * @returns {Object} - 合并后的对象
 *
 * wjs created by 2025-01-10
 */
function wjs_deepMergeWithMapSet(target, source) {
  if (target instanceof Map && source instanceof Map) {
    var map = new Map(target)
    source.forEach(function(value, key) {
      if (map.has(key) && typeof map.get(key) === 'object' && typeof value === 'object') {
        map.set(key, wjs_deepMergeWithMapSet(map.get(key), value))
      } else {
        map.set(key, wjs_deepCloneWithMapSet(value))
      }
    })
    return map
  }
  
  if (target instanceof Set && source instanceof Set) {
    return new Set([...target, ...source])
  }
  
  return wjs_deepMerge(target, source)
}

/**
 * 深克隆对象（支持BigInt）
 * @param {*} obj - 对象
 * @returns {*} - 克隆后的对象
 *
 * wjs created by 2026-01-10
 */
function wjs_deepCloneWithBigInt(obj) {
  if (typeof obj === 'bigint') return obj
  
  if (obj === null || typeof obj !== 'object') return obj
  
  var result = Array.isArray(obj) ? [] : {}
  
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[key] = wjs_deepCloneWithBigInt(obj[key])
    }
  }
  
  return result
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_deepCloneJson,
    wjs_deepClone,
    wjs_deepCloneWithCircular,
    wjs_deepEqual,
    wjs_deepMerge,
    wjs_deepFreeze,
    wjs_deepForEach,
    wjs_deepFind,
    wjs_deepFilter,
    wjs_deepMap,
    wjs_getObjectDepth,
    wjs_deepCloneArray,
    wjs_deepEqualArray,
    wjs_deepFlatten,
    wjs_deepExpand,
    wjs_deepGet,
    wjs_deepSet,
    wjs_deepDelete,
    wjs_deepFindPath,
    wjs_deepGetPaths,
    wjs_deepCountProperties,
    wjs_deepHasProperty,
    wjs_deepCloneWithPrototype,
    wjs_deepMergeWithArrayStrategy,
    wjs_deepMergeArrays,
    wjs_deepUniqueArray,
    wjs_deepTransform,
    wjs_deepFilterArray,
    wjs_deepMapArray,
    wjs_deepSortArray,
    wjs_deepSliceArray,
    wjs_deepConcatArray,
    wjs_deepReverseArray,
    wjs_deepGetArrayElement,
    wjs_deepSetArrayElement,
    wjs_deepDeleteArrayElement,
    wjs_deepInsertArrayElement,
    wjs_deepDiff,
    wjs_deepApplyDiff,
    wjs_deepCloneOwnProperties,
    wjs_deepForEachWithPath,
    wjs_deepFindAll,
    wjs_deepFilterPreserveStructure,
    wjs_deepMapWithPath,
    wjs_deepToString,
    wjs_deepFromString,
    wjs_deepCloneWithSymbols,
    wjs_deepEqualWithSymbols,
    wjs_deepMergeWithSymbols,
    wjs_deepIterator,
    wjs_deepCloneLarge,
    wjs_deepEqualOptimized,
    wjs_deepMergeOptimized,
    wjs_deepCloneWithMapSet,
    wjs_deepEqualWithMapSet,
    wjs_deepMergeWithMapSet,
    wjs_deepCloneWithBigInt
  }
}
