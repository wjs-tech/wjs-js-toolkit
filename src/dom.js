/**
 * @file DOM操作工具函数
 * @description 包含DOM查询、样式操作、事件绑定等常用功能
 * @memberof wjs-js-toolkit
 */

/**
 * 通过ID获取元素
 * @param {string} id - 元素ID
 * @returns {HTMLElement|null} 元素节点或null
 * wjs created by 2015-10-08
 */
function wjs_getElementById(id) {
  return document.getElementById(id)
}

/**
 * 通过选择器获取第一个匹配的元素
 * @param {string} selector - CSS选择器
 * @param {HTMLElement} context - 上下文元素，默认document
 * @returns {HTMLElement|null} 元素节点或null
 * wjs created by 2015-10-15
 */
function wjs_querySelector(selector, context) {
  context = context || document
  return context.querySelector(selector)
}

/**
 * 通过选择器获取所有匹配的元素
 * @param {string} selector - CSS选择器
 * @param {HTMLElement} context - 上下文元素
 * @returns {NodeList} 节点列表
 * wjs created by 2015-10-20
 */
function wjs_querySelectorAll(selector, context) {
  context = context || document
  return context.querySelectorAll(selector)
}

/**
 * 通过类名获取元素（兼容低版本IE）
 * @param {string} className - 类名
 * @param {HTMLElement} context - 上下文元素
 * @returns {Array} 元素数组
 * wjs created by 2015-11-01
 */
function wjs_getElementsByClassName(className, context) {
  context = context || document

  if (document.getElementsByClassName) {
    return Array.prototype.slice.call(context.getElementsByClassName(className))
  }

  var result = []
  var nodes = context.getElementsByTagName('*')
  var re = new RegExp('(^|\\s)' + className + '(\\s|$)')

  for (var i = 0; i < nodes.length; i++) {
    if (re.test(nodes[i].className)) {
      result.push(nodes[i])
    }
  }
  return result
}

/**
 * 通过标签名获取元素
 * @param {string} tagName - 标签名
 * @param {HTMLElement} context - 上下文元素
 * @returns {Array} 元素数组
 * wjs created by 2015-11-05
 */
function wjs_getElementsByTagName(tagName, context) {
  context = context || document
  return Array.prototype.slice.call(context.getElementsByTagName(tagName))
}

/**
 * 判断元素是否包含指定类名
 * @param {HTMLElement} el - 元素
 * @param {string} className - 类名
 * @returns {boolean} 是否包含类名
 * wjs created by 2015-11-10
 */
function wjs_hasClass(el, className) {
  if (!el || !className) return false

  if (el.classList) {
    return el.classList.contains(className)
  }

  return new RegExp('(^|\\s)' + className + '(\\s|$)').test(el.className)
}

/**
 * 添加类名
 * @param {HTMLElement} el - 元素
 * @param {string} className - 类名
 * @returns {void}
 * wjs created by 2015-11-15
 */
function wjs_addClass(el, className) {
  if (!el || !className) return

  if (el.classList) {
    el.classList.add(className)
  } else if (!wjs_hasClass(el, className)) {
    el.className += ' ' + className
  }
}

/**
 * 移除类名
 * @param {HTMLElement} el - 元素
 * @param {string} className - 类名
 * @returns {void}
 * wjs created by 2015-12-01
 */
function wjs_removeClass(el, className) {
  if (!el || !className) return

  if (el.classList) {
    el.classList.remove(className)
  } else {
    el.className = el.className.replace(
      new RegExp('(^|\\s)' + className + '(\\s|$)', 'g'),
      ' '
    ).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '')
  }
}

/**
 * 切换类名
 * @param {HTMLElement} el - 元素
 * @param {string} className - 类名
 * @returns {void}
 * wjs created by 2015-12-05
 */
function wjs_toggleClass(el, className) {
  if (!el || !className) return

  if (el.classList) {
    el.classList.toggle(className)
  } else {
    if (wjs_hasClass(el, className)) {
      wjs_removeClass(el, className)
    } else {
      wjs_addClass(el, className)
    }
  }
}

/**
 * 获取/设置元素样式
 * @param {HTMLElement} el - 元素
 * @param {string|object} attr - 属性名或属性对象
 * @param {string} value - 属性值（设置时使用）
 * @returns {string} 获取时返回属性值
 * wjs created by 2015-12-10
 */
function wjs_css(el, attr, value) {
  if (!el) return

  if (arguments.length === 2 && typeof attr === 'string') {
    if (el.currentStyle) {
      return el.currentStyle[attr]
    } else {
      return getComputedStyle(el, false)[attr]
    }
  }

  if (arguments.length === 3 && typeof attr === 'string') {
    el.style[attr] = value
    return
  }

  if (typeof attr === 'object') {
    for (var key in attr) {
      if (attr.hasOwnProperty(key)) {
        el.style[key] = attr[key]
      }
    }
  }
}

/**
 * 获取元素相对于文档的位置
 * @param {HTMLElement} el - 元素
 * @returns {object} { top, left }
 * wjs created by 2016-01-01
 */
function wjs_offset(el) {
  if (!el) return { top: 0, left: 0 }

  var top = 0
  var left = 0
  var current = el

  while (current) {
    top += current.offsetTop
    left += current.offsetLeft
    current = current.offsetParent
  }

  return { top: top, left: left }
}

/**
 * 获取元素尺寸（包含padding和border）
 * @param {HTMLElement} el - 元素
 * @returns {object} { width, height }
 * wjs created by 2016-01-05
 */
function wjs_size(el) {
  if (!el) return { width: 0, height: 0 }
  return {
    width: el.offsetWidth,
    height: el.offsetHeight
  }
}

/**
 * 获取元素内部尺寸（不包含border）
 * @param {HTMLElement} el - 元素
 * @returns {object} { width, height }
 * wjs created by 2016-01-10
 */
function wjs_innerSize(el) {
  if (!el) return { width: 0, height: 0 }
  return {
    width: el.clientWidth,
    height: el.clientHeight
  }
}

/**
 * 获取滚动条位置
 * @returns {object} { top, left }
 * wjs created by 2016-02-01
 */
function wjs_getScroll() {
  return {
    top: document.documentElement.scrollTop || document.body.scrollTop,
    left: document.documentElement.scrollLeft || document.body.scrollLeft
  }
}

/**
 * 设置滚动条位置
 * @param {number} top - 顶部滚动距离
 * @param {number} left - 左侧滚动距离
 * @returns {void}
 * wjs created by 2016-02-05
 */
function wjs_setScroll(top, left) {
  window.scrollTo(left || 0, top || 0)
}

/**
 * 获取视口尺寸
 * @returns {object} { width, height }
 * wjs created by 2016-02-10
 */
function wjs_getViewport() {
  return {
    width: document.documentElement.clientWidth || document.body.clientWidth,
    height: document.documentElement.clientHeight || document.body.clientHeight
  }
}

/**
 * 获取文档尺寸
 * @returns {object} { width, height }
 * wjs created by 2016-03-01
 */
function wjs_getDocumentSize() {
  return {
    width: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
    height: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)
  }
}

/**
 * 事件绑定（兼容IE）
 * @param {HTMLElement} el - 元素
 * @param {string} type - 事件类型
 * @param {Function} handler - 事件处理函数
 * @returns {void}
 * wjs created by 2016-03-05
 */
function wjs_on(el, type, handler) {
  if (!el || !type || !handler) return

  if (el.addEventListener) {
    el.addEventListener(type, handler, false)
  } else if (el.attachEvent) {
    el.attachEvent('on' + type, handler)
  } else {
    el['on' + type] = handler
  }
}

/**
 * 事件解绑
 * @param {HTMLElement} el - 元素
 * @param {string} type - 事件类型
 * @param {Function} handler - 事件处理函数
 * @returns {void}
 * wjs created by 2016-03-10
 */
function wjs_off(el, type, handler) {
  if (!el || !type) return

  if (el.removeEventListener) {
    el.removeEventListener(type, handler, false)
  } else if (el.detachEvent) {
    el.detachEvent('on' + type, handler)
  } else {
    el['on' + type] = null
  }
}

/**
 * 添加一次性事件监听
 * @param {HTMLElement} el - 元素
 * @param {string} type - 事件类型
 * @param {Function} handler - 事件处理函数
 * @returns {void}
 * wjs created by 2016-04-01
 */
function wjs_once(el, type, handler) {
  if (!el || !type || !handler) return

  var fn = function(e) {
    wjs_off(el, type, fn)
    handler(e)
  }
  wjs_on(el, type, fn)
}

/**
 * 阻止事件冒泡
 * @param {Event} e - 事件对象
 * @returns {void}
 * wjs created by 2016-04-05
 */
function wjs_stopPropagation(e) {
  e = e || window.event
  if (e.stopPropagation) {
    e.stopPropagation()
  } else {
    e.cancelBubble = true
  }
}

/**
 * 阻止默认行为
 * @param {Event} e - 事件对象
 * @returns {void}
 * wjs created by 2016-04-10
 */
function wjs_preventDefault(e) {
  e = e || window.event
  if (e.preventDefault) {
    e.preventDefault()
  } else {
    e.returnValue = false
  }
}

/**
 * 事件委托
 * @param {HTMLElement} parent - 父元素
 * @param {string} selector - 子元素选择器
 * @param {string} type - 事件类型
 * @param {Function} handler - 事件处理函数
 * @returns {void}
 * wjs created by 2016-05-01
 */
function wjs_delegate(parent, selector, type, handler) {
  if (!parent) return

  wjs_on(parent, type, function(e) {
    e = e || window.event
    var target = e.target || e.srcElement

    while (target && target !== parent) {
      if (wjs_matches(target, selector)) {
        handler.call(target, e)
        return
      }
      target = target.parentNode
    }
  })

  function wjs_matches(el, selector) {
    if (el.matches) {
      return el.matches(selector)
    }
    if (el.msMatchesSelector) {
      return el.msMatchesSelector(selector)
    }
    var nodes = parent.querySelectorAll(selector)
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i] === el) return true
    }
    return false
  }
}

/**
 * 创建元素
 * @param {string} tag - 标签名
 * @param {object} attrs - 属性对象
 * @param {string|HTMLElement} children - 子元素或文本
 * @returns {HTMLElement} 创建的元素
 * wjs created by 2016-06-01
 */
function wjs_createElement(tag, attrs, children) {
  var el = document.createElement(tag)

  if (attrs) {
    for (var key in attrs) {
      if (attrs.hasOwnProperty(key)) {
        if (key === 'className') {
          el.className = attrs[key]
        } else if (key === 'style' && typeof attrs[key] === 'object') {
          for (var s in attrs[key]) {
            el.style[s] = attrs[key][s]
          }
        } else if (key.indexOf('on') === 0) {
          el[key.toLowerCase()] = attrs[key]
        } else {
          el.setAttribute(key, attrs[key])
        }
      }
    }
  }

  if (children !== undefined && children !== null) {
    if (typeof children === 'string' || typeof children === 'number') {
      el.appendChild(document.createTextNode(children))
    } else if (children instanceof HTMLElement) {
      el.appendChild(children)
    } else if (Array.isArray(children)) {
      for (var i = 0; i < children.length; i++) {
        if (typeof children[i] === 'string') {
          el.appendChild(document.createTextNode(children[i]))
        } else if (children[i] instanceof HTMLElement) {
          el.appendChild(children[i])
        }
      }
    }
  }

  return el
}

/**
 * 显示元素
 * @param {HTMLElement} el - 元素
 * @returns {void}
 * wjs created by 2016-07-01
 */
function wjs_show(el) {
  if (!el) return
  el.style.display = ''
}

/**
 * 隐藏元素
 * @param {HTMLElement} el - 元素
 * @returns {void}
 * wjs created by 2016-07-05
 */
function wjs_hide(el) {
  if (!el) return
  el.style.display = 'none'
}

/**
 * 元素是否在视口中
 * @param {HTMLElement} el - 元素
 * @returns {boolean} 是否在视口中
 * wjs created by 2016-08-01
 */
function wjs_isInViewport(el) {
  if (!el) return false

  var rect = el.getBoundingClientRect()
  var viewport = wjs_getViewport()

  return rect.top < viewport.height
    && rect.bottom > 0
    && rect.left < viewport.width
    && rect.right > 0
}

/**
 * 获取元素的滚动父元素
 * @param {HTMLElement} el - 元素
 * @returns {HTMLElement|null} 滚动父元素
 * wjs created by 2017-01-01
 */
function wjs_getScrollParent(el) {
  var parent = el.parentNode
  while (parent) {
    var style = getComputedStyle(parent)
    if (style.overflow === 'auto' || style.overflow === 'scroll') {
      return parent
    }
    parent = parent.parentNode
  }
  return window
}

/**
 * 获取元素的子元素
 * @param {HTMLElement} el - 元素
 * @returns {Array} 子元素数组
 * wjs created by 2017-02-01
 */
function wjs_getChildren(el) {
  if (!el) return []
  return Array.prototype.slice.call(el.children)
}

/**
 * 获取元素的兄弟元素
 * @param {HTMLElement} el - 元素
 * @returns {Array} 兄弟元素数组
 * wjs created by 2017-03-01
 */
function wjs_getSiblings(el) {
  if (!el || !el.parentNode) return []
  var siblings = wjs_getChildren(el.parentNode)
  return siblings.filter(function(node) {
    return node !== el
  })
}

/**
 * 获取元素的下一个兄弟元素
 * @param {HTMLElement} el - 元素
 * @returns {HTMLElement|null} 下一个兄弟元素
 * wjs created by 2017-04-01
 */
function wjs_getNextSibling(el) {
  if (!el) return null
  return el.nextElementSibling || null
}

/**
 * 获取元素的上一个兄弟元素
 * @param {HTMLElement} el - 元素
 * @returns {HTMLElement|null} 上一个兄弟元素
 * wjs created by 2017-05-01
 */
function wjs_getPrevSibling(el) {
  if (!el) return null
  return el.previousElementSibling || null
}

/**
 * 插入元素到指定元素之前
 * @param {HTMLElement} newEl - 新元素
 * @param {HTMLElement} refEl - 参考元素
 * @returns {void}
 * wjs created by 2018-01-01
 */
function wjs_insertBefore(newEl, refEl) {
  if (!newEl || !refEl || !refEl.parentNode) return
  refEl.parentNode.insertBefore(newEl, refEl)
}

/**
 * 插入元素到指定元素之后
 * @param {HTMLElement} newEl - 新元素
 * @param {HTMLElement} refEl - 参考元素
 * @returns {void}
 * wjs created by 2018-02-01
 */
function wjs_insertAfter(newEl, refEl) {
  if (!newEl || !refEl || !refEl.parentNode) return
  var nextSibling = refEl.nextElementSibling
  if (nextSibling) {
    refEl.parentNode.insertBefore(newEl, nextSibling)
  } else {
    refEl.parentNode.appendChild(newEl)
  }
}

/**
 * 替换元素
 * @param {HTMLElement} newEl - 新元素
 * @param {HTMLElement} oldEl - 旧元素
 * @returns {void}
 * wjs created by 2018-03-01
 */
function wjs_replaceElement(newEl, oldEl) {
  if (!newEl || !oldEl || !oldEl.parentNode) return
  oldEl.parentNode.replaceChild(newEl, oldEl)
}

/**
 * 删除元素
 * @param {HTMLElement} el - 元素
 * @returns {void}
 * wjs created by 2018-04-01
 */
function wjs_removeElement(el) {
  if (!el || !el.parentNode) return
  el.parentNode.removeChild(el)
}

/**
 * 清空元素内容
 * @param {HTMLElement} el - 元素
 * @returns {void}
 * wjs created by 2019-01-01
 */
function wjs_emptyElement(el) {
  if (!el) return
  el.innerHTML = ''
}

/**
 * 获取元素的文本内容
 * @param {HTMLElement} el - 元素
 * @returns {string} 文本内容
 * wjs created by 2019-02-01
 */
function wjs_getText(el) {
  if (!el) return ''
  return el.textContent || el.innerText || ''
}

/**
 * 设置元素的文本内容
 * @param {HTMLElement} el - 元素
 * @param {string} text - 文本内容
 * @returns {void}
 * wjs created by 2019-03-01
 */
function wjs_setText(el, text) {
  if (!el) return
  if (el.textContent !== undefined) {
    el.textContent = text
  } else {
    el.innerText = text
  }
}

/**
 * 获取元素的HTML内容
 * @param {HTMLElement} el - 元素
 * @returns {string} HTML内容
 * wjs created by 2020-01-01
 */
function wjs_getHtml(el) {
  if (!el) return ''
  return el.innerHTML || ''
}

/**
 * 设置元素的HTML内容
 * @param {HTMLElement} el - 元素
 * @param {string} html - HTML内容
 * @returns {void}
 * wjs created by 2020-02-01
 */
function wjs_setHtml(el, html) {
  if (!el) return
  el.innerHTML = html
}

/**
 * 获取元素的属性值
 * @param {HTMLElement} el - 元素
 * @param {string} name - 属性名
 * @returns {string|null} 属性值
 * wjs created by 2021-01-01
 */
function wjs_getAttribute(el, name) {
  if (!el) return null
  return el.getAttribute(name)
}

/**
 * 设置元素的属性值
 * @param {HTMLElement} el - 元素
 * @param {string} name - 属性名
 * @param {string} value - 属性值
 * @returns {void}
 * wjs created by 2021-02-01
 */
function wjs_setAttribute(el, name, value) {
  if (!el) return
  el.setAttribute(name, value)
}

/**
 * 移除元素的属性
 * @param {HTMLElement} el - 元素
 * @param {string} name - 属性名
 * @returns {void}
 * wjs created by 2022-01-01
 */
function wjs_removeAttribute(el, name) {
  if (!el) return
  el.removeAttribute(name)
}

/**
 * 平滑滚动到元素位置
 * @param {HTMLElement} el - 目标元素
 * @param {number} offset - 偏移量
 * @returns {void}
 * wjs created by 2023-01-01
 */
function wjs_scrollToElement(el, offset) {
  if (!el) return
  var offsetTop = wjs_offset(el).top
  window.scrollTo({
    top: offsetTop - (offset || 0),
    behavior: 'smooth'
  })
}

/**
 * 元素是否具有指定属性
 * @param {HTMLElement} el - 元素
 * @param {string} name - 属性名
 * @returns {boolean} 是否具有属性
 * wjs created by 2024-01-01
 */
function wjs_hasAttribute(el, name) {
  if (!el) return false
  return el.hasAttribute(name)
}

/**
 * 获取元素的计算样式
 * @param {HTMLElement} el - 元素
 * @returns {CSSStyleDeclaration} 计算样式
 * wjs created by 2025-01-01
 */
function wjs_getComputedStyle(el) {
  if (!el) return {}
  return window.getComputedStyle ? getComputedStyle(el) : el.currentStyle
}

/**
 * 元素是否可见
 * @param {HTMLElement} el - 元素
 * @returns {boolean} 是否可见
 * wjs created by 2026-01-01
 */
function wjs_isVisible(el) {
  if (!el) return false
  return el.offsetWidth > 0 && el.offsetHeight > 0
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_getElementById,
    wjs_querySelector,
    wjs_querySelectorAll,
    wjs_getElementsByClassName,
    wjs_getElementsByTagName,
    wjs_hasClass,
    wjs_addClass,
    wjs_removeClass,
    wjs_toggleClass,
    wjs_css,
    wjs_offset,
    wjs_size,
    wjs_innerSize,
    wjs_getScroll,
    wjs_setScroll,
    wjs_getViewport,
    wjs_getDocumentSize,
    wjs_on,
    wjs_off,
    wjs_once,
    wjs_stopPropagation,
    wjs_preventDefault,
    wjs_delegate,
    wjs_createElement,
    wjs_show,
    wjs_hide,
    wjs_isInViewport,
    wjs_getScrollParent,
    wjs_getChildren,
    wjs_getSiblings,
    wjs_getNextSibling,
    wjs_getPrevSibling,
    wjs_insertBefore,
    wjs_insertAfter,
    wjs_replaceElement,
    wjs_removeElement,
    wjs_emptyElement,
    wjs_getText,
    wjs_setText,
    wjs_getHtml,
    wjs_setHtml,
    wjs_getAttribute,
    wjs_setAttribute,
    wjs_removeAttribute,
    wjs_scrollToElement,
    wjs_hasAttribute,
    wjs_getComputedStyle,
    wjs_isVisible
  }
}
