/**
 * @file 表单验证工具函数
 * @description 提供常用的表单验证规则和验证方法
 * @memberof wjs-js-toolkit
 */

/**
 * 验证手机号（中国大陆）
 * @param {string} phone - 手机号
 * @returns {boolean} 是否合法
 * wjs created by 2016-04-25
 */
function wjs_isPhone(phone) {
  if (!phone) return false
  return /^1[3-9]\d{9}$/.test(String(phone))
}

/**
 * 验证邮箱地址
 * @param {string} email - 邮箱地址
 * @returns {boolean} 是否合法
 * wjs created by 2016-05-01
 */
function wjs_isEmail(email) {
  if (!email) return false
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(String(email))
}

/**
 * 验证身份证号（18位）
 * @param {string} idCard - 身份证号
 * @returns {boolean} 是否合法
 * wjs created by 2016-05-10
 */
function wjs_isIdCard(idCard) {
  if (!idCard) return false
  idCard = String(idCard).toUpperCase()

  if (!/^\d{17}[\dX]$/.test(idCard)) return false

  var provinceCodes = ['11','12','13','14','15','21','22','23','31','32','33','34','35','36','37','41','42','43','44','45','46','50','51','52','53','54','61','62','63','64','65','71','81','82']
  if (provinceCodes.indexOf(idCard.substr(0, 2)) === -1) return false

  var year = parseInt(idCard.substr(6, 4))
  var month = parseInt(idCard.substr(10, 2))
  var day = parseInt(idCard.substr(12, 2))
  var birthDate = new Date(year, month - 1, day)
  if (birthDate.getFullYear() !== year || birthDate.getMonth() !== month - 1 || birthDate.getDate() !== day) {
    return false
  }

  var weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
  var codes = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']
  var sum = 0
  for (var i = 0; i < 17; i++) {
    sum += parseInt(idCard.charAt(i)) * weights[i]
  }
  if (codes[sum % 11] !== idCard.charAt(17)) return false

  return true
}

/**
 * 验证银行卡号（Luhn算法）
 * @param {string} bankCard - 银行卡号
 * @returns {boolean} 是否合法
 * wjs created by 2016-06-01
 */
function wjs_isBankCard(bankCard) {
  if (!bankCard) return false
  var str = String(bankCard).replace(/\s+/g, '')

  if (!/^\d{16,19}$/.test(str)) return false

  var sum = 0
  var len = str.length
  for (var i = len - 1, j = 1; i >= 0; i--, j++) {
    var num = parseInt(str.charAt(i))
    if (j % 2 === 0) {
      num *= 2
      if (num > 9) num -= 9
    }
    sum += num
  }
  return sum % 10 === 0
}

/**
 * 验证是否为数字（整数或小数）
 * @param {*} value - 值
 * @returns {boolean} 是否为数字
 * wjs created by 2016-06-10
 */
function wjs_isNumber(value) {
  if (value === null || value === undefined || value === '') return false
  return !isNaN(parseFloat(value)) && isFinite(value)
}

/**
 * 验证是否为整数
 * @param {*} value - 值
 * @returns {boolean} 是否为整数
 * wjs created by 2016-06-15
 */
function wjs_isInteger(value) {
  if (value === null || value === undefined || value === '') return false
  return /^-?\d+$/.test(String(value))
}

/**
 * 验证是否为正整数
 * @param {*} value - 值
 * @returns {boolean} 是否为正整数
 * wjs created by 2016-07-01
 */
function wjs_isPositiveInteger(value) {
  if (value === null || value === undefined || value === '') return false
  return /^[1-9]\d*$/.test(String(value))
}

/**
 * 验证是否为金额（最多两位小数）
 * @param {*} value - 值
 * @returns {boolean} 是否为金额
 * wjs created by 2016-07-05
 */
function wjs_isMoney(value) {
  if (value === null || value === undefined || value === '') return false
  return /^\d+(\.\d{1,2})?$/.test(String(value))
}

/**
 * 验证是否为URL
 * @param {string} url - URL
 * @returns {boolean} 是否为URL
 * wjs created by 2016-07-10
 */
function wjs_isUrl(url) {
  if (!url) return false
  return /^https?:\/\/[^\s]+$/.test(String(url))
}

/**
 * 验证是否为IP地址（IPv4）
 * @param {string} ip - IP地址
 * @returns {boolean} 是否为IP地址
 * wjs created by 2016-08-01
 */
function wjs_isIP(ip) {
  if (!ip) return false
  var reg = /^(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])$/
  return reg.test(String(ip))
}

/**
 * 验证是否为邮政编码（中国）
 * @param {string} zip - 邮编
 * @returns {boolean} 是否为邮编
 * wjs created by 2016-08-05
 */
function wjs_isZipCode(zip) {
  if (!zip) return false
  return /^\d{6}$/.test(String(zip))
}

/**
 * 验证是否为中文字符
 * @param {string} str - 字符串
 * @returns {boolean} 是否为中文字符
 * wjs created by 2016-08-10
 */
function wjs_isChinese(str) {
  if (!str) return false
  return /^[\u4e00-\u9fa5]+$/.test(String(str))
}

/**
 * 验证是否包含中文
 * @param {string} str - 字符串
 * @returns {boolean} 是否包含中文
 * wjs created by 2016-09-01
 */
function wjs_hasChinese(str) {
  if (!str) return false
  return /[\u4e00-\u9fa5]/.test(String(str))
}

/**
 * 验证密码强度
 * @param {string} password - 密码
 * @returns {number} 强度等级 0-4（弱-强）
 * wjs created by 2016-09-05
 */
function wjs_passwordStrength(password) {
  if (!password || password.length < 6) return 0

  var level = 0
  if (/[a-z]/.test(password)) level++
  if (/[A-Z]/.test(password)) level++
  if (/\d/.test(password)) level++
  if (/[^a-zA-Z\d]/.test(password)) level++

  if (level === 4 && password.length < 8) {
    level = 3
  }

  return level
}

/**
 * 验证必填
 * @param {*} value - 值
 * @returns {boolean} 是否非空
 * wjs created by 2016-09-10
 */
function wjs_isRequired(value) {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') {
    return value.trim() !== ''
  }
  if (Array.isArray(value)) {
    return value.length > 0
  }
  return true
}

/**
 * 验证字符串长度范围
 * @param {string} str - 字符串
 * @param {number} min - 最小长度
 * @param {number} max - 最大长度
 * @returns {boolean} 是否在范围内
 * wjs created by 2016-10-01
 */
function wjs_lengthRange(str, min, max) {
  if (str == null) return false
  var len = String(str).length
  return len >= min && len <= max
}

/**
 * 验证数字范围
 * @param {number} num - 数字
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {boolean} 是否在范围内
 * wjs created by 2016-10-05
 */
function wjs_numberRange(num, min, max) {
  if (isNaN(num)) return false
  num = Number(num)
  return num >= min && num <= max
}

/**
 * 验证两次输入是否一致
 * @param {*} value1 - 值1
 * @param {*} value2 - 值2
 * @returns {boolean} 是否一致
 * wjs created by 2016-10-10
 */
function wjs_isSame(value1, value2) {
  return value1 === value2
}

/**
 * 验证用户名（字母开头，字母数字下划线，长度4-16）
 * @param {string} username - 用户名
 * @returns {boolean} 是否合法
 * wjs created by 2016-11-01
 */
function wjs_isUsername(username) {
  if (!username) return false
  return /^[a-zA-Z][a-zA-Z0-9_]{3,15}$/.test(String(username))
}

/**
 * 验证日期格式（YYYY-MM-DD）
 * @param {string} date - 日期字符串
 * @returns {boolean} 是否合法
 * wjs created by 2017-01-01
 */
function wjs_isDate(date) {
  if (!date) return false
  var reg = /^\d{4}-\d{2}-\d{2}$/
  if (!reg.test(date)) return false

  var parts = date.split('-')
  var year = parseInt(parts[0])
  var month = parseInt(parts[1])
  var day = parseInt(parts[2])

  if (month < 1 || month > 12) return false
  if (day < 1 || day > 31) return false

  var d = new Date(year, month - 1, day)
  return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day
}

/**
 * 验证时间格式（HH:mm:ss）
 * @param {string} time - 时间字符串
 * @returns {boolean} 是否合法
 * wjs created by 2017-01-05
 */
function wjs_isTime(time) {
  if (!time) return false
  return /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(String(time))
}

/**
 * 验证日期时间格式（YYYY-MM-DD HH:mm:ss）
 * @param {string} datetime - 日期时间字符串
 * @returns {boolean} 是否合法
 * wjs created by 2017-01-10
 */
function wjs_isDateTime(datetime) {
  if (!datetime) return false
  return /^\d{4}-\d{2}-\d{2}\s+([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(String(datetime))
}

/**
 * 验证是否为十六进制颜色值
 * @param {string} color - 颜色值
 * @returns {boolean} 是否为十六进制颜色
 * wjs created by 2017-02-01
 */
function wjs_isHexColor(color) {
  if (!color) return false
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(String(color))
}

/**
 * 验证是否为车牌号（中国）
 * @param {string} plateNumber - 车牌号
 * @returns {boolean} 是否合法
 * wjs created by 2017-02-05
 */
function wjs_isPlateNumber(plateNumber) {
  if (!plateNumber) return false
  return /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/.test(String(plateNumber))
}

/**
 * 验证是否为QQ号
 * @param {string} qq - QQ号
 * @returns {boolean} 是否合法
 * wjs created by 2017-02-10
 */
function wjs_isQQ(qq) {
  if (!qq) return false
  return /^[1-9]\d{4,10}$/.test(String(qq))
}

/**
 * 验证是否为微信号
 * @param {string} wechat - 微信号
 * @returns {boolean} 是否合法
 * wjs created by 2017-03-01
 */
function wjs_isWechat(wechat) {
  if (!wechat) return false
  return /^[a-zA-Z][a-zA-Z0-9_-]{5,19}$/.test(String(wechat))
}

/**
 * 验证是否为固话号码
 * @param {string} phone - 固话号码
 * @returns {boolean} 是否合法
 * wjs created by 2017-03-05
 */
function wjs_isLandline(phone) {
  if (!phone) return false
  return /^\d{3,4}-\d{7,8}(-\d{1,4})?$/.test(String(phone))
}

/**
 * 验证是否为传真号码
 * @param {string} fax - 传真号码
 * @returns {boolean} 是否合法
 * wjs created by 2017-03-10
 */
function wjs_isFax(fax) {
  if (!fax) return false
  return /^\d{3,4}-\d{7,8}$/.test(String(fax))
}

/**
 * 验证是否为护照号
 * @param {string} passport - 护照号
 * @returns {boolean} 是否合法
 * wjs created by 2017-04-01
 */
function wjs_isPassport(passport) {
  if (!passport) return false
  return /^[A-Z][0-9]{8}$/.test(String(passport))
}

/**
 * 验证是否为军官证号
 * @param {string} militaryId - 军官证号
 * @returns {boolean} 是否合法
 * wjs created by 2017-04-05
 */
function wjs_isMilitaryId(militaryId) {
  if (!militaryId) return false
  return /^[\u4e00-\u9fa5]{2}[字第]\d{4,8}[号]$/.test(String(militaryId))
}

/**
 * 验证是否为港澳通行证号
 * @param {string} permit - 通行证号
 * @returns {boolean} 是否合法
 * wjs created by 2017-04-10
 */
function wjs_isHKMacauPermit(permit) {
  if (!permit) return false
  return /^[HM]{1}([0-9]{8}|[0-9]{10})$/.test(String(permit))
}

/**
 * 验证是否为台湾通行证号
 * @param {string} permit - 通行证号
 * @returns {boolean} 是否合法
 * wjs created by 2017-05-01
 */
function wjs_isTaiwanPermit(permit) {
  if (!permit) return false
  return /^[T]{1}[0-9]{8}$/.test(String(permit))
}

/**
 * 验证是否为统一社会信用代码
 * @param {string} code - 统一社会信用代码
 * @returns {boolean} 是否合法
 * wjs created by 2018-01-01
 */
function wjs_isCreditCode(code) {
  if (!code) return false
  return /^[0-9A-HJ-NP-Z]{18}$/.test(String(code))
}

/**
 * 验证是否为组织机构代码
 * @param {string} code - 组织机构代码
 * @returns {boolean} 是否合法
 * wjs created by 2018-01-05
 */
function wjs_isOrgCode(code) {
  if (!code) return false
  return /^[0-9A-Z]{8}-[0-9A-Z]$/.test(String(code))
}

/**
 * 验证是否为营业执照号（旧）
 * @param {string} license - 营业执照号
 * @returns {boolean} 是否合法
 * wjs created by 2018-01-10
 */
function wjs_isBusinessLicense(license) {
  if (!license) return false
  return /^[0-9]{15}$/.test(String(license))
}

/**
 * 验证是否为税号
 * @param {string} taxId - 税号
 * @returns {boolean} 是否合法
 * wjs created by 2018-02-01
 */
function wjs_isTaxId(taxId) {
  if (!taxId) return false
  return /^[0-9A-Z]{15,20}$/.test(String(taxId))
}

/**
 * 验证是否为微信号（带手机号）
 * @param {string} wechat - 微信号
 * @returns {boolean} 是否合法
 * wjs created by 2018-02-05
 */
function wjs_isWechatOrPhone(wechat) {
  return wjs_isWechat(wechat) || wjs_isPhone(wechat)
}

/**
 * 验证是否为邮箱或手机号
 * @param {string} value - 值
 * @returns {boolean} 是否合法
 * wjs created by 2018-02-10
 */
function wjs_isEmailOrPhone(value) {
  return wjs_isEmail(value) || wjs_isPhone(value)
}

/**
 * 验证是否为中文姓名
 * @param {string} name - 姓名
 * @returns {boolean} 是否合法
 * wjs created by 2019-01-01
 */
function wjs_isChineseName(name) {
  if (!name) return false
  return /^[\u4e00-\u9fa5]{2,8}$/.test(String(name))
}

/**
 * 验证是否为英文姓名
 * @param {string} name - 姓名
 * @returns {boolean} 是否合法
 * wjs created by 2019-01-05
 */
function wjs_isEnglishName(name) {
  if (!name) return false
  return /^[a-zA-Z]+(\s[a-zA-Z]+)*$/.test(String(name))
}

/**
 * 验证是否为姓名（中文或英文）
 * @param {string} name - 姓名
 * @returns {boolean} 是否合法
 * wjs created by 2019-01-10
 */
function wjs_isName(name) {
  return wjs_isChineseName(name) || wjs_isEnglishName(name)
}

/**
 * 验证是否为MAC地址
 * @param {string} mac - MAC地址
 * @returns {boolean} 是否合法
 * wjs created by 2019-02-01
 */
function wjs_isMacAddress(mac) {
  if (!mac) return false
  return /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/.test(String(mac))
}

/**
 * 验证是否为UUID
 * @param {string} uuid - UUID
 * @returns {boolean} 是否合法
 * wjs created by 2019-02-05
 */
function wjs_isUUID(uuid) {
  if (!uuid) return false
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(uuid))
}

/**
 * 验证是否为版本号（SemVer）
 * @param {string} version - 版本号
 * @returns {boolean} 是否合法
 * wjs created by 2019-02-10
 */
function wjs_isVersion(version) {
  if (!version) return false
  return /^\d+\.\d+\.\d+(-[0-9A-Za-z-]+(\.[0-9A-Za-z-]+)*)?(\+[0-9A-Za-z-]+(\.[0-9A-Za-z-]+)*)?$/.test(String(version))
}

/**
 * 验证是否为JSON字符串
 * @param {string} str - 字符串
 * @returns {boolean} 是否为JSON字符串
 * wjs created by 2020-01-01
 */
function wjs_isJsonString(str) {
  if (!str) return false
  try {
    JSON.parse(str)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 验证是否为HTML标签
 * @param {string} str - 字符串
 * @returns {boolean} 是否为HTML标签
 * wjs created by 2020-01-05
 */
function wjs_isHtmlTag(str) {
  if (!str) return false
  return /^<[^>]+>$/.test(String(str))
}

/**
 * 验证是否为纯文本（不含HTML标签）
 * @param {string} str - 字符串
 * @returns {boolean} 是否为纯文本
 * wjs created by 2020-01-10
 */
function wjs_isPlainText(str) {
  if (!str) return true
  return !/<[^>]+>/g.test(String(str))
}

/**
 * 验证是否为安全密码（至少8位，包含大小写字母和数字）
 * @param {string} password - 密码
 * @returns {boolean} 是否为安全密码
 * wjs created by 2021-01-01
 */
function wjs_isSecurePassword(password) {
  if (!password) return false
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/.test(String(password))
}

/**
 * 验证是否为强密码（至少8位，包含大小写字母、数字和特殊字符）
 * @param {string} password - 密码
 * @returns {boolean} 是否为强密码
 * wjs created by 2021-01-05
 */
function wjs_isStrongPassword(password) {
  if (!password) return false
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(String(password))
}

/**
 * 验证是否为IPv6地址
 * @param {string} ip - IPv6地址
 * @returns {boolean} 是否合法
 * wjs created by 2022-01-01
 */
function wjs_isIPv6(ip) {
  if (!ip) return false
  try {
    return new RegExp('^([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$', 'i').test(ip) ||
           new RegExp('^([0-9a-f]{1,4}:){1,7}:$', 'i').test(ip) ||
           new RegExp('^([0-9a-f]{1,4}:){1,6}:[0-9a-f]{1,4}$', 'i').test(ip) ||
           new RegExp('^([0-9a-f]{1,4}:){1,5}(:[0-9a-f]{1,4}){1,2}$', 'i').test(ip) ||
           new RegExp('^([0-9a-f]{1,4}:){1,4}(:[0-9a-f]{1,4}){1,3}$', 'i').test(ip) ||
           new RegExp('^([0-9a-f]{1,4}:){1,3}(:[0-9a-f]{1,4}){1,4}$', 'i').test(ip) ||
           new RegExp('^([0-9a-f]{1,4}:){1,2}(:[0-9a-f]{1,4}){1,5}$', 'i').test(ip) ||
           new RegExp('^[0-9a-f]{1,4}:((:[0-9a-f]{1,4}){1,6})$', 'i').test(ip) ||
           new RegExp('^:((:[0-9a-f]{1,4}){1,7}|:)$', 'i').test(ip) ||
           /^fe80:(:[0-9a-f]{0,4}){0,4}%[0-9a-zA-Z]{1,}$/i.test(ip)
  } catch (e) {
    return false
  }
}

/**
 * 验证是否为端口号
 * @param {number|string} port - 端口号
 * @returns {boolean} 是否合法
 * wjs created by 2022-01-05
 */
function wjs_isPort(port) {
  if (!port) return false
  var p = parseInt(port)
  return !isNaN(p) && p >= 1 && p <= 65535
}

/**
 * 验证是否为视频格式文件
 * @param {string} filename - 文件名
 * @returns {boolean} 是否为视频文件
 * wjs created by 2023-01-01
 */
function wjs_isVideoFile(filename) {
  if (!filename) return false
  var ext = filename.split('.').pop().toLowerCase()
  var videoExts = ['mp4', 'webm', 'ogg', 'avi', 'mov', 'wmv', 'flv', 'mkv']
  return videoExts.indexOf(ext) !== -1
}

/**
 * 验证是否为图片格式文件
 * @param {string} filename - 文件名
 * @returns {boolean} 是否为图片文件
 * wjs created by 2023-01-05
 */
function wjs_isImageFile(filename) {
  if (!filename) return false
  var ext = filename.split('.').pop().toLowerCase()
  var imageExts = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg', 'ico']
  return imageExts.indexOf(ext) !== -1
}

/**
 * 验证是否为音频格式文件
 * @param {string} filename - 文件名
 * @returns {boolean} 是否为音频文件
 * wjs created by 2023-01-10
 */
function wjs_isAudioFile(filename) {
  if (!filename) return false
  var ext = filename.split('.').pop().toLowerCase()
  var audioExts = ['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a']
  return audioExts.indexOf(ext) !== -1
}

/**
 * 验证是否为文档格式文件
 * @param {string} filename - 文件名
 * @returns {boolean} 是否为文档文件
 * wjs created by 2024-01-01
 */
function wjs_isDocumentFile(filename) {
  if (!filename) return false
  var ext = filename.split('.').pop().toLowerCase()
  var docExts = ['doc', 'docx', 'pdf', 'txt', 'xls', 'xlsx', 'ppt', 'pptx', 'md']
  return docExts.indexOf(ext) !== -1
}

/**
 * 验证是否为压缩格式文件
 * @param {string} filename - 文件名
 * @returns {boolean} 是否为压缩文件
 * wjs created by 2024-01-05
 */
function wjs_isArchiveFile(filename) {
  if (!filename) return false
  var ext = filename.split('.').pop().toLowerCase()
  var archiveExts = ['zip', 'rar', '7z', 'tar', 'gz', 'bz2']
  return archiveExts.indexOf(ext) !== -1
}

/**
 * 验证是否为二进制格式文件
 * @param {string} filename - 文件名
 * @returns {boolean} 是否为二进制文件
 * wjs created by 2025-01-01
 */
function wjs_isBinaryFile(filename) {
  if (!filename) return false
  var ext = filename.split('.').pop().toLowerCase()
  var binaryExts = ['exe', 'dll', 'so', 'dylib', 'apk', 'ipa']
  return binaryExts.indexOf(ext) !== -1
}

/**
 * 验证是否为合法的文件扩展名
 * @param {string} filename - 文件名
 * @param {Array} allowedExts - 允许的扩展名列表
 * @returns {boolean} 是否合法
 * wjs created by 2026-01-01
 */
function wjs_isAllowedFile(filename, allowedExts) {
  if (!filename || !allowedExts || !allowedExts.length) return false
  var ext = filename.split('.').pop().toLowerCase()
  return allowedExts.indexOf(ext) !== -1
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_isPhone,
    wjs_isEmail,
    wjs_isIdCard,
    wjs_isBankCard,
    wjs_isNumber,
    wjs_isInteger,
    wjs_isPositiveInteger,
    wjs_isMoney,
    wjs_isUrl,
    wjs_isIP,
    wjs_isZipCode,
    wjs_isChinese,
    wjs_hasChinese,
    wjs_passwordStrength,
    wjs_isRequired,
    wjs_lengthRange,
    wjs_numberRange,
    wjs_isSame,
    wjs_isUsername,
    wjs_isDate,
    wjs_isTime,
    wjs_isDateTime,
    wjs_isHexColor,
    wjs_isPlateNumber,
    wjs_isQQ,
    wjs_isWechat,
    wjs_isLandline,
    wjs_isFax,
    wjs_isPassport,
    wjs_isMilitaryId,
    wjs_isHKMacauPermit,
    wjs_isTaiwanPermit,
    wjs_isCreditCode,
    wjs_isOrgCode,
    wjs_isBusinessLicense,
    wjs_isTaxId,
    wjs_isWechatOrPhone,
    wjs_isEmailOrPhone,
    wjs_isChineseName,
    wjs_isEnglishName,
    wjs_isName,
    wjs_isMacAddress,
    wjs_isUUID,
    wjs_isVersion,
    wjs_isJsonString,
    wjs_isHtmlTag,
    wjs_isPlainText,
    wjs_isSecurePassword,
    wjs_isStrongPassword,
    wjs_isIPv6,
    wjs_isPort,
    wjs_isVideoFile,
    wjs_isImageFile,
    wjs_isAudioFile,
    wjs_isDocumentFile,
    wjs_isArchiveFile,
    wjs_isBinaryFile,
    wjs_isAllowedFile
  }
}
