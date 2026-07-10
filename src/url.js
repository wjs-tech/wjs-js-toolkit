/**
 * @file URL处理工具函数
 * @description 提供常用的URL解析、构建和参数操作方法，属于wjs-js-toolkit工具库
 * @module url
 */

/**
 * 获取URL参数值
 * @param {string} name - 参数名
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string|null} 参数值
 * wjs created by 2015-05-15
 */
function wjs_url_getParam(name, url) {
  var u = url || window.location.href
  var reg = new RegExp('(^|&|\\?)' + name + '=([^&]*)(&|$)')
  var r = u.substr(u.indexOf('?') + 1).match(reg)
  if (r != null) return decodeURIComponent(r[2])
  return null
}

/**
 * 设置URL参数
 * @param {string} url - URL
 * @param {string} name - 参数名
 * @param {string} value - 参数值
 * @returns {string} 更新后的URL
 * wjs created by 2015-05-20
 */
function wjs_url_setParam(url, name, value) {
  var reg = new RegExp('(^|&)' + name + '=[^&]*', 'i')
  var val = name + '=' + encodeURIComponent(value)
  if (url.match(reg)) {
    return url.replace(reg, '$1' + val)
  }
  if (url.indexOf('?') > -1) {
    return url + '&' + val
  }
  return url + '?' + val
}

/**
 * 删除URL参数
 * @param {string} url - URL
 * @param {string} name - 参数名
 * @returns {string} 更新后的URL
 * wjs created by 2015-05-25
 */
function wjs_url_removeParam(url, name) {
  var reg = new RegExp('([?&])' + name + '=[^&]*(&|$)', 'i')
  url = url.replace(reg, '$1')
  url = url.replace(/[?&]$/, '')
  return url
}

/**
 * 获取URL所有参数对象
 * @param {string} url - URL，默认为当前页面URL
 * @returns {Object} 参数对象
 * wjs created by 2015-06-01
 */
function wjs_url_getParams(url) {
  var params = {}
  var u = url || window.location.href
  var query = u.substring(u.indexOf('?') + 1)
  var pairs = query.split('&')
  for (var i = 0; i < pairs.length; i++) {
    var pair = pairs[i].split('=')
    if (pair[0]) {
      params[decodeURIComponent(pair[0])] = pair[1] ? decodeURIComponent(pair[1]) : ''
    }
  }
  return params
}

/**
 * 构建URL参数字符串
 * @param {Object} params - 参数对象
 * @returns {string} 参数字符串
 * wjs created by 2015-06-05
 */
function wjs_url_buildParams(params) {
  var pairs = []
  for (var key in params) {
    if (params.hasOwnProperty(key)) {
      pairs.push(encodeURIComponent(key) + '=' + encodeURIComponent(params[key]))
    }
  }
  return pairs.join('&')
}

/**
 * 拼接URL和参数
 * @param {string} url - 基础URL
 * @param {Object} params - 参数对象
 * @returns {string} 完整URL
 * wjs created by 2015-06-10
 */
function wjs_url_joinParams(url, params) {
  var paramStr = wjs_url_buildParams(params)
  if (!paramStr) return url
  if (url.indexOf('?') > -1) {
    return url + '&' + paramStr
  }
  return url + '?' + paramStr
}

/**
 * 获取URL路径部分
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string} 路径部分
 * wjs created by 2015-07-01
 */
function wjs_url_getPath(url) {
  var u = url || window.location.href
  var index = u.indexOf('?')
  if (index > -1) {
    return u.substring(0, index)
  }
  return u
}

/**
 * 获取URL协议
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string} 协议（如http、https）
 * wjs created by 2015-07-05
 */
function wjs_url_getProtocol(url) {
  var u = url || window.location.href
  var index = u.indexOf(':')
  return index > -1 ? u.substring(0, index) : ''
}

/**
 * 获取URL主机名
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string} 主机名
 * wjs created by 2015-07-10
 */
function wjs_url_getHost(url) {
  var u = url || window.location.href
  var protocol = wjs_url_getProtocol(u) + '://'
  var host = u.substring(protocol.length)
  var index = host.indexOf('/')
  if (index > -1) {
    host = host.substring(0, index)
  }
  index = host.indexOf('?')
  if (index > -1) {
    host = host.substring(0, index)
  }
  return host
}

/**
 * 获取URL端口
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string|number} 端口号，无端口返回空字符串
 * wjs created by 2015-08-01
 */
function wjs_url_getPort(url) {
  var host = wjs_url_getHost(url)
  var index = host.indexOf(':')
  if (index > -1) {
    return parseInt(host.substring(index + 1))
  }
  return ''
}

/**
 * 获取URL路径名
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string} 路径名
 * wjs created by 2015-08-05
 */
function wjs_url_getPathname(url) {
  var u = url || window.location.href
  var protocol = wjs_url_getProtocol(u) + '://'
  var path = u.substring(protocol.length)
  var hostEnd = path.indexOf('/')
  if (hostEnd > -1) {
    path = path.substring(hostEnd)
    var queryStart = path.indexOf('?')
    if (queryStart > -1) {
      path = path.substring(0, queryStart)
    }
    return path
  }
  return '/'
}

/**
 * 检查URL是否为绝对路径
 * @param {string} url - URL
 * @returns {boolean} 是否为绝对路径
 * wjs created by 2015-08-10
 */
function wjs_url_isAbsolute(url) {
  return /^https?:\/\//i.test(url)
}

/**
 * 检查URL是否为相对路径
 * @param {string} url - URL
 * @returns {boolean} 是否为相对路径
 * wjs created by 2015-09-01
 */
function wjs_url_isRelative(url) {
  return !wjs_url_isAbsolute(url)
}

/**
 * 将相对URL转换为绝对URL
 * @param {string} relativeUrl - 相对URL
 * @param {string} baseUrl - 基础URL，默认为当前页面URL
 * @returns {string} 绝对URL
 * wjs created by 2015-09-05
 */
function wjs_url_resolve(relativeUrl, baseUrl) {
  if (wjs_url_isAbsolute(relativeUrl)) {
    return relativeUrl
  }
  
  var base = baseUrl || window.location.href
  var protocol = wjs_url_getProtocol(base) + '://'
  var host = wjs_url_getHost(base)
  var path = wjs_url_getPathname(base)
  
  if (relativeUrl.indexOf('/') === 0) {
    return protocol + host + relativeUrl
  }
  
  if (relativeUrl.indexOf('../') === 0) {
    var parts = path.split('/').filter(function(p) { return p })
    while (relativeUrl.indexOf('../') === 0) {
      parts.pop()
      relativeUrl = relativeUrl.substring(3)
    }
    return protocol + host + '/' + parts.join('/') + '/' + relativeUrl
  }
  
  var dir = path.substring(0, path.lastIndexOf('/'))
  if (!dir) dir = '/'
  return protocol + host + dir + '/' + relativeUrl
}

/**
 * URL编码
 * @param {string} url - URL
 * @returns {string} 编码后的URL
 * wjs created by 2015-09-10
 */
function wjs_url_encode(url) {
  return encodeURI(url)
}

/**
 * URL解码
 * @param {string} url - URL
 * @returns {string} 解码后的URL
 * wjs created by 2015-10-01
 */
function wjs_url_decode(url) {
  return decodeURI(url)
}

/**
 * URL参数编码
 * @param {string} str - 参数值
 * @returns {string} 编码后的参数值
 * wjs created by 2015-10-05
 */
function wjs_url_encodeParam(str) {
  return encodeURIComponent(str)
}

/**
 * URL参数解码
 * @param {string} str - 参数值
 * @returns {string} 解码后的参数值
 * wjs created by 2015-10-10
 */
function wjs_url_decodeParam(str) {
  return decodeURIComponent(str)
}

/**
 * 检查URL是否包含指定参数
 * @param {string} url - URL
 * @param {string} name - 参数名
 * @returns {boolean} 是否包含
 * wjs created by 2015-11-01
 */
function wjs_url_hasParam(url, name) {
  return wjs_url_getParam(name, url) !== null
}

/**
 * 更新URL参数（不存在则添加，存在则更新）
 * @param {string} url - URL
 * @param {Object} params - 参数对象
 * @returns {string} 更新后的URL
 * wjs created by 2015-11-05
 */
function wjs_url_updateParams(url, params) {
  var result = url
  for (var key in params) {
    if (params.hasOwnProperty(key)) {
      result = wjs_url_setParam(result, key, params[key])
    }
  }
  return result
}

/**
 * 批量删除URL参数
 * @param {string} url - URL
 * @param {Array} names - 参数名数组
 * @returns {string} 更新后的URL
 * wjs created by 2015-11-10
 */
function wjs_url_removeParams(url, names) {
  var result = url
  for (var i = 0; i < names.length; i++) {
    result = wjs_url_removeParam(result, names[i])
  }
  return result
}

/**
 * 获取URL锚点部分
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string} 锚点部分
 * wjs created by 2015-12-01
 */
function wjs_url_getHash(url) {
  var u = url || window.location.href
  var index = u.indexOf('#')
  if (index > -1) {
    return u.substring(index)
  }
  return ''
}

/**
 * 获取URL锚点值（不含#）
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string} 锚点值
 * wjs created by 2015-12-05
 */
function wjs_url_getHashValue(url) {
  var hash = wjs_url_getHash(url)
  return hash ? hash.substring(1) : ''
}

/**
 * 设置URL锚点
 * @param {string} url - URL
 * @param {string} hash - 锚点值
 * @returns {string} 更新后的URL
 * wjs created by 2015-12-10
 */
function wjs_url_setHash(url, hash) {
  var index = url.indexOf('#')
  if (index > -1) {
    return url.substring(0, index) + '#' + hash
  }
  return url + '#' + hash
}

/**
 * 清除URL锚点
 * @param {string} url - URL
 * @returns {string} 更新后的URL
 * wjs created by 2016-01-01
 */
function wjs_url_removeHash(url) {
  var index = url.indexOf('#')
  if (index > -1) {
    return url.substring(0, index)
  }
  return url
}

/**
 * 获取URL查询字符串部分
 * @param {string} url - URL，默认为当前页面URL
 * @returns {string} 查询字符串（不含?）
 * wjs created by 2016-01-05
 */
function wjs_url_getQueryString(url) {
  var u = url || window.location.href
  var index = u.indexOf('?')
  if (index > -1) {
    var hashIndex = u.indexOf('#')
    if (hashIndex > -1) {
      return u.substring(index + 1, hashIndex)
    }
    return u.substring(index + 1)
  }
  return ''
}

/**
 * 解析URL为对象
 * @param {string} url - URL，默认为当前页面URL
 * @returns {Object} URL对象
 * wjs created by 2016-01-10
 */
function wjs_url_parse(url) {
  var u = url || window.location.href
  return {
    href: u,
    protocol: wjs_url_getProtocol(u),
    host: wjs_url_getHost(u),
    port: wjs_url_getPort(u),
    pathname: wjs_url_getPathname(u),
    search: wjs_url_getQueryString(u),
    hash: wjs_url_getHash(u),
    params: wjs_url_getParams(u)
  }
}

/**
 * 从对象构建URL
 * @param {Object} urlObj - URL对象
 * @returns {string} URL字符串
 * wjs created by 2016-02-01
 */
function wjs_url_build(urlObj) {
  var url = urlObj.protocol + '://' + urlObj.host
  if (urlObj.port) {
    url += ':' + urlObj.port
  }
  url += urlObj.pathname || '/'
  if (urlObj.params && Object.keys(urlObj.params).length > 0) {
    url += '?' + wjs_url_buildParams(urlObj.params)
  }
  if (urlObj.hash) {
    url += urlObj.hash
  }
  return url
}

/**
 * 检查URL是否相同（忽略参数顺序）
 * @param {string} url1 - URL1
 * @param {string} url2 - URL2
 * @returns {boolean} 是否相同
 * wjs created by 2016-02-05
 */
function wjs_url_isSame(url1, url2) {
  var parsed1 = wjs_url_parse(url1)
  var parsed2 = wjs_url_parse(url2)
  
  if (parsed1.protocol !== parsed2.protocol) return false
  if (parsed1.host !== parsed2.host) return false
  if (parsed1.pathname !== parsed2.pathname) return false
  if (parsed1.hash !== parsed2.hash) return false
  
  var params1 = parsed1.params
  var params2 = parsed2.params
  
  if (Object.keys(params1).length !== Object.keys(params2).length) return false
  
  for (var key in params1) {
    if (params1[key] !== params2[key]) return false
  }
  
  return true
}

/**
 * 检查URL是否同源
 * @param {string} url1 - URL1
 * @param {string} url2 - URL2
 * @returns {boolean} 是否同源
 * wjs created by 2016-02-10
 */
function wjs_url_isSameOrigin(url1, url2) {
  var parsed1 = wjs_url_parse(url1)
  var parsed2 = wjs_url_parse(url2)
  return parsed1.protocol === parsed2.protocol && parsed1.host === parsed2.host
}

/**
 * 获取当前URL
 * @returns {string} 当前页面URL
 * wjs created by 2016-03-01
 */
function wjs_url_getCurrent() {
  return window.location.href
}

/**
 * 获取当前URL路径（不含参数和锚点）
 * @returns {string} 当前页面路径
 * wjs created by 2016-03-05
 */
function wjs_url_getCurrentPath() {
  return wjs_url_getPath(window.location.href)
}

/**
 * 跳转到指定URL
 * @param {string} url - URL
 * @param {boolean} replace - 是否替换历史记录
 * wjs created by 2016-03-10
 */
function wjs_url_redirect(url, replace) {
  if (replace) {
    window.location.replace(url)
  } else {
    window.location.href = url
  }
}

/**
 * 刷新页面
 * wjs created by 2016-04-01
 */
function wjs_url_reload() {
  window.location.reload()
}

/**
 * 后退一页
 * wjs created by 2016-04-05
 */
function wjs_url_goBack() {
  window.history.back()
}

/**
 * 前进一页
 * wjs created by 2016-04-10
 */
function wjs_url_goForward() {
  window.history.forward()
}

/**
 * 跳转到历史记录指定位置
 * @param {number} delta - 偏移量
 * wjs created by 2016-05-01
 */
function wjs_url_goHistory(delta) {
  window.history.go(delta)
}

/**
 * 添加历史记录
 * @param {string} state - 状态对象
 * @param {string} title - 标题
 * @param {string} url - URL
 * wjs created by 2016-05-05
 */
function wjs_url_pushHistory(state, title, url) {
  window.history.pushState(state, title, url)
}

/**
 * 替换历史记录
 * @param {string} state - 状态对象
 * @param {string} title - 标题
 * @param {string} url - URL
 * wjs created by 2016-05-10
 */
function wjs_url_replaceHistory(state, title, url) {
  window.history.replaceState(state, title, url)
}

/**
 * 获取URL扩展名
 * @param {string} url - URL
 * @returns {string} 扩展名
 * wjs created by 2016-06-01
 */
function wjs_url_getExtension(url) {
  var path = wjs_url_getPathname(url)
  var index = path.lastIndexOf('.')
  if (index > -1) {
    return path.substring(index + 1)
  }
  return ''
}

/**
 * 检查URL是否为图片
 * @param {string} url - URL
 * @returns {boolean} 是否为图片
 * wjs created by 2016-06-05
 */
function wjs_url_isImage(url) {
  var ext = wjs_url_getExtension(url).toLowerCase()
  var imageExts = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg', 'ico']
  return imageExts.indexOf(ext) !== -1
}

/**
 * 检查URL是否为视频
 * @param {string} url - URL
 * @returns {boolean} 是否为视频
 * wjs created by 2016-06-10
 */
function wjs_url_isVideo(url) {
  var ext = wjs_url_getExtension(url).toLowerCase()
  var videoExts = ['mp4', 'webm', 'ogg', 'avi', 'mov', 'wmv', 'flv', 'mkv']
  return videoExts.indexOf(ext) !== -1
}

/**
 * 检查URL是否为音频
 * @param {string} url - URL
 * @returns {boolean} 是否为音频
 * wjs created by 2016-07-01
 */
function wjs_url_isAudio(url) {
  var ext = wjs_url_getExtension(url).toLowerCase()
  var audioExts = ['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a']
  return audioExts.indexOf(ext) !== -1
}

/**
 * 检查URL是否为HTTPS
 * @param {string} url - URL，默认为当前页面URL
 * @returns {boolean} 是否为HTTPS
 * wjs created by 2016-07-05
 */
function wjs_url_isHttps(url) {
  return wjs_url_getProtocol(url) === 'https'
}

/**
 * 将HTTP转换为HTTPS
 * @param {string} url - URL
 * @returns {string} HTTPS URL
 * wjs created by 2016-07-10
 */
function wjs_url_httpToHttps(url) {
  return url.replace(/^http:/i, 'https:')
}

/**
 * 将HTTPS转换为HTTP
 * @param {string} url - URL
 * @returns {string} HTTP URL
 * wjs created by 2016-08-01
 */
function wjs_url_httpsToHttp(url) {
  return url.replace(/^https:/i, 'http:')
}

/**
 * 规范化URL（去除末尾斜杠）
 * @param {string} url - URL
 * @returns {string} 规范化后的URL
 * wjs created by 2016-08-05
 */
function wjs_url_normalize(url) {
  return url.replace(/\/+$/, '')
}

/**
 * 标准化URL（统一小写协议和主机名）
 * @param {string} url - URL
 * @returns {string} 标准化后的URL
 * wjs created by 2016-08-10
 */
function wjs_url_standardize(url) {
  var parsed = wjs_url_parse(url)
  parsed.protocol = parsed.protocol.toLowerCase()
  parsed.host = parsed.host.toLowerCase()
  return wjs_url_build(parsed)
}

/**
 * 获取URL目录路径
 * @param {string} url - URL
 * @returns {string} 目录路径
 * wjs created by 2016-09-01
 */
function wjs_url_getDirectory(url) {
  var path = wjs_url_getPathname(url)
  var index = path.lastIndexOf('/')
  if (index > 0) {
    return path.substring(0, index + 1)
  }
  return '/'
}

/**
 * 获取URL文件名
 * @param {string} url - URL
 * @returns {string} 文件名
 * wjs created by 2016-09-05
 */
function wjs_url_getFilename(url) {
  var path = wjs_url_getPathname(url)
  var index = path.lastIndexOf('/')
  return path.substring(index + 1)
}

/**
 * 检查URL是否为本地地址
 * @param {string} url - URL
 * @returns {boolean} 是否为本地地址
 * wjs created by 2016-09-10
 */
function wjs_url_isLocal(url) {
  var host = wjs_url_getHost(url)
  return host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0'
}

/**
 * 检查URL是否为IP地址
 * @param {string} url - URL
 * @returns {boolean} 是否为IP地址
 * wjs created by 2016-10-01
 */
function wjs_url_isIp(url) {
  var host = wjs_url_getHost(url)
  return /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host)
}

/**
 * 检查URL是否为子域名
 * @param {string} url - URL
 * @param {string} parentDomain - 父域名
 * @returns {boolean} 是否为子域名
 * wjs created by 2016-10-05
 */
function wjs_url_isSubdomain(url, parentDomain) {
  var host = wjs_url_getHost(url)
  return host.endsWith('.' + parentDomain) || host === parentDomain
}

/**
 * 获取URL主域名
 * @param {string} url - URL
 * @returns {string} 主域名
 * wjs created by 2016-10-10
 */
function wjs_url_getMainDomain(url) {
  var host = wjs_url_getHost(url)
  var parts = host.split('.')
  if (parts.length >= 2) {
    return parts.slice(-2).join('.')
  }
  return host
}

/**
 * URL参数排序（按字母顺序）
 * @param {string} url - URL
 * @returns {string} 排序后的URL
 * wjs created by 2016-11-01
 */
function wjs_url_sortParams(url) {
  var params = wjs_url_getParams(url)
  var sortedKeys = Object.keys(params).sort()
  var sortedParams = {}
  for (var i = 0; i < sortedKeys.length; i++) {
    sortedParams[sortedKeys[i]] = params[sortedKeys[i]]
  }
  var path = wjs_url_removeHash(wjs_url_getPath(url))
  return wjs_url_joinParams(path, sortedParams) + wjs_url_getHash(url)
}

/**
 * 去除URL中的空参数
 * @param {string} url - URL
 * @returns {string} 清理后的URL
 * wjs created by 2016-11-05
 */
function wjs_url_removeEmptyParams(url) {
  var params = wjs_url_getParams(url)
  var filtered = {}
  for (var key in params) {
    if (params[key] !== '' && params[key] !== null && params[key] !== undefined) {
      filtered[key] = params[key]
    }
  }
  var path = wjs_url_removeHash(wjs_url_getPath(url))
  return wjs_url_joinParams(path, filtered) + wjs_url_getHash(url)
}

/**
 * URL参数签名（简单MD5）
 * @param {string} url - URL
 * @param {string} secret - 密钥
 * @returns {string} 带签名的URL
 * wjs created by 2016-11-10
 */
function wjs_url_signParams(url, secret) {
  var params = wjs_url_getParams(url)
  var sortedKeys = Object.keys(params).sort()
  var signStr = ''
  for (var i = 0; i < sortedKeys.length; i++) {
    signStr += sortedKeys[i] + '=' + params[sortedKeys[i]]
  }
  signStr += secret
  var sign = wjs_md5(signStr)
  return wjs_url_setParam(url, 'sign', sign)
}

/**
 * 检查URL参数签名是否有效
 * @param {string} url - URL
 * @param {string} secret - 密钥
 * @returns {boolean} 是否有效
 * wjs created by 2016-12-01
 */
function wjs_url_verifySign(url, secret) {
  var params = wjs_url_getParams(url)
  var sign = params.sign
  if (!sign) return false
  
  var urlWithoutSign = wjs_url_removeParam(url, 'sign')
  var expectedSign = wjs_url_signParams(urlWithoutSign, secret)
  var expectedSignValue = wjs_url_getParam('sign', expectedSign)
  
  return sign === expectedSignValue
}

/**
 * URL短链接生成（简单哈希）
 * @param {string} url - 长URL
 * @returns {string} 短链接码
 * wjs created by 2017-01-01
 */
function wjs_url_generateShort(url) {
  var hash = 0
  for (var i = 0; i < url.length; i++) {
    hash = ((hash << 5) - hash) + url.charCodeAt(i)
    hash |= 0
  }
  var chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
  var short = ''
  while (hash > 0) {
    short = chars[hash % 62] + short
    hash = Math.floor(hash / 62)
  }
  return short || '0'
}

/**
 * URL编码转换（UTF-8）
 * @param {string} url - URL
 * @returns {string} UTF-8编码的URL
 * wjs created by 2017-01-05
 */
function wjs_url_encodeUtf8(url) {
  return encodeURIComponent(url).replace(/%20/g, '+')
}

/**
 * URL解码转换（UTF-8）
 * @param {string} url - URL
 * @returns {string} UTF-8解码的URL
 * wjs created by 2017-01-10
 */
function wjs_url_decodeUtf8(url) {
  return decodeURIComponent(url.replace(/\+/g, '%20'))
}

/**
 * 解析URL查询字符串为数组
 * @param {string} queryString - 查询字符串
 * @returns {Array} 参数数组
 * wjs created by 2017-02-01
 */
function wjs_url_parseQueryString(queryString) {
  var params = []
  var pairs = queryString.split('&')
  for (var i = 0; i < pairs.length; i++) {
    var pair = pairs[i].split('=')
    if (pair[0]) {
      params.push({
        key: decodeURIComponent(pair[0]),
        value: pair[1] ? decodeURIComponent(pair[1]) : ''
      })
    }
  }
  return params
}

/**
 * 获取URL参数数量
 * @param {string} url - URL
 * @returns {number} 参数数量
 * wjs created by 2017-02-05
 */
function wjs_url_getParamCount(url) {
  return Object.keys(wjs_url_getParams(url)).length
}

/**
 * URL参数值数组化（支持同名参数）
 * @param {string} url - URL
 * @param {string} name - 参数名
 * @returns {Array} 参数值数组
 * wjs created by 2017-02-10
 */
function wjs_url_getParamArray(url, name) {
  var params = []
  var u = url || window.location.href
  var query = u.substring(u.indexOf('?') + 1)
  var pairs = query.split('&')
  for (var i = 0; i < pairs.length; i++) {
    var pair = pairs[i].split('=')
    if (pair[0] === name) {
      params.push(pair[1] ? decodeURIComponent(pair[1]) : '')
    }
  }
  return params
}

/**
 * 设置URL参数数组（同名参数）
 * @param {string} url - URL
 * @param {string} name - 参数名
 * @param {Array} values - 参数值数组
 * @returns {string} 更新后的URL
 * wjs created by 2017-03-01
 */
function wjs_url_setParamArray(url, name, values) {
  url = wjs_url_removeParam(url, name)
  var result = url
  for (var i = 0; i < values.length; i++) {
    result = wjs_url_setParam(result, name, values[i])
  }
  return result
}

/**
 * URL路径参数解析（如 /users/:id）
 * @param {string} path - 路径模板
 * @param {string} urlPath - URL路径
 * @returns {Object} 路径参数对象
 * wjs created by 2017-03-05
 */
function wjs_url_parsePathParams(path, urlPath) {
  var params = {}
  var pathParts = path.split('/').filter(function(p) { return p })
  var urlParts = urlPath.split('/').filter(function(p) { return p })
  
  for (var i = 0; i < pathParts.length; i++) {
    if (pathParts[i].indexOf(':') === 0) {
      var paramName = pathParts[i].substring(1)
      params[paramName] = urlParts[i] || ''
    }
  }
  
  return params
}

/**
 * 构建带路径参数的URL
 * @param {string} path - 路径模板
 * @param {Object} params - 路径参数对象
 * @returns {string} 完整路径
 * wjs created by 2017-03-10
 */
function wjs_url_buildPathWithParams(path, params) {
  var result = path
  for (var key in params) {
    if (params.hasOwnProperty(key)) {
      result = result.replace(':' + key, encodeURIComponent(params[key]))
    }
  }
  return result
}

/**
 * 检查URL是否为有效格式
 * @param {string} url - URL
 * @returns {boolean} 是否有效
 * wjs created by 2018-01-01
 */
function wjs_url_isValid(url) {
  if (!url) return false
  try {
    new URL(url)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 获取URL的深度（路径层级）
 * @param {string} url - URL
 * @returns {number} 路径深度
 * wjs created by 2018-01-05
 */
function wjs_url_getDepth(url) {
  var path = wjs_url_getPathname(url)
  return path.split('/').filter(function(p) { return p }).length
}

/**
 * URL参数加密（简单Base64）
 * @param {string} url - URL
 * @returns {string} 加密后的URL参数部分
 * wjs created by 2018-01-10
 */
function wjs_url_encryptParams(url) {
  var params = wjs_url_getParams(url)
  var encrypted = btoa(unescape(encodeURIComponent(JSON.stringify(params))))
  var path = wjs_url_removeHash(wjs_url_getPath(url))
  return path + '?data=' + encrypted + wjs_url_getHash(url)
}

/**
 * URL参数解密
 * @param {string} url - URL
 * @returns {Object} 解密后的参数对象
 * wjs created by 2018-02-01
 */
function wjs_url_decryptParams(url) {
  var encrypted = wjs_url_getParam('data', url)
  if (!encrypted) return {}
  try {
    return JSON.parse(decodeURIComponent(escape(atob(encrypted))))
  } catch (e) {
    return {}
  }
}

/**
 * 生成带时间戳的URL（防止缓存）
 * @param {string} url - URL
 * @param {number} timestamp - 时间戳，默认为当前时间
 * @returns {string} 带时间戳的URL
 * wjs created by 2018-02-05
 */
function wjs_url_addTimestamp(url, timestamp) {
  return wjs_url_setParam(url, '_t', timestamp || Date.now())
}

/**
 * 移除URL中的时间戳参数
 * @param {string} url - URL
 * @returns {string} 清理后的URL
 * wjs created by 2018-02-10
 */
function wjs_url_removeTimestamp(url) {
  return wjs_url_removeParam(url, '_t')
}

/**
 * URL查询参数合并
 * @param {string} url - URL
 * @param {Object} newParams - 新参数
 * @returns {string} 合并后的URL
 * wjs created by 2019-01-01
 */
function wjs_url_mergeParams(url, newParams) {
  var existingParams = wjs_url_getParams(url)
  var mergedParams = {}
  for (var key in existingParams) {
    mergedParams[key] = existingParams[key]
  }
  for (var key in newParams) {
    mergedParams[key] = newParams[key]
  }
  var path = wjs_url_removeHash(wjs_url_getPath(url))
  return wjs_url_joinParams(path, mergedParams) + wjs_url_getHash(url)
}

/**
 * URL参数差异比较
 * @param {string} url1 - URL1
 * @param {string} url2 - URL2
 * @returns {Object} 差异对象
 * wjs created by 2019-01-05
 */
function wjs_url_diffParams(url1, url2) {
  var params1 = wjs_url_getParams(url1)
  var params2 = wjs_url_getParams(url2)
  var diff = {
    added: {},
    removed: {},
    changed: {}
  }
  
  for (var key in params2) {
    if (!(key in params1)) {
      diff.added[key] = params2[key]
    } else if (params1[key] !== params2[key]) {
      diff.changed[key] = { old: params1[key], new: params2[key] }
    }
  }
  
  for (var key in params1) {
    if (!(key in params2)) {
      diff.removed[key] = params1[key]
    }
  }
  
  return diff
}

/**
 * URL参数白名单过滤
 * @param {string} url - URL
 * @param {Array} allowedParams - 允许的参数列表
 * @returns {string} 过滤后的URL
 * wjs created by 2019-01-10
 */
function wjs_url_filterParams(url, allowedParams) {
  var params = wjs_url_getParams(url)
  var filteredParams = {}
  for (var i = 0; i < allowedParams.length; i++) {
    var key = allowedParams[i]
    if (key in params) {
      filteredParams[key] = params[key]
    }
  }
  var path = wjs_url_removeHash(wjs_url_getPath(url))
  return wjs_url_joinParams(path, filteredParams) + wjs_url_getHash(url)
}

/**
 * URL参数黑名单过滤
 * @param {string} url - URL
 * @param {Array} blockedParams - 禁止的参数列表
 * @returns {string} 过滤后的URL
 * wjs created by 2019-02-01
 */
function wjs_url_blockParams(url, blockedParams) {
  var result = url
  for (var i = 0; i < blockedParams.length; i++) {
    result = wjs_url_removeParam(result, blockedParams[i])
  }
  return result
}

/**
 * URL路径匹配（支持通配符）
 * @param {string} pattern - 路径模式
 * @param {string} path - 路径
 * @returns {boolean} 是否匹配
 * wjs created by 2020-01-01
 */
function wjs_url_matchPath(pattern, path) {
  var regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$')
  return regex.test(path)
}

/**
 * URL参数签名验证（带过期时间）
 * @param {string} url - URL
 * @param {string} secret - 密钥
 * @param {number} maxAge - 最大有效期（秒）
 * @returns {boolean} 是否有效
 * wjs created by 2020-01-05
 */
function wjs_url_verifySignWithExpire(url, secret, maxAge) {
  var params = wjs_url_getParams(url)
  var timestamp = params.timestamp
  if (!timestamp || Date.now() - parseInt(timestamp) > maxAge * 1000) {
    return false
  }
  return wjs_url_verifySign(url, secret)
}

/**
 * URL参数脱敏（隐藏敏感参数值）
 * @param {string} url - URL
 * @param {Array} sensitiveParams - 敏感参数列表
 * @returns {string} 脱敏后的URL
 * wjs created by 2021-01-01
 */
function wjs_url_maskParams(url, sensitiveParams) {
  var params = wjs_url_getParams(url)
  var maskedParams = {}
  for (var key in params) {
    if (sensitiveParams.indexOf(key) !== -1) {
      var value = String(params[key])
      maskedParams[key] = value.length > 4 ? value.substring(0, 2) + '****' + value.substring(value.length - 2) : '****'
    } else {
      maskedParams[key] = params[key]
    }
  }
  var path = wjs_url_removeHash(wjs_url_getPath(url))
  return wjs_url_joinParams(path, maskedParams) + wjs_url_getHash(url)
}

/**
 * URL参数转JSON字符串
 * @param {string} url - URL
 * @returns {string} JSON字符串
 * wjs created by 2022-01-01
 */
function wjs_url_paramsToJson(url) {
  return JSON.stringify(wjs_url_getParams(url))
}

/**
 * JSON字符串转URL参数
 * @param {string} json - JSON字符串
 * @returns {string} 参数字符串
 * wjs created by 2022-01-05
 */
function wjs_url_jsonToParams(json) {
  try {
    var params = JSON.parse(json)
    return wjs_url_buildParams(params)
  } catch (e) {
    return ''
  }
}

/**
 * 获取URL的根路径
 * @param {string} url - URL
 * @returns {string} 根路径
 * wjs created by 2023-01-01
 */
function wjs_url_getRoot(url) {
  var protocol = wjs_url_getProtocol(url) + '://'
  var host = wjs_url_getHost(url)
  return protocol + host
}

/**
 * URL协议相对路径转换
 * @param {string} url - URL
 * @returns {string} 协议相对路径
 * wjs created by 2023-01-05
 */
function wjs_url_toProtocolRelative(url) {
  return url.replace(/^https?:\/\//, '//')
}

/**
 * URL参数编码（RFC 3986标准）
 * @param {string} str - 字符串
 * @returns {string} 编码后的字符串
 * wjs created by 2024-01-01
 */
function wjs_url_encodeRfc3986(str) {
  return encodeURIComponent(str)
    .replace(/!/g, '%21')
    .replace(/'/g, '%27')
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')
    .replace(/\*/g, '%2A')
}

/**
 * 解析URL并返回标准化对象（兼容新旧浏览器）
 * @param {string} url - URL
 * @returns {Object} URL对象
 * wjs created by 2025-01-01
 */
function wjs_url_parseSafe(url) {
  if (typeof URL !== 'undefined') {
    try {
      return new URL(url)
    } catch (e) {
      return wjs_url_parse(url)
    }
  }
  return wjs_url_parse(url)
}

/**
 * URL参数合并（深度合并）
 * @param {string} url - URL
 * @param {Object} newParams - 新参数
 * @param {boolean} deep - 是否深度合并对象参数
 * @returns {string} 合并后的URL
 * wjs created by 2026-01-01
 */
function wjs_url_mergeParamsDeep(url, newParams, deep) {
  var existingParams = wjs_url_getParams(url)
  var mergedParams = {}
  
  for (var key in existingParams) {
    mergedParams[key] = existingParams[key]
  }
  
  for (var key in newParams) {
    if (deep && typeof existingParams[key] === 'object' && typeof newParams[key] === 'object') {
      mergedParams[key] = JSON.stringify(Object.assign({}, JSON.parse(existingParams[key]), newParams[key]))
    } else {
      mergedParams[key] = newParams[key]
    }
  }
  
  var path = wjs_url_removeHash(wjs_url_getPath(url))
  return wjs_url_joinParams(path, mergedParams) + wjs_url_getHash(url)
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_url_getParam,
    wjs_url_setParam,
    wjs_url_removeParam,
    wjs_url_getParams,
    wjs_url_buildParams,
    wjs_url_joinParams,
    wjs_url_getPath,
    wjs_url_getProtocol,
    wjs_url_getHost,
    wjs_url_getPort,
    wjs_url_getPathname,
    wjs_url_isAbsolute,
    wjs_url_isRelative,
    wjs_url_resolve,
    wjs_url_encode,
    wjs_url_decode,
    wjs_url_encodeParam,
    wjs_url_decodeParam,
    wjs_url_hasParam,
    wjs_url_updateParams,
    wjs_url_removeParams,
    wjs_url_getHash,
    wjs_url_getHashValue,
    wjs_url_setHash,
    wjs_url_removeHash,
    wjs_url_getQueryString,
    wjs_url_parse,
    wjs_url_build,
    wjs_url_isSame,
    wjs_url_isSameOrigin,
    wjs_url_getCurrent,
    wjs_url_getCurrentPath,
    wjs_url_redirect,
    wjs_url_reload,
    wjs_url_goBack,
    wjs_url_goForward,
    wjs_url_goHistory,
    wjs_url_pushHistory,
    wjs_url_replaceHistory,
    wjs_url_getExtension,
    wjs_url_isImage,
    wjs_url_isVideo,
    wjs_url_isAudio,
    wjs_url_isHttps,
    wjs_url_httpToHttps,
    wjs_url_httpsToHttp,
    wjs_url_normalize,
    wjs_url_standardize,
    wjs_url_getDirectory,
    wjs_url_getFilename,
    wjs_url_isLocal,
    wjs_url_isIp,
    wjs_url_isSubdomain,
    wjs_url_getMainDomain,
    wjs_url_sortParams,
    wjs_url_removeEmptyParams,
    wjs_url_signParams,
    wjs_url_verifySign,
    wjs_url_generateShort,
    wjs_url_encodeUtf8,
    wjs_url_decodeUtf8,
    wjs_url_parseQueryString,
    wjs_url_getParamCount,
    wjs_url_getParamArray,
    wjs_url_setParamArray,
    wjs_url_parsePathParams,
    wjs_url_buildPathWithParams,
    wjs_url_isValid,
    wjs_url_getDepth,
    wjs_url_encryptParams,
    wjs_url_decryptParams,
    wjs_url_addTimestamp,
    wjs_url_removeTimestamp,
    wjs_url_mergeParams,
    wjs_url_diffParams,
    wjs_url_filterParams,
    wjs_url_blockParams,
    wjs_url_matchPath,
    wjs_url_verifySignWithExpire,
    wjs_url_maskParams,
    wjs_url_paramsToJson,
    wjs_url_jsonToParams,
    wjs_url_getRoot,
    wjs_url_toProtocolRelative,
    wjs_url_encodeRfc3986,
    wjs_url_parseSafe,
    wjs_url_mergeParamsDeep
  }
}
