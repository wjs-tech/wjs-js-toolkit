/**
 * wjs-js-toolkit 性能监控与优化工具库
 * 提供性能计时、资源监控、Web Vitals指标、内存监控、FPS监控等性能相关工具函数
 * @module performance
 */

/**
 * 获取当前高精度时间戳
 * @returns {number} 当前时间戳（毫秒）
 * wjs created by 2015-01-10
 */
function wjs_performance_now() {
  return performance ? performance.now() : Date.now()
}

/**
 * 获取当前时间戳
 * @returns {number} 当前时间戳（毫秒）
 * wjs created by 2015-02-15
 */
function wjs_performance_timestamp() {
  return Date.now()
}

/**
 * 在性能时间线中标记一个时间点
 * @param {string} name - 标记名称
 * @returns {void}
 * wjs created by 2015-03-20
 */
function wjs_performance_mark(name) {
  if (performance && performance.mark) {
    performance.mark(name)
  }
}

/**
 * 测量两个标记之间的时间间隔
 * @param {string} name - 测量名称
 * @param {string} startMark - 起始标记名称
 * @param {string} endMark - 结束标记名称
 * @returns {void}
 * wjs created by 2015-04-10
 */
function wjs_performance_measure(name, startMark, endMark) {
  if (performance && performance.measure) {
    performance.measure(name, startMark, endMark)
  }
}

/**
 * 按类型获取性能条目
 * @param {string} type - 性能条目类型
 * @returns {Array} 性能条目数组
 * wjs created by 2015-05-15
 */
function wjs_performance_getEntriesByType(type) {
  if (performance && performance.getEntriesByType) {
    return performance.getEntriesByType(type)
  }
  return []
}

/**
 * 按名称获取性能条目
 * @param {string} name - 性能条目名称
 * @param {string} type - 性能条目类型（可选）
 * @returns {Array} 性能条目数组
 * wjs created by 2015-06-20
 */
function wjs_performance_getEntriesByName(name, type) {
  if (performance && performance.getEntriesByName) {
    return performance.getEntriesByName(name, type)
  }
  return []
}

/**
 * 清除指定名称的性能标记
 * @param {string} name - 标记名称（可选，不传则清除所有）
 * @returns {void}
 * wjs created by 2015-07-10
 */
function wjs_performance_clearMarks(name) {
  if (performance && performance.clearMarks) {
    performance.clearMarks(name)
  }
}

/**
 * 清除指定名称的性能测量
 * @param {string} name - 测量名称（可选，不传则清除所有）
 * @returns {void}
 * wjs created by 2015-08-05
 */
function wjs_performance_clearMeasures(name) {
  if (performance && performance.clearMeasures) {
    performance.clearMeasures(name)
  }
}

/**
 * 清除所有资源时间线数据
 * @returns {void}
 * wjs created by 2015-09-15
 */
function wjs_performance_clearResourceTimings() {
  if (performance && performance.clearResourceTimings) {
    performance.clearResourceTimings()
  }
}

/**
 * 同步函数执行时间计时
 * @param {Function} fn - 要计时的函数
 * @param {string} label - 计时标签
 * @returns {*} 函数执行结果
 * wjs created by 2015-10-20
 */
function wjs_performance_time(fn, label) {
  var start = wjs_performance_now()
  var result = fn()
  var end = wjs_performance_now()
  console.log((label || 'Time') + ': ' + (end - start).toFixed(2) + 'ms')
  return result
}

/**
 * 异步函数执行时间计时
 * @param {Function} fn - 要计时的异步函数
 * @param {string} label - 计时标签
 * @returns {Promise} 函数执行结果Promise
 * wjs created by 2015-11-10
 */
function wjs_performance_timeAsync(fn, label) {
  return new Promise(function(resolve, reject) {
    var start = wjs_performance_now()
    fn().then(function(result) {
      var end = wjs_performance_now()
      console.log((label || 'Time') + ': ' + (end - start).toFixed(2) + 'ms')
      resolve(result)
    }).catch(function(err) {
      var end = wjs_performance_now()
      console.log((label || 'Time') + ': ' + (end - start).toFixed(2) + 'ms (error)')
      reject(err)
    })
  })
}

/**
 * 基准测试函数性能
 * @param {Function} fn - 要测试的函数
 * @param {number} iterations - 迭代次数
 * @returns {Object} 性能测试结果对象
 * wjs created by 2015-12-05
 */
function wjs_performance_benchmark(fn, iterations) {
  var totalTime = 0
  var warmupIterations = Math.min(iterations, 10)
  for (var i = 0; i < warmupIterations; i++) {
    fn()
  }
  for (var i = 0; i < iterations; i++) {
    var start = wjs_performance_now()
    fn()
    var end = wjs_performance_now()
    totalTime += end - start
  }
  var avgTime = totalTime / iterations
  var opsPerSecond = Math.round(1000 / avgTime)
  return {
    totalTime: totalTime.toFixed(2),
    avgTime: avgTime.toFixed(4),
    iterations: iterations,
    opsPerSecond: opsPerSecond
  }
}

/**
 * 格式化时间显示
 * @param {number} ms - 毫秒数
 * @returns {string} 格式化后的时间字符串
 * wjs created by 2016-01-15
 */
function wjs_performance_formatTime(ms) {
  if (ms < 1) return (ms * 1000).toFixed(2) + 'μs'
  if (ms < 1000) return ms.toFixed(2) + 'ms'
  if (ms < 60000) return (ms / 1000).toFixed(2) + 's'
  var minutes = Math.floor(ms / 60000)
  var seconds = (ms % 60000) / 1000
  return minutes + 'm ' + seconds.toFixed(2) + 's'
}

/**
 * 获取内存使用信息
 * @returns {Object|null} 内存信息对象，不支持则返回null
 * wjs created by 2016-02-10
 */
function wjs_performance_getMemoryInfo() {
  if (performance && performance.memory) {
    var mem = performance.memory
    return {
      usedJSHeapSize: mem.usedJSHeapSize,
      totalJSHeapSize: mem.totalJSHeapSize,
      jsHeapSizeLimit: mem.jsHeapSizeLimit,
      usedPercent: ((mem.usedJSHeapSize / mem.totalJSHeapSize) * 100).toFixed(2) + '%'
    }
  }
  return null
}

/**
 * 监控内存使用情况
 * @param {Function} callback - 回调函数
 * @param {number} interval - 监控间隔（毫秒），默认1000ms
 * @returns {number} 定时器ID
 * wjs created by 2016-03-20
 */
function wjs_performance_monitorMemory(callback, interval) {
  var id = setInterval(function() {
    var info = wjs_performance_getMemoryInfo()
    if (info) {
      callback(info)
    }
  }, interval || 1000)
  return id
}

/**
 * 停止内存监控
 * @param {number} id - 定时器ID
 * @returns {void}
 * wjs created by 2016-04-15
 */
function wjs_performance_stopMonitorMemory(id) {
  clearInterval(id)
}

/**
 * 获取导航性能时间数据
 * @returns {Object|null} 导航时间数据，不支持则返回null
 * wjs created by 2016-05-10
 */
function wjs_performance_getNavigationTiming() {
  if (performance && performance.timing) {
    var t = performance.timing
    return {
      navigationStart: t.navigationStart,
      unloadEventStart: t.unloadEventStart,
      unloadEventEnd: t.unloadEventEnd,
      redirectStart: t.redirectStart,
      redirectEnd: t.redirectEnd,
      fetchStart: t.fetchStart,
      domainLookupStart: t.domainLookupStart,
      domainLookupEnd: t.domainLookupEnd,
      connectStart: t.connectStart,
      connectEnd: t.connectEnd,
      secureConnectionStart: t.secureConnectionStart,
      requestStart: t.requestStart,
      responseStart: t.responseStart,
      responseEnd: t.responseEnd,
      domLoading: t.domLoading,
      domInteractive: t.domInteractive,
      domContentLoadedEventStart: t.domContentLoadedEventStart,
      domContentLoadedEventEnd: t.domContentLoadedEventEnd,
      domComplete: t.domComplete,
      loadEventStart: t.loadEventStart,
      loadEventEnd: t.loadEventEnd,
      dnsTime: t.domainLookupEnd - t.domainLookupStart,
      tcpTime: t.connectEnd - t.connectStart,
      ttfb: t.responseStart - t.requestStart,
      downloadTime: t.responseEnd - t.responseStart,
      domTime: t.domComplete - t.domLoading,
      loadTime: t.loadEventEnd - t.navigationStart
    }
  }
  return null
}

/**
 * 获取导航类型
 * @returns {string} 导航类型字符串
 * wjs created by 2016-06-15
 */
function wjs_performance_getNavigationType() {
  if (performance && performance.navigation) {
    var types = ['navigate', 'reload', 'back_forward', 'prerender']
    return types[performance.navigation.type] || 'navigate'
  }
  return 'navigate'
}

/**
 * 获取资源加载时间线
 * @returns {Array} 资源时间线条目数组
 * wjs created by 2016-07-20
 */
function wjs_performance_getResourceTimings() {
  return wjs_performance_getEntriesByType('resource')
}

/**
 * 获取绘制性能时间线
 * @returns {Array} 绘制时间线条目数组
 * wjs created by 2016-08-10
 */
function wjs_performance_getPaintTimings() {
  return wjs_performance_getEntriesByType('paint')
}

/**
 * 获取首次绘制时间
 * @returns {number|null} 首次绘制时间，获取不到则返回null
 * wjs created by 2016-09-15
 */
function wjs_performance_getFirstPaintTime() {
  var paints = wjs_performance_getPaintTimings()
  for (var i = 0; i < paints.length; i++) {
    if (paints[i].name === 'first-paint') {
      return paints[i].startTime
    }
  }
  return null
}

/**
 * 获取首次内容绘制时间
 * @returns {number|null} 首次内容绘制时间，获取不到则返回null
 * wjs created by 2016-10-20
 */
function wjs_performance_getFirstContentfulPaintTime() {
  var paints = wjs_performance_getPaintTimings()
  for (var i = 0; i < paints.length; i++) {
    if (paints[i].name === 'first-contentful-paint') {
      return paints[i].startTime
    }
  }
  return null
}

/**
 * 获取最大内容绘制时间
 * @returns {Promise} 最大内容绘制条目Promise
 * wjs created by 2016-11-10
 */
function wjs_performance_getLargestContentfulPaint() {
  if ('LargestContentfulPaint' in window) {
    return new Promise(function(resolve) {
      var observer = new LargestContentfulPaint(function(entry) {
        observer.disconnect()
        resolve(entry)
      })
      observer.observe()
    })
  }
  return Promise.resolve(null)
}

/**
 * 获取布局偏移
 * @returns {Promise} 布局偏移条目Promise
 * wjs created by 2016-12-05
 */
function wjs_performance_getLayoutShift() {
  if ('LayoutShift' in window) {
    return new Promise(function(resolve) {
      var observer = new LayoutShift(function(entry) {
        observer.disconnect()
        resolve(entry)
      })
      observer.observe()
    })
  }
  return Promise.resolve(null)
}

/**
 * 获取累积布局偏移（CLS）
 * @returns {Promise} 累积布局偏移值Promise
 * wjs created by 2017-01-15
 */
function wjs_performance_getCumulativeLayoutShift() {
  if ('LayoutShift' in window) {
    var cls = 0
    return new Promise(function(resolve) {
      var observer = new LayoutShift(function(entry) {
        if (!entry.hadRecentInput) {
          cls += entry.value
        }
      })
      observer.observe()
      setTimeout(function() {
        observer.disconnect()
        resolve(cls)
      }, 5000)
    })
  }
  return Promise.resolve(null)
}

/**
 * 获取交互到下一次绘制时间（INP）
 * @returns {Promise} 最后一个事件条目Promise
 * wjs created by 2017-02-10
 */
function wjs_performance_getInteractionToNextPaint() {
  if ('PerformanceObserver' in window) {
    return new Promise(function(resolve) {
      var observer = new PerformanceObserver(function(list) {
        var entries = list.getEntries()
        if (entries.length > 0) {
          observer.disconnect()
          resolve(entries[entries.length - 1])
        }
      })
      observer.observe({ type: 'event', buffered: true })
    })
  }
  return Promise.resolve(null)
}

/**
 * 获取可交互时间（TTI）
 * @returns {number|null} 可交互时间，获取不到则返回null
 * wjs created by 2017-03-20
 */
function wjs_performance_getTimeToInteractive() {
  var nav = wjs_performance_getNavigationTiming()
  if (!nav) return null
  var domInteractive = nav.domInteractive
  var domContentLoaded = nav.domContentLoadedEventEnd
  var loadEventStart = nav.loadEventStart
  var resources = wjs_performance_getResourceTimings()
  var longestResourceEnd = loadEventStart
  for (var i = 0; i < resources.length; i++) {
    if (resources[i].responseEnd > longestResourceEnd) {
      longestResourceEnd = resources[i].responseEnd
    }
  }
  return Math.max(domContentLoaded, longestResourceEnd) - nav.navigationStart
}

/**
 * 获取速度指数（Speed Index）
 * @returns {number|null} 速度指数，获取不到则返回null
 * wjs created by 2017-04-15
 */
function wjs_performance_getSpeedIndex() {
  var nav = wjs_performance_getNavigationTiming()
  if (!nav) return null
  var resources = wjs_performance_getResourceTimings()
  var visualProgress = []
  var startTime = nav.navigationStart
  var totalBytes = 0
  var loadedBytes = {}
  for (var i = 0; i < resources.length; i++) {
    var r = resources[i]
    totalBytes += r.transferSize || 1
    loadedBytes[r.name] = { bytes: r.transferSize || 1, loaded: false }
  }
  var currentBytes = 0
  for (var i = 0; i < resources.length; i++) {
    var r = resources[i]
    currentBytes += r.transferSize || 1
    visualProgress.push({
      time: r.responseEnd - startTime,
      progress: currentBytes / totalBytes
    })
  }
  var speedIndex = 0
  for (var i = 0; i < visualProgress.length - 1; i++) {
    var timeDelta = visualProgress[i + 1].time - visualProgress[i].time
    var avgProgress = (visualProgress[i].progress + visualProgress[i + 1].progress) / 2
    speedIndex += timeDelta * avgProgress
  }
  return speedIndex
}

/**
 * 获取综合性能指标
 * @returns {Object} 性能指标对象
 * wjs created by 2017-05-10
 */
function wjs_performance_getPerfMetrics() {
  var nav = wjs_performance_getNavigationTiming()
  return {
    navigationStart: nav ? nav.navigationStart : 0,
    firstPaint: wjs_performance_getFirstPaintTime(),
    firstContentfulPaint: wjs_performance_getFirstContentfulPaintTime(),
    timeToInteractive: wjs_performance_getTimeToInteractive(),
    speedIndex: wjs_performance_getSpeedIndex(),
    loadTime: nav ? nav.loadTime : 0,
    dnsTime: nav ? nav.dnsTime : 0,
    tcpTime: nav ? nav.tcpTime : 0,
    ttfb: nav ? nav.ttfb : 0,
    downloadTime: nav ? nav.downloadTime : 0,
    domTime: nav ? nav.domTime : 0
  }
}

/**
 * 在控制台输出性能指标
 * @returns {void}
 * wjs created by 2017-06-15
 */
function wjs_performance_logPerfMetrics() {
  var metrics = wjs_performance_getPerfMetrics()
  console.group('Performance Metrics')
  for (var key in metrics) {
    if (metrics[key] !== null) {
      console.log(key + ': ' + wjs_performance_formatTime(metrics[key]))
    }
  }
  console.groupEnd()
}

/**
 * 上报性能指标数据
 * @param {string} url - 上报地址
 * @returns {void}
 * wjs created by 2017-07-20
 */
function wjs_performance_reportPerfMetrics(url) {
  var metrics = wjs_performance_getPerfMetrics()
  metrics.url = window.location.href
  metrics.timestamp = Date.now()
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, JSON.stringify(metrics))
  } else {
    var xhr = new XMLHttpRequest()
    xhr.open('POST', url, true)
    xhr.setRequestHeader('Content-Type', 'application/json')
    xhr.send(JSON.stringify(metrics))
  }
}

/**
 * 防抖函数
 * @param {Function} fn - 要防抖的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 防抖后的函数
 * wjs created by 2017-08-10
 */
function wjs_performance_debounce(fn, delay) {
  var timer = null
  return function() {
    clearTimeout(timer)
    timer = setTimeout(fn, delay)
  }
}

/**
 * 节流函数
 * @param {Function} fn - 要节流的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} 节流后的函数
 * wjs created by 2017-09-15
 */
function wjs_performance_throttle(fn, limit) {
  var inThrottle = false
  return function() {
    if (!inThrottle) {
      fn()
      inThrottle = true
      setTimeout(function() { inThrottle = false }, limit)
    }
  }
}

/**
 * 请求动画帧（兼容版）
 * @param {Function} fn - 回调函数
 * @returns {number} 动画帧ID
 * wjs created by 2017-10-20
 */
function wjs_performance_requestAnimationFrame(fn) {
  var raf = window.requestAnimationFrame ||
    window.webkitRequestAnimationFrame ||
    window.mozRequestAnimationFrame ||
    function(callback) { return setTimeout(callback, 16) }
  return raf(fn)
}

/**
 * 取消动画帧（兼容版）
 * @param {number} id - 动画帧ID
 * @returns {void}
 * wjs created by 2017-11-10
 */
function wjs_performance_cancelAnimationFrame(id) {
  var caf = window.cancelAnimationFrame ||
    window.webkitCancelAnimationFrame ||
    window.mozCancelAnimationFrame ||
    clearTimeout
  caf(id)
}

/**
 * 在下一帧执行函数
 * @param {Function} fn - 回调函数
 * @returns {void}
 * wjs created by 2017-12-05
 */
function wjs_performance_nextFrame(fn) {
  wjs_performance_requestAnimationFrame(function() {
    wjs_performance_requestAnimationFrame(fn)
  })
}

/**
 * 空闲时执行回调（兼容版）
 * @param {Function} fn - 回调函数
 * @param {Object} options - 配置选项
 * @returns {number} 回调ID
 * wjs created by 2018-01-15
 */
function wjs_performance_idleCallback(fn, options) {
  if ('requestIdleCallback' in window) {
    return requestIdleCallback(fn, options)
  }
  return setTimeout(fn, 100)
}

/**
 * 取消空闲回调（兼容版）
 * @param {number} id - 回调ID
 * @returns {void}
 * wjs created by 2018-02-10
 */
function wjs_performance_cancelIdleCallback(id) {
  if ('cancelIdleCallback' in window) {
    cancelIdleCallback(id)
  } else {
    clearTimeout(id)
  }
}

/**
 * 使用User Timing API测量函数执行时间
 * @param {string} name - 测量名称
 * @param {Function} fn - 要测量的函数
 * @returns {*} 函数执行结果
 * wjs created by 2018-03-20
 */
function wjs_performance_measureUserTiming(name, fn) {
  wjs_performance_mark(name + '_start')
  var result = fn()
  wjs_performance_mark(name + '_end')
  wjs_performance_measure(name, name + '_start', name + '_end')
  return result
}

/**
 * 使用User Timing API测量异步函数执行时间
 * @param {string} name - 测量名称
 * @param {Function} fn - 要测量的异步函数
 * @returns {Promise} 函数执行结果Promise
 * wjs created by 2018-04-15
 */
function wjs_performance_measureUserTimingAsync(name, fn) {
  return new Promise(function(resolve, reject) {
    wjs_performance_mark(name + '_start')
    fn().then(function(result) {
      wjs_performance_mark(name + '_end')
      wjs_performance_measure(name, name + '_start', name + '_end')
      resolve(result)
    }).catch(function(err) {
      wjs_performance_mark(name + '_end')
      wjs_performance_measure(name, name + '_start', name + '_end')
      reject(err)
    })
  })
}

/**
 * 获取指定名称的标记
 * @param {string} name - 标记名称
 * @returns {Array} 标记条目数组
 * wjs created by 2018-05-10
 */
function wjs_performance_getMarks(name) {
  return wjs_performance_getEntriesByName(name)
}

/**
 * 获取指定名称的测量
 * @param {string} name - 测量名称
 * @returns {Array} 测量条目数组
 * wjs created by 2018-06-15
 */
function wjs_performance_getMeasures(name) {
  return wjs_performance_getEntriesByName(name, 'measure')
}

/**
 * 清除所有标记
 * @returns {void}
 * wjs created by 2018-07-20
 */
function wjs_performance_clearAllMarks() {
  wjs_performance_clearMarks()
}

/**
 * 清除所有测量
 * @returns {void}
 * wjs created by 2018-08-10
 */
function wjs_performance_clearAllMeasures() {
  wjs_performance_clearMeasures()
}

/**
 * 获取长任务列表
 * @returns {Promise} 长任务条目数组Promise
 * wjs created by 2018-09-15
 */
function wjs_performance_getLongTasks() {
  if ('PerformanceObserver' in window) {
    return new Promise(function(resolve) {
      var longTasks = []
      var observer = new PerformanceObserver(function(list) {
        var entries = list.getEntries()
        for (var i = 0; i < entries.length; i++) {
          longTasks.push(entries[i])
        }
      })
      observer.observe({ type: 'longtask', buffered: true })
      setTimeout(function() {
        observer.disconnect()
        resolve(longTasks)
      }, 5000)
    })
  }
  return Promise.resolve([])
}

/**
 * 判断是否为长任务
 * @param {Object} entry - 性能条目
 * @returns {boolean} 是否为长任务
 * wjs created by 2018-10-20
 */
function wjs_performance_isLongTask(entry) {
  return entry && entry.entryType === 'longtask'
}

/**
 * 获取任务归因信息
 * @param {Object} entry - 性能条目
 * @returns {Array} 归因信息数组
 * wjs created by 2018-11-10
 */
function wjs_performance_getTaskAttribution(entry) {
  if (entry && entry.attribution) {
    return entry.attribution
  }
  return []
}

/**
 * 监控长任务
 * @param {Function} callback - 长任务回调
 * @returns {Object|null} PerformanceObserver实例，不支持则返回null
 * wjs created by 2018-12-05
 */
function wjs_performance_monitorLongTasks(callback) {
  if ('PerformanceObserver' in window) {
    var observer = new PerformanceObserver(function(list) {
      var entries = list.getEntries()
      for (var i = 0; i < entries.length; i++) {
        callback(entries[i])
      }
    })
    observer.observe({ type: 'longtask', buffered: true })
    return observer
  }
  return null
}

/**
 * 停止长任务监控
 * @param {Object} observer - PerformanceObserver实例
 * @returns {void}
 * wjs created by 2019-01-15
 */
function wjs_performance_stopMonitorLongTasks(observer) {
  if (observer && observer.disconnect) {
    observer.disconnect()
  }
}

/**
 * 获取资源类型
 * @param {Object} entry - 资源条目
 * @returns {string} 资源类型字符串
 * wjs created by 2019-02-10
 */
function wjs_performance_getResourceType(entry) {
  if (!entry) return 'unknown'
  var url = entry.name
  if (url.match(/\.js$/i)) return 'script'
  if (url.match(/\.css$/i)) return 'stylesheet'
  if (url.match(/\.(png|jpg|jpeg|gif|webp|svg)$/i)) return 'image'
  if (url.match(/\.(woff|woff2|ttf|otf)$/i)) return 'font'
  if (url.match(/\.html$/i)) return 'document'
  if (url.match(/\.(mp4|webm|ogg)$/i)) return 'video'
  if (url.match(/\.(mp3|wav|ogg)$/i)) return 'audio'
  if (url.match(/\.(json)$/i)) return 'json'
  return 'other'
}

/**
 * 按类型分组资源
 * @param {Array} resources - 资源条目数组
 * @returns {Object} 按类型分组的资源对象
 * wjs created by 2019-03-20
 */
function wjs_performance_groupResourcesByType(resources) {
  var groups = {
    script: [],
    stylesheet: [],
    image: [],
    font: [],
    document: [],
    video: [],
    audio: [],
    json: [],
    other: []
  }
  for (var i = 0; i < resources.length; i++) {
    var type = wjs_performance_getResourceType(resources[i])
    groups[type].push(resources[i])
  }
  return groups
}

/**
 * 计算资源总加载时间
 * @param {Array} resources - 资源条目数组
 * @returns {number} 总加载时间（毫秒）
 * wjs created by 2019-04-15
 */
function wjs_performance_calculateResourceLoadTime(resources) {
  var total = 0
  for (var i = 0; i < resources.length; i++) {
    total += resources[i].duration || 0
  }
  return total
}

/**
 * 查找慢速资源
 * @param {Array} resources - 资源条目数组
 * @param {number} threshold - 时间阈值（毫秒）
 * @returns {Array} 慢速资源数组
 * wjs created by 2019-05-10
 */
function wjs_performance_findSlowResources(resources, threshold) {
  return resources.filter(function(r) {
    return (r.duration || 0) > threshold
  })
}

/**
 * 查找阻塞渲染的资源
 * @param {Array} resources - 资源条目数组
 * @returns {Array} 阻塞资源数组
 * wjs created by 2019-06-15
 */
function wjs_performance_findBlockingResources(resources) {
  return resources.filter(function(r) {
    return r.initiatorType === 'script' && r.renderBlockingStatus === 'blocking'
  })
}

/**
 * 计算缓存命中率
 * @param {Array} resources - 资源条目数组
 * @returns {string} 缓存命中率百分比字符串
 * wjs created by 2019-07-20
 */
function wjs_performance_calculateCacheHitRate(resources) {
  var cached = 0
  for (var i = 0; i < resources.length; i++) {
    if ((resources[i].transferSize || 0) === 0 || resources[i].decodedBodySize === 0) {
      cached++
    }
  }
  return ((cached / resources.length) * 100).toFixed(2) + '%'
}

/**
 * 计算资源总传输大小
 * @param {Array} resources - 资源条目数组
 * @returns {number} 总传输大小（字节）
 * wjs created by 2019-08-10
 */
function wjs_performance_calculateTotalTransferSize(resources) {
  var total = 0
  for (var i = 0; i < resources.length; i++) {
    total += resources[i].transferSize || 0
  }
  return total
}

/**
 * 格式化字节数显示
 * @param {number} bytes - 字节数
 * @returns {string} 格式化后的字节字符串
 * wjs created by 2019-09-15
 */
function wjs_performance_formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
}

/**
 * 获取服务器时间信息
 * @returns {Array} 服务器时间条目数组
 * wjs created by 2019-10-20
 */
function wjs_performance_getServerTiming() {
  if (performance && performance.getEntriesByType) {
    return wjs_performance_getEntriesByType('navigation')[0]?.serverTiming || []
  }
  return []
}

/**
 * 解析服务器时间头
 * @param {string} timing - Server-Timing头字符串
 * @returns {Array} 解析后的服务器时间条目数组
 * wjs created by 2019-11-10
 */
function wjs_performance_parseServerTiming(timing) {
  if (!timing) return []
  var result = []
  var entries = timing.split(',')
  for (var i = 0; i < entries.length; i++) {
    var parts = entries[i].trim().split(';')
    var name = parts[0]
    var duration = parseFloat(parts[1]?.split('=')[1]) || 0
    var description = parts[2]?.split('=')[1] || ''
    result.push({ name: name, duration: duration, description: description })
  }
  return result
}

/**
 * 监控FPS（帧率）
 * @param {Function} callback - FPS回调函数
 * @param {number} interval - 采样间隔（毫秒），默认1000ms
 * @returns {Object} 监控对象，包含intervalId和rafId
 * wjs created by 2019-12-05
 */
function wjs_performance_monitorFPS(callback, interval) {
  var frameCount = 0
  var lastTime = wjs_performance_now()
  var id = setInterval(function() {
    var currentTime = wjs_performance_now()
    var elapsed = currentTime - lastTime
    var fps = Math.round((frameCount * 1000) / elapsed)
    callback(fps)
    frameCount = 0
    lastTime = currentTime
  }, interval || 1000)
  var rafId = wjs_performance_requestAnimationFrame(function countFrame() {
    frameCount++
    rafId = wjs_performance_requestAnimationFrame(countFrame)
  })
  return { intervalId: id, rafId: rafId }
}

/**
 * 停止FPS监控
 * @param {Object} monitor - 监控对象
 * @returns {void}
 * wjs created by 2020-01-15
 */
function wjs_performance_stopMonitorFPS(monitor) {
  clearInterval(monitor.intervalId)
  wjs_performance_cancelAnimationFrame(monitor.rafId)
}

/**
 * 测量渲染时间
 * @param {Function} fn - 要测量的函数
 * @returns {*} 函数执行结果
 * wjs created by 2020-02-10
 */
function wjs_performance_measureRenderTime(fn) {
  var start = wjs_performance_now()
  wjs_performance_requestAnimationFrame(function() {
    wjs_performance_requestAnimationFrame(function() {
      var end = wjs_performance_now()
      console.log('Render time: ' + (end - start).toFixed(2) + 'ms')
    })
  })
  return fn()
}

/**
 * 批量DOM更新
 * @param {Function} fn - 包含DOM更新的函数
 * @returns {number} 动画帧ID
 * wjs created by 2020-03-20
 */
function wjs_performance_batchDOMUpdates(fn) {
  return wjs_performance_requestAnimationFrame(function() {
    return fn()
  })
}

/**
 * 延迟执行函数
 * @param {Function} fn - 要延迟的函数
 * @returns {number} 定时器ID
 * wjs created by 2020-04-15
 */
function wjs_performance_defer(fn) {
  return setTimeout(fn, 0)
}

/**
 * 异步微任务执行
 * @param {Function} fn - 要执行的函数
 * @returns {Promise} Promise对象
 * wjs created by 2020-05-10
 */
function wjs_performance_async(fn) {
  return Promise.resolve().then(fn)
}

/**
 * 创建离屏Canvas
 * @param {number} width - 宽度
 * @param {number} height - 高度
 * @returns {HTMLCanvasElement} Canvas元素
 * wjs created by 2020-06-15
 */
function wjs_performance_offscreenCanvas(width, height) {
  var canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return canvas
}

/**
 * 创建Web Worker
 * @param {string} code - Worker代码字符串
 * @returns {Worker} Worker实例
 * wjs created by 2020-07-20
 */
function wjs_performance_webWorker(code) {
  var blob = new Blob([code], { type: 'application/javascript' })
  var url = URL.createObjectURL(blob)
  return new Worker(url)
}

/**
 * 创建SharedWorker
 * @param {string} code - Worker代码字符串
 * @returns {SharedWorker} SharedWorker实例
 * wjs created by 2020-08-10
 */
function wjs_performance_sharedWorker(code) {
  var blob = new Blob([code], { type: 'application/javascript' })
  var url = URL.createObjectURL(blob)
  return new SharedWorker(url)
}

/**
 * 终止Worker
 * @param {Worker|SharedWorker} worker - Worker实例
 * @returns {void}
 * wjs created by 2020-09-15
 */
function wjs_performance_terminateWorker(worker) {
  if (worker && worker.terminate) {
    worker.terminate()
  }
}

/**
 * 判断是否在Web Worker环境中
 * @returns {boolean} 是否在Web Worker中
 * wjs created by 2020-10-20
 */
function wjs_performance_isWebWorker() {
  return typeof importScripts !== 'undefined'
}

/**
 * 判断是否在SharedWorker环境中
 * @returns {boolean} 是否在SharedWorker中
 * wjs created by 2020-11-10
 */
function wjs_performance_isSharedWorker() {
  return typeof self !== 'undefined' && self.SharedWorkerGlobalScope && self instanceof SharedWorkerGlobalScope
}

/**
 * 在Worker中获取内存信息
 * @returns {Object|null} 内存信息对象
 * wjs created by 2020-12-05
 */
function wjs_performance_getWorkerMemoryInfo() {
  if (wjs_performance_isWebWorker() && performance && performance.memory) {
    return performance.memory
  }
  return null
}

/**
 * 创建Blob对象URL
 * @param {Blob} blob - Blob对象
 * @returns {string} 对象URL
 * wjs created by 2021-01-15
 */
function wjs_performance_createObjectURL(blob) {
  return URL.createObjectURL(blob)
}

/**
 * 撤销Blob对象URL
 * @param {string} url - 对象URL
 * @returns {void}
 * wjs created by 2021-02-10
 */
function wjs_performance_revokeObjectURL(url) {
  URL.revokeObjectURL(url)
}

/**
 * Blob转DataURL
 * @param {Blob} blob - Blob对象
 * @returns {Promise} DataURL字符串Promise
 * wjs created by 2021-03-20
 */
function wjs_performance_blobToDataURL(blob) {
  return new Promise(function(resolve, reject) {
    var reader = new FileReader()
    reader.onload = function() {
      resolve(reader.result)
    }
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

/**
 * DataURL转Blob
 * @param {string} dataURL - DataURL字符串
 * @returns {Blob} Blob对象
 * wjs created by 2021-04-15
 */
function wjs_performance_dataURLToBlob(dataURL) {
  var parts = dataURL.split(',')
  var mime = parts[0].match(/:(.*?);/)[1]
  var bstr = atob(parts[1])
  var n = bstr.length
  var u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return new Blob([u8arr], { type: mime })
}

/**
 * 压缩图片
 * @param {HTMLImageElement} image - 图片元素
 * @param {number} maxWidth - 最大宽度
 * @param {number} maxHeight - 最大高度
 * @param {number} quality - 压缩质量（0-1），默认0.8
 * @returns {Promise} 压缩后的Blob对象Promise
 * wjs created by 2021-05-10
 */
function wjs_performance_compressImage(image, maxWidth, maxHeight, quality) {
  return new Promise(function(resolve) {
    var canvas = wjs_performance_offscreenCanvas(maxWidth, maxHeight)
    var ctx = canvas.getContext('2d')
    var width = image.width
    var height = image.height
    var ratio = Math.min(maxWidth / width, maxHeight / height)
    var newWidth = width * ratio
    var newHeight = height * ratio
    canvas.width = newWidth
    canvas.height = newHeight
    ctx.drawImage(image, 0, 0, newWidth, newHeight)
    canvas.toBlob(function(blob) {
      resolve(blob)
    }, 'image/jpeg', quality || 0.8)
  })
}

/**
 * 预加载单张图片
 * @param {string} url - 图片URL
 * @returns {Promise} 图片元素Promise
 * wjs created by 2021-06-15
 */
function wjs_performance_preloadImage(url) {
  return new Promise(function(resolve, reject) {
    var img = new Image()
    img.onload = function() {
      resolve(img)
    }
    img.onerror = reject
    img.src = url
  })
}

/**
 * 预加载多张图片
 * @param {Array} urls - 图片URL数组
 * @returns {Promise} 图片元素数组Promise
 * wjs created by 2021-07-20
 */
function wjs_performance_preloadImages(urls) {
  return Promise.all(urls.map(wjs_performance_preloadImage))
}

/**
 * 图片懒加载（单张）
 * @param {HTMLImageElement} img - 图片元素
 * @param {string} src - 图片真实地址
 * @returns {IntersectionObserver|null} IntersectionObserver实例，不支持则返回null
 * wjs created by 2021-08-10
 */
function wjs_performance_lazyLoadImage(img, src) {
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          img.src = src
          observer.disconnect()
        }
      }
    })
    observer.observe(img)
    return observer
  } else {
    img.src = src
    return null
  }
}

/**
 * 图片懒加载（批量）
 * @param {string} selector - 选择器，默认img[data-src]
 * @returns {Array} IntersectionObserver实例数组
 * wjs created by 2021-09-15
 */
function wjs_performance_lazyLoadImages(selector) {
  var images = document.querySelectorAll(selector || 'img[data-src]')
  var observers = []
  for (var i = 0; i < images.length; i++) {
    var observer = wjs_performance_lazyLoadImage(images[i], images[i].getAttribute('data-src'))
    if (observer) {
      observers.push(observer)
    }
  }
  return observers
}

/**
 * 停止懒加载
 * @param {Array} observers - IntersectionObserver实例数组
 * @returns {void}
 * wjs created by 2021-10-20
 */
function wjs_performance_stopLazyLoad(observers) {
  for (var i = 0; i < observers.length; i++) {
    observers[i].disconnect()
  }
}

/**
 * 创建IntersectionObserver（兼容版）
 * @param {Function} callback - 回调函数
 * @param {Object} options - 配置选项
 * @returns {Object} IntersectionObserver实例或兼容对象
 * wjs created by 2021-11-10
 */
function wjs_performance_intersectionObserver(callback, options) {
  if ('IntersectionObserver' in window) {
    return new IntersectionObserver(callback, options)
  }
  return {
    observe: function() {},
    unobserve: function() {},
    disconnect: function() {}
  }
}

/**
 * 创建MutationObserver（兼容版）
 * @param {Function} callback - 回调函数
 * @param {Object} options - 配置选项
 * @returns {Object} MutationObserver实例或兼容对象
 * wjs created by 2021-12-05
 */
function wjs_performance_mutationObserver(callback, options) {
  if ('MutationObserver' in window) {
    return new MutationObserver(callback, options)
  }
  return {
    observe: function() {},
    disconnect: function() {}
  }
}

/**
 * 创建ResizeObserver（兼容版）
 * @param {Function} callback - 回调函数
 * @returns {Object} ResizeObserver实例或兼容对象
 * wjs created by 2022-01-15
 */
function wjs_performance_resizeObserver(callback) {
  if ('ResizeObserver' in window) {
    return new ResizeObserver(callback)
  }
  return {
    observe: function() {},
    unobserve: function() {},
    disconnect: function() {}
  }
}

/**
 * 创建PerformanceObserver（兼容版）
 * @param {Function} callback - 回调函数
 * @param {Object} options - 配置选项
 * @returns {Object} PerformanceObserver实例或兼容对象
 * wjs created by 2022-02-10
 */
function wjs_performance_performanceObserver(callback, options) {
  if ('PerformanceObserver' in window) {
    return new PerformanceObserver(callback, options)
  }
  return {
    observe: function() {},
    disconnect: function() {}
  }
}

/**
 * 监控页面可见性变化
 * @param {Function} callback - 回调函数，参数为document.hidden
 * @returns {Function} 事件处理函数，用于停止监控
 * wjs created by 2022-03-20
 */
function wjs_performance_monitorPageVisibility(callback) {
  var handler = function() {
    callback(document.hidden)
  }
  document.addEventListener('visibilitychange', handler)
  return handler
}

/**
 * 停止页面可见性监控
 * @param {Function} handler - 事件处理函数
 * @returns {void}
 * wjs created by 2022-04-15
 */
function wjs_performance_stopMonitorPageVisibility(handler) {
  document.removeEventListener('visibilitychange', handler)
}

/**
 * 监控网络状态变化
 * @param {Function} callback - 回调函数，参数为navigator.onLine
 * @returns {Function} 事件处理函数，用于停止监控
 * wjs created by 2022-05-10
 */
function wjs_performance_monitorNetworkStatus(callback) {
  var handler = function() {
    callback(navigator.onLine)
  }
  window.addEventListener('online', handler)
  window.addEventListener('offline', handler)
  return handler
}

/**
 * 停止网络状态监控
 * @param {Function} handler - 事件处理函数
 * @returns {void}
 * wjs created by 2022-06-15
 */
function wjs_performance_stopMonitorNetworkStatus(handler) {
  window.removeEventListener('online', handler)
  window.removeEventListener('offline', handler)
}

/**
 * 监控内存压力
 * @param {Function} callback - 内存压力回调
 * @param {number} threshold - 内存使用百分比阈值，默认80
 * @returns {number} 定时器ID
 * wjs created by 2022-07-20
 */
function wjs_performance_monitorMemoryPressure(callback, threshold) {
  var limit = threshold || 80
  return wjs_performance_monitorMemory(function(info) {
    var percent = parseFloat(info.usedPercent)
    if (percent >= limit) {
      callback(info)
    }
  })
}

/**
 * 强制垃圾回收（需浏览器支持）
 * @returns {void}
 * wjs created by 2022-08-10
 */
function wjs_performance_forceGC() {
  if (window.gc) {
    window.gc()
  }
}

/**
 * 收集垃圾（强制GC的别名）
 * @returns {void}
 * wjs created by 2022-09-15
 */
function wjs_performance_collectGarbage() {
  wjs_performance_forceGC()
}

/**
 * 内存泄漏检测器
 * @returns {Object} 内存泄漏检测器对象
 * wjs created by 2022-10-20
 */
function wjs_performance_memoryLeakDetector() {
  var snapshots = []
  return {
    takeSnapshot: function() {
      var info = wjs_performance_getMemoryInfo()
      if (info) {
        snapshots.push({ time: Date.now(), ...info })
      }
      return snapshots.length
    },
    getSnapshots: function() {
      return snapshots
    },
    analyze: function() {
      if (snapshots.length < 2) return null
      var first = snapshots[0]
      var last = snapshots[snapshots.length - 1]
      var diff = last.usedJSHeapSize - first.usedJSHeapSize
      var percentChange = ((diff / first.usedJSHeapSize) * 100).toFixed(2)
      return {
        snapshots: snapshots.length,
        startMemory: wjs_performance_formatBytes(first.usedJSHeapSize),
        endMemory: wjs_performance_formatBytes(last.usedJSHeapSize),
        diff: wjs_performance_formatBytes(diff),
        percentChange: percentChange + '%',
        possibleLeak: diff > 10 * 1024 * 1024
      }
    },
    reset: function() {
      snapshots = []
    }
  }
}

/**
 * 使用console.time追踪函数执行时间
 * @param {Function} fn - 要追踪的函数
 * @param {string} label - 标签
 * @returns {*} 函数执行结果
 * wjs created by 2022-11-10
 */
function wjs_performance_trace(fn, label) {
  console.time(label)
  var result = fn()
  console.timeEnd(label)
  return result
}

/**
 * 使用console.time追踪异步函数执行时间
 * @param {Function} fn - 要追踪的异步函数
 * @param {string} label - 标签
 * @returns {Promise} 函数执行结果Promise
 * wjs created by 2022-12-05
 */
function wjs_performance_traceAsync(fn, label) {
  return new Promise(function(resolve, reject) {
    console.time(label)
    fn().then(function(result) {
      console.timeEnd(label)
      resolve(result)
    }).catch(function(err) {
      console.timeEnd(label)
      reject(err)
    })
  })
}

/**
 * 使用console.profile进行性能分析
 * @param {Function} fn - 要分析的函数
 * @param {string} label - 分析标签
 * @returns {*} 函数执行结果
 * wjs created by 2023-01-15
 */
function wjs_performance_profile(fn, label) {
  console.profile(label)
  var result = fn()
  console.profileEnd(label)
  return result
}

/**
 * 使用console.profile进行异步函数性能分析
 * @param {Function} fn - 要分析的异步函数
 * @param {string} label - 分析标签
 * @returns {Promise} 函数执行结果Promise
 * wjs created by 2023-02-10
 */
function wjs_performance_profileAsync(fn, label) {
  return new Promise(function(resolve, reject) {
    console.profile(label)
    fn().then(function(result) {
      console.profileEnd(label)
      resolve(result)
    }).catch(function(err) {
      console.profileEnd(label)
      reject(err)
    })
  })
}

/**
 * 性能断言条件
 * @param {boolean} condition - 断言条件
 * @param {string} message - 断言消息
 * @returns {void}
 * wjs created by 2023-03-20
 */
function wjs_performance_assertCondition(condition, message) {
  if (!condition) {
    console.error('Performance assertion failed:', message)
  }
}

/**
 * 断言函数执行时间
 * @param {Function} fn - 要测试的函数
 * @param {number} maxTime - 最大允许时间（毫秒）
 * @param {string} message - 断言消息
 * @returns {*} 函数执行结果
 * wjs created by 2023-04-15
 */
function wjs_performance_assertTime(fn, maxTime, message) {
  var start = wjs_performance_now()
  var result = fn()
  var end = wjs_performance_now()
  var elapsed = end - start
  wjs_performance_assertCondition(elapsed <= maxTime, (message || '') + ' took ' + elapsed.toFixed(2) + 'ms, expected <= ' + maxTime + 'ms')
  return result
}

/**
 * 输出导航时间线日志
 * @returns {void}
 * wjs created by 2023-05-10
 */
function wjs_performance_logTimeline() {
  var timings = wjs_performance_getNavigationTiming()
  if (!timings) return
  console.group('Navigation Timeline')
  console.log('DNS Lookup: ' + timings.dnsTime + 'ms')
  console.log('TCP Connection: ' + timings.tcpTime + 'ms')
  console.log('TTFB: ' + timings.ttfb + 'ms')
  console.log('Download: ' + timings.downloadTime + 'ms')
  console.log('DOM Processing: ' + timings.domTime + 'ms')
  console.log('Total Load: ' + timings.loadTime + 'ms')
  console.groupEnd()
}

/**
 * 输出资源加载摘要日志
 * @returns {void}
 * wjs created by 2023-06-15
 */
function wjs_performance_logResourceSummary() {
  var resources = wjs_performance_getResourceTimings()
  var groups = wjs_performance_groupResourcesByType(resources)
  console.group('Resource Summary')
  for (var type in groups) {
    var group = groups[type]
    var totalSize = wjs_performance_calculateTotalTransferSize(group)
    var totalTime = wjs_performance_calculateResourceLoadTime(group)
    console.log(type + ': ' + group.length + ' resources, ' + wjs_performance_formatBytes(totalSize) + ', ' + totalTime.toFixed(2) + 'ms')
  }
  console.log('Total: ' + resources.length + ' resources, ' + wjs_performance_formatBytes(wjs_performance_calculateTotalTransferSize(resources)))
  console.groupEnd()
}

/**
 * 输出资源加载瀑布图日志
 * @returns {void}
 * wjs created by 2023-07-20
 */
function wjs_performance_logResourceWaterfall() {
  var resources = wjs_performance_getResourceTimings()
  console.group('Resource Waterfall')
  for (var i = 0; i < resources.length; i++) {
    var r = resources[i]
    console.log(wjs_performance_formatTime(r.startTime) + ' - ' + wjs_performance_formatTime(r.responseEnd) + ': ' + r.name + ' (' + wjs_performance_formatTime(r.duration) + ')')
  }
  console.groupEnd()
}

/**
 * 导出性能数据
 * @returns {Object} 完整性能数据对象
 * wjs created by 2023-08-10
 */
function wjs_performance_exportPerfData() {
  var data = {
    timestamp: Date.now(),
    url: window.location.href,
    userAgent: navigator.userAgent,
    metrics: wjs_performance_getPerfMetrics(),
    navigationTiming: wjs_performance_getNavigationTiming(),
    resourceTimings: wjs_performance_getResourceTimings(),
    paintTimings: wjs_performance_getPaintTimings(),
    memoryInfo: wjs_performance_getMemoryInfo(),
    browserInfo: {
      name: wjs_browser_getBrowserName(),
      version: wjs_browser_getBrowserVersion(),
      os: wjs_browser_getOS(),
      isMobile: wjs_browser_isMobile()
    }
  }
  return data
}

/**
 * 下载性能报告
 * @returns {void}
 * wjs created by 2023-09-15
 */
function wjs_performance_downloadPerfReport() {
  var data = wjs_performance_exportPerfData()
  var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  var url = URL.createObjectURL(blob)
  var a = document.createElement('a')
  a.href = url
  a.download = 'performance-report-' + Date.now() + '.json'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/**
 * 发送性能报告
 * @param {string} url - 上报地址
 * @returns {void}
 * wjs created by 2023-10-20
 */
function wjs_performance_sendPerfReport(url) {
  var data = wjs_performance_exportPerfData()
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, JSON.stringify(data))
  } else {
    var xhr = new XMLHttpRequest()
    xhr.open('POST', url, true)
    xhr.setRequestHeader('Content-Type', 'application/json')
    xhr.send(JSON.stringify(data))
  }
}

/**
 * 开始多维度性能监控
 * @param {Object} options - 监控配置选项
 * @returns {Array} 监控器数组
 * wjs created by 2023-11-10
 */
function wjs_performance_startMonitoring(options) {
  var config = options || {}
  var monitors = []
  if (config.fps) {
    monitors.push(wjs_performance_monitorFPS(config.fpsCallback || function() {}, config.fpsInterval))
  }
  if (config.memory) {
    monitors.push(wjs_performance_monitorMemory(config.memoryCallback || function() {}, config.memoryInterval))
  }
  if (config.longTasks) {
    monitors.push(wjs_performance_monitorLongTasks(config.longTasksCallback || function() {}))
  }
  if (config.pageVisibility) {
    monitors.push(wjs_performance_monitorPageVisibility(config.pageVisibilityCallback || function() {}))
  }
  if (config.network) {
    monitors.push(wjs_performance_monitorNetworkStatus(config.networkCallback || function() {}))
  }
  return monitors
}

/**
 * 停止多维度性能监控
 * @param {Array} monitors - 监控器数组
 * @returns {void}
 * wjs created by 2023-12-05
 */
function wjs_performance_stopMonitoring(monitors) {
  for (var i = 0; i < monitors.length; i++) {
    if (monitors[i].intervalId) {
      clearInterval(monitors[i].intervalId)
      if (monitors[i].rafId) {
        wjs_performance_cancelAnimationFrame(monitors[i].rafId)
      }
    } else if (monitors[i].disconnect) {
      monitors[i].disconnect()
    } else if (typeof monitors[i] === 'function') {
      wjs_performance_stopMonitorPageVisibility(monitors[i])
      wjs_performance_stopMonitorNetworkStatus(monitors[i])
    }
  }
}

/**
 * 获取性能评分（0-100）
 * @returns {number} 性能评分
 * wjs created by 2024-01-15
 */
function wjs_performance_getPerfScore() {
  var metrics = wjs_performance_getPerfMetrics()
  var score = 100
  if (metrics.firstContentfulPaint && metrics.firstContentfulPaint > 2500) {
    score -= Math.min(25, ((metrics.firstContentfulPaint - 2500) / 500) * 5)
  }
  if (metrics.timeToInteractive && metrics.timeToInteractive > 3500) {
    score -= Math.min(25, ((metrics.timeToInteractive - 3500) / 500) * 5)
  }
  if (metrics.speedIndex && metrics.speedIndex > 4300) {
    score -= Math.min(25, ((metrics.speedIndex - 4300) / 500) * 5)
  }
  if (metrics.loadTime && metrics.loadTime > 5000) {
    score -= Math.min(25, ((metrics.loadTime - 5000) / 500) * 5)
  }
  return Math.round(Math.max(0, score))
}

/**
 * 获取性能等级（A-F）
 * @returns {string} 性能等级
 * wjs created by 2024-02-10
 */
function wjs_performance_getPerfGrade() {
  var score = wjs_performance_getPerfScore()
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 70) return 'C'
  if (score >= 60) return 'D'
  return 'F'
}

/**
 * 获取性能优化建议
 * @returns {Array} 优化建议数组
 * wjs created by 2024-03-20
 */
function wjs_performance_optimizationRecommendations() {
  var metrics = wjs_performance_getPerfMetrics()
  var recommendations = []
  if (metrics.firstContentfulPaint && metrics.firstContentfulPaint > 2500) {
    recommendations.push('优化首屏渲染，考虑使用SSR或预渲染')
  }
  if (metrics.timeToInteractive && metrics.timeToInteractive > 3500) {
    recommendations.push('减少阻塞资源，考虑异步加载非关键脚本')
  }
  if (metrics.speedIndex && metrics.speedIndex > 4300) {
    recommendations.push('优化图片加载，使用懒加载和适当的图片格式')
  }
  if (metrics.loadTime && metrics.loadTime > 5000) {
    recommendations.push('优化资源大小，启用Gzip压缩和缓存')
  }
  var resources = wjs_performance_getResourceTimings()
  var slowResources = wjs_performance_findSlowResources(resources, 2000)
  if (slowResources.length > 0) {
    recommendations.push('优化慢速资源加载，考虑CDN或资源合并')
  }
  var cacheHitRate = parseFloat(wjs_performance_calculateCacheHitRate(resources))
  if (cacheHitRate < 60) {
    recommendations.push('提高缓存命中率，优化HTTP缓存策略')
  }
  return recommendations
}

/**
 * 综合性能分析
 * @returns {Object} 完整性能分析报告
 * wjs created by 2024-04-15
 */
function wjs_performance_analyze() {
  return {
    score: wjs_performance_getPerfScore(),
    grade: wjs_performance_getPerfGrade(),
    metrics: wjs_performance_getPerfMetrics(),
    recommendations: wjs_performance_optimizationRecommendations(),
    resourceSummary: wjs_performance_groupResourcesByType(wjs_performance_getResourceTimings()),
    memoryInfo: wjs_performance_getMemoryInfo()
  }
}
