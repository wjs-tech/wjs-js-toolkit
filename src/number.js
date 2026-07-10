/**
 * @file 数字金额工具函数 - 包含金额格式化、数字运算、转换等常用操作
 * @memberof wjs-js-toolkit
 */

/**
 * 金额格式化（千分位）
 * @param {number|string} value - 金额值
 * @param {number} decimals - 小数位数
 * @returns {string} 格式化后的金额字符串
 * wjs created by 2015-08-15
 */
function wjs_formatMoney(value, decimals = 2) {
  const num = parseFloat(value)
  if (isNaN(num)) return '0.00'
  return num.toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })
}

/**
 * 数字转中文大写
 * @param {number|string} num - 数字
 * @returns {string} 中文大写
 * wjs created by 2015-08-20
 */
function wjs_numberToChinese(num) {
  const digits = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖']
  const units = ['', '拾', '佰', '仟', '万', '亿']
  const decimalUnits = ['角', '分']
  
  let value = parseFloat(num)
  if (isNaN(value)) return '零元'
  
  const isNegative = value < 0
  if (isNegative) value = Math.abs(value)
  
  const integerPart = Math.floor(value)
  const decimalPart = Math.round((value - integerPart) * 100)
  
  let result = ''
  
  if (integerPart === 0) {
    result = '零'
  } else {
    const integerStr = String(integerPart)
    const len = integerStr.length
    
    for (let i = 0; i < len; i++) {
      const digit = parseInt(integerStr[i])
      const position = len - i - 1
      const unitIndex = Math.floor(position / 4)
      const innerIndex = position % 4
      
      if (digit === 0) {
        if (i < len - 1 && parseInt(integerStr[i + 1]) !== 0) {
          result += digits[digit]
        }
      } else {
        result += digits[digit] + units[innerIndex]
      }
      
      if (innerIndex === 0 && i < len - 1) {
        result += units[unitIndex + 3]
      }
    }
  }
  
  result += '元'
  
  if (decimalPart > 0) {
    const jiao = Math.floor(decimalPart / 10)
    const fen = decimalPart % 10
    
    if (jiao > 0) result += digits[jiao] + '角'
    else if (integerPart > 0 && fen > 0) result += '零'
    
    if (fen > 0) result += digits[fen] + '分'
  } else {
    result += '整'
  }
  
  if (isNegative) result = '负' + result
  
  return result
}

/**
 * 高精度加法
 * @param {number|string} num1 - 第一个数
 * @param {number|string} num2 - 第二个数
 * @returns {string} 和
 * wjs created by 2015-09-01
 */
function wjs_add(num1, num2) {
  const n1 = parseFloat(num1) || 0
  const n2 = parseFloat(num2) || 0
  const maxDecimals = Math.max(
    (String(n1).split('.')[1] || '').length,
    (String(n2).split('.')[1] || '').length
  )
  const multiplier = Math.pow(10, maxDecimals)
  return ((n1 * multiplier + n2 * multiplier) / multiplier).toString()
}

/**
 * 高精度减法
 * @param {number|string} num1 - 被减数
 * @param {number|string} num2 - 减数
 * @returns {string} 差
 * wjs created by 2015-09-05
 */
function wjs_subtract(num1, num2) {
  const n1 = parseFloat(num1) || 0
  const n2 = parseFloat(num2) || 0
  const maxDecimals = Math.max(
    (String(n1).split('.')[1] || '').length,
    (String(n2).split('.')[1] || '').length
  )
  const multiplier = Math.pow(10, maxDecimals)
  return ((n1 * multiplier - n2 * multiplier) / multiplier).toString()
}

/**
 * 高精度乘法
 * @param {number|string} num1 - 第一个数
 * @param {number|string} num2 - 第二个数
 * @returns {string} 积
 * wjs created by 2015-09-10
 */
function wjs_multiply(num1, num2) {
  const n1 = parseFloat(num1) || 0
  const n2 = parseFloat(num2) || 0
  const decimals = (String(n1).split('.')[1] || '').length + 
                   (String(n2).split('.')[1] || '').length
  return (n1 * n2).toFixed(decimals)
}

/**
 * 高精度除法
 * @param {number|string} num1 - 被除数
 * @param {number|string} num2 - 除数
 * @param {number} decimals - 小数位数
 * @returns {string} 商
 * wjs created by 2015-09-15
 */
function wjs_divide(num1, num2, decimals = 10) {
  const n1 = parseFloat(num1) || 0
  const n2 = parseFloat(num2) || 1
  if (n2 === 0) return '0'
  return (n1 / n2).toFixed(decimals)
}

/**
 * 四舍五入
 * @param {number|string} num - 数字
 * @param {number} decimals - 小数位数
 * @returns {number} 四舍五入后的值
 * wjs created by 2015-10-01
 */
function wjs_round(num, decimals = 0) {
  const n = parseFloat(num) || 0
  const multiplier = Math.pow(10, decimals)
  return Math.round(n * multiplier) / multiplier
}

/**
 * 向上取整
 * @param {number|string} num - 数字
 * @returns {number} 向上取整后的值
 * wjs created by 2015-10-05
 */
function wjs_ceil(num) {
  const n = parseFloat(num) || 0
  return Math.ceil(n)
}

/**
 * 向下取整
 * @param {number|string} num - 数字
 * @returns {number} 向下取整后的值
 * wjs created by 2015-10-10
 */
function wjs_floor(num) {
  const n = parseFloat(num) || 0
  return Math.floor(n)
}

/**
 * 获取绝对值
 * @param {number|string} num - 数字
 * @returns {number} 绝对值
 * wjs created by 2015-11-01
 */
function wjs_abs(num) {
  const n = parseFloat(num) || 0
  return Math.abs(n)
}

/**
 * 获取最大值
 * @param {Array} arr - 数字数组
 * @returns {number} 最大值
 * wjs created by 2015-11-10
 */
function wjs_max(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return NaN
  return Math.max(...arr.map(n => parseFloat(n) || -Infinity))
}

/**
 * 获取最小值
 * @param {Array} arr - 数字数组
 * @returns {number} 最小值
 * wjs created by 2015-11-15
 */
function wjs_min(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return NaN
  return Math.min(...arr.map(n => parseFloat(n) || Infinity))
}

/**
 * 获取平均值
 * @param {Array} arr - 数字数组
 * @returns {number} 平均值
 * wjs created by 2015-12-01
 */
function wjs_average(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return 0
  const sum = arr.reduce((acc, n) => acc + (parseFloat(n) || 0), 0)
  return sum / arr.length
}

/**
 * 获取总和
 * @param {Array} arr - 数字数组
 * @returns {number} 总和
 * wjs created by 2015-12-10
 */
function wjs_sum(arr) {
  if (!Array.isArray(arr)) return 0
  return arr.reduce((acc, n) => acc + (parseFloat(n) || 0), 0)
}

/**
 * 生成随机整数
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 随机整数
 * wjs created by 2016-01-15
 */
function wjs_randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * 生成随机小数
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @param {number} decimals - 小数位数
 * @returns {number} 随机小数
 * wjs created by 2016-02-01
 */
function wjs_randomFloat(min, max, decimals = 2) {
  const num = Math.random() * (max - min) + min
  return parseFloat(num.toFixed(decimals))
}

/**
 * 判断是否为偶数
 * @param {number} num - 数字
 * @returns {boolean} 是否为偶数
 * wjs created by 2016-03-10
 */
function wjs_isEven(num) {
  return parseInt(num) % 2 === 0
}

/**
 * 判断是否为奇数
 * @param {number} num - 数字
 * @returns {boolean} 是否为奇数
 * wjs created by 2016-03-15
 */
function wjs_isOdd(num) {
  return parseInt(num) % 2 !== 0
}

/**
 * 判断是否为质数
 * @param {number} num - 数字
 * @returns {boolean} 是否为质数
 * wjs created by 2016-04-20
 */
function wjs_isPrime(num) {
  const n = parseInt(num)
  if (n <= 1) return false
  if (n <= 3) return true
  if (n % 2 === 0 || n % 3 === 0) return false
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false
  }
  return true
}

/**
 * 数字补零
 * @param {number|string} num - 数字
 * @param {number} length - 目标长度
 * @returns {string} 补零后的字符串
 * wjs created by 2016-05-10
 */
function wjs_padZero(num, length = 2) {
  return String(num).padStart(length, '0')
}

/**
 * 数字格式化（科学计数法转普通格式）
 * @param {number} num - 数字
 * @returns {string} 格式化后的字符串
 * wjs created by 2016-06-15
 */
function wjs_formatNumber(num) {
  const n = parseFloat(num)
  if (isNaN(n)) return '0'
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * 百分比格式化
 * @param {number|string} num - 数字
 * @param {number} decimals - 小数位数
 * @returns {string} 百分比字符串
 * wjs created by 2016-07-20
 */
function wjs_formatPercent(num, decimals = 2) {
  const n = parseFloat(num) || 0
  return (n * 100).toFixed(decimals) + '%'
}

/**
 * 保留指定小数位数（不四舍五入）
 * @param {number|string} num - 数字
 * @param {number} decimals - 小数位数
 * @returns {string} 结果
 * wjs created by 2016-08-10
 */
function wjs_truncateDecimals(num, decimals = 2) {
  const n = parseFloat(num) || 0
  const multiplier = Math.pow(10, decimals)
  return (Math.floor(n * multiplier) / multiplier).toFixed(decimals)
}

/**
 * 数字转换为指定单位的字符串
 * @param {number} num - 数字
 * @param {string} unit - 单位
 * @returns {string} 带单位的字符串
 * wjs created by 2017-03-01
 */
function wjs_numberWithUnit(num, unit = '') {
  return wjs_formatNumber(num) + unit
}

/**
 * 金额转换为万元
 * @param {number|string} amount - 金额
 * @param {number} decimals - 小数位数
 * @returns {string} 万元字符串
 * wjs created by 2017-05-15
 */
function wjs_formatWanYuan(amount, decimals = 2) {
  const num = parseFloat(amount) || 0
  return (num / 10000).toFixed(decimals) + '万'
}

/**
 * 金额转换为亿元
 * @param {number|string} amount - 金额
 * @param {number} decimals - 小数位数
 * @returns {string} 亿元字符串
 * wjs created by 2017-06-20
 */
function wjs_formatYiYuan(amount, decimals = 2) {
  const num = parseFloat(amount) || 0
  return (num / 100000000).toFixed(decimals) + '亿'
}

/**
 * 数字转换为简化格式（如 1.2k, 1.5M）
 * @param {number} num - 数字
 * @returns {string} 简化后的字符串
 * wjs created by 2017-08-10
 */
function wjs_formatCompact(num) {
  const n = parseFloat(num) || 0
  if (n >= 100000000) return (n / 100000000).toFixed(1) + '亿'
  if (n >= 10000) return (n / 10000).toFixed(1) + '万'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
  return String(n)
}

/**
 * 计算两数之差的百分比
 * @param {number} current - 当前值
 * @param {number} previous - 之前值
 * @returns {number} 变化百分比
 * wjs created by 2018-02-15
 */
function wjs_calculatePercentChange(current, previous) {
  if (previous === 0) return 0
  return ((current - previous) / previous) * 100
}

/**
 * 生成指定范围内的等差数列
 * @param {number} start - 起始值
 * @param {number} end - 结束值
 * @param {number} count - 个数
 * @returns {Array} 等差数列
 * wjs created by 2018-04-20
 */
function wjs_generateArithmeticSequence(start, end, count) {
  const result = []
  const step = (end - start) / (count - 1)
  for (let i = 0; i < count; i++) {
    result.push(start + step * i)
  }
  return result
}

/**
 * 生成指定范围内的等比数列
 * @param {number} start - 起始值
 * @param {number} end - 结束值
 * @param {number} count - 个数
 * @returns {Array} 等比数列
 * wjs created by 2018-06-10
 */
function wjs_generateGeometricSequence(start, end, count) {
  const result = []
  const ratio = Math.pow(end / start, 1 / (count - 1))
  for (let i = 0; i < count; i++) {
    result.push(start * Math.pow(ratio, i))
  }
  return result
}

/**
 * 判断数字是否在指定范围内
 * @param {number} num - 数字
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @param {boolean} includeBoundary - 是否包含边界
 * @returns {boolean} 是否在范围内
 * wjs created by 2019-01-20
 */
function wjs_isInRange(num, min, max, includeBoundary = true) {
  const n = parseFloat(num)
  if (includeBoundary) {
    return n >= min && n <= max
  }
  return n > min && n < max
}

/**
 * 将数字限制在指定范围内
 * @param {number} num - 数字
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 限制后的数字
 * wjs created by 2019-03-10
 */
function wjs_clamp(num, min, max) {
  const n = parseFloat(num)
  return Math.max(min, Math.min(max, n))
}

/**
 * 获取数字的小数位数
 * @param {number|string} num - 数字
 * @returns {number} 小数位数
 * wjs created by 2020-01-15
 */
function wjs_getDecimalPlaces(num) {
  const str = String(num)
  const decimalPart = str.split('.')[1]
  return decimalPart ? decimalPart.length : 0
}

/**
 * 数字转罗马数字
 * @param {number} num - 数字（1-3999）
 * @returns {string} 罗马数字
 * wjs created by 2020-05-20
 */
function wjs_numberToRoman(num) {
  const n = parseInt(num)
  if (n < 1 || n > 3999) return ''
  
  const romanNumerals = [
    { value: 1000, symbol: 'M' },
    { value: 900, symbol: 'CM' },
    { value: 500, symbol: 'D' },
    { value: 400, symbol: 'CD' },
    { value: 100, symbol: 'C' },
    { value: 90, symbol: 'XC' },
    { value: 50, symbol: 'L' },
    { value: 40, symbol: 'XL' },
    { value: 10, symbol: 'X' },
    { value: 9, symbol: 'IX' },
    { value: 5, symbol: 'V' },
    { value: 4, symbol: 'IV' },
    { value: 1, symbol: 'I' }
  ]
  
  let result = ''
  let remaining = n
  
  for (const { value, symbol } of romanNumerals) {
    while (remaining >= value) {
      result += symbol
      remaining -= value
    }
  }
  
  return result
}

/**
 * 计算数字的阶乘
 * @param {number} num - 数字
 * @returns {number} 阶乘
 * wjs created by 2021-03-10
 */
function wjs_factorial(num) {
  const n = parseInt(num)
  if (n < 0) return NaN
  if (n === 0 || n === 1) return 1
  let result = 1
  for (let i = 2; i <= n; i++) {
    result *= i
  }
  return result
}

/**
 * 判断数字是否为NaN
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为NaN
 * wjs created by 2022-01-15
 */
function wjs_isNaN(value) {
  return typeof value === 'number' && isNaN(value)
}

/**
 * 判断数字是否为有限值
 * @param {*} value - 待检测值
 * @returns {boolean} 是否为有限值
 * wjs created by 2022-02-20
 */
function wjs_isFinite(value) {
  return typeof value === 'number' && isFinite(value)
}

/**
 * 金额格式化（带符号）
 * @param {number|string} amount - 金额
 * @param {number} decimals - 小数位数
 * @returns {string} 格式化后的金额
 * wjs created by 2023-05-10
 */
function wjs_formatMoneyWithSign(amount, decimals = 2) {
  const num = parseFloat(amount)
  const prefix = num > 0 ? '+' : ''
  return prefix + wjs_formatMoney(num, decimals)
}

/**
 * 生成指定数量的随机数数组
 * @param {number} count - 数量
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {Array} 随机数数组
 * wjs created by 2024-01-25
 */
function wjs_generateRandomArray(count, min, max) {
  const result = []
  for (let i = 0; i < count; i++) {
    result.push(wjs_randomInt(min, max))
  }
  return result
}

/**
 * 计算数组的标准差
 * @param {Array} arr - 数字数组
 * @returns {number} 标准差
 * wjs created by 2025-03-15
 */
function wjs_standardDeviation(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return 0
  const avg = wjs_average(arr)
  const variance = arr.reduce((sum, n) => sum + Math.pow(n - avg, 2), 0) / arr.length
  return Math.sqrt(variance)
}

/**
 * 计算数组的中位数
 * @param {Array} arr - 数字数组
 * @returns {number} 中位数
 * wjs created by 2026-01-10
 */
function wjs_median(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return 0
  const sorted = [...arr].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_formatMoney,
    wjs_numberToChinese,
    wjs_add,
    wjs_subtract,
    wjs_multiply,
    wjs_divide,
    wjs_round,
    wjs_ceil,
    wjs_floor,
    wjs_abs,
    wjs_max,
    wjs_min,
    wjs_average,
    wjs_sum,
    wjs_randomInt,
    wjs_randomFloat,
    wjs_isEven,
    wjs_isOdd,
    wjs_isPrime,
    wjs_padZero,
    wjs_formatNumber,
    wjs_formatPercent,
    wjs_truncateDecimals,
    wjs_numberWithUnit,
    wjs_formatWanYuan,
    wjs_formatYiYuan,
    wjs_formatCompact,
    wjs_calculatePercentChange,
    wjs_generateArithmeticSequence,
    wjs_generateGeometricSequence,
    wjs_isInRange,
    wjs_clamp,
    wjs_getDecimalPlaces,
    wjs_numberToRoman,
    wjs_factorial,
    wjs_isNaN,
    wjs_isFinite,
    wjs_formatMoneyWithSign,
    wjs_generateRandomArray,
    wjs_standardDeviation,
    wjs_median
  }
}
