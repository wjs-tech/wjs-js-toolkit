/**
 * AbortController 信号工具
 *
 * wjs-js-toolkit 工具库
 * 包含信号组合、超时取消、竞态防护与可取消异步任务
 *
 * @module abort
 * @author wjs
 */

/**
 * 创建控制器（统一入口，便于降级处理）
 * @returns {AbortController} - 控制器
 *
 * wjs created by 2026-04-06
 */
function wjs_abort_controller() {
  return new AbortController()
}

/**
 * 创建超时自动取消的控制器
 * @param {number} ms - 超时毫秒数
 * @param {*} reason - 自定义取消原因
 * @returns {Object} - { controller, signal, cancel }
 *
 * wjs created by 2026-04-06
 */
function wjs_abort_timeout(ms, reason) {
  var controller = wjs_abort_controller()
  var timer = setTimeout(function() {
    controller.abort(reason || new Error('timeout after ' + ms + 'ms'))
  }, ms)
  return {
    controller: controller,
    signal: controller.signal,
    cancel: function() { clearTimeout(timer) }
  }
}

/**
 * 多个信号任一取消即取消（any 语义）
 * @returns {Object} - { controller, signal, dispose }
 *
 * wjs created by 2026-04-07
 */
function wjs_abort_any() {
  var signals = Array.prototype.slice.call(arguments).filter(Boolean)
  var controller = wjs_abort_controller()
  var unsubs = []
  var done = false
  function onAbort(e) {
    if (done) return
    done = true
    controller.abort(e && e.target ? e.target.reason : undefined)
    dispose()
  }
  function dispose() {
    unsubs.forEach(function(fn) { fn() })
    unsubs = []
  }
  signals.forEach(function(s) {
    if (s.aborted) { onAbort({ target: s }); return }
    s.addEventListener('abort', onAbort, { once: true })
    unsubs.push(function() { s.removeEventListener('abort', onAbort) })
  })
  return { controller: controller, signal: controller.signal, dispose: dispose }
}

/**
 * 把外部信号接到本地控制器上
 * @param {AbortController} controller - 本地控制器
 * @param {AbortSignal} signal - 外部信号
 * @returns {Function} - 解除关联的函数
 *
 * wjs created by 2026-04-07
 */
function wjs_abort_link(controller, signal) {
  if (!signal) return function() {}
  if (signal.aborted) {
    controller.abort(signal.reason)
    return function() {}
  }
  function onAbort() { controller.abort(signal.reason) }
  signal.addEventListener('abort', onAbort, { once: true })
  return function() { signal.removeEventListener('abort', onAbort) }
}

/**
 * 信号是否已取消
 * @param {AbortSignal} signal - 信号
 * @returns {boolean} - 判定结果
 *
 * wjs created by 2026-04-08
 */
function wjs_abort_isAborted(signal) {
  return !!(signal && signal.aborted)
}

/**
 * 取取消原因
 * @param {AbortSignal} signal - 信号
 * @returns {*} - 原因，未取消返回 undefined
 *
 * wjs created by 2026-04-08
 */
function wjs_abort_reason(signal) {
  return signal && signal.aborted ? signal.reason : undefined
}

/**
 * 已取消则抛出原因
 * @param {AbortSignal} signal - 信号
 * @returns {void}
 *
 * wjs created by 2026-04-09
 */
function wjs_abort_throwIfAborted(signal) {
  if (wjs_abort_isAborted(signal)) {
    throw wjs_abort_reason(signal) || new Error('aborted')
  }
}

/**
 * 注册取消回调
 * @param {AbortSignal} signal - 信号
 * @param {Function} fn - 回调
 * @returns {Function} - 取消注册的函数
 *
 * wjs created by 2026-04-09
 */
function wjs_abort_onSignal(signal, fn) {
  if (!signal) return function() {}
  if (signal.aborted) { fn(signal.reason); return function() {} }
  function handler() { fn(signal.reason) }
  signal.addEventListener('abort', handler, { once: true })
  return function() { signal.removeEventListener('abort', handler) }
}

/**
 * 信号转 Promise（取消时 reject）
 * @param {AbortSignal} signal - 信号
 * @returns {Promise} - 永不 resolve 的 Promise
 *
 * wjs created by 2026-04-10
 */
function wjs_abort_promise(signal) {
  return new Promise(function(resolve, reject) {
    wjs_abort_onSignal(signal, function(reason) {
      reject(reason || new Error('aborted'))
    })
  })
}

/**
 * Promise 与取消信号竞速
 * @param {Promise} promise - 原 Promise
 * @param {AbortSignal} signal - 信号
 * @returns {Promise} - 竞速结果
 *
 * wjs created by 2026-04-10
 */
function wjs_abort_race(promise, signal) {
  if (!signal) return Promise.resolve(promise)
  if (wjs_abort_isAborted(signal)) {
    return Promise.reject(wjs_abort_reason(signal) || new Error('aborted'))
  }
  return Promise.race([promise, wjs_abort_promise(signal)])
}

/**
 * 带取消能力的 fetch
 * @param {string} url - 请求地址
 * @param {Object} options - fetch 配置，可传 signal 或 timeout
 * @returns {Promise} - 响应
 *
 * wjs created by 2026-04-11
 */
function wjs_abort_fetch(url, options) {
  var opt = Object.assign({}, options || {})
  var holder = opt.timeout ? wjs_abort_timeout(opt.timeout) : null
  delete opt.timeout
  if (holder && opt.signal) {
    var combined = wjs_abort_any(opt.signal, holder.signal)
    opt.signal = combined.signal
  } else if (holder) {
    opt.signal = holder.signal
  }
  var p = fetch(url, opt)
  if (holder) {
    p.then(function() { holder.cancel() }, function() { holder.cancel() })
  }
  return p
}

/**
 * 可取消的延时
 * @param {number} ms - 毫秒数
 * @param {AbortSignal} signal - 信号
 * @returns {Promise} - 延时结束后 resolve
 *
 * wjs created by 2026-04-11
 */
function wjs_abort_delay(ms, signal) {
  return new Promise(function(resolve, reject) {
    wjs_abort_throwIfAborted(signal)
    var timer = setTimeout(resolve, ms)
    wjs_abort_onSignal(signal, function(reason) {
      clearTimeout(timer)
      reject(reason || new Error('aborted'))
    })
  })
}

/**
 * 可取消的重试
 * @param {Function} fn - 接收 signal 的异步函数
 * @param {Object} options - { retries, delay, signal }
 * @returns {Promise} - 最终结果
 *
 * wjs created by 2026-04-12
 */
function wjs_abort_retry(fn, options) {
  var opt = options || {}
  var max = opt.retries === undefined ? 3 : opt.retries
  function attempt(n) {
    wjs_abort_throwIfAborted(opt.signal)
    return Promise.resolve(fn(opt.signal)).catch(function(e) {
      if (wjs_abort_isAborted(opt.signal)) throw wjs_abort_reason(opt.signal)
      if (n >= max) throw e
      return wjs_abort_delay(opt.delay || 0, opt.signal).then(function() { return attempt(n + 1) })
    })
  }
  return Promise.resolve().then(function() { return attempt(0) })
}

/**
 * 可取消的防抖：新调用先取消上一次
 * @param {Function} fn - 接收 signal 的异步函数
 * @param {number} ms - 防抖间隔
 * @returns {Object} - { run, cancel }
 *
 * wjs created by 2026-04-12
 */
function wjs_abort_debounce(fn, ms) {
  var timer = null
  var controller = null
  return {
    run: function() {
      var args = Array.prototype.slice.call(arguments)
      if (timer) clearTimeout(timer)
      if (controller) controller.abort()
      controller = wjs_abort_controller()
      var signal = controller.signal
      return new Promise(function(resolve, reject) {
        timer = setTimeout(function() {
          Promise.resolve(fn.apply(null, args.concat([signal]))).then(resolve, reject)
        }, ms || 300)
        wjs_abort_onSignal(signal, function(reason) {
          clearTimeout(timer)
          reject(reason || new Error('aborted'))
        })
      })
    },
    cancel: function() {
      if (timer) clearTimeout(timer)
      if (controller) controller.abort()
    }
  }
}

/**
 * 只采纳最后一次调用的结果，防旧请求覆盖新结果
 * @param {Function} fn - 接收 signal 的异步函数
 * @returns {Function} - 包装后的函数
 *
 * wjs created by 2026-04-13
 */
function wjs_abort_latest(fn) {
  var last = 0
  var controller = null
  return function() {
    var args = Array.prototype.slice.call(arguments)
    var seq = ++last
    if (controller) controller.abort()
    controller = wjs_abort_controller()
    var signal = controller.signal
    return Promise.resolve(fn.apply(null, args.concat([signal]))).then(function(v) {
      if (seq !== last || signal.aborted) throw wjs_abort_reason(signal) || new Error('stale result')
      return v
    })
  }
}

/**
 * 控制器分组管理
 * @returns {Object} - { create, abortAll, size }
 *
 * wjs created by 2026-04-13
 */
function wjs_abort_group() {
  var list = []
  return {
    create: function() {
      var c = wjs_abort_controller()
      list.push(c)
      return c
    },
    abortAll: function(reason) {
      list.forEach(function(c) { c.abort(reason) })
      list = []
    },
    size: function() { return list.length }
  }
}

/**
 * 由 Promise 的反面生成信号：Promise 结束时信号取消
 * @param {Promise} promise - 源 Promise
 * @returns {AbortSignal} - 信号
 *
 * wjs created by 2026-04-14
 */
function wjs_abort_signalFrom(promise) {
  var controller = wjs_abort_controller()
  Promise.resolve(promise).then(function() { controller.abort() }, function() { controller.abort() })
  return controller.signal
}

/**
 * 把清理函数挂到信号上
 * @param {AbortSignal} signal - 信号
 * @param {Function} cleanup - 清理回调
 * @returns {Function} - 手动清理并解绑
 *
 * wjs created by 2026-04-14
 */
function wjs_abort_cleanup(signal, cleanup) {
  var called = false
  function run() {
    if (called) return
    called = true
    cleanup()
  }
  var off = wjs_abort_onSignal(signal, run)
  return function() { off(); run() }
}

/**
 * 给异步函数套一层超时
 * @param {Function} fn - 接收 signal 的异步函数
 * @param {number} ms - 超时毫秒数
 * @returns {Function} - 包装后的函数
 *
 * wjs created by 2026-04-15
 */
function wjs_abort_withTimeout(fn, ms) {
  return function() {
    var args = Array.prototype.slice.call(arguments)
    var holder = wjs_abort_timeout(ms || 5000)
    var p = Promise.resolve().then(function() {
      return fn.apply(null, args.concat([holder.signal]))
    })
    return wjs_abort_race(p, holder.signal).then(function(v) {
      holder.cancel()
      return v
    }, function(e) {
      holder.cancel()
      throw e
    })
  }
}

/**
 * 批量执行并在任一失败或取消时中止其余任务
 * @param {Array} tasks - 返回 Promise 且接收 signal 的函数数组
 * @param {Object} options - { signal }
 * @returns {Promise} - 全部结果
 *
 * wjs created by 2026-04-15
 */
function wjs_abort_batch(tasks, options) {
  var controller = wjs_abort_controller()
  var off = wjs_abort_link(controller, options && options.signal)
  return Promise.all((tasks || []).map(function(t) {
    return Promise.resolve(t(controller.signal)).catch(function(e) {
      controller.abort(e)
      throw e
    })
  })).then(function(v) { off(); return v }, function(e) { off(); throw e })
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_abort_controller,
    wjs_abort_timeout,
    wjs_abort_any,
    wjs_abort_link,
    wjs_abort_isAborted,
    wjs_abort_reason,
    wjs_abort_throwIfAborted,
    wjs_abort_onSignal,
    wjs_abort_promise,
    wjs_abort_race,
    wjs_abort_fetch,
    wjs_abort_delay,
    wjs_abort_retry,
    wjs_abort_debounce,
    wjs_abort_latest,
    wjs_abort_group,
    wjs_abort_signalFrom,
    wjs_abort_cleanup,
    wjs_abort_withTimeout,
    wjs_abort_batch
  }
}
