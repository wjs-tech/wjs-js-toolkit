/**
 * 集合操作工具函数 - 提供Map和Set相关的操作方法
 * @module collection
 * @description wjs-js-toolkit 工具库 - 集合操作工具函数 - 提供Map和Set相关的操作方法
 */

/**
 * 判断值是否为Map类型
 * @param {*} value - 值
 * @returns {boolean} 判断结果
 * wjs created by 2015-03-12
 */
function wjs_collection_isMap(value) {
  return Object.prototype.toString.call(value) === '[object Map]'
}

/**
 * 判断值是否为Set类型
 * @param {*} value - 值
 * @returns {boolean} 判断结果
 * wjs created by 2015-03-15
 */
function wjs_collection_isSet(value) {
  return Object.prototype.toString.call(value) === '[object Set]'
}

/**
 * 判断值是否为WeakMap类型
 * @param {*} value - 值
 * @returns {boolean} 判断结果
 * wjs created by 2015-06-20
 */
function wjs_collection_isWeakMap(value) {
  return Object.prototype.toString.call(value) === '[object WeakMap]'
}

/**
 * 判断值是否为WeakSet类型
 * @param {*} value - 值
 * @returns {boolean} 判断结果
 * wjs created by 2015-06-22
 */
function wjs_collection_isWeakSet(value) {
  return Object.prototype.toString.call(value) === '[object WeakSet]'
}

/**
 * 将Map转换为二维数组
 * @param {Map} map - Map对象
 * @returns {Array} 结果数组
 * wjs created by 2015-08-10
 */
function wjs_collection_mapToArray(map) {
  var result = []
  map.forEach(function(value, key) {
    result.push([key, value])
  })
  return result
}

/**
 * 将Set转换为数组
 * @param {Set} set - Set对象
 * @returns {Array} 结果数组
 * wjs created by 2015-08-12
 */
function wjs_collection_setToArray(set) {
  var result = []
  set.forEach(function(value) {
    result.push(value)
  })
  return result
}

/**
 * 将数组转换为Map
 * @param {Array} arr - 数组
 * @param {Function} keyFn - 键生成函数
 * @param {Function} valueFn - 值生成函数
 * @returns {*} 结果Map
 * wjs created by 2016-01-15
 */
function wjs_collection_arrayToMap(arr, keyFn, valueFn) {
  var map = new Map()
  for (var i = 0; i < arr.length; i++) {
    var item = arr[i]
    var key = keyFn ? keyFn(item) : item[0]
    var value = valueFn ? valueFn(item) : item[1]
    map.set(key, value)
  }
  return map
}

/**
 * 将数组转换为Set
 * @param {Array} arr - 数组
 * @returns {*} 结果Set
 * wjs created by 2016-01-18
 */
function wjs_collection_arrayToSet(arr) {
  return new Set(arr)
}

/**
 * 将Map转换为普通对象
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2016-02-20
 */
function wjs_collection_mapToObject(map) {
  var obj = {}
  map.forEach(function(value, key) {
    if (typeof key === 'string' || typeof key === 'number') {
      obj[key] = value
    }
  })
  return obj
}

/**
 * 将普通对象转换为Map
 * @param {*} obj - obj参数
 * @returns {*} 结果Map
 * wjs created by 2016-02-25
 */
function wjs_collection_objectToMap(obj) {
  var map = new Map()
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      map.set(key, obj[key])
    }
  }
  return map
}

/**
 * 获取Map中的值，不存在则返回默认值
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {*} defaultValue - 默认值
 * @returns {*} 返回值
 * wjs created by 2016-03-10
 */
function wjs_collection_mapGetOrElse(map, key, defaultValue) {
  return map.has(key) ? map.get(key) : defaultValue
}

/**
 * 合并两个Map
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {*} 返回值
 * wjs created by 2016-04-15
 */
function wjs_collection_mapMerge(map1, map2) {
  var result = new Map(map1)
  map2.forEach(function(value, key) {
    result.set(key, value)
  })
  return result
}

/**
 * 求两个Set的并集
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {*} 返回值
 * wjs created by 2016-05-08
 */
function wjs_collection_setUnion(set1, set2) {
  var result = new Set(set1)
  set2.forEach(function(value) {
    result.add(value)
  })
  return result
}

/**
 * 求两个Set的交集
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {*} 返回值
 * wjs created by 2016-05-12
 */
function wjs_collection_setIntersection(set1, set2) {
  var result = new Set()
  set1.forEach(function(value) {
    if (set2.has(value)) {
      result.add(value)
    }
  })
  return result
}

/**
 * 求两个Set的差集
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {*} 返回值
 * wjs created by 2016-05-18
 */
function wjs_collection_setDifference(set1, set2) {
  var result = new Set(set1)
  set2.forEach(function(value) {
    result.delete(value)
  })
  return result
}

/**
 * 求两个Set的对称差集
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {*} 返回值
 * wjs created by 2016-06-01
 */
function wjs_collection_setSymmetricDifference(set1, set2) {
  var union = wjs_collection_setUnion(set1, set2)
  var intersection = wjs_collection_setIntersection(set1, set2)
  return wjs_collection_setDifference(union, intersection)
}

/**
 * 过滤Map中的元素
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2016-07-10
 */
function wjs_collection_mapFilter(map, predicate) {
  var result = new Map()
  map.forEach(function(value, key) {
    if (predicate(value, key)) {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 转换Map中的值
 * @param {Map} map - Map对象
 * @param {Function} transformFn - 转换函数
 * @returns {*} 返回值
 * wjs created by 2016-07-15
 */
function wjs_collection_mapTransform(map, transformFn) {
  var result = new Map()
  map.forEach(function(value, key) {
    var transformed = transformFn(value, key)
    result.set(key, transformed)
  })
  return result
}

/**
 * 过滤Set中的元素
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2016-08-05
 */
function wjs_collection_setFilter(set, predicate) {
  var result = new Set()
  set.forEach(function(value) {
    if (predicate(value)) {
      result.add(value)
    }
  })
  return result
}

/**
 * 在Map中查找第一个匹配的元素
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 找到的元素
 * wjs created by 2016-09-10
 */
function wjs_collection_mapFind(map, predicate) {
  var found = null
  map.forEach(function(value, key) {
    if (predicate(value, key)) {
      found = { key: key, value: value }
    }
  })
  return found
}

/**
 * 在Set中查找第一个匹配的元素
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 找到的元素
 * wjs created by 2016-09-12
 */
function wjs_collection_setFind(set, predicate) {
  var found = null
  set.forEach(function(value) {
    if (predicate(value)) {
      found = value
    }
  })
  return found
}

/**
 * 判断Map中是否有元素满足条件
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2016-10-05
 */
function wjs_collection_mapSome(map, predicate) {
  var result = false
  map.forEach(function(value, key) {
    if (predicate(value, key)) {
      result = true
    }
  })
  return result
}

/**
 * 判断Map中所有元素是否都满足条件
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2016-10-08
 */
function wjs_collection_mapEvery(map, predicate) {
  var result = true
  map.forEach(function(value, key) {
    if (!predicate(value, key)) {
      result = false
    }
  })
  return result
}

/**
 * 判断Set中是否有元素满足条件
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2016-10-12
 */
function wjs_collection_setSome(set, predicate) {
  var result = false
  set.forEach(function(value) {
    if (predicate(value)) {
      result = true
    }
  })
  return result
}

/**
 * 判断Set中所有元素是否都满足条件
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2016-10-15
 */
function wjs_collection_setEvery(set, predicate) {
  var result = true
  set.forEach(function(value) {
    if (!predicate(value)) {
      result = false
    }
  })
  return result
}

/**
 * 对Map中的元素进行归约操作
 * @param {Map} map - Map对象
 * @param {Function} reducer - 归约函数
 * @param {*} initialValue - 初始值
 * @returns {*} 返回值
 * wjs created by 2016-11-20
 */
function wjs_collection_mapReduce(map, reducer, initialValue) {
  var accumulator = initialValue
  map.forEach(function(value, key) {
    accumulator = reducer(accumulator, value, key)
  })
  return accumulator
}

/**
 * 获取Map中所有键组成的数组
 * @param {Map} map - Map对象
 * @returns {Array} 结果数组
 * wjs created by 2017-01-05
 */
function wjs_collection_mapKeys(map) {
  var keys = []
  map.forEach(function(value, key) {
    keys.push(key)
  })
  return keys
}

/**
 * 获取Map中所有值组成的数组
 * @param {Map} map - Map对象
 * @returns {Array} 结果数组
 * wjs created by 2017-01-08
 */
function wjs_collection_mapValues(map) {
  var values = []
  map.forEach(function(value) {
    values.push(value)
  })
  return values
}

/**
 * 获取Map的大小
 * @param {Map} map - Map对象
 * @returns {*} 数量
 * wjs created by 2017-01-10
 */
function wjs_collection_mapSize(map) {
  return map.size
}

/**
 * 获取Set的大小
 * @param {Set} set - Set对象
 * @returns {*} 数量
 * wjs created by 2017-01-12
 */
function wjs_collection_setSize(set) {
  return set.size
}

/**
 * 克隆Map
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2017-02-20
 */
function wjs_collection_mapClone(map) {
  return new Map(map)
}

/**
 * 克隆Set
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2017-02-22
 */
function wjs_collection_setClone(set) {
  return new Set(set)
}

/**
 * 清空Map
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2017-03-05
 */
function wjs_collection_mapClear(map) {
  map.clear()
}

/**
 * 清空Set
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2017-03-08
 */
function wjs_collection_setClear(set) {
  set.clear()
}

/**
 * 判断Map中是否包含指定的键
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @returns {*} 返回值
 * wjs created by 2017-04-15
 */
function wjs_collection_mapHasKey(map, key) {
  return map.has(key)
}

/**
 * 判断Set中是否包含指定的值
 * @param {Set} set - Set对象
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2017-04-18
 */
function wjs_collection_setHasValue(set, value) {
  return set.has(value)
}

/**
 * 移除Map中指定的键
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @returns {*} 返回值
 * wjs created by 2017-05-05
 */
function wjs_collection_mapRemoveKey(map, key) {
  return map.delete(key)
}

/**
 * 移除Set中指定的值
 * @param {Set} set - Set对象
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2017-05-08
 */
function wjs_collection_setRemoveValue(set, value) {
  return set.delete(value)
}

/**
 * 将Map转换为对象数组
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2017-06-12
 */
function wjs_collection_mapToArrayOfObjects(map) {
  var result = []
  map.forEach(function(value, key) {
    var obj = {}
    obj[key] = value
    result.push(obj)
  })
  return result
}

/**
 * 根据键函数对数组进行分组
 * @param {Array} arr - 数组
 * @param {Function} keyFn - 键生成函数
 * @returns {*} 返回值
 * wjs created by 2017-07-20
 */
function wjs_collection_mapGroupBy(arr, keyFn) {
  var map = new Map()
  for (var i = 0; i < arr.length; i++) {
    var item = arr[i]
    var key = keyFn(item)
    if (!map.has(key)) {
      map.set(key, [])
    }
    map.get(key).push(item)
  }
  return map
}

/**
 * 从数组创建Set
 * @param {Array} arr - 数组
 * @returns {Array} 结果数组
 * wjs created by 2017-08-10
 */
function wjs_collection_setFromArray(arr) {
  return new Set(arr)
}

/**
 * 将Map转换为JSON字符串
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2017-09-15
 */
function wjs_collection_mapToJson(map) {
  return JSON.stringify(wjs_collection_mapToObject(map))
}

/**
 * 将JSON字符串转换为Map
 * @param {*} json - json参数
 * @returns {*} 结果Map
 * wjs created by 2017-09-18
 */
function wjs_collection_jsonToMap(json) {
  var obj = JSON.parse(json)
  return wjs_collection_objectToMap(obj)
}

/**
 * 将Set转换为JSON字符串
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2017-10-05
 */
function wjs_collection_setToJson(set) {
  return JSON.stringify(wjs_collection_setToArray(set))
}

/**
 * 将JSON字符串转换为Set
 * @param {*} json - json参数
 * @returns {*} 结果Set
 * wjs created by 2017-10-08
 */
function wjs_collection_jsonToSet(json) {
  var arr = JSON.parse(json)
  return new Set(arr)
}

/**
 * 求两个Map的交集
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {*} 返回值
 * wjs created by 2017-11-12
 */
function wjs_collection_mapIntersect(map1, map2) {
  var result = new Map()
  map1.forEach(function(value, key) {
    if (map2.has(key)) {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 求两个Map的差集
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {*} 返回值
 * wjs created by 2017-11-15
 */
function wjs_collection_mapDiff(map1, map2) {
  var result = new Map()
  map1.forEach(function(value, key) {
    if (!map2.has(key)) {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 判断一个Set是否是另一个Set的子集
 * @param {Set} subset - subset参数
 * @param {Set} superset - superset参数
 * @returns {boolean} 判断结果
 * wjs created by 2018-01-20
 */
function wjs_collection_setIsSubset(subset, superset) {
  var result = true
  subset.forEach(function(value) {
    if (!superset.has(value)) {
      result = false
    }
  })
  return result
}

/**
 * 判断一个Set是否是另一个Set的超集
 * @param {Set} superset - superset参数
 * @param {Set} subset - subset参数
 * @returns {boolean} 判断结果
 * wjs created by 2018-01-22
 */
function wjs_collection_setIsSuperset(superset, subset) {
  return wjs_collection_setIsSubset(subset, superset)
}

/**
 * 获取Map中所有键组成的数组
 * @param {Map} map - Map对象
 * @returns {Array} 结果数组
 * wjs created by 2018-02-10
 */
function wjs_collection_mapGetKeys(map) {
  return Array.from(map.keys())
}

/**
 * 获取Map中所有值组成的数组
 * @param {Map} map - Map对象
 * @returns {Array} 结果数组
 * wjs created by 2018-02-12
 */
function wjs_collection_mapGetValues(map) {
  return Array.from(map.values())
}

/**
 * 获取Map中所有键值对组成的数组
 * @param {Map} map - Map对象
 * @returns {Array} 结果数组
 * wjs created by 2018-03-05
 */
function wjs_collection_mapEntries(map) {
  return Array.from(map.entries())
}

/**
 * 获取Set中所有值组成的数组
 * @param {Set} set - Set对象
 * @returns {Array} 结果数组
 * wjs created by 2018-03-08
 */
function wjs_collection_setValues(set) {
  return Array.from(set.values())
}

/**
 * 在Map中查找第一个满足条件的键
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2018-04-15
 */
function wjs_collection_mapFindKey(map, predicate) {
  var foundKey = null
  map.forEach(function(value, key) {
    if (predicate(value, key)) {
      foundKey = key
    }
  })
  return foundKey
}

/**
 * 在Map中查找第一个满足条件的值
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2018-04-18
 */
function wjs_collection_mapFindValue(map, predicate) {
  var foundValue = null
  map.forEach(function(value, key) {
    if (predicate(value, key)) {
      foundValue = value
    }
  })
  return foundValue
}

/**
 * 将Map按条件分成两部分
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {Object} 分区结果对象
 * wjs created by 2018-05-20
 */
function wjs_collection_mapPartition(map, predicate) {
  var matched = new Map()
  var unmatched = new Map()
  map.forEach(function(value, key) {
    if (predicate(value, key)) {
      matched.set(key, value)
    } else {
      unmatched.set(key, value)
    }
  })
  return { matched: matched, unmatched: unmatched }
}

/**
 * 将Set按条件分成两部分
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {Object} 分区结果对象
 * wjs created by 2018-05-22
 */
function wjs_collection_setPartition(set, predicate) {
  var matched = new Set()
  var unmatched = new Set()
  set.forEach(function(value) {
    if (predicate(value)) {
      matched.add(value)
    } else {
      unmatched.add(value)
    }
  })
  return { matched: matched, unmatched: unmatched }
}

/**
 * 按键对Map进行排序
 * @param {Map} map - Map对象
 * @param {Function} compareFn - compareFn参数
 * @returns {*} 返回值
 * wjs created by 2018-06-10
 */
function wjs_collection_mapSortByKey(map, compareFn) {
  var entries = wjs_collection_mapToArray(map)
  entries.sort(function(a, b) {
    return compareFn ? compareFn(a[0], b[0]) : String(a[0]).localeCompare(String(b[0]))
  })
  return wjs_collection_arrayToMap(entries)
}

/**
 * 按值对Map进行排序
 * @param {Map} map - Map对象
 * @param {Function} compareFn - compareFn参数
 * @returns {*} 返回值
 * wjs created by 2018-06-12
 */
function wjs_collection_mapSortByValue(map, compareFn) {
  var entries = wjs_collection_mapToArray(map)
  entries.sort(function(a, b) {
    return compareFn ? compareFn(a[1], b[1]) : String(a[1]).localeCompare(String(b[1]))
  })
  return wjs_collection_arrayToMap(entries)
}

/**
 * 对Set进行排序
 * @param {Set} set - Set对象
 * @param {Function} compareFn - compareFn参数
 * @returns {*} 返回值
 * wjs created by 2018-07-05
 */
function wjs_collection_setSort(set, compareFn) {
  var arr = wjs_collection_setToArray(set)
  arr.sort(compareFn)
  return new Set(arr)
}

/**
 * 反转Map中元素的顺序
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2018-08-10
 */
function wjs_collection_mapReverse(map) {
  var entries = wjs_collection_mapToArray(map)
  entries.reverse()
  return wjs_collection_arrayToMap(entries)
}

/**
 * 反转Set中元素的顺序
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2018-08-12
 */
function wjs_collection_setReverse(set) {
  var arr = wjs_collection_setToArray(set)
  arr.reverse()
  return new Set(arr)
}

/**
 * 截取Map中的一部分
 * @param {Map} map - Map对象
 * @param {number} start - 起始位置
 * @param {number} end - 结束位置
 * @returns {*} 返回值
 * wjs created by 2018-09-15
 */
function wjs_collection_mapSlice(map, start, end) {
  var entries = wjs_collection_mapToArray(map)
  var sliced = entries.slice(start, end)
  return wjs_collection_arrayToMap(sliced)
}

/**
 * 截取Set中的一部分
 * @param {Set} set - Set对象
 * @param {number} start - 起始位置
 * @param {number} end - 结束位置
 * @returns {*} 返回值
 * wjs created by 2018-09-18
 */
function wjs_collection_setSlice(set, start, end) {
  var arr = wjs_collection_setToArray(set)
  var sliced = arr.slice(start, end)
  return new Set(sliced)
}

/**
 * 连接两个Map（不覆盖）
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {*} 返回值
 * wjs created by 2018-10-20
 */
function wjs_collection_mapConcat(map1, map2) {
  var result = new Map(map1)
  map2.forEach(function(value, key) {
    if (!result.has(key)) {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 连接两个Set
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {*} 返回值
 * wjs created by 2018-10-22
 */
function wjs_collection_setConcat(set1, set2) {
  return wjs_collection_setUnion(set1, set2)
}

/**
 * 更新Map中指定键的值
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {Function} updater - 更新函数
 * @returns {*} 返回值
 * wjs created by 2019-01-10
 */
function wjs_collection_mapUpdate(map, key, updater) {
  if (map.has(key)) {
    var current = map.get(key)
    var updated = updater(current)
    map.set(key, updated)
  }
  return map
}

/**
 * 增加Map中指定键的数值
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {number} amount - 数量
 * @returns {*} 返回值
 * wjs created by 2019-02-15
 */
function wjs_collection_mapIncrement(map, key, amount) {
  var increment = amount || 1
  var current = map.has(key) ? map.get(key) : 0
  map.set(key, current + increment)
  return map
}

/**
 * 减少Map中指定键的数值
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {number} amount - 数量
 * @returns {*} 返回值
 * wjs created by 2019-02-18
 */
function wjs_collection_mapDecrement(map, key, amount) {
  var decrement = amount || 1
  var current = map.has(key) ? map.get(key) : 0
  map.set(key, current - decrement)
  return map
}

/**
 * 向Map中指定键的数组添加元素
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2019-03-20
 */
function wjs_collection_mapPush(map, key, value) {
  var arr = map.has(key) ? map.get(key) : []
  arr.push(value)
  map.set(key, arr)
  return map
}

/**
 * 从Map中指定键的数组弹出最后一个元素
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @returns {*} 返回值
 * wjs created by 2019-03-22
 */
function wjs_collection_mapPop(map, key) {
  var arr = map.has(key) ? map.get(key) : []
  var popped = arr.pop()
  map.set(key, arr)
  return popped
}

/**
 * 从Map中指定键的数组移除第一个元素
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @returns {*} 返回值
 * wjs created by 2019-04-10
 */
function wjs_collection_mapShift(map, key) {
  var arr = map.has(key) ? map.get(key) : []
  var shifted = arr.shift()
  map.set(key, arr)
  return shifted
}

/**
 * 向Map中指定键的数组开头添加元素
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2019-04-12
 */
function wjs_collection_mapUnshift(map, key, value) {
  var arr = map.has(key) ? map.get(key) : []
  arr.unshift(value)
  map.set(key, arr)
  return map
}

/**
 * 获取Map中的值，不存在则返回默认值
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {*} defaultValue - 默认值
 * @returns {*} 返回值
 * wjs created by 2019-05-15
 */
function wjs_collection_mapGetOrDefault(map, key, defaultValue) {
  return map.has(key) ? map.get(key) : defaultValue
}

/**
 * 如果键不存在则计算并设置值
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {Map} mappingFn - 映射函数
 * @returns {*} 返回值
 * wjs created by 2019-06-20
 */
function wjs_collection_mapComputeIfAbsent(map, key, mappingFn) {
  if (!map.has(key)) {
    var value = mappingFn(key)
    map.set(key, value)
  }
  return map.get(key)
}

/**
 * 如果键存在则重新计算值
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {Map} remappingFn - 重映射函数
 * @returns {*} 返回值
 * wjs created by 2019-06-22
 */
function wjs_collection_mapComputeIfPresent(map, key, remappingFn) {
  if (map.has(key)) {
    var value = remappingFn(key, map.get(key))
    if (value !== undefined) {
      map.set(key, value)
    } else {
      map.delete(key)
    }
  }
  return map
}

/**
 * 计算并设置键的值
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @param {Map} remappingFn - 重映射函数
 * @returns {*} 返回值
 * wjs created by 2019-07-10
 */
function wjs_collection_mapCompute(map, key, remappingFn) {
  var oldValue = map.has(key) ? map.get(key) : undefined
  var newValue = remappingFn(key, oldValue)
  if (newValue !== undefined) {
    map.set(key, newValue)
  } else {
    map.delete(key)
  }
  return map
}

/**
 * 向Set中添加多个值
 * @param {Set} set - Set对象
 * @param {Array} values - 值数组
 * @returns {*} 返回值
 * wjs created by 2019-08-05
 */
function wjs_collection_setAddAll(set, values) {
  for (var i = 0; i < values.length; i++) {
    set.add(values[i])
  }
  return set
}

/**
 * 从Set中移除多个值
 * @param {Set} set - Set对象
 * @param {Array} values - 值数组
 * @returns {*} 返回值
 * wjs created by 2019-08-08
 */
function wjs_collection_setRemoveAll(set, values) {
  for (var i = 0; i < values.length; i++) {
    set.delete(values[i])
  }
  return set
}

/**
 * 保留Set中指定的值
 * @param {Set} set - Set对象
 * @param {Array} values - 值数组
 * @returns {*} 返回值
 * wjs created by 2019-09-15
 */
function wjs_collection_setRetainAll(set, values) {
  var retainSet = new Set(values)
  var toRemove = []
  set.forEach(function(value) {
    if (!retainSet.has(value)) {
      toRemove.push(value)
    }
  })
  for (var i = 0; i < toRemove.length; i++) {
    set.delete(toRemove[i])
  }
  return set
}

/**
 * 遍历Map中的每个键值对
 * @param {Map} map - Map对象
 * @param {Function} callback - 回调函数
 * @returns {*} 返回值
 * wjs created by 2019-10-20
 */
function wjs_collection_mapForEachEntry(map, callback) {
  map.forEach(function(value, key) {
    callback({ key: key, value: value })
  })
}

/**
 * 按键过滤Map
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {Array} 结果数组
 * wjs created by 2020-01-10
 */
function wjs_collection_mapFilterKeys(map, predicate) {
  var result = new Map()
  map.forEach(function(value, key) {
    if (predicate(key)) {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 按值过滤Map
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {Array} 结果数组
 * wjs created by 2020-01-12
 */
function wjs_collection_mapFilterValues(map, predicate) {
  var result = new Map()
  map.forEach(function(value, key) {
    if (predicate(value)) {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 转换Map中的键
 * @param {Map} map - Map对象
 * @param {Function} transformFn - 转换函数
 * @returns {Array} 结果数组
 * wjs created by 2020-02-15
 */
function wjs_collection_mapTransformKeys(map, transformFn) {
  var result = new Map()
  map.forEach(function(value, key) {
    var newKey = transformFn(key)
    result.set(newKey, value)
  })
  return result
}

/**
 * 转换Map中的值
 * @param {Map} map - Map对象
 * @param {Function} transformFn - 转换函数
 * @returns {Array} 结果数组
 * wjs created by 2020-02-18
 */
function wjs_collection_mapTransformValues(map, transformFn) {
  var result = new Map()
  map.forEach(function(value, key) {
    var newValue = transformFn(value)
    result.set(key, newValue)
  })
  return result
}

/**
 * 合并两个Map
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @param {Function} zipper - 拉链函数
 * @returns {*} 返回值
 * wjs created by 2020-03-20
 */
function wjs_collection_mapZip(map1, map2, zipper) {
  var result = new Map()
  var keys = wjs_collection_setUnion(new Set(map1.keys()), new Set(map2.keys()))
  keys.forEach(function(key) {
    var val1 = map1.has(key) ? map1.get(key) : undefined
    var val2 = map2.has(key) ? map2.get(key) : undefined
    result.set(key, zipper ? zipper(val1, val2) : [val1, val2])
  })
  return result
}

/**
 * 合并两个Set
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @param {Function} zipper - 拉链函数
 * @returns {*} 返回值
 * wjs created by 2020-03-22
 */
function wjs_collection_setZip(set1, set2, zipper) {
  var arr1 = wjs_collection_setToArray(set1)
  var arr2 = wjs_collection_setToArray(set2)
  var result = new Set()
  var maxLen = Math.max(arr1.length, arr2.length)
  for (var i = 0; i < maxLen; i++) {
    var val1 = i < arr1.length ? arr1[i] : undefined
    var val2 = i < arr2.length ? arr2[i] : undefined
    result.add(zipper ? zipper(val1, val2) : [val1, val2])
  }
  return result
}

/**
 * 交换Map的键和值
 * @param {Map} map - Map对象
 * @returns {Array} 结果数组
 * wjs created by 2020-04-15
 */
function wjs_collection_mapSwapKeysValues(map) {
  var result = new Map()
  map.forEach(function(value, key) {
    result.set(value, key)
  })
  return result
}

/**
 * 按分类器统计Map中的元素数量
 * @param {Map} map - Map对象
 * @param {Function} categorizer - 分类函数
 * @returns {*} 返回值
 * wjs created by 2020-05-10
 */
function wjs_collection_mapCountBy(map, categorizer) {
  var result = new Map()
  map.forEach(function(value, key) {
    var category = categorizer(value, key)
    result.set(category, (result.get(category) || 0) + 1)
  })
  return result
}

/**
 * 按分类器统计Set中的元素数量
 * @param {Set} set - Set对象
 * @param {Function} categorizer - 分类函数
 * @returns {*} 返回值
 * wjs created by 2020-05-12
 */
function wjs_collection_setCountBy(set, categorizer) {
  var result = new Map()
  set.forEach(function(value) {
    var category = categorizer(value)
    result.set(category, (result.get(category) || 0) + 1)
  })
  return result
}

/**
 * 对Map中的元素按映射函数求和
 * @param {Map} map - Map对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 返回值
 * wjs created by 2020-06-15
 */
function wjs_collection_mapSumBy(map, mapper) {
  var sum = 0
  map.forEach(function(value, key) {
    sum += mapper(value, key) || 0
  })
  return sum
}

/**
 * 对Set中的元素按映射函数求和
 * @param {Set} set - Set对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 返回值
 * wjs created by 2020-06-18
 */
function wjs_collection_setSumBy(set, mapper) {
  var sum = 0
  set.forEach(function(value) {
    sum += mapper(value) || 0
  })
  return sum
}

/**
 * 求Map中按映射函数的最大值
 * @param {Map} map - Map对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 返回值
 * wjs created by 2020-07-10
 */
function wjs_collection_mapMaxBy(map, mapper) {
  var max = -Infinity
  map.forEach(function(value, key) {
    var mapped = mapper(value, key)
    if (mapped > max) {
      max = mapped
    }
  })
  return max === -Infinity ? undefined : max
}

/**
 * 求Set中按映射函数的最大值
 * @param {Set} set - Set对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 返回值
 * wjs created by 2020-07-12
 */
function wjs_collection_setMaxBy(set, mapper) {
  var max = -Infinity
  set.forEach(function(value) {
    var mapped = mapper(value)
    if (mapped > max) {
      max = mapped
    }
  })
  return max === -Infinity ? undefined : max
}

/**
 * 求Map中按映射函数的最小值
 * @param {Map} map - Map对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 返回值
 * wjs created by 2020-08-15
 */
function wjs_collection_mapMinBy(map, mapper) {
  var min = Infinity
  map.forEach(function(value, key) {
    var mapped = mapper(value, key)
    if (mapped < min) {
      min = mapped
    }
  })
  return min === Infinity ? undefined : min
}

/**
 * 求Set中按映射函数的最小值
 * @param {Set} set - Set对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 返回值
 * wjs created by 2020-08-18
 */
function wjs_collection_setMinBy(set, mapper) {
  var min = Infinity
  set.forEach(function(value) {
    var mapped = mapper(value)
    if (mapped < min) {
      min = mapped
    }
  })
  return min === Infinity ? undefined : min
}

/**
 * 求Map中按映射函数的平均值
 * @param {Map} map - Map对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 返回值
 * wjs created by 2020-09-10
 */
function wjs_collection_mapAvgBy(map, mapper) {
  var sum = 0
  var count = 0
  map.forEach(function(value, key) {
    sum += mapper(value, key) || 0
    count++
  })
  return count > 0 ? sum / count : 0
}

/**
 * 求Set中按映射函数的平均值
 * @param {Set} set - Set对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 返回值
 * wjs created by 2020-09-12
 */
function wjs_collection_setAvgBy(set, mapper) {
  var sum = 0
  var count = 0
  set.forEach(function(value) {
    sum += mapper(value) || 0
    count++
  })
  return count > 0 ? sum / count : 0
}

/**
 * 按值对Map进行分组
 * @param {Map} map - Map对象
 * @param {Function} grouper - 分组函数
 * @returns {*} 返回值
 * wjs created by 2020-10-20
 */
function wjs_collection_mapGroupByValue(map, grouper) {
  var result = new Map()
  map.forEach(function(value, key) {
    var groupKey = grouper(value)
    if (!result.has(groupKey)) {
      result.set(groupKey, new Map())
    }
    result.get(groupKey).set(key, value)
  })
  return result
}

/**
 * 扁平化Map中的数组值
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2020-11-15
 */
function wjs_collection_mapFlatten(map) {
  var result = []
  map.forEach(function(value) {
    if (Array.isArray(value)) {
      result = result.concat(value)
    } else {
      result.push(value)
    }
  })
  return result
}

/**
 * 扁平化Set中的数组值
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2020-11-18
 */
function wjs_collection_setFlatten(set) {
  var result = []
  set.forEach(function(value) {
    if (Array.isArray(value)) {
      result = result.concat(value)
    } else {
      result.push(value)
    }
  })
  return result
}

/**
 * 对Map中的值去重
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2021-01-10
 */
function wjs_collection_mapDistinct(map) {
  var seen = new Set()
  var result = new Map()
  map.forEach(function(value, key) {
    var strVal = JSON.stringify(value)
    if (!seen.has(strVal)) {
      seen.add(strVal)
      result.set(key, value)
    }
  })
  return result
}

/**
 * 对Set中的元素去重
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2021-01-12
 */
function wjs_collection_setDistinct(set) {
  var seen = new Set()
  var result = new Set()
  set.forEach(function(value) {
    var strVal = JSON.stringify(value)
    if (!seen.has(strVal)) {
      seen.add(strVal)
      result.add(value)
    }
  })
  return result
}

/**
 * 随机打乱Map中元素的顺序
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2021-02-15
 */
function wjs_collection_mapShuffle(map) {
  var entries = wjs_collection_mapToArray(map)
  for (var i = entries.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    [entries[i], entries[j]] = [entries[j], entries[i]]
  }
  return wjs_collection_arrayToMap(entries)
}

/**
 * 随机打乱Set中元素的顺序
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2021-02-18
 */
function wjs_collection_setShuffle(set) {
  var arr = wjs_collection_setToArray(set)
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return new Set(arr)
}

/**
 * 从Map中随机抽取指定数量的元素
 * @param {Map} map - Map对象
 * @param {number} count - 数量
 * @returns {*} 返回值
 * wjs created by 2021-03-20
 */
function wjs_collection_mapSample(map, count) {
  var entries = wjs_collection_mapToArray(map)
  var shuffled = []
  for (var i = 0; i < entries.length; i++) {
    shuffled.push(entries[i])
  }
  for (var i = shuffled.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return wjs_collection_arrayToMap(shuffled.slice(0, count))
}

/**
 * 从Set中随机抽取指定数量的元素
 * @param {Set} set - Set对象
 * @param {number} count - 数量
 * @returns {*} 返回值
 * wjs created by 2021-03-22
 */
function wjs_collection_setSample(set, count) {
  var arr = wjs_collection_setToArray(set)
  var shuffled = []
  for (var i = 0; i < arr.length; i++) {
    shuffled.push(arr[i])
  }
  for (var i = shuffled.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return new Set(shuffled.slice(0, count))
}

/**
 * 将Map分成指定大小的块
 * @param {Map} map - Map对象
 * @param {number} size - 块大小
 * @returns {*} 返回值
 * wjs created by 2021-04-15
 */
function wjs_collection_mapChunk(map, size) {
  var entries = wjs_collection_mapToArray(map)
  var chunks = []
  for (var i = 0; i < entries.length; i += size) {
    chunks.push(wjs_collection_arrayToMap(entries.slice(i, i + size)))
  }
  return chunks
}

/**
 * 将Set分成指定大小的块
 * @param {Set} set - Set对象
 * @param {number} size - 块大小
 * @returns {*} 返回值
 * wjs created by 2021-04-18
 */
function wjs_collection_setChunk(set, size) {
  var arr = wjs_collection_setToArray(set)
  var chunks = []
  for (var i = 0; i < arr.length; i += size) {
    chunks.push(new Set(arr.slice(i, i + size)))
  }
  return chunks
}

/**
 * 旋转Map中元素的顺序
 * @param {Map} map - Map对象
 * @param {number} steps - steps参数
 * @returns {*} 返回值
 * wjs created by 2021-05-10
 */
function wjs_collection_mapRotate(map, steps) {
  var entries = wjs_collection_mapToArray(map)
  var len = entries.length
  steps = ((steps % len) + len) % len
  var rotated = entries.slice(-steps).concat(entries.slice(0, -steps))
  return wjs_collection_arrayToMap(rotated)
}

/**
 * 旋转Set中元素的顺序
 * @param {Set} set - Set对象
 * @param {number} steps - steps参数
 * @returns {*} 返回值
 * wjs created by 2021-05-12
 */
function wjs_collection_setRotate(set, steps) {
  var arr = wjs_collection_setToArray(set)
  var len = arr.length
  steps = ((steps % len) + len) % len
  var rotated = arr.slice(-steps).concat(arr.slice(0, -steps))
  return new Set(rotated)
}

/**
 * 交错合并两个Map
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {*} 返回值
 * wjs created by 2021-06-15
 */
function wjs_collection_mapInterleave(map1, map2) {
  var entries1 = wjs_collection_mapToArray(map1)
  var entries2 = wjs_collection_mapToArray(map2)
  var result = []
  var maxLen = Math.max(entries1.length, entries2.length)
  for (var i = 0; i < maxLen; i++) {
    if (i < entries1.length) result.push(entries1[i])
    if (i < entries2.length) result.push(entries2[i])
  }
  return wjs_collection_arrayToMap(result)
}

/**
 * 交错合并两个Set
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {*} 返回值
 * wjs created by 2021-06-18
 */
function wjs_collection_setInterleave(set1, set2) {
  var arr1 = wjs_collection_setToArray(set1)
  var arr2 = wjs_collection_setToArray(set2)
  var result = []
  var maxLen = Math.max(arr1.length, arr2.length)
  for (var i = 0; i < maxLen; i++) {
    if (i < arr1.length) result.push(arr1[i])
    if (i < arr2.length) result.push(arr2[i])
  }
  return new Set(result)
}

/**
 * 按键求两个Map的对称差集
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {*} 返回值
 * wjs created by 2021-07-20
 */
function wjs_collection_mapDifferenceByKey(map1, map2) {
  var result = new Map()
  map1.forEach(function(value, key) {
    if (!map2.has(key)) {
      result.set(key, value)
    }
  })
  map2.forEach(function(value, key) {
    if (!map1.has(key)) {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 求两个Map的对称差集
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {*} 返回值
 * wjs created by 2021-07-22
 */
function wjs_collection_mapSymmetricDifference(map1, map2) {
  var union = wjs_collection_mapMerge(map1, map2)
  var intersect = wjs_collection_mapIntersect(map1, map2)
  var result = new Map(union)
  intersect.forEach(function(value, key) {
    result.delete(key)
  })
  return result
}

/**
 * 判断两个Set是否相等
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {boolean} 判断结果
 * wjs created by 2021-08-10
 */
function wjs_collection_setEquals(set1, set2) {
  if (set1.size !== set2.size) return false
  return wjs_collection_setIsSubset(set1, set2)
}

/**
 * 判断两个Map是否相等
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {boolean} 判断结果
 * wjs created by 2021-08-12
 */
function wjs_collection_mapEquals(map1, map2) {
  if (map1.size !== map2.size) return false
  var result = true
  map1.forEach(function(value, key) {
    if (!map2.has(key) || map2.get(key) !== value) {
      result = false
    }
  })
  return result
}

/**
 * 深度判断两个Map是否相等
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {boolean} 判断结果
 * wjs created by 2021-09-15
 */
function wjs_collection_mapDeepEquals(map1, map2) {
  if (map1.size !== map2.size) return false
  var result = true
  map1.forEach(function(value, key) {
    if (!map2.has(key)) {
      result = false
    } else {
      var val2 = map2.get(key)
      if (typeof value === 'object' && typeof val2 === 'object') {
        if (!JSON.stringify(value) === JSON.stringify(val2)) {
          result = false
        }
      } else if (value !== val2) {
        result = false
      }
    }
  })
  return result
}

/**
 * 深度判断两个Set是否相等
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {boolean} 判断结果
 * wjs created by 2021-09-18
 */
function wjs_collection_setDeepEquals(set1, set2) {
  if (set1.size !== set2.size) return false
  var seen = new Set()
  set1.forEach(function(value) {
    var strVal = JSON.stringify(value)
    seen.add(strVal)
  })
  var result = true
  set2.forEach(function(value) {
    var strVal = JSON.stringify(value)
    if (!seen.has(strVal)) {
      result = false
    }
  })
  return result
}

/**
 * 转换Map中的键值对
 * @param {Map} map - Map对象
 * @param {Function} transformFn - 转换函数
 * @returns {Array} 结果数组
 * wjs created by 2022-01-10
 */
function wjs_collection_mapTransformEntries(map, transformFn) {
  var result = new Map()
  map.forEach(function(value, key) {
    var transformed = transformFn(key, value)
    if (transformed) {
      result.set(transformed.key, transformed.value)
    }
  })
  return result
}

/**
 * 过滤Map中的键值对
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {Array} 结果数组
 * wjs created by 2022-01-12
 */
function wjs_collection_mapFilterEntries(map, predicate) {
  var result = new Map()
  map.forEach(function(value, key) {
    if (predicate(key, value)) {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 过滤Set中的元素
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {Array} 结果数组
 * wjs created by 2022-02-15
 */
function wjs_collection_setFilterEntries(set, predicate) {
  var result = new Set()
  set.forEach(function(value) {
    if (predicate(value)) {
      result.add(value)
    }
  })
  return result
}

/**
 * 在Map中查找最后一个匹配的元素
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 找到的元素
 * wjs created by 2022-03-20
 */
function wjs_collection_mapFindLast(map, predicate) {
  var found = null
  var entries = wjs_collection_mapToArray(map).reverse()
  for (var i = 0; i < entries.length; i++) {
    var entry = entries[i]
    if (predicate(entry[1], entry[0])) {
      found = { key: entry[0], value: entry[1] }
      break
    }
  }
  return found
}

/**
 * 在Set中查找最后一个匹配的元素
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 找到的元素
 * wjs created by 2022-03-22
 */
function wjs_collection_setFindLast(set, predicate) {
  var found = null
  var arr = wjs_collection_setToArray(set).reverse()
  for (var i = 0; i < arr.length; i++) {
    if (predicate(arr[i])) {
      found = arr[i]
      break
    }
  }
  return found
}

/**
 * 查找值在Map中第一次出现的索引
 * @param {Map} map - Map对象
 * @param {*} value - 值
 * @returns {*} 索引位置
 * wjs created by 2022-04-10
 */
function wjs_collection_mapIndexOf(map, value) {
  var index = -1
  var current = 0
  map.forEach(function(v) {
    if (v === value && index === -1) {
      index = current
    }
    current++
  })
  return index
}

/**
 * 查找值在Set中第一次出现的索引
 * @param {Set} set - Set对象
 * @param {*} value - 值
 * @returns {*} 索引位置
 * wjs created by 2022-04-12
 */
function wjs_collection_setIndexOf(set, value) {
  var index = -1
  var current = 0
  set.forEach(function(v) {
    if (v === value && index === -1) {
      index = current
    }
    current++
  })
  return index
}

/**
 * 查找值在Map中最后一次出现的索引
 * @param {Map} map - Map对象
 * @param {*} value - 值
 * @returns {*} 索引位置
 * wjs created by 2022-05-15
 */
function wjs_collection_mapLastIndexOf(map, value) {
  var index = -1
  var current = 0
  map.forEach(function(v) {
    if (v === value) {
      index = current
    }
    current++
  })
  return index
}

/**
 * 查找值在Set中最后一次出现的索引
 * @param {Set} set - Set对象
 * @param {*} value - 值
 * @returns {*} 索引位置
 * wjs created by 2022-05-18
 */
function wjs_collection_setLastIndexOf(set, value) {
  var index = -1
  var current = 0
  set.forEach(function(v) {
    if (v === value) {
      index = current
    }
    current++
  })
  return index
}

/**
 * 判断Map中是否包含指定的值
 * @param {Map} map - Map对象
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2022-06-10
 */
function wjs_collection_mapIncludes(map, value) {
  var found = false
  map.forEach(function(v) {
    if (v === value) {
      found = true
    }
  })
  return found
}

/**
 * 判断Map中是否包含指定的键
 * @param {Map} map - Map对象
 * @param {*} key - 键
 * @returns {*} 返回值
 * wjs created by 2022-06-12
 */
function wjs_collection_mapIncludesKey(map, key) {
  return map.has(key)
}

/**
 * 判断Map中是否包含指定的值
 * @param {Map} map - Map对象
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2022-06-15
 */
function wjs_collection_mapIncludesValue(map, value) {
  return wjs_collection_mapIncludes(map, value)
}

/**
 * 判断Set中是否包含指定的值
 * @param {Set} set - Set对象
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2022-07-10
 */
function wjs_collection_setIncludes(set, value) {
  return set.has(value)
}

/**
 * 获取Map中元素的数量
 * @param {Map} map - Map对象
 * @returns {*} 数量
 * wjs created by 2022-07-12
 */
function wjs_collection_mapCount(map) {
  return map.size
}

/**
 * 获取Set中元素的数量
 * @param {Set} set - Set对象
 * @returns {*} 数量
 * wjs created by 2022-07-15
 */
function wjs_collection_setCount(set) {
  return set.size
}

/**
 * 判断Map是否为空
 * @param {Map} map - Map对象
 * @returns {boolean} 判断结果
 * wjs created by 2022-08-10
 */
function wjs_collection_mapEmpty(map) {
  return map.size === 0
}

/**
 * 判断Set是否为空
 * @param {Set} set - Set对象
 * @returns {boolean} 判断结果
 * wjs created by 2022-08-12
 */
function wjs_collection_setEmpty(set) {
  return set.size === 0
}

/**
 * 判断Map是否不为空
 * @param {Map} map - Map对象
 * @returns {boolean} 判断结果
 * wjs created by 2022-08-15
 */
function wjs_collection_mapNotEmpty(map) {
  return map.size > 0
}

/**
 * 判断Set是否不为空
 * @param {Set} set - Set对象
 * @returns {boolean} 判断结果
 * wjs created by 2022-08-18
 */
function wjs_collection_setNotEmpty(set) {
  return set.size > 0
}

/**
 * 获取Map中的第一个元素
 * @param {Map} map - Map对象
 * @returns {*} 找到的元素
 * wjs created by 2022-09-10
 */
function wjs_collection_mapFirst(map) {
  var first = null
  map.forEach(function(value, key) {
    if (first === null) {
      first = { key: key, value: value }
    }
  })
  return first
}

/**
 * 获取Set中的第一个元素
 * @param {Set} set - Set对象
 * @returns {*} 找到的元素
 * wjs created by 2022-09-12
 */
function wjs_collection_setFirst(set) {
  var first = null
  set.forEach(function(value) {
    if (first === null) {
      first = value
    }
  })
  return first
}

/**
 * 获取Map中的最后一个元素
 * @param {Map} map - Map对象
 * @returns {*} 找到的元素
 * wjs created by 2022-09-15
 */
function wjs_collection_mapLast(map) {
  var last = null
  map.forEach(function(value, key) {
    last = { key: key, value: value }
  })
  return last
}

/**
 * 获取Set中的最后一个元素
 * @param {Set} set - Set对象
 * @returns {*} 找到的元素
 * wjs created by 2022-09-18
 */
function wjs_collection_setLast(set) {
  var last = null
  set.forEach(function(value) {
    last = value
  })
  return last
}

/**
 * 获取Map中第n个元素
 * @param {Map} map - Map对象
 * @param {number} index - 索引位置
 * @returns {*} 找到的元素
 * wjs created by 2022-10-10
 */
function wjs_collection_mapNth(map, index) {
  var current = 0
  var result = null
  map.forEach(function(value, key) {
    if (current === index) {
      result = { key: key, value: value }
    }
    current++
  })
  return result
}

/**
 * 获取Set中第n个元素
 * @param {Set} set - Set对象
 * @param {number} index - 索引位置
 * @returns {*} 找到的元素
 * wjs created by 2022-10-12
 */
function wjs_collection_setNth(set, index) {
  var current = 0
  var result = null
  set.forEach(function(value) {
    if (current === index) {
      result = value
    }
    current++
  })
  return result
}

/**
 * 按条件移除Map中的元素
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2022-11-15
 */
function wjs_collection_mapRemoveIf(map, predicate) {
  var toRemove = []
  map.forEach(function(value, key) {
    if (predicate(value, key)) {
      toRemove.push(key)
    }
  })
  for (var i = 0; i < toRemove.length; i++) {
    map.delete(toRemove[i])
  }
  return map
}

/**
 * 按条件移除Set中的元素
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2022-11-18
 */
function wjs_collection_setRemoveIf(set, predicate) {
  var toRemove = []
  set.forEach(function(value) {
    if (predicate(value)) {
      toRemove.push(value)
    }
  })
  for (var i = 0; i < toRemove.length; i++) {
    set.delete(toRemove[i])
  }
  return set
}

/**
 * 替换Map中所有指定的值
 * @param {Map} map - Map对象
 * @param {*} oldValue - 旧值
 * @param {*} newValue - 新值
 * @returns {*} 返回值
 * wjs created by 2023-01-10
 */
function wjs_collection_mapReplaceAll(map, oldValue, newValue) {
  map.forEach(function(value, key) {
    if (value === oldValue) {
      map.set(key, newValue)
    }
  })
  return map
}

/**
 * 替换Set中所有指定的值
 * @param {Set} set - Set对象
 * @param {*} oldValue - 旧值
 * @param {*} newValue - 新值
 * @returns {*} 返回值
 * wjs created by 2023-01-12
 */
function wjs_collection_setReplaceAll(set, oldValue, newValue) {
  if (set.has(oldValue)) {
    set.delete(oldValue)
    set.add(newValue)
  }
  return set
}

/**
 * 按条件替换Map中的值
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @param {*} newValue - 新值
 * @returns {*} 返回值
 * wjs created by 2023-02-15
 */
function wjs_collection_mapReplaceIf(map, predicate, newValue) {
  map.forEach(function(value, key) {
    if (predicate(value, key)) {
      map.set(key, newValue)
    }
  })
  return map
}

/**
 * 按条件替换Set中的值
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @param {*} newValue - 新值
 * @returns {*} 返回值
 * wjs created by 2023-02-18
 */
function wjs_collection_setReplaceIf(set, predicate, newValue) {
  var toRemove = []
  set.forEach(function(value) {
    if (predicate(value)) {
      toRemove.push(value)
    }
  })
  for (var i = 0; i < toRemove.length; i++) {
    set.delete(toRemove[i])
    set.add(newValue)
  }
  return set
}

/**
 * 用指定值填充Map
 * @param {Map} map - Map对象
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2023-03-10
 */
function wjs_collection_mapFill(map, value) {
  var keys = wjs_collection_mapKeys(map)
  for (var i = 0; i < keys.length; i++) {
    map.set(keys[i], value)
  }
  return map
}

/**
 * 用指定值填充Set
 * @param {Set} set - Set对象
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2023-03-12
 */
function wjs_collection_setFill(set, value) {
  set.clear()
  set.add(value)
  return set
}

/**
 * 复制Map中的元素到指定位置
 * @param {Map} map - Map对象
 * @param {*} target - 目标位置
 * @param {number} start - 起始位置
 * @param {number} end - 结束位置
 * @returns {*} 返回值
 * wjs created by 2023-04-15
 */
function wjs_collection_mapCopyWithin(map, target, start, end) {
  var entries = wjs_collection_mapToArray(map)
  var len = entries.length
  target = target < 0 ? len + target : target
  start = start < 0 ? len + start : start
  end = end < 0 ? len + end : (end || len)
  var copyLen = end - start
  for (var i = 0; i < copyLen; i++) {
    if (target + i < len && start + i < len) {
      map.set(entries[target + i][0], entries[start + i][1])
    }
  }
  return map
}

/**
 * 复制Set中的元素到指定位置
 * @param {Set} set - Set对象
 * @param {*} target - 目标位置
 * @param {number} start - 起始位置
 * @param {number} end - 结束位置
 * @returns {*} 返回值
 * wjs created by 2023-04-18
 */
function wjs_collection_setCopyWithin(set, target, start, end) {
  var arr = wjs_collection_setToArray(set)
  arr.copyWithin(target, start, end)
  return new Set(arr)
}

/**
 * 在Map的指定位置插入元素
 * @param {Map} map - Map对象
 * @param {number} index - 索引位置
 * @param {*} key - 键
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2023-05-10
 */
function wjs_collection_mapInsertAt(map, index, key, value) {
  var entries = wjs_collection_mapToArray(map)
  entries.splice(index, 0, [key, value])
  return wjs_collection_arrayToMap(entries)
}

/**
 * 在Set的指定位置插入元素
 * @param {Set} set - Set对象
 * @param {number} index - 索引位置
 * @param {*} value - 值
 * @returns {*} 返回值
 * wjs created by 2023-05-12
 */
function wjs_collection_setInsertAt(set, index, value) {
  var arr = wjs_collection_setToArray(set)
  arr.splice(index, 0, value)
  return new Set(arr)
}

/**
 * 移除Map中指定位置的元素
 * @param {Map} map - Map对象
 * @param {number} index - 索引位置
 * @returns {*} 返回值
 * wjs created by 2023-06-15
 */
function wjs_collection_mapRemoveAt(map, index) {
  var entries = wjs_collection_mapToArray(map)
  entries.splice(index, 1)
  return wjs_collection_arrayToMap(entries)
}

/**
 * 移除Set中指定位置的元素
 * @param {Set} set - Set对象
 * @param {number} index - 索引位置
 * @returns {*} 返回值
 * wjs created by 2023-06-18
 */
function wjs_collection_setRemoveAt(set, index) {
  var arr = wjs_collection_setToArray(set)
  arr.splice(index, 1)
  return new Set(arr)
}

/**
 * 在Map中移除或添加元素
 * @param {Map} map - Map对象
 * @param {number} start - 起始位置
 * @param {number} deleteCount - 数量
 * @returns {Object} 操作结果对象
 * wjs created by 2023-07-20
 */
function wjs_collection_mapSplice(map, start, deleteCount) {
  var entries = wjs_collection_mapToArray(map)
  var removed = entries.splice(start, deleteCount)
  for (var i = 2; i < arguments.length; i++) {
    entries.splice(start + (i - 2), 0, arguments[i])
  }
  return { map: wjs_collection_arrayToMap(entries), removed: wjs_collection_arrayToMap(removed) }
}

/**
 * 在Set中移除或添加元素
 * @param {Set} set - Set对象
 * @param {number} start - 起始位置
 * @param {number} deleteCount - 数量
 * @returns {Object} 操作结果对象
 * wjs created by 2023-07-22
 */
function wjs_collection_setSplice(set, start, deleteCount) {
  var arr = wjs_collection_setToArray(set)
  var removed = arr.splice(start, deleteCount)
  for (var i = 2; i < arguments.length; i++) {
    arr.splice(start + (i - 2), 0, arguments[i])
  }
  return { set: new Set(arr), removed: new Set(removed) }
}

/**
 * 交换Map中两个键的值
 * @param {Map} map - Map对象
 * @param {*} key1 - 键
 * @param {*} key2 - 键
 * @returns {*} 返回值
 * wjs created by 2023-08-10
 */
function wjs_collection_mapSwap(map, key1, key2) {
  if (!map.has(key1) || !map.has(key2)) return map
  var temp = map.get(key1)
  map.set(key1, map.get(key2))
  map.set(key2, temp)
  return map
}

/**
 * 交换Set中的两个值
 * @param {Set} set - Set对象
 * @param {*} value1 - 值
 * @param {*} value2 - 值
 * @returns {*} 返回值
 * wjs created by 2023-08-12
 */
function wjs_collection_setSwap(set, value1, value2) {
  if (!set.has(value1) || !set.has(value2)) return set
  set.delete(value1)
  set.delete(value2)
  set.add(value2)
  set.add(value1)
  return set
}

/**
 * 移动Map中的键
 * @param {Map} map - Map对象
 * @param {*} fromKey - 源键
 * @param {*} toKey - 目标键
 * @returns {*} 返回值
 * wjs created by 2023-09-15
 */
function wjs_collection_mapMove(map, fromKey, toKey) {
  if (!map.has(fromKey)) return map
  var value = map.get(fromKey)
  map.delete(fromKey)
  map.set(toKey, value)
  return map
}

/**
 * 移动Set中的值
 * @param {Set} set - Set对象
 * @param {*} fromValue - 源值
 * @param {*} toValue - 目标值
 * @returns {*} 返回值
 * wjs created by 2023-09-18
 */
function wjs_collection_setMove(set, fromValue, toValue) {
  if (!set.has(fromValue)) return set
  set.delete(fromValue)
  set.add(toValue)
  return set
}

/**
 * 用合并函数合并两个Map
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @param {Function} merger - 合并函数
 * @returns {*} 返回值
 * wjs created by 2023-10-20
 */
function wjs_collection_mapMergeWith(map1, map2, merger) {
  var result = new Map(map1)
  map2.forEach(function(value, key) {
    if (result.has(key)) {
      result.set(key, merger(result.get(key), value))
    } else {
      result.set(key, value)
    }
  })
  return result
}

/**
 * 用合并函数合并两个Set
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @param {Function} merger - 合并函数
 * @returns {*} 返回值
 * wjs created by 2023-10-22
 */
function wjs_collection_setMergeWith(set1, set2, merger) {
  var result = new Set(set1)
  set2.forEach(function(value) {
    if (result.has(value)) {
      result.delete(value)
      result.add(merger(value))
    } else {
      result.add(value)
    }
  })
  return result
}

/**
 * 用比较器求两个Map的交集
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @param {Function} comparator - 比较函数
 * @returns {*} 返回值
 * wjs created by 2023-11-10
 */
function wjs_collection_mapIntersectionWith(map1, map2, comparator) {
  var result = new Map()
  map1.forEach(function(value, key) {
    if (map2.has(key)) {
      if (comparator ? comparator(value, map2.get(key)) : value === map2.get(key)) {
        result.set(key, value)
      }
    }
  })
  return result
}

/**
 * 用比较器求两个Set的交集
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @param {Function} comparator - 比较函数
 * @returns {*} 返回值
 * wjs created by 2023-11-12
 */
function wjs_collection_setIntersectionWith(set1, set2, comparator) {
  var result = new Set()
  set1.forEach(function(value) {
    set2.forEach(function(val2) {
      if (comparator ? comparator(value, val2) : value === val2) {
        result.add(value)
      }
    })
  })
  return result
}

/**
 * 用比较器求两个Map的差集
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @param {Function} comparator - 比较函数
 * @returns {*} 返回值
 * wjs created by 2023-11-15
 */
function wjs_collection_mapDifferenceWith(map1, map2, comparator) {
  var result = new Map(map1)
  map2.forEach(function(value, key) {
    if (result.has(key)) {
      if (comparator ? comparator(result.get(key), value) : result.get(key) === value) {
        result.delete(key)
      }
    }
  })
  return result
}

/**
 * 用比较器求两个Set的差集
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @param {Function} comparator - 比较函数
 * @returns {*} 返回值
 * wjs created by 2023-11-18
 */
function wjs_collection_setDifferenceWith(set1, set2, comparator) {
  var result = new Set(set1)
  set2.forEach(function(value) {
    result.forEach(function(val) {
      if (comparator ? comparator(val, value) : val === value) {
        result.delete(val)
      }
    })
  })
  return result
}

/**
 * 将Map中的元素连接成字符串
 * @param {Map} map - Map对象
 * @param {*} separator - 分隔符
 * @returns {*} 结果字符串
 * wjs created by 2024-01-10
 */
function wjs_collection_mapJoin(map, separator) {
  var sep = separator || ', '
  var arr = []
  map.forEach(function(value, key) {
    arr.push(key + ': ' + value)
  })
  return arr.join(sep)
}

/**
 * 将Set中的元素连接成字符串
 * @param {Set} set - Set对象
 * @param {*} separator - 分隔符
 * @returns {*} 结果字符串
 * wjs created by 2024-01-12
 */
function wjs_collection_setJoin(set, separator) {
  var sep = separator || ', '
  var arr = []
  set.forEach(function(value) {
    arr.push(value)
  })
  return arr.join(sep)
}

/**
 * 将Map转换为字符串
 * @param {Map} map - Map对象
 * @returns {*} 结果字符串
 * wjs created by 2024-02-15
 */
function wjs_collection_mapToString(map) {
  return wjs_collection_mapJoin(map, ', ')
}

/**
 * 将Set转换为字符串
 * @param {Set} set - Set对象
 * @returns {*} 结果字符串
 * wjs created by 2024-02-18
 */
function wjs_collection_setToString(set) {
  return wjs_collection_setJoin(set, ', ')
}

/**
 * 将Map转换为本地化字符串
 * @param {Map} map - Map对象
 * @returns {*} 结果字符串
 * wjs created by 2024-03-10
 */
function wjs_collection_mapToLocaleString(map) {
  var arr = []
  map.forEach(function(value, key) {
    arr.push(key + ': ' + (value && value.toLocaleString ? value.toLocaleString() : String(value)))
  })
  return arr.join(', ')
}

/**
 * 将Set转换为本地化字符串
 * @param {Set} set - Set对象
 * @returns {*} 结果字符串
 * wjs created by 2024-03-12
 */
function wjs_collection_setToLocaleString(set) {
  var arr = []
  set.forEach(function(value) {
    arr.push(value && value.toLocaleString ? value.toLocaleString() : String(value))
  })
  return arr.join(', ')
}

/**
 * 比较两个Map的本地化字符串
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @returns {*} 返回值
 * wjs created by 2024-04-15
 */
function wjs_collection_mapLocaleCompare(map1, map2) {
  var str1 = wjs_collection_mapToLocaleString(map1)
  var str2 = wjs_collection_mapToLocaleString(map2)
  return str1.localeCompare(str2)
}

/**
 * 比较两个Set的本地化字符串
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @returns {*} 返回值
 * wjs created by 2024-04-18
 */
function wjs_collection_setLocaleCompare(set1, set2) {
  var str1 = wjs_collection_setToLocaleString(set1)
  var str2 = wjs_collection_setToLocaleString(set2)
  return str1.localeCompare(str2)
}

/**
 * 获取Map的迭代器
 * @param {Map} map - Map对象
 * @returns {Iterator} 迭代器
 * wjs created by 2024-05-10
 */
function wjs_collection_mapIterator(map) {
  return map[Symbol.iterator]()
}

/**
 * 获取Set的迭代器
 * @param {Set} set - Set对象
 * @returns {Iterator} 迭代器
 * wjs created by 2024-05-12
 */
function wjs_collection_setIterator(set) {
  return set[Symbol.iterator]()
}

/**
 * 获取Map的entries迭代器
 * @param {Map} map - Map对象
 * @returns {Iterator} 迭代器
 * wjs created by 2024-06-15
 */
function wjs_collection_mapEntriesIterator(map) {
  return map.entries()
}

/**
 * 获取Map的keys迭代器
 * @param {Map} map - Map对象
 * @returns {Iterator} 迭代器
 * wjs created by 2024-06-18
 */
function wjs_collection_mapKeysIterator(map) {
  return map.keys()
}

/**
 * 获取Map的values迭代器
 * @param {Map} map - Map对象
 * @returns {Iterator} 迭代器
 * wjs created by 2024-07-10
 */
function wjs_collection_mapValuesIterator(map) {
  return map.values()
}

/**
 * 获取Set的values迭代器
 * @param {Set} set - Set对象
 * @returns {Iterator} 迭代器
 * wjs created by 2024-07-12
 */
function wjs_collection_setValuesIterator(set) {
  return set.values()
}

/**
 * 从键值对数组创建Map
 * @param {Array} entries - 键值对数组
 * @returns {Array} 结果数组
 * wjs created by 2024-08-15
 */
function wjs_collection_mapFromEntries(entries) {
  return new Map(entries)
}

/**
 * 从键值对数组创建Set
 * @param {Array} entries - 键值对数组
 * @returns {Array} 结果数组
 * wjs created by 2024-08-18
 */
function wjs_collection_setFromEntries(entries) {
  var set = new Set()
  for (var i = 0; i < entries.length; i++) {
    set.add(entries[i][1] || entries[i])
  }
  return set
}

/**
 * 从参数创建Map
 * @returns {*} 返回值
 * wjs created by 2024-09-10
 */
function wjs_collection_mapOf() {
  var map = new Map()
  for (var i = 0; i < arguments.length; i += 2) {
    if (i + 1 < arguments.length) {
      map.set(arguments[i], arguments[i + 1])
    }
  }
  return map
}

/**
 * 从参数创建Set
 * @returns {*} 返回值
 * wjs created by 2024-09-12
 */
function wjs_collection_setOf() {
  return new Set(arguments)
}

/**
 * 将源对象的键值对分配到Map
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2024-10-15
 */
function wjs_collection_mapAssign(map) {
  for (var i = 1; i < arguments.length; i++) {
    var source = arguments[i]
    if (source instanceof Map) {
      source.forEach(function(value, key) {
        map.set(key, value)
      })
    } else if (typeof source === 'object') {
      for (var key in source) {
        if (source.hasOwnProperty(key)) {
          map.set(key, source[key])
        }
      }
    }
  }
  return map
}

/**
 * 将源数组的值分配到Set
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2024-10-18
 */
function wjs_collection_setAssign(set) {
  for (var i = 1; i < arguments.length; i++) {
    var source = arguments[i]
    if (source instanceof Set) {
      source.forEach(function(value) {
        set.add(value)
      })
    } else if (Array.isArray(source)) {
      for (var j = 0; j < source.length; j++) {
        set.add(source[j])
      }
    }
  }
  return set
}

/**
 * 创建一个新的Map
 * @param {Array} entries - 键值对数组
 * @returns {*} 返回值
 * wjs created by 2024-11-10
 */
function wjs_collection_mapCreate(entries) {
  return new Map(entries || [])
}

/**
 * 创建一个新的Set
 * @param {Array} values - 值数组
 * @returns {*} 返回值
 * wjs created by 2024-11-12
 */
function wjs_collection_setCreate(values) {
  return new Set(values || [])
}

/**
 * 创建一个带默认值的Map
 * @param {*} key - 键
 * @param {*} defaultValue - 默认值
 * @returns {*} 返回值
 * wjs created by 2025-01-15
 */
function wjs_collection_mapWithDefault(key, defaultValue) {
  var map = new Map()
  var proto = Object.create(Map.prototype)
  proto.get = function(k) {
    return map.has(k) ? map.get(k) : defaultValue
  }
  proto.set = function(k, v) {
    return map.set(k, v)
  }
  proto.has = function(k) {
    return map.has(k)
  }
  proto.delete = function(k) {
    return map.delete(k)
  }
  proto.clear = function() {
    return map.clear()
  }
  proto.forEach = function(callback, thisArg) {
    return map.forEach(callback, thisArg)
  }
  Object.defineProperty(proto, 'size', {
    get: function() { return map.size }
  })
  return proto
}

/**
 * 创建一个带工厂函数的Map
 * @param {*} key - 键
 * @param {Function} factoryFn - factoryFn参数
 * @returns {*} 返回值
 * wjs created by 2025-02-20
 */
function wjs_collection_mapWithFactory(key, factoryFn) {
  var map = new Map()
  var proto = Object.create(Map.prototype)
  proto.get = function(k) {
    if (!map.has(k)) {
      map.set(k, factoryFn())
    }
    return map.get(k)
  }
  proto.set = function(k, v) {
    return map.set(k, v)
  }
  proto.has = function(k) {
    return map.has(k)
  }
  proto.delete = function(k) {
    return map.delete(k)
  }
  proto.clear = function() {
    return map.clear()
  }
  proto.forEach = function(callback, thisArg) {
    return map.forEach(callback, thisArg)
  }
  Object.defineProperty(proto, 'size', {
    get: function() { return map.size }
  })
  return proto
}

/**
 * 创建一个多值Map
 * @returns {*} 返回值
 * wjs created by 2025-03-10
 */
function wjs_collection_mapMultiValue() {
  var map = new Map()
  var proto = Object.create(Map.prototype)
  proto.add = function(key, value) {
    if (!map.has(key)) {
      map.set(key, [])
    }
    map.get(key).push(value)
    return this
  }
  proto.get = function(key) {
    return map.get(key) || []
  }
  proto.set = function(key, value) {
    return map.set(key, Array.isArray(value) ? value : [value])
  }
  proto.has = function(key) {
    return map.has(key)
  }
  proto.hasValue = function(key, value) {
    var arr = map.get(key) || []
    return arr.indexOf(value) !== -1
  }
  proto.delete = function(key, value) {
    if (value === undefined) {
      map.delete(key)
    } else {
      var arr = map.get(key) || []
      var idx = arr.indexOf(value)
      if (idx !== -1) {
        arr.splice(idx, 1)
        if (arr.length === 0) {
          map.delete(key)
        }
      }
    }
    return this
  }
  proto.clear = function() {
    return map.clear()
  }
  proto.forEach = function(callback, thisArg) {
    return map.forEach(callback, thisArg)
  }
  Object.defineProperty(proto, 'size', {
    get: function() { return map.size }
  })
  return proto
}

/**
 * 创建一个多值Set集合
 * @returns {*} 返回值
 * wjs created by 2025-04-15
 */
function wjs_collection_setMulti() {
  var maps = {}
  var proto = {}
  proto.add = function(key, value) {
    if (!maps[key]) {
      maps[key] = new Set()
    }
    maps[key].add(value)
    return this
  }
  proto.get = function(key) {
    return maps[key] || new Set()
  }
  proto.has = function(key) {
    return !!maps[key]
  }
  proto.hasValue = function(key, value) {
    return maps[key] && maps[key].has(value)
  }
  proto.delete = function(key, value) {
    if (value === undefined) {
      delete maps[key]
    } else if (maps[key]) {
      maps[key].delete(value)
      if (maps[key].size === 0) {
        delete maps[key]
      }
    }
    return this
  }
  proto.clear = function() {
    maps = {}
    return this
  }
  proto.keys = function() {
    return Object.keys(maps)
  }
  proto.forEach = function(callback) {
    for (var key in maps) {
      callback(maps[key], key)
    }
  }
  Object.defineProperty(proto, 'size', {
    get: function() { return Object.keys(maps).length }
  })
  return proto
}

/**
 * 创建一个带最大容量的缓存Map
 * @param {number} maxSize - 最大容量
 * @returns {*} 返回值
 * wjs created by 2025-05-20
 */
function wjs_collection_mapCache(maxSize) {
  var map = new Map()
  var max = maxSize || 100
  var proto = Object.create(Map.prototype)
  proto.set = function(key, value) {
    if (map.size >= max) {
      var firstKey = map.keys().next().value
      map.delete(firstKey)
    }
    return map.set(key, value)
  }
  proto.get = function(key) {
    return map.get(key)
  }
  proto.has = function(key) {
    return map.has(key)
  }
  proto.delete = function(key) {
    return map.delete(key)
  }
  proto.clear = function() {
    return map.clear()
  }
  proto.forEach = function(callback, thisArg) {
    return map.forEach(callback, thisArg)
  }
  Object.defineProperty(proto, 'size', {
    get: function() { return map.size }
  })
  Object.defineProperty(proto, 'maxSize', {
    get: function() { return max },
    set: function(val) { max = val }
  })
  return proto
}

/**
 * 创建一个带最大容量的缓存Set
 * @param {number} maxSize - 最大容量
 * @returns {*} 返回值
 * wjs created by 2025-05-22
 */
function wjs_collection_setCache(maxSize) {
  var set = new Set()
  var max = maxSize || 100
  var proto = Object.create(Set.prototype)
  proto.add = function(value) {
    if (set.size >= max) {
      var firstVal = set.values().next().value
      set.delete(firstVal)
    }
    return set.add(value)
  }
  proto.has = function(value) {
    return set.has(value)
  }
  proto.delete = function(value) {
    return set.delete(value)
  }
  proto.clear = function() {
    return set.clear()
  }
  proto.forEach = function(callback, thisArg) {
    return set.forEach(callback, thisArg)
  }
  Object.defineProperty(proto, 'size', {
    get: function() { return set.size }
  })
  Object.defineProperty(proto, 'maxSize', {
    get: function() { return max },
    set: function(val) { max = val }
  })
  return proto
}

/**
 * 创建一个有序的Map
 * @returns {*} 返回值
 * wjs created by 2025-06-15
 */
function wjs_collection_mapOrdered() {
  var map = new Map()
  var order = []
  var proto = Object.create(Map.prototype)
  proto.set = function(key, value) {
    if (!map.has(key)) {
      order.push(key)
    }
    return map.set(key, value)
  }
  proto.get = function(key) {
    return map.get(key)
  }
  proto.has = function(key) {
    return map.has(key)
  }
  proto.delete = function(key) {
    var idx = order.indexOf(key)
    if (idx !== -1) {
      order.splice(idx, 1)
    }
    return map.delete(key)
  }
  proto.clear = function() {
    order = []
    return map.clear()
  }
  proto.forEach = function(callback, thisArg) {
    for (var i = 0; i < order.length; i++) {
      var key = order[i]
      callback(map.get(key), key, map)
    }
  }
  proto.keys = function() {
    return order.slice()
  }
  Object.defineProperty(proto, 'size', {
    get: function() { return map.size }
  })
  return proto
}

/**
 * 创建一个有序的Set
 * @returns {*} 返回值
 * wjs created by 2025-06-18
 */
function wjs_collection_setOrdered() {
  var set = new Set()
  var order = []
  var proto = Object.create(Set.prototype)
  proto.add = function(value) {
    if (!set.has(value)) {
      order.push(value)
    }
    return set.add(value)
  }
  proto.has = function(value) {
    return set.has(value)
  }
  proto.delete = function(value) {
    var idx = order.indexOf(value)
    if (idx !== -1) {
      order.splice(idx, 1)
    }
    return set.delete(value)
  }
  proto.clear = function() {
    order = []
    return set.clear()
  }
  proto.forEach = function(callback, thisArg) {
    for (var i = 0; i < order.length; i++) {
      callback(order[i], order[i], set)
    }
  }
  proto.values = function() {
    return order.slice()
  }
  Object.defineProperty(proto, 'size', {
    get: function() { return set.size }
  })
  return proto
}

/**
 * 过滤并转换Map中的元素
 * @param {Map} map - Map对象
 * @param {Function} filterFn - 过滤函数
 * @param {Map} mapFn - 转换函数
 * @returns {Map} 结果Map
 * wjs created by 2025-07-10
 */
function wjs_collection_mapFilterMap(map, filterFn, mapFn) {
  var result = new Map()
  map.forEach(function(value, key) {
    if (filterFn(value, key)) {
      result.set(key, mapFn(value, key))
    }
  })
  return result
}

/**
 * 过滤并转换Set中的元素
 * @param {Set} set - Set对象
 * @param {Function} filterFn - 过滤函数
 * @param {Map} mapFn - 转换函数
 * @returns {*} 结果Map
 * wjs created by 2025-07-12
 */
function wjs_collection_setFilterMap(set, filterFn, mapFn) {
  var result = new Set()
  set.forEach(function(value) {
    if (filterFn(value)) {
      result.add(mapFn(value))
    }
  })
  return result
}

/**
 * 扁平化映射Map中的元素
 * @param {Map} map - Map对象
 * @param {Map} mapper - 转换函数
 * @returns {Map} 结果Map
 * wjs created by 2025-08-15
 */
function wjs_collection_mapFlatMap(map, mapper) {
  var result = new Map()
  map.forEach(function(value, key) {
    var mapped = mapper(value, key)
    if (mapped instanceof Map) {
      mapped.forEach(function(v, k) {
        result.set(k, v)
      })
    }
  })
  return result
}

/**
 * 扁平化映射Set中的元素
 * @param {Set} set - Set对象
 * @param {Map} mapper - 转换函数
 * @returns {*} 结果Map
 * wjs created by 2025-08-18
 */
function wjs_collection_setFlatMap(set, mapper) {
  var result = new Set()
  set.forEach(function(value) {
    var mapped = mapper(value)
    if (mapped instanceof Set) {
      mapped.forEach(function(v) {
        result.add(v)
      })
    }
  })
  return result
}

/**
 * 按键函数对Map进行分区
 * @param {Map} map - Map对象
 * @param {Function} keyFn - 键生成函数
 * @returns {*} 返回值
 * wjs created by 2025-09-10
 */
function wjs_collection_mapPartitionBy(map, keyFn) {
  var result = new Map()
  map.forEach(function(value, key) {
    var groupKey = keyFn(value, key)
    if (!result.has(groupKey)) {
      result.set(groupKey, new Map())
    }
    result.get(groupKey).set(key, value)
  })
  return result
}

/**
 * 按键函数对Set进行分区
 * @param {Set} set - Set对象
 * @param {Function} keyFn - 键生成函数
 * @returns {*} 返回值
 * wjs created by 2025-09-12
 */
function wjs_collection_setPartitionBy(set, keyFn) {
  var result = new Map()
  set.forEach(function(value) {
    var groupKey = keyFn(value)
    if (!result.has(groupKey)) {
      result.set(groupKey, new Set())
    }
    result.get(groupKey).add(value)
  })
  return result
}

/**
 * 跳过Map中前n个元素
 * @param {Map} map - Map对象
 * @param {number} count - 数量
 * @returns {Array} 返回值
 * wjs created by 2025-10-15
 */
function wjs_collection_mapSkip(map, count) {
  var entries = wjs_collection_mapToArray(map)
  var skipped = entries.slice(count)
  return wjs_collection_arrayToMap(skipped)
}

/**
 * 跳过Set中前n个元素
 * @param {Set} set - Set对象
 * @param {number} count - 数量
 * @returns {Array} 返回值
 * wjs created by 2025-10-18
 */
function wjs_collection_setSkip(set, count) {
  var arr = wjs_collection_setToArray(set)
  var skipped = arr.slice(count)
  return new Set(skipped)
}

/**
 * 获取Map中前n个元素
 * @param {Map} map - Map对象
 * @param {number} count - 数量
 * @returns {Array} 返回值
 * wjs created by 2025-11-10
 */
function wjs_collection_mapTake(map, count) {
  var entries = wjs_collection_mapToArray(map)
  var taken = entries.slice(0, count)
  return wjs_collection_arrayToMap(taken)
}

/**
 * 获取Set中前n个元素
 * @param {Set} set - Set对象
 * @param {number} count - 数量
 * @returns {Array} 返回值
 * wjs created by 2025-11-12
 */
function wjs_collection_setTake(set, count) {
  var arr = wjs_collection_setToArray(set)
  var taken = arr.slice(0, count)
  return new Set(taken)
}

/**
 * 跳过Map中满足条件的元素
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2025-12-15
 */
function wjs_collection_mapSkipWhile(map, predicate) {
  var entries = wjs_collection_mapToArray(map)
  var skipCount = 0
  while (skipCount < entries.length && predicate(entries[skipCount][1], entries[skipCount][0])) {
    skipCount++
  }
  var skipped = entries.slice(skipCount)
  return wjs_collection_arrayToMap(skipped)
}

/**
 * 跳过Set中满足条件的元素
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2025-12-18
 */
function wjs_collection_setSkipWhile(set, predicate) {
  var arr = wjs_collection_setToArray(set)
  var skipCount = 0
  while (skipCount < arr.length && predicate(arr[skipCount])) {
    skipCount++
  }
  var skipped = arr.slice(skipCount)
  return new Set(skipped)
}

/**
 * 获取Map中满足条件的元素
 * @param {Map} map - Map对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2026-01-10
 */
function wjs_collection_mapTakeWhile(map, predicate) {
  var entries = wjs_collection_mapToArray(map)
  var takeCount = 0
  while (takeCount < entries.length && predicate(entries[takeCount][1], entries[takeCount][0])) {
    takeCount++
  }
  var taken = entries.slice(0, takeCount)
  return wjs_collection_arrayToMap(taken)
}

/**
 * 获取Set中满足条件的元素
 * @param {Set} set - Set对象
 * @param {Function} predicate - 断言函数
 * @returns {*} 返回值
 * wjs created by 2026-01-12
 */
function wjs_collection_setTakeWhile(set, predicate) {
  var arr = wjs_collection_setToArray(set)
  var takeCount = 0
  while (takeCount < arr.length && predicate(arr[takeCount])) {
    takeCount++
  }
  var taken = arr.slice(0, takeCount)
  return new Set(taken)
}

/**
 * 按函数将Map分成块
 * @param {Map} map - Map对象
 * @param {Function} chunkFn - 分块函数
 * @returns {*} 返回值
 * wjs created by 2026-02-15
 */
function wjs_collection_mapChunkBy(map, chunkFn) {
  var chunks = []
  var currentChunk = new Map()
  map.forEach(function(value, key) {
    if (chunkFn(value, key) && currentChunk.size > 0) {
      chunks.push(currentChunk)
      currentChunk = new Map()
    }
    currentChunk.set(key, value)
  })
  if (currentChunk.size > 0) {
    chunks.push(currentChunk)
  }
  return chunks
}

/**
 * 按函数将Set分成块
 * @param {Set} set - Set对象
 * @param {Function} chunkFn - 分块函数
 * @returns {*} 返回值
 * wjs created by 2026-02-18
 */
function wjs_collection_setChunkBy(set, chunkFn) {
  var chunks = []
  var currentChunk = new Set()
  set.forEach(function(value) {
    if (chunkFn(value) && currentChunk.size > 0) {
      chunks.push(currentChunk)
      currentChunk = new Set()
    }
    currentChunk.add(value)
  })
  if (currentChunk.size > 0) {
    chunks.push(currentChunk)
  }
  return chunks
}

/**
 * 将Map分成滑动窗口
 * @param {Map} map - Map对象
 * @param {number} size - 块大小
 * @returns {Array} 返回值
 * wjs created by 2026-03-10
 */
function wjs_collection_mapWindow(map, size) {
  var entries = wjs_collection_mapToArray(map)
  var windows = []
  for (var i = 0; i <= entries.length - size; i++) {
    windows.push(wjs_collection_arrayToMap(entries.slice(i, i + size)))
  }
  return windows
}

/**
 * 将Set分成滑动窗口
 * @param {Set} set - Set对象
 * @param {number} size - 块大小
 * @returns {Array} 返回值
 * wjs created by 2026-03-12
 */
function wjs_collection_setWindow(set, size) {
  var arr = wjs_collection_setToArray(set)
  var windows = []
  for (var i = 0; i <= arr.length - size; i++) {
    windows.push(new Set(arr.slice(i, i + size)))
  }
  return windows
}

/**
 * 将Map分成滑动窗口（可指定步长）
 * @param {Map} map - Map对象
 * @param {number} size - 块大小
 * @param {number} step - 步长
 * @returns {Array} 返回值
 * wjs created by 2026-04-15
 */
function wjs_collection_mapSliding(map, size, step) {
  var entries = wjs_collection_mapToArray(map)
  var slides = []
  step = step || 1
  for (var i = 0; i <= entries.length - size; i += step) {
    slides.push(wjs_collection_arrayToMap(entries.slice(i, i + size)))
  }
  return slides
}

/**
 * 将Set分成滑动窗口（可指定步长）
 * @param {Set} set - Set对象
 * @param {number} size - 块大小
 * @param {number} step - 步长
 * @returns {Array} 返回值
 * wjs created by 2026-04-18
 */
function wjs_collection_setSliding(set, size, step) {
  var arr = wjs_collection_setToArray(set)
  var slides = []
  step = step || 1
  for (var i = 0; i <= arr.length - size; i += step) {
    slides.push(new Set(arr.slice(i, i + size)))
  }
  return slides
}

/**
 * 对两个Map进行分组连接
 * @param {Map} map1 - Map对象
 * @param {Map} map2 - Map对象
 * @param {Function} keyFn1 - 键生成函数
 * @param {Function} keyFn2 - 键生成函数
 * @param {Function} resultFn - 结果函数
 * @returns {*} 结果字符串
 * wjs created by 2026-05-10
 */
function wjs_collection_mapGroupJoin(map1, map2, keyFn1, keyFn2, resultFn) {
  var result = new Map()
  map1.forEach(function(value1, key1) {
    var key = keyFn1(value1, key1)
    var matches = []
    map2.forEach(function(value2, key2) {
      if (keyFn2(value2, key2) === key) {
        matches.push(value2)
      }
    })
    result.set(key, resultFn(value1, matches))
  })
  return result
}

/**
 * 对两个Set进行分组连接
 * @param {Set} set1 - Set对象
 * @param {Set} set2 - Set对象
 * @param {Function} keyFn1 - 键生成函数
 * @param {Function} keyFn2 - 键生成函数
 * @param {Function} resultFn - 结果函数
 * @returns {*} 结果字符串
 * wjs created by 2026-05-12
 */
function wjs_collection_setGroupJoin(set1, set2, keyFn1, keyFn2, resultFn) {
  var result = new Map()
  set1.forEach(function(value1) {
    var key = keyFn1(value1)
    var matches = []
    set2.forEach(function(value2) {
      if (keyFn2(value2) === key) {
        matches.push(value2)
      }
    })
    result.set(key, resultFn(value1, matches))
  })
  return result
}

/**
 * 将Map中的元素与索引组合
 * @param {Map} map - Map对象
 * @returns {*} 返回值
 * wjs created by 2026-06-15
 */
function wjs_collection_mapZipWithIndex(map) {
  var result = new Map()
  var index = 0
  map.forEach(function(value, key) {
    result.set(key, { value: value, index: index })
    index++
  })
  return result
}

/**
 * 将Set中的元素与索引组合
 * @param {Set} set - Set对象
 * @returns {*} 返回值
 * wjs created by 2026-06-18
 */
function wjs_collection_setZipWithIndex(set) {
  var result = new Map()
  var index = 0
  set.forEach(function(value) {
    result.set(index, value)
    index++
  })
  return result
}
