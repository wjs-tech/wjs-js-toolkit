/**
 * 浏览器检测工具函数 - 提供浏览器、设备、API支持检测方法
 * @module browser
 * @description wjs-js-toolkit 工具库 - 浏览器检测工具函数 - 提供浏览器、设备、API支持检测方法
 */

/**
 * 获取用户代理字符串
 * @returns {*} 返回值
 * wjs created by 2015-01-10
 */
function wjs_browser_getUserAgent() {
  return navigator.userAgent
}

/**
 * 判断是否为IE浏览器
 * @returns {boolean} 判断结果
 * wjs created by 2015-02-15
 */
function wjs_browser_isIE() {
  return /MSIE|Trident/.test(navigator.userAgent)
}

/**
 * 判断是否为IE11浏览器
 * @returns {boolean} 判断结果
 * wjs created by 2015-03-20
 */
function wjs_browser_isIE11() {
  return /Trident\/7\.0/.test(navigator.userAgent) && /rv:11\.0/.test(navigator.userAgent)
}

/**
 * 判断是否为Edge浏览器
 * @returns {boolean} 判断结果
 * wjs created by 2015-04-10
 */
function wjs_browser_isEdge() {
  return /Edge/.test(navigator.userAgent)
}

/**
 * 判断是否为Chrome浏览器
 * @returns {boolean} 判断结果
 * wjs created by 2015-05-15
 */
function wjs_browser_isChrome() {
  return /Chrome/.test(navigator.userAgent) && !/Edge/.test(navigator.userAgent)
}

/**
 * 判断是否为Firefox浏览器
 * @returns {boolean} 判断结果
 * wjs created by 2015-06-20
 */
function wjs_browser_isFirefox() {
  return /Firefox/.test(navigator.userAgent)
}

/**
 * 判断是否为Safari浏览器
 * @returns {boolean} 判断结果
 * wjs created by 2015-07-10
 */
function wjs_browser_isSafari() {
  return /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent)
}

/**
 * 判断是否为Opera浏览器
 * @returns {boolean} 判断结果
 * wjs created by 2015-08-05
 */
function wjs_browser_isOpera() {
  return /Opera|OPR/.test(navigator.userAgent)
}

/**
 * 获取浏览器名称
 * @returns {*} 返回值
 * wjs created by 2015-09-15
 */
function wjs_browser_getBrowserName() {
  var ua = navigator.userAgent
  if (/Edge/.test(ua)) return 'Edge'
  if (/MSIE|Trident/.test(ua)) return 'IE'
  if (/Firefox/.test(ua)) return 'Firefox'
  if (/Opera|OPR/.test(ua)) return 'Opera'
  if (/Chrome/.test(ua)) return 'Chrome'
  if (/Safari/.test(ua)) return 'Safari'
  return 'Unknown'
}

/**
 * 获取浏览器版本号
 * @returns {*} 返回值
 * wjs created by 2015-10-20
 */
function wjs_browser_getBrowserVersion() {
  var ua = navigator.userAgent
  var version = '0'
  var matches = ua.match(/(Chrome|Firefox|Safari|Opera|OPR|Edge|MSIE|Trident)\/([\d.]+)/)
  if (matches) {
    version = matches[2]
  }
  return version
}

/**
 * 判断是否为移动设备
 * @returns {boolean} 判断结果
 * wjs created by 2015-11-10
 */
function wjs_browser_isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/.test(navigator.userAgent)
}

/**
 * 判断是否为桌面设备
 * @returns {boolean} 判断结果
 * wjs created by 2015-12-05
 */
function wjs_browser_isDesktop() {
  return !wjs_browser_isMobile()
}

/**
 * 判断是否为Android设备
 * @returns {boolean} 判断结果
 * wjs created by 2016-01-15
 */
function wjs_browser_isAndroid() {
  return /Android/.test(navigator.userAgent)
}

/**
 * 判断是否为iOS设备
 * @returns {boolean} 判断结果
 * wjs created by 2016-02-10
 */
function wjs_browser_isIOS() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent)
}

/**
 * wjs_browser_isWindowsPhone
 * @returns {boolean} 判断结果
 * wjs created by 2016-03-20
 */
function wjs_browser_isWindowsPhone() {
  return /Windows Phone/.test(navigator.userAgent)
}

/**
 * 判断是否为Windows系统
 * @returns {boolean} 判断结果
 * wjs created by 2016-04-15
 */
function wjs_browser_isWindows() {
  return /Windows/.test(navigator.userAgent)
}

/**
 * 判断是否为Mac系统
 * @returns {boolean} 判断结果
 * wjs created by 2016-05-10
 */
function wjs_browser_isMac() {
  return /Macintosh/.test(navigator.userAgent)
}

/**
 * 判断是否为Linux系统
 * @returns {boolean} 判断结果
 * wjs created by 2016-06-15
 */
function wjs_browser_isLinux() {
  return /Linux/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent)
}

/**
 * 获取操作系统名称
 * @returns {*} 返回值
 * wjs created by 2016-07-20
 */
function wjs_browser_getOS() {
  var ua = navigator.userAgent
  if (/Windows Phone/.test(ua)) return 'Windows Phone'
  if (/Android/.test(ua)) return 'Android'
  if (/iPhone|iPad|iPod/.test(ua)) return 'iOS'
  if (/Windows/.test(ua)) return 'Windows'
  if (/Macintosh/.test(ua)) return 'Mac'
  if (/Linux/.test(ua)) return 'Linux'
  return 'Unknown'
}

/**
 * 获取操作系统版本号
 * @returns {*} 返回值
 * wjs created by 2016-08-10
 */
function wjs_browser_getOSVersion() {
  var ua = navigator.userAgent
  var version = '0'
  var matches = ua.match(/Windows NT ([\d.]+)|Mac OS X ([\d._]+)|Android ([\d.]+)|iPhone OS ([\d._]+)/)
  if (matches) {
    version = matches[1] || matches[2] || matches[3] || matches[4] || '0'
    version = version.replace(/_/g, '.')
  }
  return version
}

/**
 * wjs_browser_isWeChat
 * @returns {boolean} 判断结果
 * wjs created by 2016-09-15
 */
function wjs_browser_isWeChat() {
  return /MicroMessenger/.test(navigator.userAgent)
}

/**
 * wjs_browser_isQQ
 * @returns {boolean} 判断结果
 * wjs created by 2016-10-20
 */
function wjs_browser_isQQ() {
  return /QQ/.test(navigator.userAgent) && !/QQBrowser/.test(navigator.userAgent)
}

/**
 * wjs_browser_isQQBrowser
 * @returns {boolean} 判断结果
 * wjs created by 2016-11-10
 */
function wjs_browser_isQQBrowser() {
  return /QQBrowser/.test(navigator.userAgent)
}

/**
 * wjs_browser_isUC
 * @returns {boolean} 判断结果
 * wjs created by 2016-12-05
 */
function wjs_browser_isUC() {
  return /UCBrowser|UCWEB/.test(navigator.userAgent)
}

/**
 * wjs_browser_isBaidu
 * @returns {boolean} 判断结果
 * wjs created by 2017-01-15
 */
function wjs_browser_isBaidu() {
  return /Baidu|BaiduBrowser/.test(navigator.userAgent)
}

/**
 * wjs_browser_isAlipay
 * @returns {boolean} 判断结果
 * wjs created by 2017-02-10
 */
function wjs_browser_isAlipay() {
  return /AlipayClient/.test(navigator.userAgent)
}

/**
 * wjs_browser_isWeibo
 * @returns {boolean} 判断结果
 * wjs created by 2017-03-20
 */
function wjs_browser_isWeibo() {
  return /Weibo/.test(navigator.userAgent)
}

/**
 * wjs_browser_isDingTalk
 * @returns {boolean} 判断结果
 * wjs created by 2017-04-15
 */
function wjs_browser_isDingTalk() {
  return /DingTalk/.test(navigator.userAgent)
}

/**
 * wjs_browser_isFeishu
 * @returns {boolean} 判断结果
 * wjs created by 2017-05-10
 */
function wjs_browser_isFeishu() {
  return /Lark|Feishu/.test(navigator.userAgent)
}

/**
 * wjs_browser_isMiniProgram
 * @returns {boolean} 判断结果
 * wjs created by 2017-06-15
 */
function wjs_browser_isMiniProgram() {
  return wjs_browser_isWeChat() || wjs_browser_isAlipay() || wjs_browser_isDingTalk() || wjs_browser_isFeishu()
}

/**
 * wjs_browser_isWebView
 * @returns {boolean} 判断结果
 * wjs created by 2017-07-20
 */
function wjs_browser_isWebView() {
  return /(iPhone|iPad|iPod).*AppleWebKit(?!.*Safari)|Android.*AppleWebKit(?!.*Chrome)/.test(navigator.userAgent)
}

/**
 * 获取屏幕宽度
 * @returns {*} 返回值
 * wjs created by 2017-08-10
 */
function wjs_browser_getScreenWidth() {
  return window.screen.width
}

/**
 * 获取屏幕高度
 * @returns {*} 返回值
 * wjs created by 2017-09-15
 */
function wjs_browser_getScreenHeight() {
  return window.screen.height
}

/**
 * 获取视口宽度
 * @returns {*} 返回值
 * wjs created by 2017-10-20
 */
function wjs_browser_getViewportWidth() {
  return window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
}

/**
 * 获取视口高度
 * @returns {*} 返回值
 * wjs created by 2017-11-10
 */
function wjs_browser_getViewportHeight() {
  return window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight
}

/**
 * wjs_browser_getPixelRatio
 * @returns {*} 返回值
 * wjs created by 2017-12-05
 */
function wjs_browser_getPixelRatio() {
  return window.devicePixelRatio || 1
}

/**
 * wjs_browser_isRetina
 * @returns {boolean} 判断结果
 * wjs created by 2018-01-15
 */
function wjs_browser_isRetina() {
  return wjs_browser_getPixelRatio() >= 2
}

/**
 * wjs_browser_getOrientation
 * @returns {*} 返回值
 * wjs created by 2018-02-10
 */
function wjs_browser_getOrientation() {
  return window.innerWidth > window.innerHeight ? 'landscape' : 'portrait'
}

/**
 * wjs_browser_isLandscape
 * @returns {boolean} 判断结果
 * wjs created by 2018-03-20
 */
function wjs_browser_isLandscape() {
  return wjs_browser_getOrientation() === 'landscape'
}

/**
 * wjs_browser_isPortrait
 * @returns {boolean} 判断结果
 * wjs created by 2018-04-15
 */
function wjs_browser_isPortrait() {
  return wjs_browser_getOrientation() === 'portrait'
}

/**
 * 获取浏览器语言
 * @returns {*} 返回值
 * wjs created by 2018-05-10
 */
function wjs_browser_getLanguage() {
  return navigator.language || navigator.userLanguage || 'zh-CN'
}

/**
 * 获取浏览器语言列表
 * @returns {*} 返回值
 * wjs created by 2018-06-15
 */
function wjs_browser_getLanguages() {
  return navigator.languages || [wjs_browser_getLanguage()]
}

/**
 * wjs_browser_isChinese
 * @returns {boolean} 判断结果
 * wjs created by 2018-07-20
 */
function wjs_browser_isChinese() {
  var lang = wjs_browser_getLanguage().toLowerCase()
  return lang.indexOf('zh') !== -1 || lang.indexOf('cn') !== -1
}

/**
 * wjs_browser_isEnglish
 * @returns {boolean} 判断结果
 * wjs created by 2018-08-10
 */
function wjs_browser_isEnglish() {
  var lang = wjs_browser_getLanguage().toLowerCase()
  return lang.indexOf('en') !== -1
}

/**
 * 获取时区
 * @returns {*} 返回值
 * wjs created by 2018-09-15
 */
function wjs_browser_getTimezone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}

/**
 * 获取时区偏移量
 * @returns {*} 返回值
 * wjs created by 2018-10-20
 */
function wjs_browser_getTimezoneOffset() {
  return -(new Date().getTimezoneOffset() / 60)
}

/**
 * wjs_browser_isOnline
 * @returns {boolean} 判断结果
 * wjs created by 2018-11-10
 */
function wjs_browser_isOnline() {
  return navigator.onLine
}

/**
 * wjs_browser_getConnectionType
 * @returns {*} 返回值
 * wjs created by 2018-12-05
 */
function wjs_browser_getConnectionType() {
  if (navigator.connection) {
    return navigator.connection.effectiveType || 'unknown'
  }
  return 'unknown'
}

/**
 * wjs_browser_isSlowConnection
 * @returns {boolean} 判断结果
 * wjs created by 2019-01-15
 */
function wjs_browser_isSlowConnection() {
  var type = wjs_browser_getConnectionType()
  return type === 'slow-2g' || type === '2g'
}

/**
 * wjs_browser_isFastConnection
 * @returns {boolean} 判断结果
 * wjs created by 2019-02-10
 */
function wjs_browser_isFastConnection() {
  var type = wjs_browser_getConnectionType()
  return type === '4g' || type === '3g'
}

/**
 * 获取网络信息
 * @returns {Object} 返回值
 * wjs created by 2019-03-20
 */
function wjs_browser_getNetworkInfo() {
  var info = { online: navigator.onLine, type: 'unknown', effectiveType: 'unknown', downlink: 0 }
  if (navigator.connection) {
    info.type = navigator.connection.type || 'unknown'
    info.effectiveType = navigator.connection.effectiveType || 'unknown'
    info.downlink = navigator.connection.downlink || 0
    info.rtt = navigator.connection.rtt || 0
  }
  return info
}

/**
 * 获取地理位置信息
 * @returns {Promise} 返回值
 * wjs created by 2019-04-15
 */
function wjs_browser_getGeolocation() {
  return new Promise(function(resolve, reject) {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'))
      return
    }
    navigator.geolocation.getCurrentPosition(resolve, reject)
  })
}

/**
 * 获取电池信息
 * @returns {Promise} 返回值
 * wjs created by 2019-05-10
 */
function wjs_browser_getBattery() {
  if (navigator.getBattery) {
    return navigator.getBattery()
  }
  return Promise.resolve({ level: 1, charging: true })
}

/**
 * wjs_browser_hasTouch
 * @returns {boolean} 判断结果
 * wjs created by 2019-06-15
 */
function wjs_browser_hasTouch() {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0
}

/**
 * wjs_browser_hasMouse
 * @returns {boolean} 判断结果
 * wjs created by 2019-07-20
 */
function wjs_browser_hasMouse() {
  return !wjs_browser_hasTouch()
}

/**
 * wjs_browser_hasCamera
 * @returns {boolean} 判断结果
 * wjs created by 2019-08-10
 */
function wjs_browser_hasCamera() {
  return navigator.mediaDevices && navigator.mediaDevices.getUserMedia
}

/**
 * wjs_browser_hasMicrophone
 * @returns {boolean} 判断结果
 * wjs created by 2019-09-15
 */
function wjs_browser_hasMicrophone() {
  return navigator.mediaDevices && navigator.mediaDevices.getUserMedia
}

/**
 * wjs_browser_hasSpeaker
 * @returns {boolean} 判断结果
 * wjs created by 2019-10-20
 */
function wjs_browser_hasSpeaker() {
  return 'speechSynthesis' in window
}

/**
 * wjs_browser_hasNotification
 * @returns {boolean} 判断结果
 * wjs created by 2019-11-10
 */
function wjs_browser_hasNotification() {
  return 'Notification' in window
}

/**
 * 请求通知权限
 * @returns {*} 返回值
 * wjs created by 2019-12-05
 */
function wjs_browser_requestNotificationPermission() {
  if (!wjs_browser_hasNotification()) {
    return Promise.reject(new Error('Notification not supported'))
  }
  return Notification.requestPermission()
}

/**
 * wjs_browser_hasIndexedDB
 * @returns {boolean} 判断结果
 * wjs created by 2020-01-15
 */
function wjs_browser_hasIndexedDB() {
  return 'indexedDB' in window
}

/**
 * wjs_browser_hasLocalStorage
 * @returns {boolean} 判断结果
 * wjs created by 2020-02-10
 */
function wjs_browser_hasLocalStorage() {
  try {
    var key = '__test_storage__'
    localStorage.setItem(key, key)
    localStorage.removeItem(key)
    return true
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasSessionStorage
 * @returns {boolean} 判断结果
 * wjs created by 2020-03-20
 */
function wjs_browser_hasSessionStorage() {
  try {
    var key = '__test_session__'
    sessionStorage.setItem(key, key)
    sessionStorage.removeItem(key)
    return true
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasWebWorker
 * @returns {boolean} 判断结果
 * wjs created by 2020-04-15
 */
function wjs_browser_hasWebWorker() {
  return 'Worker' in window
}

/**
 * wjs_browser_hasServiceWorker
 * @returns {boolean} 判断结果
 * wjs created by 2020-05-10
 */
function wjs_browser_hasServiceWorker() {
  return 'serviceWorker' in navigator
}

/**
 * wjs_browser_hasWebSocket
 * @returns {boolean} 判断结果
 * wjs created by 2020-06-15
 */
function wjs_browser_hasWebSocket() {
  return 'WebSocket' in window
}

/**
 * wjs_browser_hasFetch
 * @returns {boolean} 判断结果
 * wjs created by 2020-07-20
 */
function wjs_browser_hasFetch() {
  return 'fetch' in window
}

/**
 * wjs_browser_hasPromise
 * @returns {boolean} 判断结果
 * wjs created by 2020-08-10
 */
function wjs_browser_hasPromise() {
  return 'Promise' in window
}

/**
 * wjs_browser_hasAsyncAwait
 * @returns {boolean} 判断结果
 * wjs created by 2020-09-15
 */
function wjs_browser_hasAsyncAwait() {
  try {
    new Function('async function test() { await 1 }')
    return true
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasES6
 * @returns {boolean} 判断结果
 * wjs created by 2020-10-20
 */
function wjs_browser_hasES6() {
  return 'Symbol' in window && 'Promise' in window && 'Map' in window && 'Set' in window
}

/**
 * wjs_browser_hasES7
 * @returns {boolean} 判断结果
 * wjs created by 2020-11-10
 */
function wjs_browser_hasES7() {
  return wjs_browser_hasES6() && wjs_browser_hasAsyncAwait()
}

/**
 * wjs_browser_hasES8
 * @returns {boolean} 判断结果
 * wjs created by 2020-12-05
 */
function wjs_browser_hasES8() {
  try {
    new Function('const obj = {}; obj.toString().padStart(1)')
    return wjs_browser_hasES7()
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasES9
 * @returns {boolean} 判断结果
 * wjs created by 2021-01-15
 */
function wjs_browser_hasES9() {
  try {
    new Function('const arr = [1,2,3]; arr.flat()')
    return wjs_browser_hasES8()
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasES10
 * @returns {boolean} 判断结果
 * wjs created by 2021-02-10
 */
function wjs_browser_hasES10() {
  try {
    new Function('"test".trimStart()')
    return wjs_browser_hasES9()
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasES11
 * @returns {boolean} 判断结果
 * wjs created by 2021-03-20
 */
function wjs_browser_hasES11() {
  try {
    new Function('const n = BigInt(1)')
    return wjs_browser_hasES10()
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasES12
 * @returns {boolean} 判断结果
 * wjs created by 2021-04-15
 */
function wjs_browser_hasES12() {
  try {
    new Function('const str = "hello"; str.replaceAll("l", "x")')
    return wjs_browser_hasES11()
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasES13
 * @returns {boolean} 判断结果
 * wjs created by 2021-05-10
 */
function wjs_browser_hasES13() {
  try {
    new Function('const obj = { #private: 1 }')
    return wjs_browser_hasES12()
  } catch (e) {
    return false
  }
}

/**
 * wjs_browser_hasCSSGrid
 * @returns {boolean} 判断结果
 * wjs created by 2021-06-15
 */
function wjs_browser_hasCSSGrid() {
  return 'CSS' in window && 'supports' in CSS && CSS.supports('display: grid')
}

/**
 * wjs_browser_hasCSSFlexbox
 * @returns {boolean} 判断结果
 * wjs created by 2021-07-20
 */
function wjs_browser_hasCSSFlexbox() {
  return 'CSS' in window && 'supports' in CSS && CSS.supports('display: flex')
}

/**
 * wjs_browser_hasCSSVariables
 * @returns {boolean} 判断结果
 * wjs created by 2021-08-10
 */
function wjs_browser_hasCSSVariables() {
  return 'CSS' in window && 'supports' in CSS && CSS.supports('color', 'var(--color)')
}

/**
 * wjs_browser_hasWebGL
 * @returns {boolean} 判断结果
 * wjs created by 2021-09-15
 */
function wjs_browser_hasWebGL() {
  return 'WebGLRenderingContext' in window || 'WebGL2RenderingContext' in window
}

/**
 * wjs_browser_hasWebGL2
 * @returns {boolean} 判断结果
 * wjs created by 2021-10-20
 */
function wjs_browser_hasWebGL2() {
  return 'WebGL2RenderingContext' in window
}

/**
 * wjs_browser_hasCanvas
 * @returns {boolean} 判断结果
 * wjs created by 2021-11-10
 */
function wjs_browser_hasCanvas() {
  return 'HTMLCanvasElement' in window
}

/**
 * wjs_browser_hasSVG
 * @returns {boolean} 判断结果
 * wjs created by 2021-12-05
 */
function wjs_browser_hasSVG() {
  return 'SVGElement' in window
}

/**
 * wjs_browser_hasWebAudio
 * @returns {boolean} 判断结果
 * wjs created by 2022-01-15
 */
function wjs_browser_hasWebAudio() {
  return 'AudioContext' in window || 'webkitAudioContext' in window
}

/**
 * wjs_browser_hasWebRTC
 * @returns {boolean} 判断结果
 * wjs created by 2022-02-10
 */
function wjs_browser_hasWebRTC() {
  return 'RTCPeerConnection' in window
}

/**
 * wjs_browser_hasWebAssembly
 * @returns {boolean} 判断结果
 * wjs created by 2022-03-20
 */
function wjs_browser_hasWebAssembly() {
  return 'WebAssembly' in window
}

/**
 * wjs_browser_hasClipboardAPI
 * @returns {boolean} 判断结果
 * wjs created by 2022-04-15
 */
function wjs_browser_hasClipboardAPI() {
  return 'clipboard' in navigator
}

/**
 * wjs_browser_hasPermissionsAPI
 * @returns {boolean} 判断结果
 * wjs created by 2022-05-10
 */
function wjs_browser_hasPermissionsAPI() {
  return 'permissions' in navigator
}

/**
 * wjs_browser_hasIntersectionObserver
 * @returns {boolean} 判断结果
 * wjs created by 2022-06-15
 */
function wjs_browser_hasIntersectionObserver() {
  return 'IntersectionObserver' in window
}

/**
 * wjs_browser_hasMutationObserver
 * @returns {boolean} 判断结果
 * wjs created by 2022-07-20
 */
function wjs_browser_hasMutationObserver() {
  return 'MutationObserver' in window
}

/**
 * wjs_browser_hasResizeObserver
 * @returns {boolean} 判断结果
 * wjs created by 2022-08-10
 */
function wjs_browser_hasResizeObserver() {
  return 'ResizeObserver' in window
}

/**
 * wjs_browser_hasPerformanceObserver
 * @returns {boolean} 判断结果
 * wjs created by 2022-09-15
 */
function wjs_browser_hasPerformanceObserver() {
  return 'PerformanceObserver' in window
}

/**
 * wjs_browser_hasBroadcastChannel
 * @returns {boolean} 判断结果
 * wjs created by 2022-10-20
 */
function wjs_browser_hasBroadcastChannel() {
  return 'BroadcastChannel' in window
}

/**
 * wjs_browser_hasSharedWorker
 * @returns {boolean} 判断结果
 * wjs created by 2022-11-10
 */
function wjs_browser_hasSharedWorker() {
  return 'SharedWorker' in window
}

/**
 * wjs_browser_hasNavigatorSendBeacon
 * @returns {boolean} 判断结果
 * wjs created by 2022-12-05
 */
function wjs_browser_hasNavigatorSendBeacon() {
  return 'sendBeacon' in navigator
}

/**
 * wjs_browser_hasPushManager
 * @returns {boolean} 判断结果
 * wjs created by 2023-01-15
 */
function wjs_browser_hasPushManager() {
  return 'PushManager' in window
}

/**
 * wjs_browser_hasCacheStorage
 * @returns {boolean} 判断结果
 * wjs created by 2023-02-10
 */
function wjs_browser_hasCacheStorage() {
  return 'caches' in window
}

/**
 * wjs_browser_hasFileSystemAccess
 * @returns {boolean} 判断结果
 * wjs created by 2023-03-20
 */
function wjs_browser_hasFileSystemAccess() {
  return 'showOpenFilePicker' in window || 'showSaveFilePicker' in window
}

/**
 * wjs_browser_hasFileReader
 * @returns {boolean} 判断结果
 * wjs created by 2023-04-15
 */
function wjs_browser_hasFileReader() {
  return 'FileReader' in window
}

/**
 * wjs_browser_hasBlob
 * @returns {boolean} 判断结果
 * wjs created by 2023-05-10
 */
function wjs_browser_hasBlob() {
  return 'Blob' in window
}

/**
 * wjs_browser_hasFormData
 * @returns {boolean} 判断结果
 * wjs created by 2023-06-15
 */
function wjs_browser_hasFormData() {
  return 'FormData' in window
}

/**
 * wjs_browser_hasURLSearchParams
 * @returns {boolean} 判断结果
 * wjs created by 2023-07-20
 */
function wjs_browser_hasURLSearchParams() {
  return 'URLSearchParams' in window
}

/**
 * wjs_browser_hasURL
 * @returns {boolean} 判断结果
 * wjs created by 2023-08-10
 */
function wjs_browser_hasURL() {
  return 'URL' in window
}

/**
 * wjs_browser_hasAbortController
 * @returns {boolean} 判断结果
 * wjs created by 2023-09-15
 */
function wjs_browser_hasAbortController() {
  return 'AbortController' in window
}

/**
 * wjs_browser_hasEventTarget
 * @returns {boolean} 判断结果
 * wjs created by 2023-10-20
 */
function wjs_browser_hasEventTarget() {
  return 'EventTarget' in window
}

/**
 * wjs_browser_hasWeakRef
 * @returns {boolean} 判断结果
 * wjs created by 2023-11-10
 */
function wjs_browser_hasWeakRef() {
  return 'WeakRef' in window
}

/**
 * wjs_browser_hasFinalizationRegistry
 * @returns {boolean} 判断结果
 * wjs created by 2023-12-05
 */
function wjs_browser_hasFinalizationRegistry() {
  return 'FinalizationRegistry' in window
}

/**
 * wjs_browser_hasIntlAPI
 * @returns {boolean} 判断结果
 * wjs created by 2024-01-15
 */
function wjs_browser_hasIntlAPI() {
  return 'Intl' in window
}

/**
 * wjs_browser_hasNumberFormat
 * @returns {boolean} 判断结果
 * wjs created by 2024-02-10
 */
function wjs_browser_hasNumberFormat() {
  return wjs_browser_hasIntlAPI() && 'NumberFormat' in Intl
}

/**
 * wjs_browser_hasDateTimeFormat
 * @returns {boolean} 判断结果
 * wjs created by 2024-03-20
 */
function wjs_browser_hasDateTimeFormat() {
  return wjs_browser_hasIntlAPI() && 'DateTimeFormat' in Intl
}

/**
 * wjs_browser_hasCollator
 * @returns {boolean} 判断结果
 * wjs created by 2024-04-15
 */
function wjs_browser_hasCollator() {
  return wjs_browser_hasIntlAPI() && 'Collator' in Intl
}

/**
 * wjs_browser_hasListFormat
 * @returns {boolean} 判断结果
 * wjs created by 2024-05-10
 */
function wjs_browser_hasListFormat() {
  return wjs_browser_hasIntlAPI() && 'ListFormat' in Intl
}

/**
 * wjs_browser_hasPluralRules
 * @returns {boolean} 判断结果
 * wjs created by 2024-06-15
 */
function wjs_browser_hasPluralRules() {
  return wjs_browser_hasIntlAPI() && 'PluralRules' in Intl
}

/**
 * wjs_browser_hasRelativeTimeFormat
 * @returns {boolean} 判断结果
 * wjs created by 2024-07-20
 */
function wjs_browser_hasRelativeTimeFormat() {
  return wjs_browser_hasIntlAPI() && 'RelativeTimeFormat' in Intl
}

/**
 * wjs_browser_hasLocaleMatcher
 * @returns {boolean} 判断结果
 * wjs created by 2024-08-10
 */
function wjs_browser_hasLocaleMatcher() {
  return wjs_browser_hasIntlAPI() && 'LocaleMatcher' in Intl
}

/**
 * wjs_browser_hasSegmenter
 * @returns {boolean} 判断结果
 * wjs created by 2024-09-15
 */
function wjs_browser_hasSegmenter() {
  return wjs_browser_hasIntlAPI() && 'Segmenter' in Intl
}

/**
 * wjs_browser_hasBreakIterator
 * @returns {boolean} 判断结果
 * wjs created by 2024-10-20
 */
function wjs_browser_hasBreakIterator() {
  return wjs_browser_hasIntlAPI() && 'BreakIterator' in Intl
}

/**
 * wjs_browser_hasSelection
 * @returns {boolean} 判断结果
 * wjs created by 2024-11-10
 */
function wjs_browser_hasSelection() {
  return 'getSelection' in window
}

/**
 * wjs_browser_hasRange
 * @returns {boolean} 判断结果
 * wjs created by 2024-12-05
 */
function wjs_browser_hasRange() {
  return 'Range' in window
}

/**
 * wjs_browser_hasHistoryAPI
 * @returns {boolean} 判断结果
 * wjs created by 2025-01-15
 */
function wjs_browser_hasHistoryAPI() {
  return 'history' in window && 'pushState' in history && 'replaceState' in history
}

/**
 * wjs_browser_hasPopState
 * @returns {boolean} 判断结果
 * wjs created by 2025-02-10
 */
function wjs_browser_hasPopState() {
  return wjs_browser_hasHistoryAPI()
}

/**
 * wjs_browser_hasHashChange
 * @returns {boolean} 判断结果
 * wjs created by 2025-03-20
 */
function wjs_browser_hasHashChange() {
  return 'onhashchange' in window
}

/**
 * wjs_browser_hasPageVisibility
 * @returns {boolean} 判断结果
 * wjs created by 2025-04-15
 */
function wjs_browser_hasPageVisibility() {
  return 'visibilityState' in document
}

/**
 * wjs_browser_hasFocus
 * @returns {boolean} 判断结果
 * wjs created by 2025-05-10
 */
function wjs_browser_hasFocus() {
  return 'hasFocus' in document
}

/**
 * wjs_browser_hasFullscreen
 * @returns {boolean} 判断结果
 * wjs created by 2025-06-15
 */
function wjs_browser_hasFullscreen() {
  return 'requestFullscreen' in document.documentElement || 'webkitRequestFullscreen' in document.documentElement
}

/**
 * wjs_browser_hasPointerLock
 * @returns {boolean} 判断结果
 * wjs created by 2025-07-20
 */
function wjs_browser_hasPointerLock() {
  return 'pointerLockElement' in document || 'webkitPointerLockElement' in document
}

/**
 * wjs_browser_hasGamepad
 * @returns {boolean} 判断结果
 * wjs created by 2025-08-10
 */
function wjs_browser_hasGamepad() {
  return 'getGamepads' in navigator
}

/**
 * wjs_browser_hasDeviceOrientation
 * @returns {boolean} 判断结果
 * wjs created by 2025-09-15
 */
function wjs_browser_hasDeviceOrientation() {
  return 'DeviceOrientationEvent' in window
}

/**
 * wjs_browser_hasDeviceMotion
 * @returns {boolean} 判断结果
 * wjs created by 2025-10-20
 */
function wjs_browser_hasDeviceMotion() {
  return 'DeviceMotionEvent' in window
}

/**
 * wjs_browser_hasAmbientLight
 * @returns {boolean} 判断结果
 * wjs created by 2025-11-10
 */
function wjs_browser_hasAmbientLight() {
  return 'AmbientLightSensor' in window
}

/**
 * wjs_browser_hasProximity
 * @returns {boolean} 判断结果
 * wjs created by 2025-12-05
 */
function wjs_browser_hasProximity() {
  return 'ProximitySensor' in window
}

/**
 * wjs_browser_hasMagnetometer
 * @returns {boolean} 判断结果
 * wjs created by 2026-01-15
 */
function wjs_browser_hasMagnetometer() {
  return 'Magnetometer' in window
}

/**
 * wjs_browser_hasGyroscope
 * @returns {boolean} 判断结果
 * wjs created by 2026-02-10
 */
function wjs_browser_hasGyroscope() {
  return 'Gyroscope' in window
}

/**
 * wjs_browser_hasAccelerometer
 * @returns {boolean} 判断结果
 * wjs created by 2026-03-20
 */
function wjs_browser_hasAccelerometer() {
  return 'Accelerometer' in window
}

/**
 * 获取浏览器支持的API列表
 * @returns {Object} 返回值
 * wjs created by 2026-04-15
 */
function wjs_browser_getSupportedAPIs() {
  var apis = {}
  apis.hasTouch = wjs_browser_hasTouch()
  apis.hasCamera = wjs_browser_hasCamera()
  apis.hasNotification = wjs_browser_hasNotification()
  apis.hasIndexedDB = wjs_browser_hasIndexedDB()
  apis.hasLocalStorage = wjs_browser_hasLocalStorage()
  apis.hasServiceWorker = wjs_browser_hasServiceWorker()
  apis.hasWebSocket = wjs_browser_hasWebSocket()
  apis.hasFetch = wjs_browser_hasFetch()
  apis.hasPromise = wjs_browser_hasPromise()
  apis.hasES6 = wjs_browser_hasES6()
  apis.hasCSSGrid = wjs_browser_hasCSSGrid()
  apis.hasWebGL = wjs_browser_hasWebGL()
  apis.hasWebAssembly = wjs_browser_hasWebAssembly()
  apis.hasClipboardAPI = wjs_browser_hasClipboardAPI()
  apis.hasIntersectionObserver = wjs_browser_hasIntersectionObserver()
  apis.hasPermissionsAPI = wjs_browser_hasPermissionsAPI()
  return apis
}

/**
 * 获取浏览器信息对象
 * @returns {Object} 返回值
 * wjs created by 2026-05-10
 */
function wjs_browser_getBrowserInfo() {
  return {
    name: wjs_browser_getBrowserName(),
    version: wjs_browser_getBrowserVersion(),
    os: wjs_browser_getOS(),
    osVersion: wjs_browser_getOSVersion(),
    isMobile: wjs_browser_isMobile(),
    language: wjs_browser_getLanguage(),
    timezone: wjs_browser_getTimezone(),
    timezoneOffset: wjs_browser_getTimezoneOffset(),
    online: wjs_browser_isOnline(),
    screenWidth: wjs_browser_getScreenWidth(),
    screenHeight: wjs_browser_getScreenHeight(),
    viewportWidth: wjs_browser_getViewportWidth(),
    viewportHeight: wjs_browser_getViewportHeight(),
    pixelRatio: wjs_browser_getPixelRatio(),
    orientation: wjs_browser_getOrientation(),
    userAgent: wjs_browser_getUserAgent()
  }
}
