/**
 * @file 日期时间工具函数 - 包含日期格式化、解析、计算等常用操作
 * @memberof wjs-js-toolkit
 */

/**
 * 格式化日期为指定格式
 * @param {Date|string|number} date - 日期
 * @param {string} format - 格式字符串
 * @returns {string} 格式化后的日期字符串
 * wjs created by 2015-07-10
 */
function wjs_formatDate(date, format) {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')
  const milliseconds = String(d.getMilliseconds()).padStart(3, '0')
  
  return format
    .replace(/yyyy/g, year)
    .replace(/MM/g, month)
    .replace(/dd/g, day)
    .replace(/HH/g, hours)
    .replace(/mm/g, minutes)
    .replace(/ss/g, seconds)
    .replace(/SSS/g, milliseconds)
}

/**
 * 解析日期字符串
 * @param {string} dateStr - 日期字符串
 * @returns {Date|null} 日期对象或null
 * wjs created by 2015-07-15
 */
function wjs_parseDate(dateStr) {
  const timestamp = Date.parse(dateStr)
  return isNaN(timestamp) ? null : new Date(timestamp)
}

/**
 * 获取当前日期时间戳（毫秒）
 * @returns {number} 时间戳
 * wjs created by 2015-07-20
 */
function wjs_now() {
  return Date.now()
}

/**
 * 获取当前日期时间戳（秒）
 * @returns {number} 时间戳（秒）
 * wjs created by 2015-08-01
 */
function wjs_nowSeconds() {
  return Math.floor(Date.now() / 1000)
}

/**
 * 计算两个日期之间的天数差
 * @param {Date} date1 - 第一个日期
 * @param {Date} date2 - 第二个日期
 * @returns {number} 天数差
 * wjs created by 2015-08-10
 */
function wjs_diffDays(date1, date2) {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diff = d2.getTime() - d1.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

/**
 * 计算两个日期之间的小时差
 * @param {Date} date1 - 第一个日期
 * @param {Date} date2 - 第二个日期
 * @returns {number} 小时差
 * wjs created by 2015-08-15
 */
function wjs_diffHours(date1, date2) {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diff = d2.getTime() - d1.getTime()
  return Math.floor(diff / (1000 * 60 * 60))
}

/**
 * 获取相对时间描述
 * @param {Date|number} date - 日期或时间戳
 * @returns {string} 相对时间描述
 * wjs created by 2015-09-01
 */
function wjs_getRelativeTime(date) {
  const now = Date.now()
  const target = typeof date === 'number' ? date : new Date(date).getTime()
  const diff = now - target
  const minute = 60 * 1000
  const hour = minute * 60
  const day = hour * 24
  const week = day * 7
  const month = day * 30
  const year = day * 365
  
  if (diff < minute) return '刚刚'
  if (diff < hour) return Math.floor(diff / minute) + '分钟前'
  if (diff < day) return Math.floor(diff / hour) + '小时前'
  if (diff < week) return Math.floor(diff / day) + '天前'
  if (diff < month) return Math.floor(diff / week) + '周前'
  if (diff < year) return Math.floor(diff / month) + '个月前'
  return Math.floor(diff / year) + '年前'
}

/**
 * 获取某月的天数
 * @param {number} year - 年份
 * @param {number} month - 月份（1-12）
 * @returns {number} 天数
 * wjs created by 2015-09-10
 */
function wjs_getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate()
}

/**
 * 判断是否为闰年
 * @param {number} year - 年份
 * @returns {boolean} 是否为闰年
 * wjs created by 2015-09-15
 */
function wjs_isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

/**
 * 获取当前周的第一天（周日）
 * @param {Date} date - 日期
 * @returns {Date} 周一日期
 * wjs created by 2015-10-01
 */
function wjs_getWeekStart(date) {
  const d = new Date(date)
  const day = d.getDay()
  d.setDate(d.getDate() - day)
  return d
}

/**
 * 获取当前周的最后一天（周六）
 * @param {Date} date - 日期
 * @returns {Date} 周日日期
 * wjs created by 2015-10-05
 */
function wjs_getWeekEnd(date) {
  const d = wjs_getWeekStart(date)
  d.setDate(d.getDate() + 6)
  return d
}

/**
 * 获取当月的第一天
 * @param {Date} date - 日期
 * @returns {Date} 当月第一天
 * wjs created by 2015-10-10
 */
function wjs_getMonthStart(date) {
  const d = new Date(date)
  d.setDate(1)
  return d
}

/**
 * 获取当月的最后一天
 * @param {Date} date - 日期
 * @returns {Date} 当月最后一天
 * wjs created by 2015-10-15
 */
function wjs_getMonthEnd(date) {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = d.getMonth()
  return new Date(year, month + 1, 0)
}

/**
 * 日期加上指定天数
 * @param {Date} date - 日期
 * @param {number} days - 天数
 * @returns {Date} 新日期
 * wjs created by 2016-01-15
 */
function wjs_addDays(date, days) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

/**
 * 日期加上指定小时数
 * @param {Date} date - 日期
 * @param {number} hours - 小时数
 * @returns {Date} 新日期
 * wjs created by 2016-02-20
 */
function wjs_addHours(date, hours) {
  const d = new Date(date)
  d.setHours(d.getHours() + hours)
  return d
}

/**
 * 获取指定日期是星期几
 * @param {Date} date - 日期
 * @returns {string} 星期几
 * wjs created by 2016-03-10
 */
function wjs_getWeekDay(date) {
  const weeks = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return weeks[new Date(date).getDay()]
}

/**
 * 获取指定日期是星期几（英文）
 * @param {Date} date - 日期
 * @returns {string} 星期几（英文）
 * wjs created by 2016-04-05
 */
function wjs_getWeekDayEn(date) {
  const weeks = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return weeks[new Date(date).getDay()]
}

/**
 * 获取一年中的第几天
 * @param {Date} date - 日期
 * @returns {number} 第几天
 * wjs created by 2016-05-15
 */
function wjs_getDayOfYear(date) {
  const d = new Date(date)
  const start = new Date(d.getFullYear(), 0, 0)
  const diff = d - start
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

/**
 * 获取指定周数的日期范围
 * @param {number} year - 年份
 * @param {number} weekNum - 周数
 * @returns {Object} {start, end} 日期范围
 * wjs created by 2016-06-20
 */
function wjs_getWeekRange(year, weekNum) {
  const start = new Date(year, 0, 1)
  const days = (weekNum - 1) * 7 - start.getDay() + 1
  const weekStart = wjs_addDays(start, days)
  return {
    start: weekStart,
    end: wjs_addDays(weekStart, 6)
  }
}

/**
 * 判断两个日期是否为同一天
 * @param {Date} date1 - 第一个日期
 * @param {Date} date2 - 第二个日期
 * @returns {boolean} 是否为同一天
 * wjs created by 2017-03-10
 */
function wjs_isSameDay(date1, date2) {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  )
}

/**
 * 判断日期是否在指定范围内
 * @param {Date} date - 待判断日期
 * @param {Date} startDate - 开始日期
 * @param {Date} endDate - 结束日期
 * @returns {boolean} 是否在范围内
 * wjs created by 2017-05-20
 */
function wjs_isDateInRange(date, startDate, endDate) {
  const d = new Date(date).getTime()
  const start = new Date(startDate).getTime()
  const end = new Date(endDate).getTime()
  return d >= start && d <= end
}

/**
 * 获取本周日期数组
 * @returns {Array<string>} 本周日期数组
 * wjs created by 2017-08-15
 */
function wjs_getWeekDays() {
  const result = []
  const start = wjs_getWeekStart(new Date())
  for (let i = 0; i < 7; i++) {
    result.push(wjs_formatDate(wjs_addDays(start, i), 'yyyy-MM-dd'))
  }
  return result
}

/**
 * 获取本月日期数组
 * @returns {Array<string>} 本月日期数组
 * wjs created by 2017-09-10
 */
function wjs_getMonthDays() {
  const result = []
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const days = wjs_getDaysInMonth(year, month)
  for (let i = 1; i <= days; i++) {
    result.push(`${year}-${String(month).padStart(2, '0')}-${String(i).padStart(2, '0')}`)
  }
  return result
}

/**
 * 获取两个日期之间的所有日期
 * @param {Date} startDate - 开始日期
 * @param {Date} endDate - 结束日期
 * @returns {Array<Date>} 日期数组
 * wjs created by 2018-01-20
 */
function wjs_getDatesBetween(startDate, endDate) {
  const result = []
  const start = new Date(startDate)
  const end = new Date(endDate)
  while (start <= end) {
    result.push(new Date(start))
    start.setDate(start.getDate() + 1)
  }
  return result
}

/**
 * 格式化时间戳为可读格式
 * @param {number} timestamp - 时间戳（毫秒）
 * @param {string} format - 格式
 * @returns {string} 格式化后的时间
 * wjs created by 2018-04-15
 */
function wjs_formatTimestamp(timestamp, format = 'yyyy-MM-dd HH:mm:ss') {
  return wjs_formatDate(new Date(timestamp), format)
}

/**
 * 获取时间戳对应的相对时间（未来）
 * @param {number} timestamp - 时间戳（毫秒）
 * @returns {string} 相对时间描述
 * wjs created by 2018-06-25
 */
function wjs_getRelativeTimeFuture(timestamp) {
  const now = Date.now()
  const diff = timestamp - now
  const minute = 60 * 1000
  const hour = minute * 60
  const day = hour * 24
  
  if (diff < minute) return '即将'
  if (diff < hour) return Math.floor(diff / minute) + '分钟后'
  if (diff < day) return Math.floor(diff / hour) + '小时后'
  return Math.floor(diff / day) + '天后'
}

/**
 * 判断日期是否为今天
 * @param {Date} date - 日期
 * @returns {boolean} 是否为今天
 * wjs created by 2019-03-10
 */
function wjs_isToday(date) {
  return wjs_isSameDay(date, new Date())
}

/**
 * 判断日期是否为昨天
 * @param {Date} date - 日期
 * @returns {boolean} 是否为昨天
 * wjs created by 2019-04-15
 */
function wjs_isYesterday(date) {
  const yesterday = wjs_addDays(new Date(), -1)
  return wjs_isSameDay(date, yesterday)
}

/**
 * 判断日期是否为明天
 * @param {Date} date - 日期
 * @returns {boolean} 是否为明天
 * wjs created by 2019-05-20
 */
function wjs_isTomorrow(date) {
  const tomorrow = wjs_addDays(new Date(), 1)
  return wjs_isSameDay(date, tomorrow)
}

/**
 * 获取指定日期的时间部分（HH:mm:ss）
 * @param {Date} date - 日期
 * @returns {string} 时间部分
 * wjs created by 2020-01-15
 */
function wjs_getTimePart(date) {
  return wjs_formatDate(date, 'HH:mm:ss')
}

/**
 * 获取指定日期的日期部分（yyyy-MM-dd）
 * @param {Date} date - 日期
 * @returns {string} 日期部分
 * wjs created by 2020-02-20
 */
function wjs_getDatePart(date) {
  return wjs_formatDate(date, 'yyyy-MM-dd')
}

/**
 * 获取指定日期的月份部分（yyyy-MM）
 * @param {Date} date - 日期
 * @returns {string} 月份部分
 * wjs created by 2021-03-10
 */
function wjs_getMonthPart(date) {
  return wjs_formatDate(date, 'yyyy-MM')
}

/**
 * 获取指定日期的季度
 * @param {Date} date - 日期
 * @returns {number} 季度（1-4）
 * wjs created by 2021-06-15
 */
function wjs_getQuarter(date) {
  const month = new Date(date).getMonth() + 1
  return Math.ceil(month / 3)
}

/**
 * 获取指定日期所在季度的开始日期
 * @param {Date} date - 日期
 * @returns {Date} 季度开始日期
 * wjs created by 2022-01-25
 */
function wjs_getQuarterStart(date) {
  const d = new Date(date)
  const quarter = wjs_getQuarter(d)
  const month = (quarter - 1) * 3
  return new Date(d.getFullYear(), month, 1)
}

/**
 * 获取指定日期所在季度的结束日期
 * @param {Date} date - 日期
 * @returns {Date} 季度结束日期
 * wjs created by 2022-02-10
 */
function wjs_getQuarterEnd(date) {
  const d = new Date(date)
  const quarter = wjs_getQuarter(d)
  const month = quarter * 3 - 1
  return new Date(d.getFullYear(), month + 1, 0)
}

/**
 * 获取指定日期所在年份的开始日期
 * @param {Date} date - 日期
 * @returns {Date} 年份开始日期
 * wjs created by 2023-05-15
 */
function wjs_getYearStart(date) {
  const d = new Date(date)
  return new Date(d.getFullYear(), 0, 1)
}

/**
 * 获取指定日期所在年份的结束日期
 * @param {Date} date - 日期
 * @returns {Date} 年份结束日期
 * wjs created by 2023-06-20
 */
function wjs_getYearEnd(date) {
  const d = new Date(date)
  return new Date(d.getFullYear(), 11, 31)
}

/**
 * 判断日期是否为工作日
 * @param {Date} date - 日期
 * @returns {boolean} 是否为工作日
 * wjs created by 2024-01-10
 */
function wjs_isWorkday(date) {
  const day = new Date(date).getDay()
  return day !== 0 && day !== 6
}

/**
 * 计算两个日期之间的工作日天数
 * @param {Date} startDate - 开始日期
 * @param {Date} endDate - 结束日期
 * @returns {number} 工作日天数
 * wjs created by 2025-03-20
 */
function wjs_countWorkdays(startDate, endDate) {
  let count = 0
  const dates = wjs_getDatesBetween(startDate, endDate)
  dates.forEach(date => {
    if (wjs_isWorkday(date)) count++
  })
  return count
}

/**
 * 获取下一个工作日
 * @param {Date} date - 日期
 * @returns {Date} 下一个工作日
 * wjs created by 2026-01-15
 */
function wjs_getNextWorkday(date) {
  let d = wjs_addDays(date, 1)
  while (!wjs_isWorkday(d)) {
    d = wjs_addDays(d, 1)
  }
  return d
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_formatDate,
    wjs_parseDate,
    wjs_now,
    wjs_nowSeconds,
    wjs_diffDays,
    wjs_diffHours,
    wjs_getRelativeTime,
    wjs_getDaysInMonth,
    wjs_isLeapYear,
    wjs_getWeekStart,
    wjs_getWeekEnd,
    wjs_getMonthStart,
    wjs_getMonthEnd,
    wjs_addDays,
    wjs_addHours,
    wjs_getWeekDay,
    wjs_getWeekDayEn,
    wjs_getDayOfYear,
    wjs_getWeekRange,
    wjs_isSameDay,
    wjs_isDateInRange,
    wjs_getWeekDays,
    wjs_getMonthDays,
    wjs_getDatesBetween,
    wjs_formatTimestamp,
    wjs_getRelativeTimeFuture,
    wjs_isToday,
    wjs_isYesterday,
    wjs_isTomorrow,
    wjs_getTimePart,
    wjs_getDatePart,
    wjs_getMonthPart,
    wjs_getQuarter,
    wjs_getQuarterStart,
    wjs_getQuarterEnd,
    wjs_getYearStart,
    wjs_getYearEnd,
    wjs_isWorkday,
    wjs_countWorkdays,
    wjs_getNextWorkday
  }
}
