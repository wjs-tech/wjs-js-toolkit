/**
 * 内存缓存策略工具
 *
 * wjs-js-toolkit 工具库
 * 包含 LRU / LFU / FIFO / TTL 缓存、记忆化、请求去重与二级缓存
 *
 * @module cache
 * @author wjs
 */

/**
 * 创建缓存实例
 * @param {Object} options - { capacity, ttl, strategy: 'lru'|'lfu'|'fifo' }
 * @returns {Object} - 带 get/set/delete/clear/has/keys/values/entries/size 的缓存对象
 *
 * wjs created by 2026-03-02
 */
function wjs_cache_create(options) {
  var opt = options || {}
  var store = new Map()
  var capacity = opt.capacity === undefined ? Infinity : opt.capacity
  var ttl = opt.ttl || 0
  var strategy = opt.strategy || 'lru'
  var hits = 0
  var misses = 0
  var clock = 0

  function isExpired(entry) {
    return entry.expireAt > 0 && entry.expireAt <= Date.now()
  }

  function evictOne() {
    var victimKey = null
    var victimScore = Infinity
    store.forEach(function(entry, key) {
      if (isExpired(entry)) { victimKey = key; victimScore = -1; return }
      var score = strategy === 'lfu' ? entry.freq : (strategy === 'fifo' ? entry.order : entry.used)
      if (score < victimScore) { victimScore = score; victimKey = key }
    })
    if (victimKey !== null) store.delete(victimKey)
  }

  var cache = {
    get: function(key) {
      var entry = store.get(key)
      if (!entry || isExpired(entry)) {
        store.delete(key)
        misses++
        return undefined
      }
      hits++
      entry.freq++
      entry.used = ++clock
      return entry.value
    },
    set: function(key, value, customTtl) {
      var life = customTtl === undefined ? ttl : customTtl
      store.delete(key)
      store.set(key, {
        value: value,
        freq: 0,
        order: ++clock,
        used: clock,
        expireAt: life > 0 ? Date.now() + life : 0
      })
      while (store.size > capacity) evictOne()
      return value
    },
    delete: function(key) { return store.delete(key) },
    clear: function() { store.clear(); hits = 0; misses = 0; clock = 0 },
    has: function(key) {
      var entry = store.get(key)
      return !!(entry && !isExpired(entry))
    },
    keys: function() { return Array.from(store.keys()) },
    values: function() { return cache.keys().map(function(k) { return cache.get(k) }) },
    entries: function() { return cache.keys().map(function(k) { return [k, cache.get(k)] }) },
    size: function() { return store.size },
    stats: function() { return { hits: hits, misses: misses, size: store.size } },
    _options: { capacity: capacity, ttl: ttl, strategy: strategy }
  }
  return cache
}

/**
 * 创建 LRU（最近最少使用）缓存
 * @param {number} capacity - 容量
 * @returns {Object} - 缓存实例
 *
 * wjs created by 2026-03-02
 */
function wjs_cache_lru(capacity) {
  return wjs_cache_create({ capacity: capacity || 100, strategy: 'lru' })
}

/**
 * 创建 LFU（最不经常使用）缓存
 * @param {number} capacity - 容量
 * @returns {Object} - 缓存实例
 *
 * wjs created by 2026-03-03
 */
function wjs_cache_lfu(capacity) {
  return wjs_cache_create({ capacity: capacity || 100, strategy: 'lfu' })
}

/**
 * 创建 FIFO（先进先出）缓存
 * @param {number} capacity - 容量
 * @returns {Object} - 缓存实例
 *
 * wjs created by 2026-03-03
 */
function wjs_cache_fifo(capacity) {
  return wjs_cache_create({ capacity: capacity || 100, strategy: 'fifo' })
}

/**
 * 创建带过期时间的缓存
 * @param {number} ttl - 有效期（毫秒）
 * @param {number} capacity - 容量，可省略
 * @returns {Object} - 缓存实例
 *
 * wjs created by 2026-03-04
 */
function wjs_cache_ttl(ttl, capacity) {
  return wjs_cache_create({ ttl: ttl || 60000, capacity: capacity, strategy: 'lru' })
}

/**
 * 命中则取缓存，否则调用工厂写入
 * @param {Object} cache - 缓存实例
 * @param {*} key - 键
 * @param {Function} factory - 生成值的函数
 * @returns {*} - 缓存值或新生成的值
 *
 * wjs created by 2026-03-04
 */
function wjs_cache_getOrSet(cache, key, factory) {
  if (cache.has(key)) return cache.get(key)
  var value = factory(key)
  cache.set(key, value)
  return value
}

/**
 * 函数记忆化
 * @param {Function} fn - 原函数
 * @param {Object} options - { capacity, ttl, keyFn }
 * @returns {Function} - 带 .cache 的记忆化函数
 *
 * wjs created by 2026-03-05
 */
function wjs_cache_memoize(fn, options) {
  var opt = options || {}
  var cache = wjs_cache_create({ capacity: opt.capacity || 100, ttl: opt.ttl || 0, strategy: 'lru' })
  var keyFn = opt.keyFn || function(args) { return JSON.stringify(args) }
  var wrapped = function() {
    var args = Array.prototype.slice.call(arguments)
    var key = keyFn(args)
    return wjs_cache_getOrSet(cache, key, function() { return fn.apply(null, args) })
  }
  wrapped.cache = cache
  return wrapped
}

/**
 * stale-while-revalidate：先返回旧值并在后台刷新
 * @param {Object} cache - 缓存实例
 * @param {*} key - 键
 * @param {Function} factory - 返回 Promise 的加载函数
 * @param {number} ttl - 新鲜期（毫秒）
 * @returns {Promise} - 缓存值或新值
 *
 * wjs created by 2026-03-05
 */
function wjs_cache_staleWhileRevalidate(cache, key, factory, ttl) {
  var pending = wjs_cache_getOrSet(wjs_cache_swrPending, '_' + String(key), function() { return null })
  if (cache.has(key)) {
    var fresh = cache._freshAt && cache._freshAt[key]
    if (fresh && Date.now() - fresh < (ttl || 0)) return Promise.resolve(cache.get(key))
    var stale = cache.get(key)
    if (!pending) {
      wjs_cache_swrPending.set('_' + String(key), true)
      Promise.resolve(factory()).then(function(v) {
        cache.set(key, v)
        cache._freshAt = cache._freshAt || {}
        cache._freshAt[key] = Date.now()
        wjs_cache_swrPending.delete('_' + String(key))
      }).catch(function() { wjs_cache_swrPending.delete('_' + String(key)) })
    }
    return Promise.resolve(stale)
  }
  return Promise.resolve(factory()).then(function(v) {
    cache.set(key, v)
    cache._freshAt = cache._freshAt || {}
    cache._freshAt[key] = Date.now()
    return v
  })
}

var wjs_cache_swrPending = wjs_cache_create({ capacity: 1000, strategy: 'lru' })

/**
 * 给缓存套一层键前缀命名空间
 * @param {Object} cache - 缓存实例
 * @param {string} prefix - 前缀
 * @returns {Object} - 受限视图
 *
 * wjs created by 2026-03-06
 */
function wjs_cache_namespace(cache, prefix) {
  var p = prefix + ':'
  return {
    get: function(k) { return cache.get(p + k) },
    set: function(k, v, ttl) { return cache.set(p + k, v, ttl) },
    delete: function(k) { return cache.delete(p + k) },
    has: function(k) { return cache.has(p + k) },
    keys: function() {
      return cache.keys().filter(function(k) { return k.indexOf(p) === 0 })
        .map(function(k) { return k.slice(p.length) })
    },
    clear: function() {
      cache.keys().forEach(function(k) { if (k.indexOf(p) === 0) cache.delete(k) })
    }
  }
}

/**
 * 缓存内容转普通对象
 * @param {Object} cache - 缓存实例
 * @returns {Object} - 键值对对象
 *
 * wjs created by 2026-03-06
 */
function wjs_cache_toObject(cache) {
  var out = {}
  cache.keys().forEach(function(k) { out[k] = cache.get(k) })
  return out
}

/**
 * 由普通对象创建缓存
 * @param {Object} obj - 键值对
 * @param {Object} options - 同 wjs_cache_create
 * @returns {Object} - 缓存实例
 *
 * wjs created by 2026-03-07
 */
function wjs_cache_fromObject(obj, options) {
  var cache = wjs_cache_create(options)
  Object.keys(obj || {}).forEach(function(k) { cache.set(k, obj[k]) })
  return cache
}

/**
 * 取全部键（自动清掉已过期项）
 * @param {Object} cache - 缓存实例
 * @returns {Array} - 键数组
 *
 * wjs created by 2026-03-07
 */
function wjs_cache_keys(cache) {
  return cache.keys().filter(function(k) { return cache.has(k) })
}

/**
 * 取全部值
 * @param {Object} cache - 缓存实例
 * @returns {Array} - 值数组
 *
 * wjs created by 2026-03-08
 */
function wjs_cache_values(cache) {
  return wjs_cache_keys(cache).map(function(k) { return cache.get(k) })
}

/**
 * 取全部键值对
 * @param {Object} cache - 缓存实例
 * @returns {Array} - [key, value] 数组
 *
 * wjs created by 2026-03-08
 */
function wjs_cache_entries(cache) {
  return wjs_cache_keys(cache).map(function(k) { return [k, cache.get(k)] })
}

/**
 * 清理过期项
 * @param {Object} cache - 缓存实例
 * @returns {number} - 清理数量
 *
 * wjs created by 2026-03-09
 */
function wjs_cache_prune(cache) {
  var before = cache.keys().length
  cache.keys().forEach(function(k) { cache.get(k) })
  return before - cache.keys().length
}

/**
 * 命中率统计
 * @param {Object} cache - 缓存实例
 * @returns {Object} - { hits, misses, size, hitRate }
 *
 * wjs created by 2026-03-09
 */
function wjs_cache_stats(cache) {
  var s = cache.stats()
  var total = s.hits + s.misses
  s.hitRate = total ? s.hits / total : 0
  return s
}

/**
 * 二级缓存：先查 L1 再查 L2，命中后回写 L1
 * @param {Object} l1 - 一级缓存
 * @param {Object} l2 - 二级缓存
 * @returns {Object} - 组合缓存视图
 *
 * wjs created by 2026-03-10
 */
function wjs_cache_twoLevel(l1, l2) {
  return {
    get: function(k) {
      if (l1.has(k)) return l1.get(k)
      if (l2.has(k)) {
        var v = l2.get(k)
        l1.set(k, v)
        return v
      }
      return undefined
    },
    set: function(k, v, ttl) { l2.set(k, v, ttl); return l1.set(k, v, ttl) },
    delete: function(k) { l1.delete(k); return l2.delete(k) },
    has: function(k) { return l1.has(k) || l2.has(k) },
    clear: function() { l1.clear(); l2.clear() }
  }
}

/**
 * 合并进行中的相同异步调用
 * @param {Function} fn - 返回 Promise 的函数
 * @param {Function} keyFn - 自定义键生成函数，可省略
 * @returns {Function} - 去重后的函数
 *
 * wjs created by 2026-03-10
 */
function wjs_cache_dedupe(fn, keyFn) {
  var pending = new Map()
  return function() {
    var args = Array.prototype.slice.call(arguments)
    var key = keyFn ? keyFn(args) : JSON.stringify(args)
    if (pending.has(key)) return pending.get(key)
    var p = Promise.resolve(fn.apply(null, args)).then(function(v) {
      pending.delete(key)
      return v
    }, function(e) {
      pending.delete(key)
      throw e
    })
    pending.set(key, p)
    return p
  }
}

/**
 * 批量读取，未命中的键交给 factory 补齐
 * @param {Object} cache - 缓存实例
 * @param {Array} keys - 键数组
 * @param {Function} factory - 未命中时的补齐函数，可省略
 * @returns {Object} - 键值对结果
 *
 * wjs created by 2026-03-11
 */
function wjs_cache_batchGet(cache, keys, factory) {
  var out = {}
  ;(keys || []).forEach(function(k) {
    if (cache.has(k)) out[k] = cache.get(k)
    else if (factory) {
      var v = factory(k)
      cache.set(k, v)
      out[k] = v
    }
  })
  return out
}

/**
 * 按条件淘汰缓存项
 * @param {Object} cache - 缓存实例
 * @param {Function} predicate - (key, value) 返回 true 则淘汰
 * @returns {number} - 淘汰数量
 *
 * wjs created by 2026-03-11
 */
function wjs_cache_evict(cache, predicate) {
  var n = 0
  wjs_cache_keys(cache).forEach(function(k) {
    if (predicate(k, cache.get(k))) { cache.delete(k); n++ }
  })
  return n
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_cache_create,
    wjs_cache_lru,
    wjs_cache_lfu,
    wjs_cache_fifo,
    wjs_cache_ttl,
    wjs_cache_getOrSet,
    wjs_cache_memoize,
    wjs_cache_staleWhileRevalidate,
    wjs_cache_namespace,
    wjs_cache_toObject,
    wjs_cache_fromObject,
    wjs_cache_keys,
    wjs_cache_values,
    wjs_cache_entries,
    wjs_cache_prune,
    wjs_cache_stats,
    wjs_cache_twoLevel,
    wjs_cache_dedupe,
    wjs_cache_batchGet,
    wjs_cache_evict
  }
}
