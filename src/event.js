/**
 * @file 事件处理工具函数
 * @description 提供常用的事件绑定、解绑和事件处理方法，属于wjs-js-toolkit工具库
 * @module event
 */

/**
 * 添加事件监听
 * @param {HTMLElement} element - DOM元素
 * @param {string} eventName - 事件名
 * @param {Function} handler - 事件处理函数
 * @param {boolean|Object} options - 选项
 * wjs created by 2015-05-10
 */
function wjs_event_add(element, eventName, handler, options) {
  if (element.addEventListener) {
    element.addEventListener(eventName, handler, options)
  } else if (element.attachEvent) {
    element.attachEvent('on' + eventName, handler)
  }
}

/**
 * 移除事件监听
 * @param {HTMLElement} element - DOM元素
 * @param {string} eventName - 事件名
 * @param {Function} handler - 事件处理函数
 * @param {boolean|Object} options - 选项
 * wjs created by 2015-05-15
 */
function wjs_event_remove(element, eventName, handler, options) {
  if (element.removeEventListener) {
    element.removeEventListener(eventName, handler, options)
  } else if (element.detachEvent) {
    element.detachEvent('on' + eventName, handler)
  }
}

/**
 * 阻止事件冒泡
 * @param {Event} event - 事件对象
 * wjs created by 2015-05-20
 */
function wjs_event_stopPropagation(event) {
  if (event.stopPropagation) {
    event.stopPropagation()
  } else {
    event.cancelBubble = true
  }
}

/**
 * 阻止默认行为
 * @param {Event} event - 事件对象
 * wjs created by 2015-05-25
 */
function wjs_event_preventDefault(event) {
  if (event.preventDefault) {
    event.preventDefault()
  } else {
    event.returnValue = false
  }
}

/**
 * 阻止事件冒泡和默认行为
 * @param {Event} event - 事件对象
 * wjs created by 2015-06-01
 */
function wjs_event_stop(event) {
  wjs_event_stopPropagation(event)
  wjs_event_preventDefault(event)
}

/**
 * 获取事件目标元素
 * @param {Event} event - 事件对象
 * @returns {HTMLElement} 目标元素
 * wjs created by 2015-06-05
 */
function wjs_event_getTarget(event) {
  return event.target || event.srcElement
}

/**
 * 获取事件触发元素（冒泡中的当前元素）
 * @param {Event} event - 事件对象
 * @returns {HTMLElement} 当前元素
 * wjs created by 2015-06-10
 */
function wjs_event_getCurrentTarget(event) {
  return event.currentTarget || event.srcElement
}

/**
 * 获取鼠标位置（相对于视口）
 * @param {Event} event - 事件对象
 * @returns {Object} {x, y}
 * wjs created by 2015-07-01
 */
function wjs_event_getMousePosition(event) {
  return {
    x: event.clientX || event.pageX,
    y: event.clientY || event.pageY
  }
}

/**
 * 获取鼠标位置（相对于文档）
 * @param {Event} event - 事件对象
 * @returns {Object} {x, y}
 * wjs created by 2015-07-05
 */
function wjs_event_getMousePositionInDocument(event) {
  var doc = document.documentElement
  var body = document.body
  return {
    x: event.pageX || event.clientX + (doc.scrollLeft || body.scrollLeft),
    y: event.pageY || event.clientY + (doc.scrollTop || body.scrollTop)
  }
}

/**
 * 获取鼠标位置（相对于元素）
 * @param {Event} event - 事件对象
 * @param {HTMLElement} element - 元素
 * @returns {Object} {x, y}
 * wjs created by 2015-07-10
 */
function wjs_event_getMousePositionInElement(event, element) {
  var rect = element.getBoundingClientRect()
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  }
}

/**
 * 获取触摸位置
 * @param {Event} event - 事件对象
 * @param {number} index - 触摸点索引
 * @returns {Object} {x, y}
 * wjs created by 2015-08-01
 */
function wjs_event_getTouchPosition(event, index) {
  var touch = event.touches[index || 0]
  if (touch) {
    return {
      x: touch.clientX,
      y: touch.clientY
    }
  }
  return { x: 0, y: 0 }
}

/**
 * 获取所有触摸点位置
 * @param {Event} event - 事件对象
 * @returns {Array} 触摸点数组
 * wjs created by 2015-08-05
 */
function wjs_event_getAllTouchPositions(event) {
  var positions = []
  for (var i = 0; i < event.touches.length; i++) {
    positions.push(wjs_event_getTouchPosition(event, i))
  }
  return positions
}

/**
 * 获取事件类型
 * @param {Event} event - 事件对象
 * @returns {string} 事件类型
 * wjs created by 2015-08-10
 */
function wjs_event_getType(event) {
  return event.type
}

/**
 * 获取事件时间戳
 * @param {Event} event - 事件对象
 * @returns {number} 时间戳
 * wjs created by 2015-09-01
 */
function wjs_event_getTimestamp(event) {
  return event.timeStamp || Date.now()
}

/**
 * 判断是否为左击
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否左击
 * wjs created by 2015-09-05
 */
function wjs_event_isLeftClick(event) {
  return event.button === 0
}

/**
 * 判断是否为右击
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否右击
 * wjs created by 2015-09-10
 */
function wjs_event_isRightClick(event) {
  return event.button === 2
}

/**
 * 判断是否为中击
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否中击
 * wjs created by 2015-10-01
 */
function wjs_event_isMiddleClick(event) {
  return event.button === 1
}

/**
 * 获取按键码
 * @param {Event} event - 事件对象
 * @returns {number} 按键码
 * wjs created by 2015-10-05
 */
function wjs_event_getKeyCode(event) {
  return event.keyCode || event.which
}

/**
 * 判断是否按下Ctrl键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下Ctrl
 * wjs created by 2015-10-10
 */
function wjs_event_isCtrlPressed(event) {
  return event.ctrlKey || event.metaKey
}

/**
 * 判断是否按下Shift键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下Shift
 * wjs created by 2015-11-01
 */
function wjs_event_isShiftPressed(event) {
  return event.shiftKey
}

/**
 * 判断是否按下Alt键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下Alt
 * wjs created by 2015-11-05
 */
function wjs_event_isAltPressed(event) {
  return event.altKey
}

/**
 * 判断是否按下Enter键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下Enter
 * wjs created by 2015-11-10
 */
function wjs_event_isEnterPressed(event) {
  return wjs_event_getKeyCode(event) === 13
}

/**
 * 判断是否按下Esc键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下Esc
 * wjs created by 2015-12-01
 */
function wjs_event_isEscPressed(event) {
  return wjs_event_getKeyCode(event) === 27
}

/**
 * 判断是否按下空格键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下空格
 * wjs created by 2015-12-05
 */
function wjs_event_isSpacePressed(event) {
  return wjs_event_getKeyCode(event) === 32
}

/**
 * 判断是否按下Tab键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下Tab
 * wjs created by 2015-12-10
 */
function wjs_event_isTabPressed(event) {
  return wjs_event_getKeyCode(event) === 9
}

/**
 * 判断是否按下方向键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下方向键
 * wjs created by 2016-01-01
 */
function wjs_event_isArrowKeyPressed(event) {
  var keyCode = wjs_event_getKeyCode(event)
  return keyCode >= 37 && keyCode <= 40
}

/**
 * 判断是否按下上方向键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下上方向键
 * wjs created by 2016-01-05
 */
function wjs_event_isArrowUpPressed(event) {
  return wjs_event_getKeyCode(event) === 38
}

/**
 * 判断是否按下下方向键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下下方向键
 * wjs created by 2016-01-10
 */
function wjs_event_isArrowDownPressed(event) {
  return wjs_event_getKeyCode(event) === 40
}

/**
 * 判断是否按下左方向键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下左方向键
 * wjs created by 2016-02-01
 */
function wjs_event_isArrowLeftPressed(event) {
  return wjs_event_getKeyCode(event) === 37
}

/**
 * 判断是否按下右方向键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下右方向键
 * wjs created by 2016-02-05
 */
function wjs_event_isArrowRightPressed(event) {
  return wjs_event_getKeyCode(event) === 39
}

/**
 * 判断是否按下数字键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下数字键
 * wjs created by 2016-02-10
 */
function wjs_event_isNumberKeyPressed(event) {
  var keyCode = wjs_event_getKeyCode(event)
  return (keyCode >= 48 && keyCode <= 57) || (keyCode >= 96 && keyCode <= 105)
}

/**
 * 判断是否按下字母键
 * @param {Event} event - 事件对象
 * @returns {boolean} 是否按下字母键
 * wjs created by 2016-03-01
 */
function wjs_event_isLetterKeyPressed(event) {
  var keyCode = wjs_event_getKeyCode(event)
  return (keyCode >= 65 && keyCode <= 90)
}

/**
 * 事件委托
 * @param {HTMLElement} parent - 父元素
 * @param {string} selector - 子元素选择器
 * @param {string} eventName - 事件名
 * @param {Function} handler - 事件处理函数
 * wjs created by 2016-03-05
 */
function wjs_event_delegate(parent, selector, eventName, handler) {
  wjs_event_add(parent, eventName, function(event) {
    var target = wjs_event_getTarget(event)
    while (target && target !== parent) {
      if (target.matches && target.matches(selector)) {
        handler.call(target, event)
        return
      }
      target = target.parentNode
    }
  })
}

/**
 * 一次性事件绑定
 * @param {HTMLElement} element - DOM元素
 * @param {string} eventName - 事件名
 * @param {Function} handler - 事件处理函数
 * wjs created by 2016-03-10
 */
function wjs_event_one(element, eventName, handler) {
  var wrapper = function(event) {
    handler.call(this, event)
    wjs_event_remove(element, eventName, wrapper)
  }
  wjs_event_add(element, eventName, wrapper)
}

/**
 * 触发自定义事件
 * @param {HTMLElement} element - DOM元素
 * @param {string} eventName - 事件名
 * @param {Object} data - 事件数据
 * wjs created by 2016-04-01
 */
function wjs_event_trigger(element, eventName, data) {
  var event
  if (window.CustomEvent) {
    event = new CustomEvent(eventName, { detail: data })
  } else {
    event = document.createEvent('CustomEvent')
    event.initCustomEvent(eventName, true, true, data)
  }
  element.dispatchEvent(event)
}

/**
 * 触发原生事件
 * @param {HTMLElement} element - DOM元素
 * @param {string} eventName - 事件名
 * wjs created by 2016-04-05
 */
function wjs_event_triggerNative(element, eventName) {
  var event = document.createEvent('Event')
  event.initEvent(eventName, true, true)
  element.dispatchEvent(event)
}

/**
 * 创建事件监听器管理器
 * @returns {Object} 管理器对象
 * wjs created by 2016-04-10
 */
function wjs_event_createManager() {
  var listeners = {}
  
  return {
    on: function(eventName, handler) {
      if (!listeners[eventName]) {
        listeners[eventName] = []
      }
      listeners[eventName].push(handler)
      return this
    },
    
    off: function(eventName, handler) {
      if (!listeners[eventName]) return this
      if (handler) {
        listeners[eventName] = listeners[eventName].filter(function(h) {
          return h !== handler
        })
      } else {
        listeners[eventName] = []
      }
      return this
    },
    
    emit: function(eventName, data) {
      if (!listeners[eventName]) return this
      listeners[eventName].forEach(function(handler) {
        try {
          handler(data)
        } catch (e) {
          console.error('Event handler error:', e)
        }
      })
      return this
    },
    
    once: function(eventName, handler) {
      var wrapper = function(data) {
        handler(data)
        this.off(eventName, wrapper)
      }.bind(this)
      this.on(eventName, wrapper)
      return this
    },
    
    clear: function() {
      listeners = {}
      return this
    },
    
    listeners: function(eventName) {
      return listeners[eventName] ? listeners[eventName].slice() : []
    }
  }
}

/**
 * 防抖函数
 * @param {Function} func - 函数
 * @param {number} wait - 等待时间（毫秒）
 * @param {boolean} immediate - 是否立即执行
 * @returns {Function} 防抖后的函数
 * wjs created by 2016-05-01
 */
function wjs_event_debounce(func, wait, immediate) {
  var timeout = null
  return function() {
    var context = this
    var args = arguments
    if (timeout) clearTimeout(timeout)
    if (immediate) {
      var callNow = !timeout
      timeout = setTimeout(function() {
        timeout = null
      }, wait)
      if (callNow) func.apply(context, args)
    } else {
      timeout = setTimeout(function() {
        func.apply(context, args)
      }, wait)
    }
  }
}

/**
 * 节流函数
 * @param {Function} func - 函数
 * @param {number} wait - 等待时间（毫秒）
 * @param {Object} options - 选项
 * @returns {Function} 节流后的函数
 * wjs created by 2016-05-05
 */
function wjs_event_throttle(func, wait, options) {
  var timeout = null
  var previous = 0
  options = options || {}
  
  return function() {
    var now = Date.now()
    var context = this
    var args = arguments
    
    if (!previous && options.leading === false) {
      previous = now
    }
    
    if (now - previous >= wait) {
      if (timeout) {
        clearTimeout(timeout)
        timeout = null
      }
      func.apply(context, args)
      previous = now
    } else if (!timeout && options.trailing !== false) {
      timeout = setTimeout(function() {
        func.apply(context, args)
        previous = options.leading === false ? 0 : Date.now()
        timeout = null
      }, wait - (now - previous))
    }
  }
}

/**
 * 延迟执行函数
 * @param {Function} func - 函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {number} 定时器ID
 * wjs created by 2016-05-10
 */
function wjs_event_delay(func, delay) {
  return setTimeout(func, delay)
}

/**
 * 取消延迟执行
 * @param {number} timerId - 定时器ID
 * wjs created by 2016-06-01
 */
function wjs_event_cancelDelay(timerId) {
  clearTimeout(timerId)
}

/**
 * 间隔执行函数
 * @param {Function} func - 函数
 * @param {number} interval - 间隔时间（毫秒）
 * @returns {number} 定时器ID
 * wjs created by 2016-06-05
 */
function wjs_event_interval(func, interval) {
  return setInterval(func, interval)
}

/**
 * 取消间隔执行
 * @param {number} timerId - 定时器ID
 * wjs created by 2016-06-10
 */
function wjs_event_cancelInterval(timerId) {
  clearInterval(timerId)
}

/**
 * 动画帧执行
 * @param {Function} func - 函数
 * @returns {number} 帧ID
 * wjs created by 2016-07-01
 */
function wjs_event_requestAnimationFrame(func) {
  return (window.requestAnimationFrame || 
         window.webkitRequestAnimationFrame || 
         window.mozRequestAnimationFrame || 
         function(f) { return setTimeout(f, 16) }
)(func)
}

/**
 * 取消动画帧
 * @param {number} frameId - 帧ID
 * wjs created by 2016-07-05
 */
function wjs_event_cancelAnimationFrame(frameId) {
  return (window.cancelAnimationFrame || 
         window.webkitCancelAnimationFrame || 
         window.mozCancelAnimationFrame || 
         function(id) { clearTimeout(id) }
)(frameId)
}

/**
 * 空闲时执行
 * @param {Function} func - 函数
 * @param {Object} options - 选项
 * @returns {number} ID
 * wjs created by 2016-07-10
 */
function wjs_event_requestIdleCallback(func, options) {
  return window.requestIdleCallback ? 
         window.requestIdleCallback(func, options) : 
         setTimeout(func, 0)
}

/**
 * 取消空闲执行
 * @param {number} id - ID
 * wjs created by 2016-08-01
 */
function wjs_event_cancelIdleCallback(id) {
  return window.cancelIdleCallback ? 
         window.cancelIdleCallback(id) : 
         clearTimeout(id)
}

/**
 * 页面可见性变化监听
 * @param {Function} handler - 处理函数
 * wjs created by 2016-08-05
 */
function wjs_event_onVisibilityChange(handler) {
  var eventName = document.hidden ? 'visibilitychange' : 'webkitvisibilitychange'
  wjs_event_add(document, eventName, handler)
}

/**
 * 页面加载完成监听
 * @param {Function} handler - 处理函数
 * wjs created by 2016-08-10
 */
function wjs_event_onLoad(handler) {
  if (document.readyState === 'complete') {
    handler()
  } else {
    wjs_event_add(window, 'load', handler)
  }
}

/**
 * DOM加载完成监听
 * @param {Function} handler - 处理函数
 * wjs created by 2016-09-01
 */
function wjs_event_onDomReady(handler) {
  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    handler()
  } else {
    wjs_event_add(document, 'DOMContentLoaded', handler)
  }
}

/**
 * 页面卸载前监听
 * @param {Function} handler - 处理函数
 * wjs created by 2016-09-05
 */
function wjs_event_onBeforeUnload(handler) {
  wjs_event_add(window, 'beforeunload', handler)
}

/**
 * 页面卸载监听
 * @param {Function} handler - 处理函数
 * wjs created by 2016-09-10
 */
function wjs_event_onUnload(handler) {
  wjs_event_add(window, 'unload', handler)
}

/**
 * 窗口大小变化监听
 * @param {Function} handler - 处理函数
 * @param {number} delay - 防抖延迟（毫秒）
 * wjs created by 2016-10-01
 */
function wjs_event_onResize(handler, delay) {
  var wrapped = delay ? wjs_event_debounce(handler, delay) : handler
  wjs_event_add(window, 'resize', wrapped)
}

/**
 * 窗口滚动监听
 * @param {Function} handler - 处理函数
 * @param {number} delay - 节流延迟（毫秒）
 * wjs created by 2016-10-05
 */
function wjs_event_onScroll(handler, delay) {
  var wrapped = delay ? wjs_event_throttle(handler, delay) : handler
  wjs_event_add(window, 'scroll', wrapped)
}

/**
 * 获取滚动位置
 * @returns {Object} {x, y}
 * wjs created by 2016-10-10
 */
function wjs_event_getScrollPosition() {
  return {
    x: window.pageXOffset || document.documentElement.scrollLeft,
    y: window.pageYOffset || document.documentElement.scrollTop
  }
}

/**
 * 设置滚动位置
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * wjs created by 2016-11-01
 */
function wjs_event_setScrollPosition(x, y) {
  window.scrollTo(x, y)
}

/**
 * 平滑滚动到指定位置
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @param {Object} options - 选项
 * wjs created by 2016-11-05
 */
function wjs_event_smoothScrollTo(x, y, options) {
  if (window.scrollTo) {
    window.scrollTo(Object.assign({ left: x, top: y, behavior: 'smooth' }, options))
  } else {
    wjs_event_setScrollPosition(x, y)
  }
}

/**
 * 滚动到顶部
 * @param {Object} options - 选项
 * wjs created by 2016-11-10
 */
function wjs_event_scrollToTop(options) {
  wjs_event_smoothScrollTo(0, 0, options)
}

/**
 * 滚动到底部
 * @param {Object} options - 选项
 * wjs created by 2016-12-01
 */
function wjs_event_scrollToBottom(options) {
  var height = document.documentElement.scrollHeight - window.innerHeight
  wjs_event_smoothScrollTo(0, height, options)
}

/**
 * 判断是否滚动到顶部
 * @returns {boolean} 是否在顶部
 * wjs created by 2016-12-05
 */
function wjs_event_isAtScrollTop() {
  return wjs_event_getScrollPosition().y === 0
}

/**
 * 判断是否滚动到底部
 * @returns {boolean} 是否在底部
 * wjs created by 2016-12-10
 */
function wjs_event_isAtScrollBottom() {
  var scrollPos = wjs_event_getScrollPosition().y
  var docHeight = document.documentElement.scrollHeight
  var winHeight = window.innerHeight
  return scrollPos + winHeight >= docHeight - 10
}

/**
 * 获取元素滚动位置
 * @param {HTMLElement} element - 元素
 * @returns {Object} {x, y}
 * wjs created by 2017-01-01
 */
function wjs_event_getElementScrollPosition(element) {
  return {
    x: element.scrollLeft,
    y: element.scrollTop
  }
}

/**
 * 设置元素滚动位置
 * @param {HTMLElement} element - 元素
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * wjs created by 2017-01-05
 */
function wjs_event_setElementScrollPosition(element, x, y) {
  element.scrollLeft = x
  element.scrollTop = y
}

/**
 * 元素平滑滚动
 * @param {HTMLElement} element - 元素
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * wjs created by 2017-01-10
 */
function wjs_event_elementSmoothScroll(element, x, y) {
  if (element.scrollTo) {
    element.scrollTo({ left: x, top: y, behavior: 'smooth' })
  } else {
    wjs_event_setElementScrollPosition(element, x, y)
  }
}

/**
 * 元素滚动到顶部
 * @param {HTMLElement} element - 元素
 * wjs created by 2017-02-01
 */
function wjs_event_elementScrollToTop(element) {
  wjs_event_elementSmoothScroll(element, 0, 0)
}

/**
 * 元素滚动到底部
 * @param {HTMLElement} element - 元素
 * wjs created by 2017-02-05
 */
function wjs_event_elementScrollToBottom(element) {
  var height = element.scrollHeight - element.clientHeight
  wjs_event_elementSmoothScroll(element, 0, height)
}

/**
 * 键盘事件处理封装
 * @param {Object} handlers - 按键处理对象
 * @returns {Function} 事件处理函数
 * wjs created by 2017-02-10
 */
function wjs_event_keyHandler(handlers) {
  return function(event) {
    var keyCode = wjs_event_getKeyCode(event)
    var keyName = wjs_event_getKeyName(keyCode)
    
    if (handlers[keyCode]) {
      handlers[keyCode](event)
    }
    if (handlers[keyName]) {
      handlers[keyName](event)
    }
  }
}

/**
 * 获取按键名称
 * @param {number} keyCode - 按键码
 * @returns {string} 按键名称
 * wjs created by 2017-03-01
 */
function wjs_event_getKeyName(keyCode) {
  var keyMap = {
    8: 'Backspace',
    9: 'Tab',
    13: 'Enter',
    16: 'Shift',
    17: 'Ctrl',
    18: 'Alt',
    27: 'Esc',
    32: 'Space',
    37: 'ArrowLeft',
    38: 'ArrowUp',
    39: 'ArrowRight',
    40: 'ArrowDown',
    48: '0',
    49: '1',
    50: '2',
    51: '3',
    52: '4',
    53: '5',
    54: '6',
    55: '7',
    56: '8',
    57: '9',
    65: 'A',
    66: 'B',
    67: 'C',
    68: 'D',
    69: 'E',
    70: 'F',
    71: 'G',
    72: 'H',
    73: 'I',
    74: 'J',
    75: 'K',
    76: 'L',
    77: 'M',
    78: 'N',
    79: 'O',
    80: 'P',
    81: 'Q',
    82: 'R',
    83: 'S',
    84: 'T',
    85: 'U',
    86: 'V',
    87: 'W',
    88: 'X',
    89: 'Y',
    90: 'Z',
    112: 'F1',
    113: 'F2',
    114: 'F3',
    115: 'F4',
    116: 'F5',
    117: 'F6',
    118: 'F7',
    119: 'F8',
    120: 'F9',
    121: 'F10',
    122: 'F11',
    123: 'F12'
  }
  return keyMap[keyCode] || ''
}

/**
 * 获取触摸滑动方向
 * @param {Event} startEvent - 开始触摸事件
 * @param {Event} endEvent - 结束触摸事件
 * @returns {string} 方向（up/down/left/right）
 * wjs created by 2017-03-05
 */
function wjs_event_getTouchDirection(startEvent, endEvent) {
  var startPos = wjs_event_getTouchPosition(startEvent)
  var endPos = wjs_event_getTouchPosition(endEvent)
  
  var dx = endPos.x - startPos.x
  var dy = endPos.y - startPos.y
  
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? 'right' : 'left'
  } else {
    return dy > 0 ? 'down' : 'up'
  }
}

/**
 * 获取触摸滑动距离
 * @param {Event} startEvent - 开始触摸事件
 * @param {Event} endEvent - 结束触摸事件
 * @returns {Object} {x, y}
 * wjs created by 2017-03-10
 */
function wjs_event_getTouchDistance(startEvent, endEvent) {
  var startPos = wjs_event_getTouchPosition(startEvent)
  var endPos = wjs_event_getTouchPosition(endEvent)
  
  return {
    x: endPos.x - startPos.x,
    y: endPos.y - startPos.y
  }
}

/**
 * 获取触摸滑动速度
 * @param {Event} startEvent - 开始触摸事件
 * @param {Event} endEvent - 结束触摸事件
 * @returns {Object} {x, y}
 * wjs created by 2018-01-01
 */
function wjs_event_getTouchSpeed(startEvent, endEvent) {
  var distance = wjs_event_getTouchDistance(startEvent, endEvent)
  var time = endEvent.timeStamp - startEvent.timeStamp
  
  if (time === 0) return { x: 0, y: 0 }
  
  return {
    x: distance.x / time,
    y: distance.y / time
  }
}

/**
 * 触摸滑动处理封装
 * @param {HTMLElement} element - 元素
 * @param {Object} handlers - 处理函数对象
 * wjs created by 2018-01-05
 */
function wjs_event_handleTouchSwipe(element, handlers) {
  var startEvent = null
  
  wjs_event_add(element, 'touchstart', function(event) {
    startEvent = event
  })
  
  wjs_event_add(element, 'touchend', function(event) {
    if (!startEvent) return
    
    var direction = wjs_event_getTouchDirection(startEvent, event)
    var distance = wjs_event_getTouchDistance(startEvent, event)
    
    if (handlers[direction]) {
      handlers[direction](distance)
    }
    
    startEvent = null
  })
}

/**
 * 拖拽处理封装
 * @param {HTMLElement} element - 元素
 * @param {Object} handlers - 处理函数对象
 * wjs created by 2018-01-10
 */
function wjs_event_handleDrag(element, handlers) {
  var isDragging = false
  var startPos = null
  
  wjs_event_add(element, 'mousedown', function(event) {
    isDragging = true
    startPos = wjs_event_getMousePosition(event)
    wjs_event_stop(event)
    
    if (handlers.start) {
      handlers.start(startPos)
    }
  })
  
  wjs_event_add(document, 'mousemove', function(event) {
    if (!isDragging || !startPos) return
    
    var currentPos = wjs_event_getMousePosition(event)
    var delta = {
      x: currentPos.x - startPos.x,
      y: currentPos.y - startPos.y
    }
    
    if (handlers.move) {
      handlers.move(currentPos, delta)
    }
  })
  
  wjs_event_add(document, 'mouseup', function(event) {
    if (!isDragging) return
    
    isDragging = false
    var endPos = wjs_event_getMousePosition(event)
    
    if (handlers.end) {
      handlers.end(endPos)
    }
    
    startPos = null
  })
}

/**
 * 触摸拖拽处理封装
 * @param {HTMLElement} element - 元素
 * @param {Object} handlers - 处理函数对象
 * wjs created by 2018-02-01
 */
function wjs_event_handleTouchDrag(element, handlers) {
  var isDragging = false
  var startPos = null
  
  wjs_event_add(element, 'touchstart', function(event) {
    isDragging = true
    startPos = wjs_event_getTouchPosition(event)
    wjs_event_stop(event)
    
    if (handlers.start) {
      handlers.start(startPos)
    }
  })
  
  wjs_event_add(document, 'touchmove', function(event) {
    if (!isDragging || !startPos) return
    
    var currentPos = wjs_event_getTouchPosition(event)
    var delta = {
      x: currentPos.x - startPos.x,
      y: currentPos.y - startPos.y
    }
    
    if (handlers.move) {
      handlers.move(currentPos, delta)
    }
  })
  
  wjs_event_add(document, 'touchend', function(event) {
    if (!isDragging) return
    
    isDragging = false
    var endPos = wjs_event_getTouchPosition(event)
    
    if (handlers.end) {
      handlers.end(endPos)
    }
    
    startPos = null
  })
}

/**
 * 滚轮事件处理封装
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * wjs created by 2018-02-05
 */
function wjs_event_handleWheel(element, handler) {
  var eventName = 'onwheel' in document ? 'wheel' : 
                 'onmousewheel' in document ? 'mousewheel' : 'DOMMouseScroll'
  
  wjs_event_add(element, eventName, function(event) {
    var delta = 0
    if (event.wheelDelta) {
      delta = event.wheelDelta > 0 ? -1 : 1
    } else if (event.detail) {
      delta = event.detail > 0 ? 1 : -1
    }
    
    handler(delta, event)
  })
}

/**
 * 长按事件处理
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * @param {number} delay - 长按延迟（毫秒）
 * wjs created by 2018-02-10
 */
function wjs_event_handleLongPress(element, handler, delay) {
  var timeout = null
  
  wjs_event_add(element, 'mousedown', function() {
    timeout = setTimeout(handler, delay || 500)
  })
  
  wjs_event_add(element, 'mouseup', function() {
    if (timeout) {
      clearTimeout(timeout)
      timeout = null
    }
  })
  
  wjs_event_add(element, 'mouseleave', function() {
    if (timeout) {
      clearTimeout(timeout)
      timeout = null
    }
  })
}

/**
 * 触摸长按事件处理
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * @param {number} delay - 长按延迟（毫秒）
 * wjs created by 2019-01-01
 */
function wjs_event_handleTouchLongPress(element, handler, delay) {
  var timeout = null
  
  wjs_event_add(element, 'touchstart', function(event) {
    wjs_event_stop(event)
    timeout = setTimeout(handler, delay || 500)
  })
  
  wjs_event_add(element, 'touchend', function() {
    if (timeout) {
      clearTimeout(timeout)
      timeout = null
    }
  })
  
  wjs_event_add(element, 'touchcancel', function() {
    if (timeout) {
      clearTimeout(timeout)
      timeout = null
    }
  })
}

/**
 * 双击事件处理
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * @param {number} delay - 双击间隔（毫秒）
 * wjs created by 2019-01-05
 */
function wjs_event_handleDoubleClick(element, handler, delay) {
  var lastClickTime = 0
  var clickDelay = delay || 300
  
  wjs_event_add(element, 'click', function(event) {
    var now = Date.now()
    if (now - lastClickTime < clickDelay) {
      handler(event)
    }
    lastClickTime = now
  })
}

/**
 * 双击触摸事件处理
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * @param {number} delay - 双击间隔（毫秒）
 * wjs created by 2019-01-10
 */
function wjs_event_handleDoubleTap(element, handler, delay) {
  var lastTapTime = 0
  var tapDelay = delay || 300
  
  wjs_event_add(element, 'touchend', function(event) {
    var now = Date.now()
    if (now - lastTapTime < tapDelay) {
      handler(event)
    }
    lastTapTime = now
  })
}

/**
 * 点击外部事件处理
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * wjs created by 2019-02-01
 */
function wjs_event_handleClickOutside(element, handler) {
  wjs_event_add(document, 'click', function(event) {
    var target = wjs_event_getTarget(event)
    if (!element.contains(target)) {
      handler(event)
    }
  })
}

/**
 * 触摸外部事件处理
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * wjs created by 2019-02-05
 */
function wjs_event_handleTouchOutside(element, handler) {
  wjs_event_add(document, 'touchend', function(event) {
    var target = wjs_event_getTarget(event)
    if (!element.contains(target)) {
      handler(event)
    }
  })
}

/**
 * 焦点事件处理封装
 * @param {HTMLElement} element - 元素
 * @param {Object} handlers - 处理函数对象
 * wjs created by 2020-01-01
 */
function wjs_event_handleFocus(element, handlers) {
  if (handlers.focus) {
    wjs_event_add(element, 'focus', handlers.focus)
  }
  if (handlers.blur) {
    wjs_event_add(element, 'blur', handlers.blur)
  }
  if (handlers.focusin) {
    wjs_event_add(element, 'focusin', handlers.focusin)
  }
  if (handlers.focusout) {
    wjs_event_add(element, 'focusout', handlers.focusout)
  }
}

/**
 * 输入事件处理封装
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * @param {number} delay - 防抖延迟（毫秒）
 * wjs created by 2020-01-05
 */
function wjs_event_handleInput(element, handler, delay) {
  var wrapped = delay ? wjs_event_debounce(handler, delay) : handler
  wjs_event_add(element, 'input', wrapped)
}

/**
 * 提交事件处理封装
 * @param {HTMLFormElement} form - 表单元素
 * @param {Function} handler - 处理函数
 * wjs created by 2020-01-10
 */
function wjs_event_handleSubmit(form, handler) {
  wjs_event_add(form, 'submit', function(event) {
    wjs_event_preventDefault(event)
    handler(event)
  })
}

/**
 * 复制事件处理封装
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * wjs created by 2021-01-01
 */
function wjs_event_handleCopy(element, handler) {
  wjs_event_add(element, 'copy', function(event) {
    var text = window.getSelection().toString()
    handler(text, event)
  })
}

/**
 * 剪切事件处理封装
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * wjs created by 2021-01-05
 */
function wjs_event_handleCut(element, handler) {
  wjs_event_add(element, 'cut', function(event) {
    var text = window.getSelection().toString()
    handler(text, event)
  })
}

/**
 * 粘贴事件处理封装
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * wjs created by 2021-01-10
 */
function wjs_event_handlePaste(element, handler) {
  wjs_event_add(element, 'paste', function(event) {
    var text = event.clipboardData ? event.clipboardData.getData('text') : ''
    handler(text, event)
  })
}

/**
 * 拖动事件处理封装
 * @param {HTMLElement} element - 元素
 * @param {Object} handlers - 处理函数对象
 * wjs created by 2022-01-01
 */
function wjs_event_handleDragAndDrop(element, handlers) {
  wjs_event_add(element, 'dragstart', function(event) {
    if (handlers.start) handlers.start(event)
  })
  
  wjs_event_add(element, 'drag', function(event) {
    if (handlers.drag) handlers.drag(event)
  })
  
  wjs_event_add(element, 'dragend', function(event) {
    if (handlers.end) handlers.end(event)
  })
  
  wjs_event_add(element, 'dragenter', function(event) {
    wjs_event_preventDefault(event)
    if (handlers.enter) handlers.enter(event)
  })
  
  wjs_event_add(element, 'dragover', function(event) {
    wjs_event_preventDefault(event)
    if (handlers.over) handlers.over(event)
  })
  
  wjs_event_add(element, 'dragleave', function(event) {
    if (handlers.leave) handlers.leave(event)
  })
  
  wjs_event_add(element, 'drop', function(event) {
    wjs_event_preventDefault(event)
    if (handlers.drop) handlers.drop(event)
  })
}

/**
 * 文件选择事件处理封装
 * @param {HTMLElement} input - 文件输入元素
 * @param {Function} handler - 处理函数
 * wjs created by 2022-01-05
 */
function wjs_event_handleFileSelect(input, handler) {
  wjs_event_add(input, 'change', function(event) {
    var files = event.target.files
    if (files && files.length > 0) {
      handler(files, event)
    }
  })
}

/**
 * 拖拽上传处理封装
 * @param {HTMLElement} element - 元素
 * @param {Function} handler - 处理函数
 * wjs created by 2022-01-10
 */
function wjs_event_handleDropUpload(element, handler) {
  wjs_event_handleDragAndDrop(element, {
    enter: function() {
      element.classList.add('drag-over')
    },
    over: function(event) {
      wjs_event_preventDefault(event)
    },
    leave: function() {
      element.classList.remove('drag-over')
    },
    drop: function(event) {
      element.classList.remove('drag-over')
      var files = event.dataTransfer ? event.dataTransfer.files : []
      if (files.length > 0) {
        handler(files)
      }
    }
  })
}

/**
 * 触摸手势识别（捏合缩放）
 * @param {HTMLElement} element - 元素
 * @param {Object} handlers - 处理函数对象
 * wjs created by 2023-01-01
 */
function wjs_event_handlePinch(element, handlers) {
  var startDistance = 0
  
  wjs_event_add(element, 'touchstart', function(event) {
    if (event.touches.length === 2) {
      var touch1 = event.touches[0]
      var touch2 = event.touches[1]
      startDistance = Math.sqrt(
        Math.pow(touch2.clientX - touch1.clientX, 2) +
        Math.pow(touch2.clientY - touch1.clientY, 2)
      )
    }
  })
  
  wjs_event_add(element, 'touchmove', function(event) {
    if (event.touches.length === 2 && startDistance > 0) {
      var touch1 = event.touches[0]
      var touch2 = event.touches[1]
      var currentDistance = Math.sqrt(
        Math.pow(touch2.clientX - touch1.clientX, 2) +
        Math.pow(touch2.clientY - touch1.clientY, 2)
      )
      var scale = currentDistance / startDistance
      
      if (handlers.scale) {
        handlers.scale(scale)
      }
    }
  })
  
  wjs_event_add(element, 'touchend', function() {
    startDistance = 0
  })
}

/**
 * 触摸手势识别（旋转）
 * @param {HTMLElement} element - 元素
 * @param {Object} handlers - 处理函数对象
 * wjs created by 2023-01-05
 */
function wjs_event_handleRotate(element, handlers) {
  var startAngle = 0
  
  var getAngle = function(touch1, touch2) {
    var dx = touch2.clientX - touch1.clientX
    var dy = touch2.clientY - touch1.clientY
    return Math.atan2(dy, dx) * 180 / Math.PI
  }
  
  wjs_event_add(element, 'touchstart', function(event) {
    if (event.touches.length === 2) {
      startAngle = getAngle(event.touches[0], event.touches[1])
    }
  })
  
  wjs_event_add(element, 'touchmove', function(event) {
    if (event.touches.length === 2) {
      var currentAngle = getAngle(event.touches[0], event.touches[1])
      var delta = currentAngle - startAngle
      
      if (handlers.rotate) {
        handlers.rotate(delta)
      }
    }
  })
  
  wjs_event_add(element, 'touchend', function() {
    startAngle = 0
  })
}

/**
 * 事件节流装饰器
 * @param {number} wait - 等待时间
 * @returns {Function} 装饰器函数
 * wjs created by 2024-01-01
 */
function wjs_event_throttleDecorator(wait) {
  return function(target, key, descriptor) {
    var func = descriptor.value
    descriptor.value = wjs_event_throttle(func, wait)
    return descriptor
  }
}

/**
 * 事件防抖装饰器
 * @param {number} wait - 等待时间
 * @returns {Function} 装饰器函数
 * wjs created by 2024-01-05
 */
function wjs_event_debounceDecorator(wait) {
  return function(target, key, descriptor) {
    var func = descriptor.value
    descriptor.value = wjs_event_debounce(func, wait)
    return descriptor
  }
}

/**
 * 事件监听器清理函数
 * @param {HTMLElement} element - 元素
 * wjs created by 2025-01-01
 */
function wjs_event_clear(element) {
  var clone = element.cloneNode(true)
  element.parentNode.replaceChild(clone, element)
}

/**
 * 全局事件总线
 * @returns {Object} 事件总线对象
 * wjs created by 2026-01-01
 */
function wjs_event_globalBus() {
  var manager = wjs_event_createManager()
  
  return {
    on: function(eventName, handler) {
      return manager.on(eventName, handler)
    },
    
    off: function(eventName, handler) {
      return manager.off(eventName, handler)
    },
    
    emit: function(eventName, data) {
      return manager.emit(eventName, data)
    },
    
    once: function(eventName, handler) {
      return manager.once(eventName, handler)
    },
    
    clear: function() {
      return manager.clear()
    }
  }
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_event_add,
    wjs_event_remove,
    wjs_event_stopPropagation,
    wjs_event_preventDefault,
    wjs_event_stop,
    wjs_event_getTarget,
    wjs_event_getCurrentTarget,
    wjs_event_getMousePosition,
    wjs_event_getMousePositionInDocument,
    wjs_event_getMousePositionInElement,
    wjs_event_getTouchPosition,
    wjs_event_getAllTouchPositions,
    wjs_event_getType,
    wjs_event_getTimestamp,
    wjs_event_isLeftClick,
    wjs_event_isRightClick,
    wjs_event_isMiddleClick,
    wjs_event_getKeyCode,
    wjs_event_isCtrlPressed,
    wjs_event_isShiftPressed,
    wjs_event_isAltPressed,
    wjs_event_isEnterPressed,
    wjs_event_isEscPressed,
    wjs_event_isSpacePressed,
    wjs_event_isTabPressed,
    wjs_event_isArrowKeyPressed,
    wjs_event_isArrowUpPressed,
    wjs_event_isArrowDownPressed,
    wjs_event_isArrowLeftPressed,
    wjs_event_isArrowRightPressed,
    wjs_event_isNumberKeyPressed,
    wjs_event_isLetterKeyPressed,
    wjs_event_delegate,
    wjs_event_one,
    wjs_event_trigger,
    wjs_event_triggerNative,
    wjs_event_createManager,
    wjs_event_debounce,
    wjs_event_throttle,
    wjs_event_delay,
    wjs_event_cancelDelay,
    wjs_event_interval,
    wjs_event_cancelInterval,
    wjs_event_requestAnimationFrame,
    wjs_event_cancelAnimationFrame,
    wjs_event_requestIdleCallback,
    wjs_event_cancelIdleCallback,
    wjs_event_onVisibilityChange,
    wjs_event_onLoad,
    wjs_event_onDomReady,
    wjs_event_onBeforeUnload,
    wjs_event_onUnload,
    wjs_event_onResize,
    wjs_event_onScroll,
    wjs_event_getScrollPosition,
    wjs_event_setScrollPosition,
    wjs_event_smoothScrollTo,
    wjs_event_scrollToTop,
    wjs_event_scrollToBottom,
    wjs_event_isAtScrollTop,
    wjs_event_isAtScrollBottom,
    wjs_event_getElementScrollPosition,
    wjs_event_setElementScrollPosition,
    wjs_event_elementSmoothScroll,
    wjs_event_elementScrollToTop,
    wjs_event_elementScrollToBottom,
    wjs_event_keyHandler,
    wjs_event_getKeyName,
    wjs_event_getTouchDirection,
    wjs_event_getTouchDistance,
    wjs_event_getTouchSpeed,
    wjs_event_handleTouchSwipe,
    wjs_event_handleDrag,
    wjs_event_handleTouchDrag,
    wjs_event_handleWheel,
    wjs_event_handleLongPress,
    wjs_event_handleTouchLongPress,
    wjs_event_handleDoubleClick,
    wjs_event_handleDoubleTap,
    wjs_event_handleClickOutside,
    wjs_event_handleTouchOutside,
    wjs_event_handleFocus,
    wjs_event_handleInput,
    wjs_event_handleSubmit,
    wjs_event_handleCopy,
    wjs_event_handleCut,
    wjs_event_handlePaste,
    wjs_event_handleDragAndDrop,
    wjs_event_handleFileSelect,
    wjs_event_handleDropUpload,
    wjs_event_handlePinch,
    wjs_event_handleRotate,
    wjs_event_throttleDecorator,
    wjs_event_debounceDecorator,
    wjs_event_clear,
    wjs_event_globalBus
  }
}
