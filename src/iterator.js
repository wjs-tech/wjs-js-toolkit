/**
 * 迭代器与生成器工具
 *
 * wjs-js-toolkit 工具库
 * 包含基于 Iterator / Generator 协议的惰性序列处理函数
 *
 * @module iterator
 * @author wjs
 */

/**
 * 可迭代对象转数组
 * @param {Iterable} source - 源可迭代对象
 * @returns {Array} - 结果数组
 *
 * wjs created by 2026-01-08
 */
function wjs_iter_toArray(source) {
  return Array.from(source || [])
}

/**
 * 由若干值创建迭代器
 * @returns {Iterator} - 值的迭代器
 *
 * wjs created by 2026-01-08
 */
function wjs_iter_from() {
  return Array.prototype.slice.call(arguments)[Symbol.iterator]()
}

/**
 * 数值区间生成器（含 start 不含 end）
 * @param {number} start - 起始值
 * @param {number} end - 结束值（不含）
 * @param {number} step - 步长，默认 1
 * @returns {Generator} - 惰性生成器
 *
 * wjs created by 2026-01-09
 */
function* wjs_iter_range(start, end, step) {
  var s = step === undefined ? 1 : step
  if (s <= 0) return
  for (var i = start; i < end; i += s) yield i
}

/**
 * 惰性映射
 * @param {Iterable} source - 源可迭代对象
 * @param {Function} fn - 映射函数 (value, index)
 * @returns {Generator} - 映射后的生成器
 *
 * wjs created by 2026-01-09
 */
function* wjs_iter_map(source, fn) {
  var i = 0
  for (var item of source) yield fn(item, i++)
}

/**
 * 惰性过滤
 * @param {Iterable} source - 源可迭代对象
 * @param {Function} fn - 判定函数 (value, index)
 * @returns {Generator} - 过滤后的生成器
 *
 * wjs created by 2026-01-10
 */
function* wjs_iter_filter(source, fn) {
  var i = 0
  for (var item of source) {
    if (fn(item, i++)) yield item
  }
}

/**
 * 取前 n 项
 * @param {Iterable} source - 源可迭代对象
 * @param {number} n - 取出的数量
 * @returns {Generator} - 截断后的生成器
 *
 * wjs created by 2026-01-10
 */
function* wjs_iter_take(source, n) {
  if (n <= 0) return
  var i = 0
  for (var item of source) {
    if (i++ >= n) return
    yield item
  }
}

/**
 * 跳过前 n 项
 * @param {Iterable} source - 源可迭代对象
 * @param {number} n - 跳过的数量
 * @returns {Generator} - 剩余部分的生成器
 *
 * wjs created by 2026-01-11
 */
function* wjs_iter_drop(source, n) {
  var i = 0
  for (var item of source) {
    if (i++ >= n) yield item
  }
}

/**
 * 多个可迭代对象按位打包，长度取最短的一个
 * @returns {Generator} - 每次产出一个数组
 *
 * wjs created by 2026-01-11
 */
function* wjs_iter_zip() {
  var iterators = Array.prototype.slice.call(arguments).map(function(s) {
    return s[Symbol.iterator]()
  })
  if (!iterators.length) return
  while (true) {
    var parts = []
    for (var i = 0; i < iterators.length; i++) {
      var next = iterators[i].next()
      if (next.done) return
      parts.push(next.value)
    }
    yield parts
  }
}

/**
 * 给每一项附加序号
 * @param {Iterable} source - 源可迭代对象
 * @returns {Generator} - 产出 [index, value]
 *
 * wjs created by 2026-01-12
 */
function* wjs_iter_enumerate(source) {
  var i = 0
  for (var item of source) yield [i++, item]
}

/**
 * 归并计算
 * @param {Iterable} source - 源可迭代对象
 * @param {Function} fn - 归并函数 (acc, value, index)
 * @param {*} initial - 初始值，可省略
 * @returns {*} - 归并结果
 *
 * wjs created by 2026-01-12
 */
function wjs_iter_reduce(source, fn, initial) {
  var hasInitial = arguments.length > 2
  var acc = initial
  var i = 0
  for (var item of source) {
    if (!hasInitial) {
      acc = item
      hasInitial = true
    } else {
      acc = fn(acc, item, i)
    }
    i++
  }
  return acc
}

/**
 * 找到第一个满足条件的项
 * @param {Iterable} source - 源可迭代对象
 * @param {Function} fn - 判定函数
 * @returns {*} - 命中的值，未命中返回 undefined
 *
 * wjs created by 2026-01-13
 */
function wjs_iter_find(source, fn) {
  for (var item of source) {
    if (fn(item)) return item
  }
  return undefined
}

/**
 * 是否所有项都满足条件
 * @param {Iterable} source - 源可迭代对象
 * @param {Function} fn - 判定函数
 * @returns {boolean} - 判定结果
 *
 * wjs created by 2026-01-13
 */
function wjs_iter_every(source, fn) {
  for (var item of source) {
    if (!fn(item)) return false
  }
  return true
}

/**
 * 是否有任意项满足条件
 * @param {Iterable} source - 源可迭代对象
 * @param {Function} fn - 判定函数
 * @returns {boolean} - 判定结果
 *
 * wjs created by 2026-01-14
 */
function wjs_iter_some(source, fn) {
  for (var item of source) {
    if (fn(item)) return true
  }
  return false
}

/**
 * 串联多个可迭代对象
 * @returns {Generator} - 依次产出全部项
 *
 * wjs created by 2026-01-14
 */
function* wjs_iter_chain() {
  var sources = Array.prototype.slice.call(arguments)
  for (var i = 0; i < sources.length; i++) yield* sources[i]
}

/**
 * 按固定大小分批
 * @param {Iterable} source - 源可迭代对象
 * @param {number} size - 每批数量
 * @returns {Generator} - 每次产出一个批次数组
 *
 * wjs created by 2026-01-15
 */
function* wjs_iter_chunk(source, size) {
  var n = size > 0 ? size : 1
  var batch = []
  for (var item of source) {
    batch.push(item)
    if (batch.length === n) {
      yield batch
      batch = []
    }
  }
  if (batch.length) yield batch
}

/**
 * 映射后摊平一层
 * @param {Iterable} source - 源可迭代对象
 * @param {Function} fn - 返回可迭代对象的映射函数
 * @returns {Generator} - 摊平后的生成器
 *
 * wjs created by 2026-01-15
 */
function* wjs_iter_flatMap(source, fn) {
  var i = 0
  for (var item of source) yield* fn(item, i++)
}

/**
 * 惰性去重，可按 key 函数比较
 * @param {Iterable} source - 源可迭代对象
 * @param {Function} keyFn - 生成比较键，可省略
 * @returns {Generator} - 去重后的生成器
 *
 * wjs created by 2026-01-16
 */
function* wjs_iter_unique(source, keyFn) {
  var seen = new Set()
  for (var item of source) {
    var k = keyFn ? keyFn(item) : item
    if (!seen.has(k)) {
      seen.add(k)
      yield item
    }
  }
}

/**
 * 统计项数（单趟遍历，不落数组）
 * @param {Iterable} source - 源可迭代对象
 * @returns {number} - 项数
 *
 * wjs created by 2026-01-16
 */
function wjs_iter_count(source) {
  var n = 0
  for (var item of source) n++
  return n
}

/**
 * 重复生成某个值
 * @param {*} value - 要重复的值
 * @param {number} times - 重复次数
 * @returns {Generator} - 生成器
 *
 * wjs created by 2026-01-17
 */
function* wjs_iter_repeat(value, times) {
  for (var i = 0; i < (times || 0); i++) yield value
}

/**
 * 把序列循环若干轮
 * @param {Iterable} source - 源可迭代对象
 * @param {number} times - 循环轮数，默认 1
 * @returns {Generator} - 生成器
 *
 * wjs created by 2026-01-17
 */
function* wjs_iter_cycle(source, times) {
  var items = Array.from(source)
  for (var i = 0; i < (times || 1); i++) yield* items
}

/**
 * 异步可迭代对象转数组
 * @param {AsyncIterable} source - 异步可迭代对象
 * @returns {Promise<Array>} - 结果数组
 *
 * wjs created by 2026-01-18
 */
function wjs_iter_asyncToArray(source) {
  var it = source[Symbol.asyncIterator]()
  var out = []
  function step() {
    return Promise.resolve(it.next()).then(function(res) {
      if (res.done) return out
      out.push(res.value)
      return step()
    })
  }
  return step()
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_iter_toArray,
    wjs_iter_from,
    wjs_iter_range,
    wjs_iter_map,
    wjs_iter_filter,
    wjs_iter_take,
    wjs_iter_drop,
    wjs_iter_zip,
    wjs_iter_enumerate,
    wjs_iter_reduce,
    wjs_iter_find,
    wjs_iter_every,
    wjs_iter_some,
    wjs_iter_chain,
    wjs_iter_chunk,
    wjs_iter_flatMap,
    wjs_iter_unique,
    wjs_iter_count,
    wjs_iter_repeat,
    wjs_iter_cycle,
    wjs_iter_asyncToArray
  }
}
