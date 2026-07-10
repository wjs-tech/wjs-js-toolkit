/**
 * wjs-js-toolkit 通用函数工具库
 * 提供函数式编程、Promise控制流、防抖节流、缓存策略、并发控制等通用工具函数
 * @module common
 */

/**
 * 恒等函数，返回传入的值
 * @param {*} value - 任意值
 * @returns {*} 传入的值
 * wjs created by 2015-01-05
 */
function wjs_common_identity(value) {
  return value
}

/**
 * 创建一个返回常量值的函数
 * @param {*} value - 常量值
 * @returns {Function} 返回常量值的函数
 * wjs created by 2015-02-10
 */
function wjs_common_constant(value) {
  return function() {
    return value
  }
}

/**
 * 空函数，不执行任何操作
 * @returns {void}
 * wjs created by 2015-03-15
 */
function wjs_common_noop() {}

/**
 * 抛出错误
 * @param {string} message - 错误消息
 * @returns {void}
 * wjs created by 2015-04-20
 */
function wjs_common_throwError(message) {
  throw new Error(message)
}

/**
 * try-catch包装函数，捕获异常并返回默认值
 * @param {Function} fn - 要执行的函数
 * @param {*} defaultValue - 异常时返回的默认值
 * @returns {*} 函数执行结果或默认值
 * wjs created by 2015-05-25
 */
function wjs_common_tryCatch(fn, defaultValue) {
  try {
    return fn()
  } catch (e) {
    return defaultValue
  }
}

/**
 * 异步try-catch包装函数，捕获Promise异常并返回默认值
 * @param {Function} fn - 返回Promise的函数
 * @param {*} defaultValue - 异常时返回的默认值
 * @returns {Promise} 函数执行结果Promise或默认值Promise
 * wjs created by 2015-06-30
 */
function wjs_common_tryCatchAsync(fn, defaultValue) {
  return fn().catch(function() {
    return defaultValue
  })
}

/**
 * 函数只执行一次
 * @param {Function} fn - 要包装的函数
 * @returns {Function} 只执行一次的函数
 * wjs created by 2015-07-15
 */
function wjs_common_once(fn) {
  var called = false
  return function() {
    if (!called) {
      called = true
      return fn.apply(this, arguments)
    }
  }
}

/**
 * 函数结果缓存（记忆化）
 * @param {Function} fn - 要缓存的函数
 * @returns {Function} 带缓存的函数
 * wjs created by 2015-08-20
 */
function wjs_common_memoize(fn) {
  var cache = {}
  return function() {
    var key = JSON.stringify(arguments)
    if (cache[key] !== undefined) {
      return cache[key]
    }
    cache[key] = fn.apply(this, arguments)
    return cache[key]
  }
}

/**
 * 带TTL的函数结果缓存
 * @param {Function} fn - 要缓存的函数
 * @param {number} ttl - 缓存有效期（毫秒）
 * @returns {Function} 带缓存的函数
 * wjs created by 2015-09-25
 */
function wjs_common_memoizeWithTTL(fn, ttl) {
  var cache = {}
  return function() {
    var key = JSON.stringify(arguments)
    var now = Date.now()
    if (cache[key] && now - cache[key].timestamp < ttl) {
      return cache[key].value
    }
    var value = fn.apply(this, arguments)
    cache[key] = { value: value, timestamp: now }
    return value
  }
}

/**
 * LRU缓存
 * @param {number} maxSize - 最大缓存数量
 * @returns {Object} LRU缓存对象
 * wjs created by 2015-10-30
 */
function wjs_common_lruCache(maxSize) {
  var cache = new Map()
  return {
    get: function(key) {
      if (!cache.has(key)) return undefined
      var value = cache.get(key)
      cache.delete(key)
      cache.set(key, value)
      return value
    },
    set: function(key, value) {
      if (cache.size >= maxSize) {
        var firstKey = cache.keys().next().value
        cache.delete(firstKey)
      }
      cache.set(key, value)
    },
    has: function(key) {
      return cache.has(key)
    },
    delete: function(key) {
      cache.delete(key)
    },
    clear: function() {
      cache.clear()
    },
    size: function() {
      return cache.size
    }
  }
}

/**
 * 延迟指定时间
 * @param {number} ms - 延迟毫秒数
 * @returns {Promise} Promise对象
 * wjs created by 2015-11-15
 */
function wjs_common_delay(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms)
  })
}

/**
 * Promise超时控制
 * @param {Promise} promise - 要控制的Promise
 * @param {number} ms - 超时时间（毫秒）
 * @returns {Promise} 带超时的Promise
 * wjs created by 2015-12-20
 */
function wjs_common_timeout(promise, ms) {
  var timeout = new Promise(function(_, reject) {
    setTimeout(function() {
      reject(new Error('Timeout after ' + ms + 'ms'))
    }, ms)
  })
  return Promise.race([promise, timeout])
}

/**
 * 重试函数
 * @param {Function} fn - 返回Promise的函数
 * @param {number} maxAttempts - 最大尝试次数
 * @param {number} delayMs - 重试间隔（毫秒），默认1000ms
 * @returns {Promise} 最终结果Promise
 * wjs created by 2016-01-25
 */
function wjs_common_retry(fn, maxAttempts, delayMs) {
  return fn().catch(function(err) {
    if (maxAttempts <= 1) {
      throw err
    }
    return wjs_common_delay(delayMs || 1000).then(function() {
      return wjs_common_retry(fn, maxAttempts - 1, delayMs)
    })
  })
}

/**
 * 指数退避重试
 * @param {Function} fn - 返回Promise的函数
 * @param {number} maxAttempts - 最大尝试次数
 * @param {number} initialDelay - 初始延迟（毫秒），默认1000ms
 * @returns {Promise} 最终结果Promise
 * wjs created by 2016-02-10
 */
function wjs_common_retryWithBackoff(fn, maxAttempts, initialDelay) {
  var delay = initialDelay || 1000
  return fn().catch(function(err) {
    if (maxAttempts <= 1) {
      throw err
    }
    return wjs_common_delay(delay).then(function() {
      return wjs_common_retryWithBackoff(fn, maxAttempts - 1, delay * 2)
    })
  })
}

/**
 * 并发限制执行Promise
 * @param {Array} promises - 返回Promise的函数数组
 * @param {number} limit - 并发限制数
 * @returns {Promise} 结果数组Promise
 * wjs created by 2016-03-15
 */
function wjs_common_throttlePromises(promises, limit) {
  var results = []
  var executing = []
  function next() {
    if (promises.length === 0) {
      return Promise.all(executing)
    }
    var task = promises.shift()
    var promise = task().then(function(result) {
      results.push(result)
      executing = executing.filter(function(p) { return p !== promise })
      return next()
    })
    executing.push(promise)
    if (executing.length >= limit) {
      return Promise.race(executing).then(next)
    }
    return next()
  }
  return next().then(function() {
    return results
  })
}

/**
 * 批量执行Promise
 * @param {Array} promises - Promise数组
 * @param {number} batchSize - 每批数量
 * @returns {Promise} 结果数组Promise
 * wjs created by 2016-04-20
 */
function wjs_common_batchPromises(promises, batchSize) {
  var results = []
  function processBatch(batch) {
    return Promise.all(batch).then(function(batchResults) {
      results = results.concat(batchResults)
    })
  }
  var batches = []
  for (var i = 0; i < promises.length; i += batchSize) {
    batches.push(promises.slice(i, i + batchSize))
  }
  return batches.reduce(function(prev, batch) {
    return prev.then(function() {
      return processBatch(batch)
    })
  }, Promise.resolve()).then(function() {
    return results
  })
}

/**
 * 并发限制执行任务（保持顺序）
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {number} limit - 并发限制数
 * @returns {Promise} 结果数组Promise（按原顺序）
 * wjs created by 2016-05-25
 */
function wjs_common_parallelLimit(tasks, limit) {
  var results = []
  var index = 0
  var inProgress = 0
  return new Promise(function(resolve) {
    function run() {
      while (index < tasks.length && inProgress < limit) {
        var taskIndex = index++
        inProgress++
        tasks[taskIndex]().then(function(result) {
          results[taskIndex] = result
          inProgress--
          run()
        }).catch(function(err) {
          results[taskIndex] = err
          inProgress--
          run()
        })
      }
      if (index >= tasks.length && inProgress === 0) {
        resolve(results)
      }
    }
    run()
  })
}

/**
 * Promise管道，依次执行任务
 * @param {Array} tasks - 任务函数数组
 * @param {*} initialValue - 初始值
 * @returns {Promise} 最终结果Promise
 * wjs created by 2016-06-30
 */
function wjs_common_pipeline(tasks, initialValue) {
  return tasks.reduce(function(prev, task) {
    return prev.then(task)
  }, Promise.resolve(initialValue))
}

/**
 * 函数组合（从右到左）
 * @param {Function} fn1 - 外层函数
 * @param {Function} fn2 - 内层函数
 * @returns {Function} 组合后的函数
 * wjs created by 2016-07-15
 */
function wjs_common_compose(fn1, fn2) {
  return function() {
    return fn1(fn2.apply(this, arguments))
  }
}

/**
 * 多函数组合（从右到左）
 * @returns {Function} 组合后的函数
 * wjs created by 2016-08-20
 */
function wjs_common_composeAll() {
  var fns = Array.prototype.slice.call(arguments)
  return function() {
    var args = arguments
    for (var i = fns.length - 1; i >= 0; i--) {
      args = [fns[i].apply(this, args)]
    }
    return args[0]
  }
}

/**
 * 函数管道（从左到右）
 * @param {Function} fn1 - 第一个函数
 * @param {Function} fn2 - 第二个函数
 * @returns {Function} 管道后的函数
 * wjs created by 2016-09-25
 */
function wjs_common_pipe(fn1, fn2) {
  return function() {
    return fn2(fn1.apply(this, arguments))
  }
}

/**
 * 多函数管道（从左到右）
 * @returns {Function} 管道后的函数
 * wjs created by 2016-10-30
 */
function wjs_common_pipeAll() {
  var fns = Array.prototype.slice.call(arguments)
  return function() {
    return fns.reduce(function(result, fn) {
      return fn(result)
    }, arguments[0])
  }
}

/**
 * 函数偏应用
 * @param {Function} fn - 要偏应用的函数
 * @returns {Function} 偏应用后的函数
 * wjs created by 2016-11-15
 */
function wjs_common_partial(fn) {
  var args = Array.prototype.slice.call(arguments, 1)
  return function() {
    return fn.apply(this, args.concat(Array.prototype.slice.call(arguments)))
  }
}

/**
 * 函数柯里化
 * @param {Function} fn - 要柯里化的函数
 * @param {number} arity - 参数个数，默认使用函数length
 * @returns {Function} 柯里化后的函数
 * wjs created by 2016-12-20
 */
function wjs_common_curry(fn, arity) {
  arity = arity || fn.length
  return function curried() {
    var args = Array.prototype.slice.call(arguments)
    if (args.length >= arity) {
      return fn.apply(this, args)
    }
    return function() {
      return curried.apply(this, args.concat(Array.prototype.slice.call(arguments)))
    }
  }
}

/**
 * 翻转函数参数顺序
 * @param {Function} fn - 要翻转的函数
 * @returns {Function} 参数翻转后的函数
 * wjs created by 2017-01-25
 */
function wjs_common_flip(fn) {
  return function() {
    var args = Array.prototype.slice.call(arguments)
    return fn.apply(this, args.reverse())
  }
}

/**
 * 一元函数（只接受一个参数）
 * @param {Function} fn - 要包装的函数
 * @returns {Function} 只接受一个参数的函数
 * wjs created by 2017-02-10
 */
function wjs_common_unary(fn) {
  return function(a) {
    return fn.call(this, a)
  }
}

/**
 * 二元函数（只接受两个参数）
 * @param {Function} fn - 要包装的函数
 * @returns {Function} 只接受两个参数的函数
 * wjs created by 2017-03-15
 */
function wjs_common_binary(fn) {
  return function(a, b) {
    return fn.call(this, a, b)
  }
}

/**
 * 三元函数（只接受三个参数）
 * @param {Function} fn - 要包装的函数
 * @returns {Function} 只接受三个参数的函数
 * wjs created by 2017-04-20
 */
function wjs_common_ternary(fn) {
  return function(a, b, c) {
    return fn.call(this, a, b, c)
  }
}

/**
 * apply包装函数
 * @param {Function} fn - 要执行的函数
 * @param {Array} args - 参数数组
 * @returns {*} 函数执行结果
 * wjs created by 2017-05-25
 */
function wjs_common_apply(fn, args) {
  return fn.apply(this, args)
}

/**
 * call包装函数
 * @param {Function} fn - 要执行的函数
 * @returns {*} 函数执行结果
 * wjs created by 2017-06-30
 */
function wjs_common_call(fn) {
  var args = Array.prototype.slice.call(arguments, 1)
  return fn.apply(this, args)
}

/**
 * 绑定函数上下文和参数
 * @param {Function} fn - 要绑定的函数
 * @param {*} context - 上下文对象
 * @returns {Function} 绑定后的函数
 * wjs created by 2017-07-15
 */
function wjs_common_bind(fn, context) {
  var args = Array.prototype.slice.call(arguments, 2)
  return function() {
    return fn.apply(context, args.concat(Array.prototype.slice.call(arguments)))
  }
}

/**
 * 防抖函数（前缘触发）
 * @param {Function} fn - 要防抖的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 防抖后的函数
 * wjs created by 2017-08-20
 */
function wjs_common_debounceLeading(fn, delay) {
  var timer = null
  return function() {
    if (!timer) {
      fn.apply(this, arguments)
    }
    clearTimeout(timer)
    timer = setTimeout(function() {
      timer = null
    }, delay)
  }
}

/**
 * 防抖函数（后缘触发）
 * @param {Function} fn - 要防抖的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 防抖后的函数
 * wjs created by 2017-09-25
 */
function wjs_common_debounceTrailing(fn, delay) {
  var timer = null
  return function() {
    var args = arguments
    var context = this
    clearTimeout(timer)
    timer = setTimeout(function() {
      fn.apply(context, args)
    }, delay)
  }
}

/**
 * 节流函数（前缘触发）
 * @param {Function} fn - 要节流的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} 节流后的函数
 * wjs created by 2017-10-30
 */
function wjs_common_throttleLeading(fn, limit) {
  var inThrottle = false
  return function() {
    if (!inThrottle) {
      fn.apply(this, arguments)
      inThrottle = true
      setTimeout(function() {
        inThrottle = false
      }, limit)
    }
  }
}

/**
 * 节流函数（后缘触发）
 * @param {Function} fn - 要节流的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} 节流后的函数
 * wjs created by 2017-11-15
 */
function wjs_common_throttleTrailing(fn, limit) {
  var lastTime = 0
  return function() {
    var now = Date.now()
    if (now - lastTime >= limit) {
      lastTime = now
      fn.apply(this, arguments)
    }
  }
}

/**
 * 节流函数（前后都触发）
 * @param {Function} fn - 要节流的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} 节流后的函数
 * wjs created by 2017-12-20
 */
function wjs_common_throttleBoth(fn, limit) {
  var inThrottle = false
  var lastFn
  var lastTime
  return function() {
    var args = arguments
    var context = this
    var now = Date.now()
    if (now - lastTime >= limit) {
      if (lastFn) {
        lastFn.apply(context, args)
        lastFn = null
      }
      fn.apply(context, args)
      lastTime = now
      inThrottle = false
    } else {
      lastFn = fn
      if (!inThrottle) {
        inThrottle = true
        setTimeout(function() {
          if (lastFn) {
            lastFn.apply(context, args)
            lastFn = null
          }
          lastTime = Date.now()
          inThrottle = false
        }, limit - (now - lastTime))
      }
    }
  }
}

/**
 * 统计函数调用次数
 * @param {Function} fn - 要统计的函数
 * @returns {Function} 带调用计数的函数
 * wjs created by 2018-01-25
 */
function wjs_common_countCalls(fn) {
  var count = 0
  return function() {
    count++
    return fn.apply(this, arguments)
  }
}

/**
 * 限制函数调用次数
 * @param {Function} fn - 要限制的函数
 * @param {number} limit - 最大调用次数
 * @returns {Function} 带调用限制的函数
 * wjs created by 2018-02-10
 */
function wjs_common_countCallsWithLimit(fn, limit) {
  var count = 0
  return function() {
    if (count >= limit) {
      throw new Error('Function called too many times')
    }
    count++
    return fn.apply(this, arguments)
  }
}

/**
 * 函数执行时间限制
 * @param {Function} fn - 要限制的函数
 * @param {number} ms - 超时时间（毫秒）
 * @returns {Function} 带时间限制的函数
 * wjs created by 2018-03-15
 */
function wjs_common_timeLimit(fn, ms) {
  return function() {
    var args = arguments
    var context = this
    return new Promise(function(resolve, reject) {
      var timer = setTimeout(function() {
        reject(new Error('Function execution timed out'))
      }, ms)
      Promise.resolve(fn.apply(context, args)).then(function(result) {
        clearTimeout(timer)
        resolve(result)
      }).catch(function(err) {
        clearTimeout(timer)
        reject(err)
      })
    })
  }
}

/**
 * 函数参数验证
 * @param {Array} validators - 验证函数数组
 * @returns {Function} 参数验证高阶函数
 * wjs created by 2018-04-20
 */
function wjs_common_validateArgs(validators) {
  return function(fn) {
    return function() {
      var args = Array.prototype.slice.call(arguments)
      for (var i = 0; i < validators.length; i++) {
        if (!validators[i](args[i])) {
          throw new Error('Invalid argument at position ' + i)
        }
      }
      return fn.apply(this, args)
    }
  }
}

/**
 * 函数调用日志
 * @param {Function} fn - 要记录日志的函数
 * @param {string} label - 日志标签
 * @returns {Function} 带日志的函数
 * wjs created by 2018-05-25
 */
function wjs_common_logCalls(fn, label) {
  return function() {
    console.log((label || 'Call') + ':', arguments)
    var result = fn.apply(this, arguments)
    console.log((label || 'Call') + ' result:', result)
    return result
  }
}

/**
 * 异步函数调用日志
 * @param {Function} fn - 要记录日志的异步函数
 * @param {string} label - 日志标签
 * @returns {Function} 带日志的异步函数
 * wjs created by 2018-06-30
 */
function wjs_common_logCallsAsync(fn, label) {
  return function() {
    console.log((label || 'Call') + ':', arguments)
    return fn.apply(this, arguments).then(function(result) {
      console.log((label || 'Call') + ' result:', result)
      return result
    }).catch(function(err) {
      console.log((label || 'Call') + ' error:', err)
      throw err
    })
  }
}

/**
 * 函数结果缓存（自定义key）
 * @param {Function} fn - 要缓存的函数
 * @param {Function} getKey - 生成缓存key的函数
 * @returns {Function} 带缓存的函数
 * wjs created by 2018-07-15
 */
function wjs_common_cacheFn(fn, getKey) {
  var cache = {}
  getKey = getKey || function(args) { return JSON.stringify(args) }
  return function() {
    var args = Array.prototype.slice.call(arguments)
    var key = getKey(args)
    if (cache[key] !== undefined) {
      return cache[key]
    }
    cache[key] = fn.apply(this, args)
    return cache[key]
  }
}

/**
 * 异步函数结果缓存（自定义key）
 * @param {Function} fn - 要缓存的异步函数
 * @param {Function} getKey - 生成缓存key的函数
 * @returns {Function} 带缓存的异步函数
 * wjs created by 2018-08-20
 */
function wjs_common_cacheFnAsync(fn, getKey) {
  var cache = {}
  getKey = getKey || function(args) { return JSON.stringify(args) }
  return function() {
    var args = Array.prototype.slice.call(arguments)
    var key = getKey(args)
    if (cache[key] !== undefined) {
      return cache[key]
    }
    cache[key] = fn.apply(this, args)
    return cache[key]
  }
}

/**
 * 绑定函数上下文
 * @param {Function} fn - 要绑定的函数
 * @param {*} context - 上下文对象
 * @returns {Function} 绑定上下文后的函数
 * wjs created by 2018-09-25
 */
function wjs_common_withContext(fn, context) {
  return function() {
    return fn.apply(context, arguments)
  }
}

/**
 * 函数默认参数
 * @param {Function} fn - 要设置默认参数的函数
 * @param {Array} defaults - 默认参数值数组
 * @returns {Function} 带默认参数的函数
 * wjs created by 2018-10-30
 */
function wjs_common_withDefaultArgs(fn, defaults) {
  return function() {
    var args = Array.prototype.slice.call(arguments)
    for (var i = 0; i < defaults.length; i++) {
      if (args[i] === undefined) {
        args[i] = defaults[i]
      }
    }
    return fn.apply(this, args)
  }
}

/**
 * 函数选项合并
 * @param {Function} fn - 要包装的函数
 * @param {Object} options - 默认选项
 * @returns {Function} 带选项合并的函数
 * wjs created by 2018-11-15
 */
function wjs_common_withOptions(fn, options) {
  return function(opts) {
    return fn.call(this, Object.assign({}, options, opts))
  }
}

/**
 * 函数序列（依次执行，前一个结果传给后一个）
 * @returns {Function} 序列函数
 * wjs created by 2018-12-20
 */
function wjs_common_sequence() {
  var fns = Array.prototype.slice.call(arguments)
  return function() {
    var result = fns[0].apply(this, arguments)
    for (var i = 1; i < fns.length; i++) {
      result = fns[i].call(this, result)
    }
    return result
  }
}

/**
 * 函数并行执行（同步）
 * @returns {Function} 并行执行函数
 * wjs created by 2019-01-25
 */
function wjs_common_parallel() {
  var fns = Array.prototype.slice.call(arguments)
  return function() {
    var args = arguments
    return fns.map(function(fn) {
      return fn.apply(this, args)
    }, this)
  }
}

/**
 * 函数并行执行（异步）
 * @returns {Function} 并行执行函数
 * wjs created by 2019-02-10
 */
function wjs_common_parallelAsync() {
  var fns = Array.prototype.slice.call(arguments)
  return function() {
    var args = arguments
    return Promise.all(fns.map(function(fn) {
      return fn.apply(this, args)
    }, this))
  }
}

/**
 * 函数重复执行
 * @param {Function} fn - 要重复的函数
 * @param {number} times - 重复次数
 * @returns {Function} 重复执行函数
 * wjs created by 2019-03-15
 */
function wjs_common_repeat(fn, times) {
  return function() {
    var results = []
    for (var i = 0; i < times; i++) {
      results.push(fn.apply(this, arguments))
    }
    return results
  }
}

/**
 * 异步函数重复执行
 * @param {Function} fn - 要重复的异步函数
 * @param {number} times - 重复次数
 * @returns {Function} 重复执行函数
 * wjs created by 2019-04-20
 */
function wjs_common_repeatAsync(fn, times) {
  return function() {
    var args = arguments
    var context = this
    return Array.from({ length: times }).reduce(function(prev, _, i) {
      return prev.then(function(results) {
        return fn.apply(context, args).then(function(result) {
          results.push(result)
          return results
        })
      })
    }, Promise.resolve([]))
  }
}

/**
 * 可重试函数（指数退避 + 可重试判断）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} maxRetries - 最大重试次数
 * @param {Function} isRetryable - 判断是否可重试的函数
 * @returns {Function} 可重试函数
 * wjs created by 2019-05-25
 */
function wjs_common_retryOnError(fn, maxRetries, isRetryable) {
  isRetryable = isRetryable || function() { return true }
  return function() {
    var args = arguments
    var context = this
    var attempt = 0
    function tryAgain() {
      attempt++
      return fn.apply(context, args).catch(function(err) {
        if (attempt < maxRetries && isRetryable(err)) {
          return wjs_common_delay(Math.pow(2, attempt) * 1000).then(tryAgain)
        }
        throw err
      })
    }
    return tryAgain()
  }
}

/**
 * 可取消函数
 * @param {Function} fn - 要包装的函数
 * @returns {Function} 带cancel方法的函数
 * wjs created by 2019-06-30
 */
function wjs_common_cancelable(fn) {
  var canceled = false
  var cancel = function() {
    canceled = true
  }
  var wrapped = function() {
    if (canceled) {
      throw new Error('Function canceled')
    }
    return fn.apply(this, arguments)
  }
  wrapped.cancel = cancel
  return wrapped
}

/**
 * 可取消Promise
 * @param {Function} fn - 返回Promise的函数
 * @returns {Function} 带cancel方法的函数
 * wjs created by 2019-07-15
 */
function wjs_common_cancelablePromise(fn) {
  var canceled = false
  var cancel = function() {
    canceled = true
  }
  var wrapped = function() {
    if (canceled) {
      return Promise.reject(new Error('Promise canceled'))
    }
    var args = arguments
    var context = this
    return new Promise(function(resolve, reject) {
      fn.apply(context, args).then(function(result) {
        if (!canceled) {
          resolve(result)
        } else {
          reject(new Error('Promise canceled'))
        }
      }).catch(function(err) {
        if (!canceled) {
          reject(err)
        }
      })
    })
  }
  wrapped.cancel = cancel
  return wrapped
}

/**
 * Promise超时（自定义消息）
 * @param {Promise} promise - 要控制的Promise
 * @param {number} ms - 超时时间（毫秒）
 * @param {string} message - 超时错误消息
 * @returns {Promise} 带超时的Promise
 * wjs created by 2019-08-20
 */
function wjs_common_timeoutPromise(promise, ms, message) {
  var timeout = new Promise(function(_, reject) {
    setTimeout(function() {
      reject(new Error(message || 'Timeout after ' + ms + 'ms'))
    }, ms)
  })
  return Promise.race([promise, timeout])
}

/**
 * 函数延迟执行
 * @param {Function} fn - 要延迟的函数
 * @param {number} ms - 延迟时间（毫秒）
 * @returns {Function} 延迟执行函数
 * wjs created by 2019-09-25
 */
function wjs_common_delayPromise(fn, ms) {
  return function() {
    var args = arguments
    var context = this
    return wjs_common_delay(ms).then(function() {
      return fn.apply(context, args)
    })
  }
}

/**
 * 函数速率限制（同步）
 * @param {Function} fn - 要限制的函数
 * @param {number} maxCalls - 最大调用次数
 * @param {number} timeWindow - 时间窗口（毫秒）
 * @returns {Function} 带速率限制的函数
 * wjs created by 2019-10-30
 */
function wjs_common_rateLimit(fn, maxCalls, timeWindow) {
  var calls = []
  return function() {
    var now = Date.now()
    calls = calls.filter(function(t) { return now - t < timeWindow })
    if (calls.length >= maxCalls) {
      throw new Error('Rate limit exceeded')
    }
    calls.push(now)
    return fn.apply(this, arguments)
  }
}

/**
 * 函数速率限制（异步）
 * @param {Function} fn - 要限制的异步函数
 * @param {number} maxCalls - 最大调用次数
 * @param {number} timeWindow - 时间窗口（毫秒）
 * @returns {Function} 带速率限制的异步函数
 * wjs created by 2019-11-15
 */
function wjs_common_rateLimitAsync(fn, maxCalls, timeWindow) {
  var calls = []
  return function() {
    var now = Date.now()
    calls = calls.filter(function(t) { return now - t < timeWindow })
    if (calls.length >= maxCalls) {
      var waitTime = timeWindow - (now - calls[0])
      return wjs_common_delay(waitTime).then(function() {
        return fn.apply(this, arguments)
      }.bind(this))
    }
    calls.push(now)
    return fn.apply(this, arguments)
  }
}

/**
 * 互斥锁（Mutex）
 * @returns {Object} 互斥锁对象
 * wjs created by 2019-12-20
 */
function wjs_common_mutex() {
  var locked = false
  var queue = []
  return {
    acquire: function() {
      return new Promise(function(resolve) {
        if (!locked) {
          locked = true
          resolve()
        } else {
          queue.push(resolve)
        }
      })
    },
    release: function() {
      if (queue.length > 0) {
        var next = queue.shift()
        next()
      } else {
        locked = false
      }
    }
  }
}

/**
 * 信号量（Semaphore）
 * @param {number} count - 许可数量
 * @returns {Object} 信号量对象
 * wjs created by 2020-01-25
 */
function wjs_common_semaphore(count) {
  var permits = count
  var queue = []
  return {
    acquire: function() {
      return new Promise(function(resolve) {
        if (permits > 0) {
          permits--
          resolve()
        } else {
          queue.push(resolve)
        }
      })
    },
    release: function() {
      permits++
      if (queue.length > 0) {
        var next = queue.shift()
        permits--
        next()
      }
    }
  }
}

/**
 * 门闩（CountDownLatch）
 * @param {number} count - 计数
 * @returns {Object} 门闩对象
 * wjs created by 2020-02-10
 */
function wjs_common_latch(count) {
  var remaining = count
  var resolvers = []
  return {
    wait: function() {
      return new Promise(function(resolve) {
        if (remaining === 0) {
          resolve()
        } else {
          resolvers.push(resolve)
        }
      })
    },
    countDown: function() {
      remaining--
      if (remaining === 0) {
        resolvers.forEach(function(r) { r() })
      }
    }
  }
}

/**
 * 屏障（CyclicBarrier）
 * @param {number} count - 参与方数量
 * @returns {Object} 屏障对象
 * wjs created by 2020-03-15
 */
function wjs_common_barrier(count) {
  var arrived = 0
  var resolvers = []
  return {
    arrive: function() {
      return new Promise(function(resolve) {
        resolvers.push(resolve)
        arrived++
        if (arrived === count) {
          resolvers.forEach(function(r) { r() })
        }
      })
    }
  }
}

/**
 * 异步队列
 * @param {Function} processor - 处理函数
 * @param {number} concurrency - 并发数
 * @returns {Object} 异步队列对象
 * wjs created by 2020-04-20
 */
function wjs_common_asyncQueue(processor, concurrency) {
  var queue = []
  var active = 0
  function process() {
    while (active < concurrency && queue.length > 0) {
      active++
      var task = queue.shift()
      processor(task).then(function() {
        active--
        process()
      }).catch(function() {
        active--
        process()
      })
    }
  }
  return {
    push: function(task) {
      queue.push(task)
      process()
    },
    size: function() {
      return queue.length
    },
    active: function() {
      return active
    }
  }
}

/**
 * 优先级队列
 * @param {Function} processor - 处理函数
 * @param {number} concurrency - 并发数
 * @returns {Object} 优先级队列对象
 * wjs created by 2020-05-25
 */
function wjs_common_priorityQueue(processor, concurrency) {
  var queue = []
  var active = 0
  function process() {
    while (active < concurrency && queue.length > 0) {
      active++
      queue.sort(function(a, b) { return b.priority - a.priority })
      var task = queue.shift()
      processor(task.data).then(function() {
        active--
        process()
      }).catch(function() {
        active--
        process()
      })
    }
  }
  return {
    push: function(data, priority) {
      queue.push({ data: data, priority: priority || 0 })
      process()
    },
    size: function() {
      return queue.length
    },
    active: function() {
      return active
    }
  }
}

/**
 * 事件发射器
 * @returns {Object} 事件发射器对象
 * wjs created by 2020-06-30
 */
function wjs_common_eventEmitter() {
  var events = {}
  return {
    on: function(event, listener) {
      if (!events[event]) {
        events[event] = []
      }
      events[event].push(listener)
      return this
    },
    off: function(event, listener) {
      if (events[event]) {
        events[event] = events[event].filter(function(l) { return l !== listener })
      }
      return this
    },
    emit: function(event) {
      var args = Array.prototype.slice.call(arguments, 1)
      if (events[event]) {
        events[event].forEach(function(listener) {
          listener.apply(this, args)
        }, this)
      }
      return this
    },
    once: function(event, listener) {
      var once = function() {
        listener.apply(this, arguments)
        this.off(event, once)
      }.bind(this)
      this.on(event, once)
      return this
    },
    listeners: function(event) {
      return events[event] || []
    },
    removeAllListeners: function(event) {
      if (event) {
        events[event] = []
      } else {
        events = {}
      }
      return this
    }
  }
}

/**
 * 状态机
 * @param {string} initialState - 初始状态
 * @param {Object} transitions - 状态转换定义
 * @returns {Object} 状态机对象
 * wjs created by 2020-07-15
 */
function wjs_common_stateMachine(initialState, transitions) {
  var currentState = initialState
  var emitter = wjs_common_eventEmitter()
  return {
    getState: function() {
      return currentState
    },
    transition: function(event) {
      var transition = transitions[currentState]?.[event]
      if (!transition) {
        throw new Error('Invalid transition: ' + currentState + ' -> ' + event)
      }
      var nextState = transition
      emitter.emit('transition', { from: currentState, to: nextState, event: event })
      currentState = nextState
      emitter.emit('statechange', currentState)
      return this
    },
    on: function(event, listener) {
      emitter.on(event, listener)
      return this
    },
    canTransition: function(event) {
      return !!transitions[currentState]?.[event]
    }
  }
}

/**
 * 可观察对象（Observable）
 * @param {*} initialValue - 初始值
 * @returns {Object} 可观察对象
 * wjs created by 2020-08-20
 */
function wjs_common_observable(initialValue) {
  var value = initialValue
  var subscribers = []
  return {
    get: function() {
      return value
    },
    set: function(newValue) {
      if (newValue !== value) {
        var oldValue = value
        value = newValue
        subscribers.forEach(function(sub) {
          sub(newValue, oldValue)
        })
      }
      return this
    },
    subscribe: function(fn) {
      subscribers.push(fn)
      fn(value)
      return function() {
        subscribers = subscribers.filter(function(s) { return s !== fn })
      }
    },
    pipe: function(operator) {
      return operator(this)
    }
  }
}

/**
 * 计算属性（Computed）
 * @param {Array} observables - 依赖的可观察对象数组
 * @param {Function} computeFn - 计算函数
 * @returns {Object} 计算属性对象
 * wjs created by 2020-09-25
 */
function wjs_common_computed(observables, computeFn) {
  var computedValue = null
  var subscribers = []
  var unsubscribeFns = []
  function recompute() {
    var values = observables.map(function(o) { return o.get() })
    computedValue = computeFn.apply(this, values)
    subscribers.forEach(function(sub) {
      sub(computedValue)
    })
  }
  observables.forEach(function(o) {
    unsubscribeFns.push(o.subscribe(recompute))
  })
  recompute()
  return {
    get: function() {
      return computedValue
    },
    subscribe: function(fn) {
      subscribers.push(fn)
      fn(computedValue)
      return function() {
        subscribers = subscribers.filter(function(s) { return s !== fn })
      }
    },
    destroy: function() {
      unsubscribeFns.forEach(function(fn) { fn() })
    }
  }
}

/**
 * 批量更新
 * @param {Function} fn - 要批量更新的函数
 * @returns {Function} 批量更新函数
 * wjs created by 2020-10-30
 */
function wjs_common_batchUpdates(fn) {
  var queue = []
  var flushing = false
  function flush() {
    flushing = true
    var currentQueue = queue.slice()
    queue = []
    currentQueue.forEach(function(task) {
      task()
    })
    flushing = false
  }
  return function() {
    var args = arguments
    var context = this
    queue.push(function() {
      fn.apply(context, args)
    })
    if (!flushing) {
      setTimeout(flush, 0)
    }
  }
}

/**
 * 事务包装函数
 * @param {Function} fn - 要包装的函数
 * @returns {Function} 事务函数
 * wjs created by 2020-11-15
 */
function wjs_common_transaction(fn) {
  var started = false
  var completed = false
  return function() {
    if (started && !completed) {
      throw new Error('Transaction already in progress')
    }
    started = true
    try {
      var result = fn.apply(this, arguments)
      completed = true
      return result
    } catch (err) {
      completed = true
      throw err
    }
  }
}

/**
 * 原子函数（同步）
 * @param {Function} fn - 要包装的函数
 * @returns {Function} 原子函数
 * wjs created by 2020-12-20
 */
function wjs_common_atomic(fn) {
  var locked = false
  return function() {
    if (locked) {
      throw new Error('Function is already executing')
    }
    locked = true
    try {
      return fn.apply(this, arguments)
    } finally {
      locked = false
    }
  }
}

/**
 * 原子函数（异步）
 * @param {Function} fn - 要包装的异步函数
 * @returns {Function} 原子函数
 * wjs created by 2021-01-25
 */
function wjs_common_atomicAsync(fn) {
  var locked = false
  return function() {
    if (locked) {
      return Promise.reject(new Error('Function is already executing'))
    }
    locked = true
    var args = arguments
    var context = this
    return Promise.resolve(fn.apply(context, args)).finally(function() {
      locked = false
    })
  }
}

/**
 * 惰性求值函数
 * @param {Function} fn - 要延迟求值的函数
 * @returns {Function} 惰性函数
 * wjs created by 2021-02-10
 */
function wjs_common_lazy(fn) {
  var evaluated = false
  var result = null
  return function() {
    if (!evaluated) {
      result = fn.apply(this, arguments)
      evaluated = true
    }
    return result
  }
}

/**
 * 惰性求值异步函数
 * @param {Function} fn - 要延迟求值的异步函数
 * @returns {Function} 惰性函数
 * wjs created by 2021-03-15
 */
function wjs_common_lazyAsync(fn) {
  var evaluated = false
  var promise = null
  return function() {
    if (!evaluated) {
      promise = fn.apply(this, arguments)
      evaluated = true
    }
    return promise
  }
}

/**
 * 异步函数记忆化缓存（带TTL）
 * @param {Function} fn - 要缓存的异步函数
 * @param {number} ttl - 缓存有效期（毫秒），默认60000ms
 * @returns {Function} 带缓存的异步函数
 * wjs created by 2021-04-20
 */
function wjs_common_memoizeAsync(fn, ttl) {
  var cache = {}
  return function() {
    var key = JSON.stringify(arguments)
    var now = Date.now()
    if (cache[key] && now - cache[key].timestamp < (ttl || 60000)) {
      return cache[key].promise
    }
    var promise = fn.apply(this, arguments)
    cache[key] = { promise: promise, timestamp: now }
    return promise
  }
}

/**
 * 异步防抖函数
 * @param {Function} fn - 要防抖的异步函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 防抖后的异步函数
 * wjs created by 2021-05-25
 */
function wjs_common_debounceAsync(fn, delay) {
  var timer = null
  return function() {
    var args = arguments
    var context = this
    if (timer) {
      clearTimeout(timer)
    }
    return new Promise(function(resolve) {
      timer = setTimeout(function() {
        resolve(fn.apply(context, args))
      }, delay)
    })
  }
}

/**
 * 异步节流函数
 * @param {Function} fn - 要节流的异步函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} 节流后的异步函数
 * wjs created by 2021-06-30
 */
function wjs_common_throttleAsync(fn, limit) {
  var lastTime = 0
  return function() {
    var now = Date.now()
    if (now - lastTime >= limit) {
      lastTime = now
      return fn.apply(this, arguments)
    }
    return Promise.resolve()
  }
}

/**
 * 资源池
 * @param {Function} fn - 资源函数
 * @param {number} size - 池大小
 * @returns {Function} 池化函数
 * wjs created by 2021-07-15
 */
function wjs_common_pool(fn, size) {
  var pool = []
  var queue = []
  for (var i = 0; i < size; i++) {
    pool.push({ available: true })
  }
  return function() {
    var args = arguments
    var context = this
    return new Promise(function(resolve) {
      var worker = pool.find(function(w) { return w.available })
      if (worker) {
        worker.available = false
        Promise.resolve(fn.apply(context, args)).then(function(result) {
          worker.available = true
          if (queue.length > 0) {
            var next = queue.shift()
            next()
          }
          resolve(result)
        }).catch(function(err) {
          worker.available = true
          if (queue.length > 0) {
            var next = queue.shift()
            next()
          }
          resolve(err)
        })
      } else {
        queue.push(function() {
          resolve(fn.apply(context, args))
        })
      }
    })
  }
}

/**
 * Worker池
 * @param {Function} workerFn - Worker处理函数
 * @param {number} size - 池大小
 * @returns {Object} Worker池对象
 * wjs created by 2021-08-20
 */
function wjs_common_workerPool(workerFn, size) {
  var workers = []
  var queue = []
  var currentTask = 0
  for (var i = 0; i < size; i++) {
    workers.push({ id: i, available: true })
  }
  return {
    run: function(task) {
      return new Promise(function(resolve) {
        var worker = workers.find(function(w) { return w.available })
        if (worker) {
          worker.available = false
          Promise.resolve(workerFn(task, worker.id)).then(function(result) {
            worker.available = true
            if (queue.length > 0) {
              var next = queue.shift()
              next()
            }
            resolve(result)
          }).catch(function(err) {
            worker.available = true
            if (queue.length > 0) {
              var next = queue.shift()
              next()
            }
            resolve(err)
          })
        } else {
          queue.push(function() {
            resolve(workerFn(task, workers.find(function(w) { return w.available }).id))
          })
        }
      })
    },
    size: function() {
      return workers.length
    },
    available: function() {
      return workers.filter(function(w) { return w.available }).length
    }
  }
}

/**
 * 指数退避重试（完整版）
 * @param {Function} fn - 返回Promise的函数
 * @param {Object} options - 配置选项
 * @returns {Promise} 最终结果Promise
 * wjs created by 2021-09-25
 */
function wjs_common_retryWithExponentialBackoff(fn, options) {
  var opts = options || {}
  var maxRetries = opts.maxRetries || 5
  var initialDelay = opts.initialDelay || 1000
  var maxDelay = opts.maxDelay || 30000
  var factor = opts.factor || 2
  var jitter = opts.jitter || 0.1
  var attempt = 0
  function tryAgain() {
    attempt++
    return fn().catch(function(err) {
      if (attempt >= maxRetries) {
        throw err
      }
      var delay = Math.min(initialDelay * Math.pow(factor, attempt), maxDelay)
      var jitterAmount = delay * jitter * (Math.random() * 2 - 1)
      return wjs_common_delay(delay + jitterAmount).then(tryAgain)
    })
  }
  return tryAgain()
}

/**
 * 熔断器（Circuit Breaker）
 * @param {Function} fn - 要包装的函数
 * @param {Object} options - 配置选项
 * @returns {Function} 带熔断的函数
 * wjs created by 2021-10-30
 */
function wjs_common_circuitBreaker(fn, options) {
  var opts = options || {}
  var failureThreshold = opts.failureThreshold || 5
  var recoveryTimeout = opts.recoveryTimeout || 30000
  var failures = 0
  var state = 'closed'
  var lastFailureTime = 0
  return function() {
    var args = arguments
    var context = this
    if (state === 'open') {
      if (Date.now() - lastFailureTime >= recoveryTimeout) {
        state = 'half-open'
      } else {
        throw new Error('Circuit breaker is open')
      }
    }
    return fn.apply(context, args).then(function(result) {
      failures = 0
      state = 'closed'
      return result
    }).catch(function(err) {
      failures++
      lastFailureTime = Date.now()
      if (failures >= failureThreshold) {
        state = 'open'
      }
      throw err
    })
  }
}

/**
 * 舱壁模式（Bulkhead）
 * @param {Function} fn - 要包装的函数
 * @param {Object} options - 配置选项
 * @returns {Function} 带舱壁隔离的函数
 * wjs created by 2021-11-15
 */
function wjs_common_bulkhead(fn, options) {
  var opts = options || {}
  var maxConcurrency = opts.maxConcurrency || 10
  var active = 0
  var queue = []
  return function() {
    var args = arguments
    var context = this
    return new Promise(function(resolve, reject) {
      if (active < maxConcurrency) {
        active++
        Promise.resolve(fn.apply(context, args)).then(function(result) {
          active--
          if (queue.length > 0) {
            var next = queue.shift()
            next()
          }
          resolve(result)
        }).catch(function(err) {
          active--
          if (queue.length > 0) {
            var next = queue.shift()
            next()
          }
          reject(err)
        })
      } else {
        queue.push(function() {
          resolve(fn.apply(context, args))
        })
      }
    })
  }
}

/**
 * 函数降级（Fallback）
 * @param {Function} fn - 主函数
 * @param {Function} fallbackFn - 降级函数
 * @returns {Function} 带降级的函数
 * wjs created by 2021-12-20
 */
function wjs_common_fallback(fn, fallbackFn) {
  return function() {
    var args = arguments
    var context = this
    return fn.apply(context, args).catch(function() {
      return fallbackFn.apply(context, args)
    })
  }
}

/**
 * 超时降级
 * @param {Function} fn - 主函数
 * @param {number} ms - 超时时间（毫秒）
 * @param {Function} fallbackFn - 降级函数
 * @returns {Function} 带超时降级的函数
 * wjs created by 2022-01-25
 */
function wjs_common_timeoutWithFallback(fn, ms, fallbackFn) {
  return function() {
    var args = arguments
    var context = this
    var timeout = new Promise(function(resolve) {
      setTimeout(function() {
        resolve(fallbackFn.apply(context, args))
      }, ms)
    })
    var promise = fn.apply(context, args)
    return Promise.race([promise, timeout])
  }
}

/**
 * 重试降级
 * @param {Function} fn - 主函数
 * @param {number} maxRetries - 最大重试次数
 * @param {Function} fallbackFn - 降级函数
 * @returns {Function} 带重试降级的函数
 * wjs created by 2022-02-10
 */
function wjs_common_retryWithFallback(fn, maxRetries, fallbackFn) {
  return function() {
    var args = arguments
    var context = this
    var attempt = 0
    function tryAgain() {
      attempt++
      return fn.apply(context, args).catch(function(err) {
        if (attempt >= maxRetries) {
          return fallbackFn.apply(context, args)
        }
        return wjs_common_delay(1000 * attempt).then(tryAgain)
      })
    }
    return tryAgain()
  }
}

/**
 * 并行执行带降级
 * @param {Array} tasks - 任务函数数组
 * @param {Function} fallbackFn - 降级函数
 * @returns {Function} 并行执行函数
 * wjs created by 2022-03-15
 */
function wjs_common_parallelWithFallback(tasks, fallbackFn) {
  return function() {
    var args = arguments
    var context = this
    return Promise.all(tasks.map(function(task) {
      return task.apply(context, args).catch(function() {
        return fallbackFn.apply(context, args)
      })
    }))
  }
}

/**
 * Promise.allSettled 实现
 * @param {Array} tasks - 返回Promise的函数数组
 * @returns {Promise} allSettled结果Promise
 * wjs created by 2022-04-20
 */
function wjs_common_promiseAllSettled(tasks) {
  return Promise.all(tasks.map(function(task) {
    return task().then(function(result) {
      return { status: 'fulfilled', value: result }
    }).catch(function(reason) {
      return { status: 'rejected', reason: reason }
    })
  }))
}

/**
 * Promise.any 实现
 * @param {Array} tasks - 返回Promise的函数数组
 * @returns {Promise} 第一个成功的结果Promise
 * wjs created by 2022-05-25
 */
function wjs_common_promiseAny(tasks) {
  return new Promise(function(resolve, reject) {
    var errors = []
    var completed = 0
    tasks.forEach(function(task) {
      task().then(resolve).catch(function(err) {
        errors.push(err)
        completed++
        if (completed === tasks.length) {
          reject(new AggregateError(errors, 'All promises rejected'))
        }
      })
    })
  })
}

/**
 * Promise并发限制
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {number} limit - 并发限制数
 * @returns {Promise} 结果数组Promise
 * wjs created by 2022-06-30
 */
function wjs_common_promiseAllLimit(tasks, limit) {
  var results = []
  var index = 0
  var inProgress = 0
  return new Promise(function(resolve) {
    function run() {
      while (index < tasks.length && inProgress < limit) {
        var taskIndex = index++
        inProgress++
        tasks[taskIndex]().then(function(result) {
          results[taskIndex] = result
          inProgress--
          run()
        }).catch(function(err) {
          results[taskIndex] = err
          inProgress--
          run()
        })
      }
      if (index >= tasks.length && inProgress === 0) {
        resolve(results)
      }
    }
    run()
  })
}

/**
 * Promise.race 带超时
 * @param {Array} tasks - Promise数组
 * @param {number} ms - 超时时间（毫秒）
 * @returns {Promise} race结果Promise
 * wjs created by 2022-07-15
 */
function wjs_common_promiseRaceWithTimeout(tasks, ms) {
  var timeout = wjs_common_delay(ms).then(function() {
    throw new Error('Timeout')
  })
  return Promise.race(tasks.concat([timeout]))
}

/**
 * Promise重试
 * @param {Function} fn - 返回Promise的函数
 * @param {Object} options - 配置选项
 * @returns {Promise} 最终结果Promise
 * wjs created by 2022-08-20
 */
function wjs_common_promiseRetry(fn, options) {
  var opts = options || {}
  var maxRetries = opts.maxRetries || 3
  var delay = opts.delay || 1000
  var attempt = 0
  return new Promise(function(resolve, reject) {
    function tryAgain() {
      attempt++
      fn().then(resolve).catch(function(err) {
        if (attempt >= maxRetries) {
          reject(err)
        } else {
          setTimeout(tryAgain, delay * attempt)
        }
      })
    }
    tryAgain()
  })
}

/**
 * Promise缓存
 * @param {Function} fn - 返回Promise的函数
 * @param {number} ttl - 缓存有效期（毫秒），默认60000ms
 * @returns {Function} 带缓存的函数
 * wjs created by 2022-09-25
 */
function wjs_common_promiseCache(fn, ttl) {
  var cache = {}
  return function() {
    var key = JSON.stringify(arguments)
    var now = Date.now()
    if (cache[key] && now - cache[key].timestamp < (ttl || 60000)) {
      return cache[key].promise
    }
    var promise = fn.apply(this, arguments)
    cache[key] = { promise: promise, timestamp: now }
    return promise
  }
}

/**
 * Promise防抖
 * @param {Function} fn - 返回Promise的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 防抖后的函数
 * wjs created by 2022-10-30
 */
function wjs_common_promiseDebounce(fn, delay) {
  var timer = null
  var lastPromise = null
  return function() {
    var args = arguments
    var context = this
    if (timer) {
      clearTimeout(timer)
    }
    lastPromise = new Promise(function(resolve) {
      timer = setTimeout(function() {
        resolve(fn.apply(context, args))
      }, delay)
    })
    return lastPromise
  }
}

/**
 * Promise节流
 * @param {Function} fn - 返回Promise的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} 节流后的函数
 * wjs created by 2022-11-15
 */
function wjs_common_promiseThrottle(fn, limit) {
  var lastTime = 0
  var lastPromise = null
  return function() {
    var now = Date.now()
    if (now - lastTime >= limit) {
      lastTime = now
      lastPromise = fn.apply(this, arguments)
    }
    return lastPromise || Promise.resolve()
  }
}

/**
 * Promise队列
 * @returns {Function} 入队函数
 * wjs created by 2022-12-20
 */
function wjs_common_promiseQueue() {
  var queue = Promise.resolve()
  return function(fn) {
    queue = queue.then(fn).catch(function() {})
    return queue
  }
}

/**
 * Promise池
 * @param {number} maxConcurrency - 最大并发数
 * @returns {Function} 提交任务函数
 * wjs created by 2023-01-25
 */
function wjs_common_promisePool(maxConcurrency) {
  var active = 0
  var queue = []
  function process() {
    while (active < maxConcurrency && queue.length > 0) {
      active++
      var task = queue.shift()
      task().then(function() {
        active--
        process()
      }).catch(function() {
        active--
        process()
      })
    }
  }
  return function(task) {
    return new Promise(function(resolve, reject) {
      queue.push(function() {
        return task().then(resolve).catch(reject)
      })
      process()
    })
  }
}

/**
 * Promise批处理
 * @param {number} batchSize - 批次大小
 * @param {Function} processBatch - 批次处理函数
 * @returns {Function} 单条提交函数
 * wjs created by 2023-02-10
 */
function wjs_common_promiseBatcher(batchSize, processBatch) {
  var items = []
  var timer = null
  return function(item) {
    return new Promise(function(resolve) {
      items.push({ item: item, resolve: resolve })
      if (items.length >= batchSize) {
        process()
      } else if (!timer) {
        timer = setTimeout(process, 100)
      }
    })
  }
  function process() {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    var batch = items.slice()
    items = []
    processBatch(batch.map(function(i) { return i.item })).then(function(results) {
      batch.forEach(function(b, i) {
        b.resolve(results[i])
      })
    }).catch(function(err) {
      batch.forEach(function(b) {
        b.resolve(err)
      })
    })
  }
}

/**
 * Promise指数退避重试
 * @param {Function} fn - 返回Promise的函数
 * @param {Object} options - 配置选项
 * @returns {Promise} 最终结果Promise
 * wjs created by 2023-03-15
 */
function wjs_common_promiseRetryWithBackoff(fn, options) {
  var opts = options || {}
  var maxRetries = opts.maxRetries || 5
  var initialDelay = opts.initialDelay || 1000
  var maxDelay = opts.maxDelay || 30000
  var factor = opts.factor || 2
  var attempt = 0
  return new Promise(function(resolve, reject) {
    function tryAgain() {
      attempt++
      fn().then(resolve).catch(function(err) {
        if (attempt >= maxRetries) {
          reject(err)
        } else {
          var delay = Math.min(initialDelay * Math.pow(factor, attempt), maxDelay)
          setTimeout(tryAgain, delay)
        }
      })
    }
    tryAgain()
  })
}

/**
 * Promise超时返回默认值
 * @param {Promise} promise - Promise对象
 * @param {number} ms - 超时时间（毫秒）
 * @param {*} value - 超时返回值
 * @returns {Promise} 带超时默认值的Promise
 * wjs created by 2023-04-20
 */
function wjs_common_promiseTimeoutWithValue(promise, ms, value) {
  var timeout = wjs_common_delay(ms).then(function() {
    return value
  })
  return Promise.race([promise, timeout])
}

/**
 * Promise.finally 实现
 * @param {Promise} promise - Promise对象
 * @param {Function} fn - finally回调函数
 * @returns {Promise} 带finally的Promise
 * wjs created by 2023-05-25
 */
function wjs_common_promiseFinally(promise, fn) {
  return promise.then(function(result) {
    return fn().then(function() {
      return result
    })
  }).catch(function(err) {
    return fn().then(function() {
      throw err
    })
  })
}

/**
 * Promise.tap（透传结果，执行副作用）
 * @param {Promise} promise - Promise对象
 * @param {Function} fn - 副作用函数
 * @returns {Promise} 带tap的Promise
 * wjs created by 2023-06-30
 */
function wjs_common_promiseTap(promise, fn) {
  return promise.then(function(result) {
    return fn(result).then(function() {
      return result
    })
  })
}

/**
 * Promise.map
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} mapper - 映射函数
 * @returns {Promise} 映射结果数组Promise
 * wjs created by 2023-07-15
 */
function wjs_common_promiseMap(tasks, mapper) {
  return Promise.all(tasks.map(function(task) {
    return task().then(mapper)
  }))
}

/**
 * Promise.filter
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} predicate - 过滤函数
 * @returns {Promise} 过滤结果数组Promise
 * wjs created by 2023-08-20
 */
function wjs_common_promiseFilter(tasks, predicate) {
  return Promise.all(tasks.map(function(task, i) {
    return task().then(function(result) {
      return { result: result, index: i }
    })
  })).then(function(results) {
    return results.filter(function(r) {
      return predicate(r.result)
    }).map(function(r) {
      return r.result
    })
  })
}

/**
 * Promise.reduce
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} reducer - 归约函数
 * @param {*} initialValue - 初始值
 * @returns {Promise} 归约结果Promise
 * wjs created by 2023-09-25
 */
function wjs_common_promiseReduce(tasks, reducer, initialValue) {
  return tasks.reduce(function(prev, task) {
    return prev.then(function(acc) {
      return task().then(function(result) {
        return reducer(acc, result)
      })
    })
  }, Promise.resolve(initialValue))
}

/**
 * Promise.flatMap
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} mapper - 映射函数
 * @returns {Promise} 扁平化结果数组Promise
 * wjs created by 2023-10-30
 */
function wjs_common_promiseFlatMap(tasks, mapper) {
  return Promise.all(tasks.map(function(task) {
    return task().then(mapper)
  })).then(function(results) {
    return Array.prototype.concat.apply([], results)
  })
}

/**
 * Promise.every
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} predicate - 判断函数
 * @returns {Promise} 是否全部满足的Promise
 * wjs created by 2023-11-15
 */
function wjs_common_promiseEvery(tasks, predicate) {
  return Promise.all(tasks.map(function(task) {
    return task().then(predicate)
  })).then(function(results) {
    return results.every(function(r) { return r })
  })
}

/**
 * Promise.some
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} predicate - 判断函数
 * @returns {Promise} 是否存在满足的Promise
 * wjs created by 2023-12-20
 */
function wjs_common_promiseSome(tasks, predicate) {
  return Promise.all(tasks.map(function(task) {
    return task().then(predicate)
  })).then(function(results) {
    return results.some(function(r) { return r })
  })
}

/**
 * Promise.find
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} predicate - 判断函数
 * @returns {Promise} 找到的结果Promise
 * wjs created by 2024-01-25
 */
function wjs_common_promiseFind(tasks, predicate) {
  return Promise.all(tasks.map(function(task, i) {
    return task().then(function(result) {
      return { result: result, index: i }
    })
  })).then(function(results) {
    for (var i = 0; i < results.length; i++) {
      if (predicate(results[i].result)) {
        return results[i].result
      }
    }
    return undefined
  })
}

/**
 * Promise.findIndex
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} predicate - 判断函数
 * @returns {Promise} 找到的索引Promise
 * wjs created by 2024-02-10
 */
function wjs_common_promiseFindIndex(tasks, predicate) {
  return Promise.all(tasks.map(function(task, i) {
    return task().then(function(result) {
      return { result: result, index: i }
    })
  })).then(function(results) {
    for (var i = 0; i < results.length; i++) {
      if (predicate(results[i].result)) {
        return results[i].index
      }
    }
    return -1
  })
}

/**
 * Promise.sort
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} comparator - 比较函数
 * @returns {Promise} 排序后的结果数组Promise
 * wjs created by 2024-03-15
 */
function wjs_common_promiseSort(tasks, comparator) {
  return Promise.all(tasks.map(function(task) {
    return task()
  })).then(function(results) {
    return results.sort(comparator)
  })
}

/**
 * Promise.reverse
 * @param {Array} tasks - 返回Promise的函数数组
 * @returns {Promise} 反转后的结果数组Promise
 * wjs created by 2024-04-20
 */
function wjs_common_promiseReverse(tasks) {
  return Promise.all(tasks.map(function(task) {
    return task()
  })).then(function(results) {
    return results.reverse()
  })
}

/**
 * Promise.chunk（分批执行）
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {number} chunkSize - 每批大小
 * @returns {Promise} 结果数组Promise
 * wjs created by 2024-05-25
 */
function wjs_common_promiseChunk(tasks, chunkSize) {
  var chunks = []
  for (var i = 0; i < tasks.length; i += chunkSize) {
    chunks.push(tasks.slice(i, i + chunkSize))
  }
  return chunks.reduce(function(prev, chunk) {
    return prev.then(function(results) {
      return Promise.all(chunk.map(function(task) {
        return task()
      })).then(function(chunkResults) {
        return results.concat(chunkResults)
      })
    })
  }, Promise.resolve([]))
}

/**
 * Promise.zip（两个数组组合）
 * @param {Array} tasks1 - 第一组返回Promise的函数数组
 * @param {Array} tasks2 - 第二组返回Promise的函数数组
 * @returns {Promise} 组合后的结果数组Promise
 * wjs created by 2024-06-30
 */
function wjs_common_promiseZip(tasks1, tasks2) {
  return Promise.all([
    Promise.all(tasks1.map(function(t) { return t() })),
    Promise.all(tasks2.map(function(t) { return t() }))
  ]).then(function(results) {
    var zipped = []
    var len = Math.max(results[0].length, results[1].length)
    for (var i = 0; i < len; i++) {
      zipped.push([results[0][i], results[1][i]])
    }
    return zipped
  })
}

/**
 * Promise.unzip（拆分数组）
 * @param {Array} zippedTasks - 组合的任务数组
 * @returns {Promise} 拆分后的二维数组Promise
 * wjs created by 2024-07-15
 */
function wjs_common_promiseUnzip(zippedTasks) {
  return Promise.all(zippedTasks.map(function(tasks) {
    return Promise.all(tasks.map(function(t) { return t() }))
  })).then(function(results) {
    var unzipped = [[], []]
    for (var i = 0; i < results.length; i++) {
      unzipped[0].push(results[i][0])
      unzipped[1].push(results[i][1])
    }
    return unzipped
  })
}

/**
 * Promise.partition（按条件分组）
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} predicate - 判断函数
 * @returns {Promise} 分组结果数组Promise
 * wjs created by 2024-08-20
 */
function wjs_common_promisePartition(tasks, predicate) {
  return Promise.all(tasks.map(function(task) {
    return task().then(function(result) {
      return { result: result, pass: predicate(result) }
    })
  })).then(function(results) {
    return [
      results.filter(function(r) { return r.pass }).map(function(r) { return r.result }),
      results.filter(function(r) { return !r.pass }).map(function(r) { return r.result })
    ]
  })
}

/**
 * Promise.groupBy（按key分组）
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} keyFn - key生成函数
 * @returns {Promise} 分组对象Promise
 * wjs created by 2024-09-25
 */
function wjs_common_promiseGroupBy(tasks, keyFn) {
  return Promise.all(tasks.map(function(task) {
    return task().then(function(result) {
      return { result: result, key: keyFn(result) }
    })
  })).then(function(results) {
    var groups = {}
    for (var i = 0; i < results.length; i++) {
      var key = results[i].key
      if (!groups[key]) {
        groups[key] = []
      }
      groups[key].push(results[i].result)
    }
    return groups
  })
}

/**
 * Promise.countBy（按key计数）
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} keyFn - key生成函数
 * @returns {Promise} 计数对象Promise
 * wjs created by 2024-10-30
 */
function wjs_common_promiseCountBy(tasks, keyFn) {
  return Promise.all(tasks.map(function(task) {
    return task().then(function(result) {
      return keyFn(result)
    })
  })).then(function(keys) {
    var counts = {}
    for (var i = 0; i < keys.length; i++) {
      counts[keys[i]] = (counts[keys[i]] || 0) + 1
    }
    return counts
  })
}

/**
 * Promise.maxBy（找最大值）
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} fn - 值提取函数
 * @returns {Promise} 最大值对应的结果Promise
 * wjs created by 2024-11-15
 */
function wjs_common_promiseMaxBy(tasks, fn) {
  return Promise.all(tasks.map(function(task) {
    return task().then(function(result) {
      return { result: result, value: fn(result) }
    })
  })).then(function(results) {
    if (results.length === 0) return undefined
    var max = results[0]
    for (var i = 1; i < results.length; i++) {
      if (results[i].value > max.value) {
        max = results[i]
      }
    }
    return max.result
  })
}

/**
 * Promise.minBy（找最小值）
 * @param {Array} tasks - 返回Promise的函数数组
 * @param {Function} fn - 值提取函数
 * @returns {Promise} 最小值对应的结果Promise
 * wjs created by 2024-12-20
 */
function wjs_common_promiseMinBy(tasks, fn) {
  return Promise.all(tasks.map(function(task) {
    return task().then(function(result) {
      return { result: result, value: fn(result) }
    })
  })).then(function(results) {
    if (results.length === 0) return undefined
    var min = results[0]
    for (var i = 1; i < results.length; i++) {
      if (results[i].value < min.value) {
        min = results[i]
      }
    }
    return min.result
  })
}
