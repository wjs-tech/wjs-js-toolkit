/**
 * Promise工具函数
 * 
 * wjs-js-toolkit 工具库
 * 包含Promise相关的工具函数和辅助方法，包括重试、并发控制、缓存、轮询等
 * 
 * @module promise
 * @author wjs
 */

/**
 * 创建一个成功的Promise
 * @param {*} value - 值
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2015-11-20
 */
function wjs_resolve(value) {
  return Promise.resolve(value)
}

/**
 * 创建一个失败的Promise
 * @param {*} reason - 原因
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2015-11-25
 */
function wjs_reject(reason) {
  return Promise.reject(reason)
}

/**
 * Promise延迟
 * @param {number} ms - 延迟时间（毫秒）
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2015-12-01
 */
function wjs_delay(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms)
  })
}

/**
 * Promise延迟（带值）
 * @param {*} value - 值
 * @param {number} ms - 延迟时间（毫秒）
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2015-12-05
 */
function wjs_delayWithValue(value, ms) {
  return new Promise(function(resolve) {
    setTimeout(function() {
      resolve(value)
    }, ms)
  })
}

/**
 * Promise超时
 * @param {Promise} promise - Promise对象
 * @param {number} ms - 超时时间（毫秒）
 * @param {string} message - 超时消息
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2015-12-10
 */
function wjs_timeoutPromise(promise, ms, message) {
  var timeout = new Promise(function(_, reject) {
    setTimeout(function() {
      reject(new Error(message || 'Timeout'))
    }, ms)
  })
  return Promise.race([promise, timeout])
}

/**
 * Promise重试
 * @param {Function} fn - 返回Promise的函数
 * @param {number} retries - 重试次数
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-01-15
 */
function wjs_retryPromise(fn, retries) {
  return fn().catch(function(err) {
    if (retries > 0) {
      return wjs_retryPromise(fn, retries - 1)
    }
    return Promise.reject(err)
  })
}

/**
 * Promise串行执行
 * @param {Array} fns - 返回Promise的函数数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-02-01
 */
function wjs_serialPromises(fns) {
  return fns.reduce(function(prev, fn) {
    return prev.then(fn)
  }, Promise.resolve())
}

/**
 * Promise并行执行
 * @param {Array} fns - 返回Promise的函数数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-02-10
 */
function wjs_parallelPromises(fns) {
  return Promise.all(fns.map(function(fn) {
    return fn()
  }))
}

/**
 * Promise竞争执行
 * @param {Array} fns - 返回Promise的函数数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-02-15
 */
function wjs_racePromises(fns) {
  return Promise.race(fns.map(function(fn) {
    return fn()
  }))
}

/**
 * Promise全部完成（无论成功失败）
 * @param {Array} promises - Promise数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-03-01
 */
function wjs_allSettled(promises) {
  return Promise.all(promises.map(function(p) {
    return p.then(function(v) {
      return { status: 'fulfilled', value: v }
    }).catch(function(e) {
      return { status: 'rejected', reason: e }
    })
  }))
}

/**
 * Promise重试（带延迟）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} retries - 重试次数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-03-10
 */
function wjs_retryWithDelayPromise(fn, retries, delay) {
  return fn().catch(function(err) {
    if (retries > 0) {
      return wjs_delay(delay).then(function() {
        return wjs_retryWithDelayPromise(fn, retries - 1, delay)
      })
    }
    return Promise.reject(err)
  })
}

/**
 * Promise重试（指数退避）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} retries - 重试次数
 * @param {number} baseDelay - 基础延迟时间
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-03-15
 */
function wjs_retryExponentialBackoff(fn, retries, baseDelay) {
  return fn().catch(function(err) {
    if (retries > 0) {
      var delay = baseDelay * Math.pow(2, retries) + Math.random() * 100
      return wjs_delay(delay).then(function() {
        return wjs_retryExponentialBackoff(fn, retries - 1, baseDelay)
      })
    }
    return Promise.reject(err)
  })
}

/**
 * Promise并发控制
 * @param {Array} fns - 返回Promise的函数数组
 * @param {number} limit - 并发限制
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-04-01
 */
function wjs_limitConcurrent(fns, limit) {
  return new Promise(function(resolve) {
    var results = []
    var executing = 0
    var index = 0
    
    var executeNext = function() {
      if (index >= fns.length) {
        if (executing === 0) {
          resolve(results)
        }
        return
      }
      
      while (executing < limit && index < fns.length) {
        var fnIndex = index++
        executing++
        
        fns[fnIndex]().then(function(result) {
          results[fnIndex] = result
          executing--
          executeNext()
        }).catch(function(err) {
          results[fnIndex] = err
          executing--
          executeNext()
        })
      }
    }
    
    executeNext()
  })
}

/**
 * Promise队列
 * @returns {Object} - 队列对象
 *
 * wjs created by 2016-04-10
 */
function wjs_promiseQueue() {
  var queue = Promise.resolve()
  
  return {
    add: function(fn) {
      queue = queue.then(fn).catch(function(err) {
        console.error(err)
      })
      return this
    },
    run: function() {
      return queue
    }
  }
}

/**
 * Promise轮询
 * @param {Function} fn - 返回Promise的函数
 * @param {Function} condition - 停止条件
 * @param {number} interval - 轮询间隔（毫秒）
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-05-01
 */
function wjs_pollPromise(fn, condition, interval) {
  return fn().then(function(result) {
    if (condition(result)) {
      return result
    }
    return wjs_delay(interval).then(function() {
      return wjs_pollPromise(fn, condition, interval)
    })
  })
}

/**
 * Promise节流
 * @param {Function} fn - 返回Promise的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 节流后的函数
 *
 * wjs created by 2016-05-10
 */
function wjs_throttlePromise(fn, wait) {
  var lastTime = 0
  var pending = null
  
  return function() {
    var now = Date.now()
    if (now - lastTime >= wait) {
      lastTime = now
      return fn.apply(this, arguments)
    }
    if (!pending) {
      pending = wjs_delay(wait).then(function() {
        lastTime = Date.now()
        pending = null
        return fn.apply(this, arguments)
      }.bind(this))
    }
    return pending
  }
}

/**
 * Promise防抖
 * @param {Function} fn - 返回Promise的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 防抖后的函数
 *
 * wjs created by 2016-05-15
 */
function wjs_debouncePromise(fn, wait) {
  var timeout = null
  
  return function() {
    var args = arguments
    var context = this
    
    if (timeout) {
      clearTimeout(timeout)
    }
    
    return new Promise(function(resolve) {
      timeout = setTimeout(function() {
        fn.apply(context, args).then(resolve)
      }, wait)
    })
  }
}

/**
 * Promise重试（带条件）
 * @param {Function} fn - 返回Promise的函数
 * @param {Function} shouldRetry - 是否重试条件
 * @param {number} maxRetries - 最大重试次数
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-06-01
 */
function wjs_retryConditionalPromise(fn, shouldRetry, maxRetries) {
  return fn().then(function(result) {
    if (shouldRetry(result) && maxRetries > 0) {
      return wjs_retryConditionalPromise(fn, shouldRetry, maxRetries - 1)
    }
    return result
  }).catch(function(err) {
    if (shouldRetry(err) && maxRetries > 0) {
      return wjs_retryConditionalPromise(fn, shouldRetry, maxRetries - 1)
    }
    return Promise.reject(err)
  })
}

/**
 * Promise超时重试
 * @param {Function} fn - 返回Promise的函数
 * @param {number} timeout - 超时时间（毫秒）
 * @param {number} retries - 重试次数
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-06-10
 */
function wjs_timeoutRetryPromise(fn, timeout, retries) {
  return wjs_timeoutPromise(fn(), timeout).catch(function(err) {
    if (retries > 0) {
      return wjs_timeoutRetryPromise(fn, timeout, retries - 1)
    }
    return Promise.reject(err)
  })
}

/**
 * Promise去重
 * @param {Function} fn - 返回Promise的函数
 * @param {Function} keyFn - 生成键的函数
 * @returns {Function} - 去重后的函数
 *
 * wjs created by 2016-07-01
 */
function wjs_dedupPromise(fn, keyFn) {
  var executing = {}
  
  return function() {
    var key = keyFn ? keyFn.apply(this, arguments) : JSON.stringify(arguments)
    
    if (executing[key]) {
      return executing[key]
    }
    
    var promise = fn.apply(this, arguments)
    executing[key] = promise
    
    promise.then(function() {
      delete executing[key]
    }).catch(function() {
      delete executing[key]
    })
    
    return promise
  }
}

/**
 * Promise缓存
 * @param {Function} fn - 返回Promise的函数
 * @param {number} ttl - 缓存时间（毫秒）
 * @returns {Function} - 带缓存的函数
 *
 * wjs created by 2016-07-10
 */
function wjs_cachePromise(fn, ttl) {
  var cache = {}
  
  return function() {
    var key = JSON.stringify(arguments)
    var now = Date.now()
    
    if (cache[key] && now - cache[key].timestamp < ttl) {
      return Promise.resolve(cache[key].value)
    }
    
    var promise = fn.apply(this, arguments)
    promise.then(function(value) {
      cache[key] = { value: value, timestamp: now }
    })
    
    return promise
  }
}

/**
 * Promise批量处理
 * @param {Array} items - 项目数组
 * @param {Function} fn - 处理函数
 * @param {number} batchSize - 批处理大小
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-08-01
 */
function wjs_batchPromise(items, fn, batchSize) {
  var batches = []
  for (var i = 0; i < items.length; i += batchSize) {
    batches.push(items.slice(i, i + batchSize))
  }
  
  return wjs_serialPromises(batches.map(function(batch) {
    return function() {
      return Promise.all(batch.map(fn))
    }
  }))
}

/**
 * Promise管道
 * @param {...Function} fns - 函数列表
 * @returns {Function} - 管道函数
 *
 * wjs created by 2016-08-10
 */
function wjs_pipePromise() {
  var fns = Array.prototype.slice.call(arguments)
  return function(x) {
    return fns.reduce(function(acc, fn) {
      return acc.then(fn)
    }, Promise.resolve(x))
  }
}

/**
 * Promise组合
 * @param {...Function} fns - 函数列表
 * @returns {Function} - 组合函数
 *
 * wjs created by 2016-08-15
 */
function wjs_composePromise() {
  var fns = Array.prototype.slice.call(arguments)
  return function(x) {
    return fns.reduceRight(function(acc, fn) {
      return acc.then(fn)
    }, Promise.resolve(x))
  }
}

/**
 * Promise错误恢复
 * @param {Promise} promise - Promise对象
 * @param {*} fallback - 回退值
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-09-01
 */
function wjs_fallbackPromise(promise, fallback) {
  return promise.catch(function() {
    return fallback
  })
}

/**
 * Promise错误转换
 * @param {Promise} promise - Promise对象
 * @param {Function} transform - 转换函数
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-09-10
 */
function wjs_transformErrorPromise(promise, transform) {
  return promise.catch(function(err) {
    throw transform(err)
  })
}

/**
 * Promise重试（带指数退避和超时）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} maxRetries - 最大重试次数
 * @param {number} baseDelay - 基础延迟时间
 * @param {number} timeout - 超时时间（毫秒）
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-10-01
 */
function wjs_retryWithBackoffAndTimeout(fn, maxRetries, baseDelay, timeout) {
  return wjs_timeoutPromise(fn(), timeout).catch(function(err) {
    if (maxRetries > 0) {
      var delay = baseDelay * Math.pow(2, maxRetries) + Math.random() * 100
      return wjs_delay(delay).then(function() {
        return wjs_retryWithBackoffAndTimeout(fn, maxRetries - 1, baseDelay, timeout)
      })
    }
    return Promise.reject(err)
  })
}

/**
 * Promise并行执行（带结果索引）
 * @param {Array} fns - 返回Promise的函数数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-11-01
 */
function wjs_parallelPromisesWithIndex(fns) {
  return Promise.all(fns.map(function(fn, index) {
    return fn().then(function(result) {
      return { index: index, result: result }
    })
  }))
}

/**
 * Promise串行执行（带结果收集）
 * @param {Array} fns - 返回Promise的函数数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2016-12-01
 */
function wjs_serialPromisesWithResults(fns) {
  var results = []
  return fns.reduce(function(prev, fn) {
    return prev.then(function() {
      return fn().then(function(result) {
        results.push(result)
        return results
      })
    })
  }, Promise.resolve())
}

/**
 * Promise并发控制（带优先级）
 * @param {Array} tasks - 任务数组
 * @param {number} limit - 并发限制
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2017-01-01
 */
function wjs_priorityConcurrent(tasks, limit) {
  return new Promise(function(resolve) {
    var results = []
    var executing = 0
    var sortedTasks = tasks.sort(function(a, b) {
      return (b.priority || 0) - (a.priority || 0)
    })
    var index = 0
    
    var executeNext = function() {
      if (index >= sortedTasks.length) {
        if (executing === 0) {
          resolve(results)
        }
        return
      }
      
      while (executing < limit && index < sortedTasks.length) {
        var task = sortedTasks[index++]
        executing++
        
        task.fn().then(function(result) {
          results.push({ id: task.id, result: result })
          executing--
          executeNext()
        }).catch(function(err) {
          results.push({ id: task.id, error: err })
          executing--
          executeNext()
        })
      }
    }
    
    executeNext()
  })
}

/**
 * Promise事务（全部成功或全部回滚）
 * @param {Array} fns - 返回Promise的函数数组
 * @param {Array} rollbackFns - 回滚函数数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2017-02-10
 */
function wjs_transactionPromise(fns, rollbackFns) {
  var results = []
  
  return wjs_serialPromises(fns.map(function(fn) {
    return function() {
      return fn().then(function(result) {
        results.push(result)
        return result
      })
    }
  })).catch(function(err) {
    return wjs_serialPromises(rollbackFns.map(function(fn) {
      return function() {
        return fn()
      }
    })).then(function() {
      return Promise.reject(err)
    })
  })
}

/**
 * Promise超时（带默认值）
 * @param {Promise} promise - Promise对象
 * @param {number} ms - 超时时间（毫秒）
 * @param {*} defaultValue - 默认值
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2017-03-15
 */
function wjs_timeoutWithDefault(promise, ms, defaultValue) {
  var timeout = new Promise(function(resolve) {
    setTimeout(function() {
      resolve(defaultValue)
    }, ms)
  })
  return Promise.race([promise, timeout])
}

/**
 * Promise重试（带最大延迟）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} retries - 重试次数
 * @param {number} baseDelay - 基础延迟时间
 * @param {number} maxDelay - 最大延迟时间
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2017-04-20
 */
function wjs_retryWithMaxDelay(fn, retries, baseDelay, maxDelay) {
  return fn().catch(function(err) {
    if (retries > 0) {
      var delay = Math.min(baseDelay * Math.pow(2, retries), maxDelay)
      return wjs_delay(delay).then(function() {
        return wjs_retryWithMaxDelay(fn, retries - 1, baseDelay, maxDelay)
      })
    }
    return Promise.reject(err)
  })
}

/**
 * Promise轮询（带最大次数）
 * @param {Function} fn - 返回Promise的函数
 * @param {Function} condition - 停止条件
 * @param {number} interval - 轮询间隔（毫秒）
 * @param {number} maxAttempts - 最大尝试次数
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2017-05-10
 */
function wjs_pollWithMaxAttempts(fn, condition, interval, maxAttempts) {
  var attempts = 0
  
  var poll = function() {
    attempts++
    return fn().then(function(result) {
      if (condition(result) || attempts >= maxAttempts) {
        return result
      }
      return wjs_delay(interval).then(poll)
    })
  }
  
  return poll()
}

/**
 * Promise缓存（带版本号）
 * @param {Function} fn - 返回Promise的函数
 * @returns {Object} - 缓存控制对象
 *
 * wjs created by 2017-06-01
 */
function wjs_versionedCachePromise(fn) {
  var cache = {}
  var version = 0
  
  var wrapped = function() {
    var key = version + '_' + JSON.stringify(arguments)
    if (cache[key]) {
      return Promise.resolve(cache[key])
    }
    var promise = fn.apply(this, arguments)
    promise.then(function(value) {
      cache[key] = value
    })
    return promise
  }
  
  wrapped.invalidate = function() {
    version++
    cache = {}
  }
  
  return wrapped
}

/**
 * Promise防抖（带立即执行选项）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} wait - 等待时间（毫秒）
 * @param {boolean} immediate - 是否立即执行
 * @returns {Function} - 防抖后的函数
 *
 * wjs created by 2018-01-15
 */
function wjs_debouncePromiseWithImmediate(fn, wait, immediate) {
  var timeout = null
  
  return function() {
    var args = arguments
    var context = this
    
    if (timeout) {
      clearTimeout(timeout)
    }
    
    if (immediate && !timeout) {
      return fn.apply(context, args)
    }
    
    return new Promise(function(resolve) {
      timeout = setTimeout(function() {
        timeout = null
        fn.apply(context, args).then(resolve)
      }, wait)
    })
  }
}

/**
 * Promise节流（带尾部执行）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 节流后的函数
 *
 * wjs created by 2018-02-10
 */
function wjs_throttlePromiseWithTail(fn, wait) {
  var lastTime = 0
  var timeout = null
  
  return function() {
    var now = Date.now()
    var args = arguments
    var context = this
    
    if (now - lastTime >= wait) {
      if (timeout) {
        clearTimeout(timeout)
        timeout = null
      }
      lastTime = now
      return fn.apply(context, args)
    }
    
    if (!timeout) {
      timeout = setTimeout(function() {
        lastTime = Date.now()
        timeout = null
        return fn.apply(context, args)
      }, wait - (now - lastTime))
    }
    
    return Promise.resolve()
  }
}

/**
 * Promise批量处理（带进度回调）
 * @param {Array} items - 项目数组
 * @param {Function} fn - 处理函数
 * @param {number} batchSize - 批处理大小
 * @param {Function} onProgress - 进度回调
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2018-03-15
 */
function wjs_batchPromiseWithProgress(items, fn, batchSize, onProgress) {
  var batches = []
  for (var i = 0; i < items.length; i += batchSize) {
    batches.push(items.slice(i, i + batchSize))
  }
  
  var completed = 0
  
  return wjs_serialPromises(batches.map(function(batch) {
    return function() {
      return Promise.all(batch.map(fn)).then(function(results) {
        completed += batch.length
        if (onProgress) {
          onProgress(completed, items.length)
        }
        return results
      })
    }
  }))
}

/**
 * Promise并发控制（带超时）
 * @param {Array} fns - 返回Promise的函数数组
 * @param {number} limit - 并发限制
 * @param {number} timeout - 超时时间（毫秒）
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2018-04-20
 */
function wjs_limitConcurrentWithTimeout(fns, limit, timeout) {
  var promises = fns.map(function(fn) {
    return wjs_timeoutPromise(fn(), timeout)
  })
  return wjs_limitConcurrent(promises, limit)
}

/**
 * Promise去重（带TTL）
 * @param {Function} fn - 返回Promise的函数
 * @param {Function} keyFn - 生成键的函数
 * @param {number} ttl - TTL时间（毫秒）
 * @returns {Function} - 去重后的函数
 *
 * wjs created by 2018-05-10
 */
function wjs_dedupPromiseWithTtl(fn, keyFn, ttl) {
  var executing = {}
  
  return function() {
    var key = keyFn ? keyFn.apply(this, arguments) : JSON.stringify(arguments)
    
    if (executing[key]) {
      return executing[key].promise
    }
    
    var promise = fn.apply(this, arguments)
    var now = Date.now()
    
    executing[key] = {
      promise: promise,
      timestamp: now
    }
    
    promise.then(function() {
      setTimeout(function() {
        delete executing[key]
      }, ttl)
    }).catch(function() {
      setTimeout(function() {
        delete executing[key]
      }, ttl)
    })
    
    return promise
  }
}

/**
 * Promise重试（自定义延迟策略）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} retries - 重试次数
 * @param {Function} delayFn - 延迟函数
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2019-01-15
 */
function wjs_retryWithCustomDelay(fn, retries, delayFn) {
  return fn().catch(function(err) {
    if (retries > 0) {
      var delay = delayFn ? delayFn(retries) : 1000
      return wjs_delay(delay).then(function() {
        return wjs_retryWithCustomDelay(fn, retries - 1, delayFn)
      })
    }
    return Promise.reject(err)
  })
}

/**
 * Promise错误处理（统一处理）
 * @param {Promise} promise - Promise对象
 * @param {Function} handler - 错误处理函数
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2019-02-20
 */
function wjs_handleErrorPromise(promise, handler) {
  return promise.catch(function(err) {
    return handler(err).then(function() {
      return Promise.reject(err)
    }).catch(function() {
      return Promise.reject(err)
    })
  })
}

/**
 * Promise重试（带熔断机制）
 * @param {Function} fn - 返回Promise的函数
 * @param {number} failureThreshold - 失败阈值
 * @param {number} cooldownPeriod - 冷却时间（毫秒）
 * @returns {Function} - 带熔断的函数
 *
 * wjs created by 2019-03-10
 */
function wjs_circuitBreakerPromise(fn, failureThreshold, cooldownPeriod) {
  var state = 'closed'
  var failures = 0
  var lastFailureTime = 0
  
  return function() {
    var now = Date.now()
    var args = arguments
    var context = this
    
    if (state === 'open') {
      if (now - lastFailureTime >= cooldownPeriod) {
        state = 'half-open'
      } else {
        return Promise.reject(new Error('Circuit breaker is open'))
      }
    }
    
    return fn.apply(context, args).then(function(result) {
      failures = 0
      state = 'closed'
      return result
    }).catch(function(err) {
      failures++
      lastFailureTime = now
      
      if (failures >= failureThreshold) {
        state = 'open'
      }
      
      return Promise.reject(err)
    })
  }
}

/**
 * Promise组合（带错误处理）
 * @param {Array} fns - 返回Promise的函数数组
 * @param {Function} onError - 错误处理函数
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2020-01-15
 */
function wjs_composeWithErrorHandling(fns, onError) {
  return function(x) {
    return fns.reduce(function(acc, fn, index) {
      return acc.then(fn).catch(function(err) {
        if (onError) {
          onError(err, index)
        }
        return Promise.reject(err)
      })
    }, Promise.resolve(x))
  }
}

/**
 * Promise串行执行（带错误继续）
 * @param {Array} fns - 返回Promise的函数数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2020-02-20
 */
function wjs_serialPromisesContinueOnError(fns) {
  var results = []
  
  return fns.reduce(function(prev, fn) {
    return prev.then(function() {
      return fn().then(function(result) {
        results.push({ success: true, result: result })
        return results
      }).catch(function(err) {
        results.push({ success: false, error: err })
        return results
      })
    })
  }, Promise.resolve())
}

/**
 * Promise并行执行（带错误继续）
 * @param {Array} fns - 返回Promise的函数数组
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2020-03-10
 */
function wjs_parallelPromisesContinueOnError(fns) {
  return Promise.all(fns.map(function(fn) {
    return fn().then(function(result) {
      return { success: true, result: result }
    }).catch(function(err) {
      return { success: false, error: err }
    })
  }))
}

/**
 * Promise时间切片
 * @param {Array} fns - 返回Promise的函数数组
 * @param {number} timeLimit - 时间限制（毫秒）
 * @returns {Promise} - Promise对象
 *
 * wjs created by 2021-01-15
 */
function wjs_timeSlicePromise(fns, timeLimit) {
  var results = []
  var index = 0
  
  var execute = function() {
    var start = Date.now()
    
    while (index < fns.length && Date.now() - start < timeLimit) {
      var promise = fns[index++]()
      results.push(promise)
    }
    
    if (index < fns.length) {
      return wjs_delay(0).then(execute)
    }
    
    return Promise.all(results)
  }
  
  return execute()
}

/**
 * Promise工作池
 * @param {number} maxWorkers - 最大工作线程数
 * @returns {Object} - 工作池对象
 *
 * wjs created by 2021-02-20
 */
function wjs_workerPoolPromise(maxWorkers) {
  var queue = []
  var workers = 0
  
  return {
    run: function(fn) {
      return new Promise(function(resolve, reject) {
        queue.push({ fn: fn, resolve: resolve, reject: reject })
        this._process()
      }.bind(this))
    },
    
    _process: function() {
      if (workers >= maxWorkers || queue.length === 0) {
        return
      }
      
      workers++
      var item = queue.shift()
      
      Promise.resolve()
        .then(item.fn)
        .then(item.resolve)
        .catch(item.reject)
        .finally(function() {
          workers--
          this._process()
        }.bind(this))
    }
  }
}

/**
 * Promise调度器
 * @returns {Object} - 调度器对象
 *
 * wjs created by 2022-01-10
 */
function wjs_schedulerPromise() {
  var queue = []
  var running = false
  
  return {
    schedule: function(fn, delay) {
      return new Promise(function(resolve) {
        queue.push({ fn: fn, delay: delay, resolve: resolve })
        queue.sort(function(a, b) { return a.delay - b.delay })
        if (!running) {
          this._run()
        }
      }.bind(this))
    },
    
    _run: function() {
      running = true
      if (queue.length === 0) {
        running = false
        return
      }
      
      var item = queue.shift()
      setTimeout(function() {
        item.resolve(item.fn())
        this._run()
      }.bind(this), item.delay)
    }
  }
}

/**
 * Promise调用链
 * @returns {Object} - 调用链对象
 *
 * wjs created by 2022-02-15
 */
function wjs_callChainPromise() {
  var chain = []
  
  return {
    add: function(fn) {
      chain.push(fn)
      return this
    },
    
    execute: function(initialValue) {
      return chain.reduce(function(result, fn) {
        return result.then(fn)
      }, Promise.resolve(initialValue))
    },
    
    clear: function() {
      chain = []
      return this
    }
  }
}

/**
 * Promise组合器
 * @returns {Object} - 组合器对象
 *
 * wjs created by 2023-01-10
 */
function wjs_combinatorPromise() {
  var fns = []
  
  return {
    use: function(fn) {
      fns.push(fn)
      return this
    },
    
    compose: function() {
      return wjs_composePromise.apply(null, fns)
    },
    
    pipe: function() {
      return wjs_pipePromise.apply(null, fns)
    },
    
    clear: function() {
      fns = []
      return this
    }
  }
}

/**
 * Promise重试装饰器
 * @param {number} retries - 重试次数
 * @returns {Function} - 装饰器函数
 *
 * wjs created by 2023-02-15
 */
function wjs_retryPromiseDecorator(retries) {
  return function(target, key, descriptor) {
    var original = descriptor.value
    descriptor.value = function() {
      var args = arguments
      var context = this
      return wjs_retryPromise(function() {
        return original.apply(context, args)
      }, retries)
    }
    return descriptor
  }
}

/**
 * Promise超时装饰器
 * @param {number} timeout - 超时时间（毫秒）
 * @returns {Function} - 装饰器函数
 *
 * wjs created by 2023-03-10
 */
function wjs_timeoutPromiseDecorator(timeout) {
  return function(target, key, descriptor) {
    var original = descriptor.value
    descriptor.value = function() {
      var args = arguments
      var context = this
      return wjs_timeoutPromise(original.apply(context, args), timeout)
    }
    return descriptor
  }
}

/**
 * Promise缓存装饰器
 * @param {number} ttl - 缓存时间（毫秒）
 * @returns {Function} - 装饰器函数
 *
 * wjs created by 2024-01-15
 */
function wjs_cachePromiseDecorator(ttl) {
  return function(target, key, descriptor) {
    var original = descriptor.value
    var cache = {}
    
    descriptor.value = function() {
      var args = arguments
      var context = this
      var key = JSON.stringify(args)
      var now = Date.now()
      
      if (cache[key] && now - cache[key].timestamp < ttl) {
        return Promise.resolve(cache[key].value)
      }
      
      var promise = original.apply(context, args)
      promise.then(function(value) {
        cache[key] = { value: value, timestamp: now }
      })
      
      return promise
    }
    
    return descriptor
  }
}

/**
 * Promise错误处理装饰器
 * @param {Function} handler - 错误处理函数
 * @returns {Function} - 装饰器函数
 *
 * wjs created by 2024-02-20
 */
function wjs_errorHandlerPromiseDecorator(handler) {
  return function(target, key, descriptor) {
    var original = descriptor.value
    descriptor.value = function() {
      var args = arguments
      var context = this
      return original.apply(context, args).catch(handler)
    }
    return descriptor
  }
}

/**
 * Promise防抖装饰器
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 装饰器函数
 *
 * wjs created by 2025-01-10
 */
function wjs_debouncePromiseDecorator(wait) {
  return function(target, key, descriptor) {
    var original = descriptor.value
    var timeout = null
    
    descriptor.value = function() {
      var args = arguments
      var context = this
      
      if (timeout) {
        clearTimeout(timeout)
      }
      
      return new Promise(function(resolve) {
        timeout = setTimeout(function() {
          original.apply(context, args).then(resolve)
        }, wait)
      })
    }
    
    return descriptor
  }
}

/**
 * Promise节流装饰器
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 装饰器函数
 *
 * wjs created by 2025-02-15
 */
function wjs_throttlePromiseDecorator(wait) {
  return function(target, key, descriptor) {
    var original = descriptor.value
    var lastTime = 0
    
    descriptor.value = function() {
      var now = Date.now()
      var args = arguments
      var context = this
      
      if (now - lastTime >= wait) {
        lastTime = now
        return original.apply(context, args)
      }
      
      return Promise.resolve()
    }
    
    return descriptor
  }
}

/**
 * Promise延迟装饰器
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} - 装饰器函数
 *
 * wjs created by 2026-01-10
 */
function wjs_delayPromiseDecorator(delay) {
  return function(target, key, descriptor) {
    var original = descriptor.value
    descriptor.value = function() {
      var args = arguments
      var context = this
      return wjs_delay(delay).then(function() {
        return original.apply(context, args)
      })
    }
    return descriptor
  }
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_resolve,
    wjs_reject,
    wjs_delay,
    wjs_delayWithValue,
    wjs_timeoutPromise,
    wjs_retryPromise,
    wjs_serialPromises,
    wjs_parallelPromises,
    wjs_racePromises,
    wjs_allSettled,
    wjs_retryWithDelayPromise,
    wjs_retryExponentialBackoff,
    wjs_limitConcurrent,
    wjs_promiseQueue,
    wjs_pollPromise,
    wjs_throttlePromise,
    wjs_debouncePromise,
    wjs_retryConditionalPromise,
    wjs_timeoutRetryPromise,
    wjs_dedupPromise,
    wjs_cachePromise,
    wjs_batchPromise,
    wjs_pipePromise,
    wjs_composePromise,
    wjs_fallbackPromise,
    wjs_transformErrorPromise,
    wjs_retryWithBackoffAndTimeout,
    wjs_parallelPromisesWithIndex,
    wjs_serialPromisesWithResults,
    wjs_priorityConcurrent,
    wjs_transactionPromise,
    wjs_timeoutWithDefault,
    wjs_retryWithMaxDelay,
    wjs_pollWithMaxAttempts,
    wjs_versionedCachePromise,
    wjs_debouncePromiseWithImmediate,
    wjs_throttlePromiseWithTail,
    wjs_batchPromiseWithProgress,
    wjs_limitConcurrentWithTimeout,
    wjs_dedupPromiseWithTtl,
    wjs_retryWithCustomDelay,
    wjs_handleErrorPromise,
    wjs_circuitBreakerPromise,
    wjs_composeWithErrorHandling,
    wjs_serialPromisesContinueOnError,
    wjs_parallelPromisesContinueOnError,
    wjs_timeSlicePromise,
    wjs_workerPoolPromise,
    wjs_schedulerPromise,
    wjs_callChainPromise,
    wjs_combinatorPromise,
    wjs_retryPromiseDecorator,
    wjs_timeoutPromiseDecorator,
    wjs_cachePromiseDecorator,
    wjs_errorHandlerPromiseDecorator,
    wjs_debouncePromiseDecorator,
    wjs_throttlePromiseDecorator,
    wjs_delayPromiseDecorator
  }
}
