/**
 * 随机数生成工具函数 - 提供各种随机数据生成方法
 * @module random
 * @description wjs-js-toolkit 工具库 - 随机数生成工具函数 - 提供各种随机数据生成方法
 */

/**
 * 生成指定范围内的随机整数
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {*} 返回值
 * wjs created by 2015-01-15
 */
function wjs_random_int(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * 生成指定范围内的随机浮点数
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {*} 返回值
 * wjs created by 2015-02-10
 */
function wjs_random_float(min, max) {
  return Math.random() * (max - min) + min
}

/**
 * 生成随机布尔值
 * @returns {boolean} 返回值
 * wjs created by 2015-03-05
 */
function wjs_random_bool() {
  return Math.random() > 0.5
}

/**
 * 从数组中随机选取一个元素
 * @param {Array} arr - 数组
 * @returns {*} 返回值
 * wjs created by 2015-04-20
 */
function wjs_random_item(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

/**
 * 生成随机字符
 * @returns {*} 返回值
 * wjs created by 2015-05-15
 */
function wjs_random_char() {
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  return chars.charAt(Math.floor(Math.random() * chars.length))
}

/**
 * 生成指定长度的随机字符串
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2015-06-20
 */
function wjs_random_string(length) {
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * 生成指定长度的随机字母字符串
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2015-07-10
 */
function wjs_random_alpha(length) {
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * 生成指定长度的随机大写字母字符串
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2015-08-05
 */
function wjs_random_upper(length) {
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * 生成指定长度的随机小写字母字符串
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2015-09-15
 */
function wjs_random_lower(length) {
  var chars = 'abcdefghijklmnopqrstuvwxyz'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * 生成指定长度的随机数字字符串
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2015-10-20
 */
function wjs_random_number(length) {
  var chars = '0123456789'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * 生成指定长度的随机十六进制字符串
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2015-11-10
 */
function wjs_random_hex(length) {
  var chars = '0123456789ABCDEF'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * 生成随机RGB颜色值
 * @returns {*} 返回值
 * wjs created by 2015-12-05
 */
function wjs_random_rgb() {
  return 'rgb(' + wjs_random_int(0, 255) + ',' + wjs_random_int(0, 255) + ',' + wjs_random_int(0, 255) + ')'
}

/**
 * 生成随机RGBA颜色值
 * @returns {*} 返回值
 * wjs created by 2016-01-20
 */
function wjs_random_rgba() {
  return 'rgba(' + wjs_random_int(0, 255) + ',' + wjs_random_int(0, 255) + ',' + wjs_random_int(0, 255) + ',' + wjs_random_float(0, 1).toFixed(2) + ')'
}

/**
 * wjs_random_hex_color
 * @returns {*} 返回值
 * wjs created by 2016-02-10
 */
function wjs_random_hex_color() {
  return '#' + wjs_random_hex(6)
}

/**
 * 生成随机HSL颜色
 * @returns {*} 返回值
 * wjs created by 2016-03-15
 */
function wjs_random_hsl() {
  return 'hsl(' + wjs_random_int(0, 360) + ',' + wjs_random_int(0, 100) + '%,' + wjs_random_int(0, 100) + '%)'
}

/**
 * 生成指定范围内的随机日期
 * @param {number} start - 起始位置
 * @param {number} end - 结束位置
 * @returns {*} 返回值
 * wjs created by 2016-04-20
 */
function wjs_random_date(start, end) {
  return new Date(wjs_random_int(start.getTime(), end.getTime()))
}

/**
 * 生成随机手机号码
 * @returns {*} 返回值
 * wjs created by 2016-05-10
 */
function wjs_random_phone() {
  var prefixes = ['130', '131', '132', '133', '134', '135', '136', '137', '138', '139', '150', '151', '152', '153', '155', '156', '157', '158', '159', '180', '181', '182', '183', '184', '185', '186', '187', '188', '189', '170', '171', '173', '175', '176', '177', '178']
  return wjs_random_item(prefixes) + wjs_random_number(8)
}

/**
 * 生成随机邮箱地址
 * @returns {*} 返回值
 * wjs created by 2016-06-15
 */
function wjs_random_email() {
  var domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'qq.com', '163.com', '126.com', 'sina.com', 'sohu.com', 'aliyun.com']
  return wjs_random_string(8) + '@' + wjs_random_item(domains)
}

/**
 * wjs_random_id_card
 * @returns {*} 返回值
 * wjs created by 2016-07-20
 */
function wjs_random_id_card() {
  var provinces = ['11', '12', '13', '14', '15', '21', '22', '23', '31', '32', '33', '34', '35', '36', '37', '41', '42', '43', '44', '45', '46', '50', '51', '52', '53', '54', '61', '62', '63', '64', '65']
  var year = wjs_random_int(1950, 2005)
  var month = wjs_random_int(1, 12).toString().padStart(2, '0')
  var day = wjs_random_int(1, 28).toString().padStart(2, '0')
  return wjs_random_item(provinces) + wjs_random_number(4) + year + month + day + wjs_random_number(3) + wjs_random_char()
}

/**
 * wjs_random_ipv4
 * @returns {*} 返回值
 * wjs created by 2016-08-10
 */
function wjs_random_ipv4() {
  return wjs_random_int(0, 255) + '.' + wjs_random_int(0, 255) + '.' + wjs_random_int(0, 255) + '.' + wjs_random_int(0, 255)
}

/**
 * 生成随机IPv6地址
 * @returns {*} 返回值
 * wjs created by 2016-09-15
 */
function wjs_random_ipv6() {
  var parts = []
  for (var i = 0; i < 8; i++) {
    parts.push(wjs_random_hex(4))
  }
  return parts.join(':')
}

/**
 * 生成UUID字符串
 * @returns {*} 返回值
 * wjs created by 2016-10-20
 */
function wjs_random_uuid() {
  var hex = '0123456789abcdef'
  var result = ''
  for (var i = 0; i < 36; i++) {
    if (i === 8 || i === 13 || i === 18 || i === 23) {
      result += '-'
    } else if (i === 14) {
      result += '4'
    } else if (i === 19) {
      result += hex.charAt(Math.floor(Math.random() * 4) + 8)
    } else {
      result += hex.charAt(Math.floor(Math.random() * 16))
    }
  }
  return result
}

/**
 * 生成随机MAC地址
 * @returns {*} 返回值
 * wjs created by 2016-11-10
 */
function wjs_random_mac() {
  var hex = '0123456789ABCDEF'
  var result = ''
  for (var i = 0; i < 6; i++) {
    for (var j = 0; j < 2; j++) {
      result += hex.charAt(Math.floor(Math.random() * 16))
    }
    if (i < 5) result += ':'
  }
  return result
}

/**
 * 生成随机URL
 * @returns {*} 返回值
 * wjs created by 2016-12-05
 */
function wjs_random_url() {
  var protocols = ['http://', 'https://']
  var domains = ['example.com', 'test.com', 'demo.com', 'sample.com', 'app.com']
  var paths = ['/', '/api', '/users', '/products', '/about', '/contact']
  return wjs_random_item(protocols) + wjs_random_item(domains) + wjs_random_item(paths)
}

/**
 * 生成随机颜色
 * @returns {*} 返回值
 * wjs created by 2017-01-15
 */
function wjs_random_color() {
  var types = ['hex', 'rgb', 'rgba', 'hsl']
  switch (wjs_random_item(types)) {
    case 'hex': return wjs_random_hex_color()
    case 'rgb': return wjs_random_rgb()
    case 'rgba': return wjs_random_rgba()
    case 'hsl': return wjs_random_hsl()
    default: return wjs_random_hex_color()
  }
}

/**
 * 生成随机单词
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2017-02-10
 */
function wjs_random_word(length) {
  var vowels = 'aeiou'
  var consonants = 'bcdfghjklmnpqrstvwxyz'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += i % 2 === 0 ? wjs_random_item(consonants.split('')) : wjs_random_item(vowels.split(''))
  }
  return result.charAt(0).toUpperCase() + result.slice(1)
}

/**
 * 生成随机句子
 * @param {number} wordCount - 数量
 * @returns {*} 返回值
 * wjs created by 2017-03-20
 */
function wjs_random_sentence(wordCount) {
  var words = []
  for (var i = 0; i < wordCount; i++) {
    words.push(wjs_random_word(wjs_random_int(3, 10)))
  }
  return words.join(' ') + '.'
}

/**
 * 生成随机段落
 * @param {number} sentenceCount - 数量
 * @returns {*} 返回值
 * wjs created by 2017-04-15
 */
function wjs_random_paragraph(sentenceCount) {
  var sentences = []
  for (var i = 0; i < sentenceCount; i++) {
    sentences.push(wjs_random_sentence(wjs_random_int(5, 15)))
  }
  return sentences.join(' ')
}

/**
 * 生成随机姓名
 * @returns {*} 返回值
 * wjs created by 2017-05-10
 */
function wjs_random_name() {
  var firstNames = ['Zhang', 'Li', 'Wang', 'Liu', 'Chen', 'Yang', 'Huang', 'Zhao', 'Zhou', 'Wu', 'Xu', 'Sun', 'Ma', 'Zhu', 'Hu', 'Guo', 'He', 'Lin', 'Luo', 'Gao']
  var lastNames = ['Wei', 'Ping', 'Fang', 'Jie', 'Hong', 'Min', 'Qiang', 'Ling', 'Ying', 'Nan', 'Lei', 'Tao', 'Jian', 'Xiong', 'Hui', 'Zhong', 'Yuan', 'Chang', 'Kai', 'Xi']
  return wjs_random_item(firstNames) + ' ' + wjs_random_item(lastNames)
}

/**
 * wjs_random_address
 * @returns {*} 返回值
 * wjs created by 2017-06-20
 */
function wjs_random_address() {
  var provinces = ['Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen', 'Chengdu', 'Hangzhou', 'Wuhan', 'Xi\'an', 'Nanjing', 'Tianjin']
  var districts = ['Chaoyang', 'Pudong', 'Tianhe', 'Nanshan', 'Jinjiang', 'Xihu', 'Jiang\'an', 'Yanta', 'Xuanwu', 'Hexi']
  var streets = ['Main Street', 'Central Road', 'West Avenue', 'North Lane', 'South Road']
  return wjs_random_item(provinces) + ' ' + wjs_random_item(districts) + ' ' + wjs_random_item(streets) + ' ' + wjs_random_int(1, 999)
}

/**
 * wjs_random_price
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {*} 返回值
 * wjs created by 2017-07-15
 */
function wjs_random_price(min, max) {
  return wjs_random_float(min, max).toFixed(2)
}

/**
 * 生成随机百分比
 * @returns {*} 返回值
 * wjs created by 2017-08-10
 */
function wjs_random_percent() {
  return (wjs_random_float(0, 100)).toFixed(2) + '%'
}

/**
 * 生成随机数组
 * @param {number} length - 长度
 * @param {Function} generator - 生成器函数
 * @returns {Array} 返回值
 * wjs created by 2017-09-20
 */
function wjs_random_array(length, generator) {
  var arr = []
  for (var i = 0; i < length; i++) {
    arr.push(generator ? generator() : wjs_random_int(0, 100))
  }
  return arr
}

/**
 * 生成随机对象
 * @param {Array} keys - 键数组
 * @param {Function} valueGenerator - 生成器函数
 * @returns {Object} 返回值
 * wjs created by 2017-10-15
 */
function wjs_random_object(keys, valueGenerator) {
  var obj = {}
  for (var i = 0; i < keys.length; i++) {
    obj[keys[i]] = valueGenerator ? valueGenerator(keys[i]) : wjs_random_string(8)
  }
  return obj
}

/**
 * 随机打乱数组元素的顺序
 * @param {Array} arr - 数组
 * @returns {Array} 返回值
 * wjs created by 2017-11-10
 */
function wjs_random_shuffle(arr) {
  var result = arr.slice()
  for (var i = result.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/**
 * 从数组中随机抽取指定数量的元素
 * @param {Array} arr - 数组
 * @param {number} count - 数量
 * @returns {Array} 返回值
 * wjs created by 2017-12-05
 */
function wjs_random_sample(arr, count) {
  var shuffled = wjs_random_shuffle(arr)
  return shuffled.slice(0, count)
}

/**
 * 生成指定范围内不重复的随机整数数组
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @param {number} count - 数量
 * @returns {Array} 返回值
 * wjs created by 2018-01-20
 */
function wjs_random_unique_int(min, max, count) {
  var result = []
  var used = {}
  while (result.length < count) {
    var num = wjs_random_int(min, max)
    if (!used[num]) {
      used[num] = true
      result.push(num)
    }
  }
  return result
}

/**
 * 生成指定范围内不重复的随机浮点数数组
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @param {number} count - 数量
 * @returns {Array} 返回值
 * wjs created by 2018-02-10
 */
function wjs_random_unique_float(min, max, count) {
  var result = []
  var used = {}
  while (result.length < count) {
    var num = wjs_random_float(min, max).toFixed(4)
    if (!used[num]) {
      used[num] = true
      result.push(parseFloat(num))
    }
  }
  return result
}

/**
 * 生成正态分布随机数
 * @param {number} mean - 均值
 * @param {number} stdDev - 标准差
 * @returns {*} 返回值
 * wjs created by 2018-03-15
 */
function wjs_random_normal(mean, stdDev) {
  var u1 = Math.random()
  var u2 = Math.random()
  var z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2)
  return z0 * stdDev + mean
}

/**
 * 生成泊松分布随机数
 * @param {number} lambda - λ参数
 * @returns {*} 返回值
 * wjs created by 2018-04-20
 */
function wjs_random_poisson(lambda) {
  var L = Math.exp(-lambda)
  var k = 0
  var p = 1.0
  do {
    k++
    p *= Math.random()
  } while (p > L)
  return k - 1
}

/**
 * 生成二项分布随机数
 * @param {number} n - 数量
 * @param {number} p - 概率
 * @returns {*} 返回值
 * wjs created by 2018-05-10
 */
function wjs_random_binomial(n, p) {
  var successes = 0
  for (var i = 0; i < n; i++) {
    if (Math.random() < p) {
      successes++
    }
  }
  return successes
}

/**
 * 生成指数分布随机数
 * @param {number} lambda - λ参数
 * @returns {*} 返回值
 * wjs created by 2018-06-15
 */
function wjs_random_exponential(lambda) {
  return -Math.log(1 - Math.random()) / lambda
}

/**
 * 生成伽马分布随机数
 * @param {number} shape - 形状参数
 * @param {number} scale - 尺度参数
 * @returns {*} 返回值
 * wjs created by 2018-07-20
 */
function wjs_random_gamma(shape, scale) {
  var x = 0
  for (var i = 0; i < shape; i++) {
    x += -Math.log(Math.random())
  }
  return x * scale
}

/**
 * 生成贝塔分布随机数
 * @param {number} alpha - α参数
 * @param {number} beta - β参数
 * @returns {*} 返回值
 * wjs created by 2018-08-10
 */
function wjs_random_beta(alpha, beta) {
  var gamma1 = wjs_random_gamma(alpha, 1)
  var gamma2 = wjs_random_gamma(beta, 1)
  return gamma1 / (gamma1 + gamma2)
}

/**
 * 生成几何分布随机数
 * @param {number} p - 概率
 * @returns {*} 返回值
 * wjs created by 2018-09-15
 */
function wjs_random_geometric(p) {
  return Math.floor(Math.log(Math.random()) / Math.log(1 - p)) + 1
}

/**
 * wjs_random_hypergeometric
 * @param {number} N - 数量
 * @param {number} K - K参数
 * @param {number} n - 数量
 * @returns {*} 返回值
 * wjs created by 2018-10-20
 */
function wjs_random_hypergeometric(N, K, n) {
  var result = 0
  var remainingK = K
  var remainingN = N
  for (var i = 0; i < n; i++) {
    if (Math.random() < remainingK / remainingN) {
      result++
      remainingK--
    }
    remainingN--
  }
  return result
}

/**
 * 生成对数正态分布随机数
 * @param {number} mu - 均值
 * @param {number} sigma - 标准差
 * @returns {*} 返回值
 * wjs created by 2018-11-10
 */
function wjs_random_lognormal(mu, sigma) {
  return Math.exp(wjs_random_normal(mu, sigma))
}

/**
 * 生成威布尔分布随机数
 * @param {number} shape - 形状参数
 * @param {number} scale - 尺度参数
 * @returns {*} 返回值
 * wjs created by 2018-12-05
 */
function wjs_random_weibull(shape, scale) {
  return scale * Math.pow(-Math.log(Math.random()), 1 / shape)
}

/**
 * 生成柯西分布随机数
 * @param {number} location - 位置参数
 * @param {number} scale - 尺度参数
 * @returns {*} 返回值
 * wjs created by 2019-01-15
 */
function wjs_random_cauchy(location, scale) {
  return location + scale * Math.tan(Math.PI * (Math.random() - 0.5))
}

/**
 * wjs_random_chiSquared
 * @param {number} df - 自由度
 * @returns {*} 返回值
 * wjs created by 2019-02-10
 */
function wjs_random_chiSquared(df) {
  var sum = 0
  for (var i = 0; i < df; i++) {
    var z = wjs_random_normal(0, 1)
    sum += z * z
  }
  return sum
}

/**
 * 生成F分布随机数
 * @param {number} df1 - 自由度
 * @param {number} df2 - 自由度
 * @returns {*} 返回值
 * wjs created by 2019-03-20
 */
function wjs_random_fDistribution(df1, df2) {
  var chi1 = wjs_random_chiSquared(df1)
  var chi2 = wjs_random_chiSquared(df2)
  return (chi1 / df1) / (chi2 / df2)
}

/**
 * wjs_random_tDistribution
 * @param {number} df - 自由度
 * @returns {*} 返回值
 * wjs created by 2019-04-15
 */
function wjs_random_tDistribution(df) {
  var z = wjs_random_normal(0, 1)
  var chi = wjs_random_chiSquared(df)
  return z / Math.sqrt(chi / df)
}

/**
 * wjs_random_dirichlet
 * @param {number} alpha - α参数
 * @returns {*} 返回值
 * wjs created by 2019-05-10
 */
function wjs_random_dirichlet(alpha) {
  var gammas = []
  var sum = 0
  for (var i = 0; i < alpha.length; i++) {
    var gamma = wjs_random_gamma(alpha[i], 1)
    gammas.push(gamma)
    sum += gamma
  }
  return gammas.map(function(g) { return g / sum })
}

/**
 * wjs_random_multinomial
 * @param {Array} probabilities - 概率数组
 * @returns {*} 返回值
 * wjs created by 2019-06-20
 */
function wjs_random_multinomial(probabilities) {
  var r = Math.random()
  var cumulative = 0
  for (var i = 0; i < probabilities.length; i++) {
    cumulative += probabilities[i]
    if (r <= cumulative) {
      return i
    }
  }
  return probabilities.length - 1
}

/**
 * 根据权重随机选取数组中的元素
 * @param {Array} arr - 数组
 * @param {Array} weights - 权重数组
 * @returns {*} 返回值
 * wjs created by 2019-07-15
 */
function wjs_random_weighted(arr, weights) {
  var totalWeight = weights.reduce(function(a, b) { return a + b }, 0)
  var r = Math.random() * totalWeight
  var cumulative = 0
  for (var i = 0; i < arr.length; i++) {
    cumulative += weights[i]
    if (r <= cumulative) {
      return arr[i]
    }
  }
  return arr[arr.length - 1]
}

/**
 * wjs_random_choice
 * @param {Array} arr - 数组
 * @returns {*} 返回值
 * wjs created by 2019-08-10
 */
function wjs_random_choice(arr) {
  return wjs_random_item(arr)
}

/**
 * 从数组中随机选取指定数量的元素（可重复）
 * @param {Array} arr - 数组
 * @param {number} k - k参数
 * @returns {Array} 返回值
 * wjs created by 2019-09-20
 */
function wjs_random_choices(arr, k) {
  var result = []
  for (var i = 0; i < k; i++) {
    result.push(wjs_random_item(arr))
  }
  return result
}

/**
 * 生成指定范围内的随机整数数组
 * @param {number} start - 起始位置
 * @param {number} end - 结束位置
 * @param {number} step - 步长
 * @returns {Array} 返回值
 * wjs created by 2019-10-15
 */
function wjs_random_range(start, end, step) {
  step = step || 1
  var result = []
  for (var i = start; i < end; i += step) {
    result.push(i + wjs_random_float(0, step))
  }
  return result
}

/**
 * 生成随机矩阵
 * @param {number} rows - rows参数
 * @param {number} cols - cols参数
 * @param {Function} generator - 生成器函数
 * @returns {Array} 返回值
 * wjs created by 2019-11-10
 */
function wjs_random_matrix(rows, cols, generator) {
  var matrix = []
  for (var i = 0; i < rows; i++) {
    var row = []
    for (var j = 0; j < cols; j++) {
      row.push(generator ? generator() : wjs_random_int(0, 100))
    }
    matrix.push(row)
  }
  return matrix
}

/**
 * 生成指定范围内的随机时间
 * @returns {*} 返回值
 * wjs created by 2019-12-05
 */
function wjs_random_time() {
  var hours = wjs_random_int(0, 23).toString().padStart(2, '0')
  var minutes = wjs_random_int(0, 59).toString().padStart(2, '0')
  var seconds = wjs_random_int(0, 59).toString().padStart(2, '0')
  return hours + ':' + minutes + ':' + seconds
}

/**
 * 生成指定范围内的随机日期时间
 * @returns {*} 返回值
 * wjs created by 2020-01-20
 */
function wjs_random_datetime() {
  var year = wjs_random_int(2000, 2025)
  var month = wjs_random_int(1, 12).toString().padStart(2, '0')
  var day = wjs_random_int(1, 28).toString().padStart(2, '0')
  return year + '-' + month + '-' + day + ' ' + wjs_random_time()
}

/**
 * wjs_random_timestamp
 * @returns {*} 返回值
 * wjs created by 2020-02-10
 */
function wjs_random_timestamp() {
  return wjs_random_int(Date.now() - 31536000000, Date.now())
}

/**
 * wjs_random_file_name
 * @param {*} extension - 扩展名
 * @returns {*} 返回值
 * wjs created by 2020-03-15
 */
function wjs_random_file_name(extension) {
  var ext = extension || wjs_random_item(['txt', 'pdf', 'jpg', 'png', 'doc', 'xls', 'zip', 'json'])
  return wjs_random_string(12) + '.' + ext
}

/**
 * wjs_random_mime_type
 * @returns {*} 返回值
 * wjs created by 2020-04-20
 */
function wjs_random_mime_type() {
  var types = ['text/plain', 'text/html', 'text/css', 'application/json', 'application/pdf', 'image/jpeg', 'image/png', 'application/octet-stream']
  return wjs_random_item(types)
}

/**
 * wjs_random_chinese_char
 * @returns {*} 返回值
 * wjs created by 2020-05-10
 */
function wjs_random_chinese_char() {
  var start = 0x4e00
  var end = 0x9fa5
  return String.fromCharCode(wjs_random_int(start, end))
}

/**
 * wjs_random_chinese_string
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2020-06-15
 */
function wjs_random_chinese_string(length) {
  var result = ''
  for (var i = 0; i < length; i++) {
    result += wjs_random_chinese_char()
  }
  return result
}

/**
 * wjs_random_chinese_name
 * @returns {*} 返回值
 * wjs created by 2020-07-20
 */
function wjs_random_chinese_name() {
  var surnames = ['赵', '钱', '孙', '李', '周', '吴', '郑', '王', '冯', '陈', '褚', '卫', '蒋', '沈', '韩', '杨']
  var names = ['伟', '芳', '娜', '敏', '静', '强', '磊', '洋', '勇', '军', '丽', '涛', '明', '杰', '秀', '艳']
  return wjs_random_item(surnames) + wjs_random_item(names) + (wjs_random_bool() ? wjs_random_item(names) : '')
}

/**
 * wjs_random_chinese_sentence
 * @param {number} wordCount - 数量
 * @returns {*} 返回值
 * wjs created by 2020-08-10
 */
function wjs_random_chinese_sentence(wordCount) {
  var words = []
  for (var i = 0; i < wordCount; i++) {
    words.push(wjs_random_chinese_string(wjs_random_int(1, 4)))
  }
  return words.join('') + '。'
}

/**
 * wjs_random_chinese_paragraph
 * @param {number} sentenceCount - 数量
 * @returns {*} 返回值
 * wjs created by 2020-09-15
 */
function wjs_random_chinese_paragraph(sentenceCount) {
  var sentences = []
  for (var i = 0; i < sentenceCount; i++) {
    sentences.push(wjs_random_chinese_sentence(wjs_random_int(3, 10)))
  }
  return sentences.join('')
}

/**
 * wjs_random_emoji
 * @returns {*} 返回值
 * wjs created by 2020-10-20
 */
function wjs_random_emoji() {
  var emojis = ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '🥲', '😋']
  return wjs_random_item(emojis)
}

/**
 * wjs_random_hash
 * @returns {boolean} 判断结果
 * wjs created by 2020-11-10
 */
function wjs_random_hash() {
  return wjs_random_string(32)
}

/**
 * 生成随机令牌
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2020-12-05
 */
function wjs_random_token(length) {
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-+'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * wjs_random_secret
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2021-01-15
 */
function wjs_random_secret(length) {
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * wjs_random_otp
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2021-02-10
 */
function wjs_random_otp(length) {
  return wjs_random_number(length)
}

/**
 * wjs_random_code
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2021-03-20
 */
function wjs_random_code(length) {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * wjs_random_version
 * @returns {*} 返回值
 * wjs created by 2021-04-15
 */
function wjs_random_version() {
  return wjs_random_int(0, 9) + '.' + wjs_random_int(0, 99) + '.' + wjs_random_int(0, 999)
}

/**
 * wjs_random_latitude
 * @returns {*} 返回值
 * wjs created by 2021-05-10
 */
function wjs_random_latitude() {
  return wjs_random_float(-90, 90).toFixed(6)
}

/**
 * wjs_random_longitude
 * @returns {*} 返回值
 * wjs created by 2021-06-15
 */
function wjs_random_longitude() {
  return wjs_random_float(-180, 180).toFixed(6)
}

/**
 * wjs_random_coordinates
 * @returns {Object} 返回值
 * wjs created by 2021-07-20
 */
function wjs_random_coordinates() {
  return {
    latitude: parseFloat(wjs_random_latitude()),
    longitude: parseFloat(wjs_random_longitude())
  }
}

/**
 * wjs_random_elevation
 * @returns {*} 返回值
 * wjs created by 2021-08-10
 */
function wjs_random_elevation() {
  return wjs_random_int(-400, 8848)
}

/**
 * wjs_random_speed
 * @returns {*} 返回值
 * wjs created by 2021-09-15
 */
function wjs_random_speed() {
  return wjs_random_float(0, 300).toFixed(2)
}

/**
 * wjs_random_angle
 * @returns {*} 返回值
 * wjs created by 2021-10-20
 */
function wjs_random_angle() {
  return wjs_random_float(0, 360).toFixed(2)
}

/**
 * wjs_random_radians
 * @returns {*} 返回值
 * wjs created by 2021-11-10
 */
function wjs_random_radians() {
  return wjs_random_float(0, Math.PI * 2).toFixed(4)
}

/**
 * wjs_random_hex_number
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2021-12-05
 */
function wjs_random_hex_number(length) {
  return '0x' + wjs_random_hex(length)
}

/**
 * wjs_random_binary
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2022-01-15
 */
function wjs_random_binary(length) {
  var result = ''
  for (var i = 0; i < length; i++) {
    result += wjs_random_int(0, 1)
  }
  return result
}

/**
 * wjs_random_octal
 * @param {number} length - 长度
 * @returns {*} 返回值
 * wjs created by 2022-02-10
 */
function wjs_random_octal(length) {
  var chars = '01234567'
  var result = ''
  for (var i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return '0o' + result
}

/**
 * wjs_random_uuidv4
 * @returns {*} 返回值
 * wjs created by 2022-03-20
 */
function wjs_random_uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    var r = Math.random() * 16 | 0
    var v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

/**
 * wjs_random_uuidv1
 * @returns {*} 返回值
 * wjs created by 2022-04-15
 */
function wjs_random_uuidv1() {
  var uuid = []
  var hex = '0123456789abcdef'
  for (var i = 0; i < 36; i++) {
    if (i === 8 || i === 13 || i === 18 || i === 23) {
      uuid[i] = '-'
    } else if (i === 14) {
      uuid[i] = '1'
    } else if (i === 6) {
      uuid[i] = hex.charAt((Math.random() * 16 | 0) & 0x0f | 0x10)
    } else if (i === 19) {
      uuid[i] = hex.charAt((Math.random() * 16 | 0) & 0x3f | 0x80)
    } else {
      uuid[i] = hex.charAt(Math.random() * 16 | 0)
    }
  }
  return uuid.join('')
}

/**
 * wjs_random_md5
 * @returns {*} 返回值
 * wjs created by 2022-05-10
 */
function wjs_random_md5() {
  return wjs_random_hex(32)
}

/**
 * wjs_random_sha1
 * @returns {*} 返回值
 * wjs created by 2022-06-15
 */
function wjs_random_sha1() {
  return wjs_random_hex(40)
}

/**
 * wjs_random_sha256
 * @returns {*} 返回值
 * wjs created by 2022-07-20
 */
function wjs_random_sha256() {
  return wjs_random_hex(64)
}

/**
 * wjs_random_sha512
 * @returns {*} 返回值
 * wjs created by 2022-08-10
 */
function wjs_random_sha512() {
  return wjs_random_hex(128)
}

/**
 * wjs_random_mac_address
 * @returns {*} 返回值
 * wjs created by 2022-09-15
 */
function wjs_random_mac_address() {
  var hex = '0123456789ABCDEF'
  var result = ''
  for (var i = 0; i < 6; i++) {
    for (var j = 0; j < 2; j++) {
      result += hex.charAt(Math.floor(Math.random() * 16))
    }
    if (i < 5) result += '-'
  }
  return result
}

/**
 * wjs_random_ean13
 * @returns {*} 返回值
 * wjs created by 2022-10-20
 */
function wjs_random_ean13() {
  var code = wjs_random_number(12)
  var sum = 0
  for (var i = 0; i < 12; i++) {
    sum += parseInt(code.charAt(i)) * (i % 2 === 0 ? 1 : 3)
  }
  var checkDigit = (10 - (sum % 10)) % 10
  return code + checkDigit
}

/**
 * wjs_random_upc
 * @returns {*} 返回值
 * wjs created by 2022-11-10
 */
function wjs_random_upc() {
  var code = wjs_random_number(11)
  var sum = 0
  for (var i = 0; i < 11; i++) {
    sum += parseInt(code.charAt(i)) * (i % 2 === 0 ? 3 : 1)
  }
  var checkDigit = (10 - (sum % 10)) % 10
  return code + checkDigit
}

/**
 * wjs_random_isbn
 * @returns {boolean} 判断结果
 * wjs created by 2022-12-05
 */
function wjs_random_isbn() {
  var code = wjs_random_number(9)
  var sum = 0
  for (var i = 0; i < 9; i++) {
    sum += parseInt(code.charAt(i)) * (10 - i)
  }
  var checkDigit = 11 - (sum % 11)
  if (checkDigit === 10) checkDigit = 'X'
  else if (checkDigit === 11) checkDigit = '0'
  return code + checkDigit
}

/**
 * wjs_random_credit_card
 * @returns {*} 返回值
 * wjs created by 2023-01-15
 */
function wjs_random_credit_card() {
  var prefixes = ['4111', '4124', '4155', '4916', '5100', '5167', '5400', '5500', '3400', '3700']
  var prefix = wjs_random_item(prefixes)
  var number = prefix + wjs_random_number(12)
  var sum = 0
  var doubleUp = false
  for (var i = number.length - 1; i >= 0; i--) {
    var digit = parseInt(number.charAt(i))
    if (doubleUp) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
    doubleUp = !doubleUp
  }
  var checkDigit = (10 - (sum % 10)) % 10
  return number.substring(0, number.length - 1) + checkDigit
}

/**
 * wjs_random_cvv
 * @returns {*} 返回值
 * wjs created by 2023-02-10
 */
function wjs_random_cvv() {
  return wjs_random_number(3)
}

/**
 * wjs_random_expiry_date
 * @returns {*} 返回值
 * wjs created by 2023-03-20
 */
function wjs_random_expiry_date() {
  var year = wjs_random_int(2025, 2035)
  var month = wjs_random_int(1, 12).toString().padStart(2, '0')
  return month + '/' + year.toString().slice(-2)
}

/**
 * wjs_random_ssn
 * @returns {*} 返回值
 * wjs created by 2023-04-15
 */
function wjs_random_ssn() {
  return wjs_random_int(100, 999) + '-' + wjs_random_int(0, 99) + '-' + wjs_random_int(0, 9999)
}

/**
 * wjs_random_passport
 * @returns {*} 返回值
 * wjs created by 2023-05-10
 */
function wjs_random_passport() {
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return wjs_random_item(chars.split('')) + wjs_random_number(8)
}

/**
 * wjs_random_license_plate
 * @returns {*} 返回值
 * wjs created by 2023-06-15
 */
function wjs_random_license_plate() {
  var provinces = ['京', '沪', '粤', '浙', '苏', '鲁', '川', '冀', '鄂', '湘']
  var letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
  return wjs_random_item(provinces) + wjs_random_item(letters.split('')) + wjs_random_number(5)
}

/**
 * wjs_random_vat_id
 * @returns {*} 返回值
 * wjs created by 2023-07-20
 */
function wjs_random_vat_id() {
  return '9' + wjs_random_number(14)
}

/**
 * wjs_random_bank_account
 * @returns {*} 返回值
 * wjs created by 2023-08-10
 */
function wjs_random_bank_account() {
  return wjs_random_int(100000000000000000, 999999999999999999).toString()
}

/**
 * wjs_random_company_name
 * @returns {*} 返回值
 * wjs created by 2023-09-15
 */
function wjs_random_company_name() {
  var prefixes = ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '南京']
  var types = ['科技', '网络', '信息', '软件', '数据', '智能', '数字', '创新']
  var suffixes = ['有限公司', '股份有限公司', '科技有限公司', '网络有限公司']
  return wjs_random_item(prefixes) + wjs_random_item(types) + wjs_random_item(suffixes)
}

/**
 * wjs_random_job_title
 * @returns {*} 返回值
 * wjs created by 2023-10-20
 */
function wjs_random_job_title() {
  var titles = ['软件工程师', '产品经理', '设计师', '前端开发', '后端开发', '测试工程师', '运维工程师', '项目经理', '架构师', '技术总监']
  return wjs_random_item(titles)
}

/**
 * wjs_random_department
 * @returns {*} 返回值
 * wjs created by 2023-11-10
 */
function wjs_random_department() {
  var depts = ['技术部', '产品部', '设计部', '市场部', '销售部', '运营部', '财务部', '人力资源部', '行政部', '研发部']
  return wjs_random_item(depts)
}

/**
 * wjs_random_company_email
 * @returns {*} 返回值
 * wjs created by 2023-12-05
 */
function wjs_random_company_email() {
  var domains = ['company.com', 'enterprise.com', 'business.com', 'tech-corp.com', 'startup.io']
  return wjs_random_lower(8) + '@' + wjs_random_item(domains)
}

/**
 * wjs_random_hex_color_short
 * @returns {*} 返回值
 * wjs created by 2024-01-15
 */
function wjs_random_hex_color_short() {
  var chars = '0123456789ABCDEF'
  var result = '#'
  for (var i = 0; i < 3; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * wjs_random_safe_color
 * @returns {*} 返回值
 * wjs created by 2024-02-10
 */
function wjs_random_safe_color() {
  var colors = ['#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#808080', '#FFA500', '#800080', '#008000']
  return wjs_random_item(colors)
}

/**
 * wjs_random_pastel_color
 * @returns {*} 返回值
 * wjs created by 2024-03-20
 */
function wjs_random_pastel_color() {
  var r = Math.floor(Math.random() * 128) + 127
  var g = Math.floor(Math.random() * 128) + 127
  var b = Math.floor(Math.random() * 128) + 127
  return 'rgb(' + r + ',' + g + ',' + b + ')'
}

/**
 * wjs_random_neon_color
 * @returns {*} 返回值
 * wjs created by 2024-04-15
 */
function wjs_random_neon_color() {
  var colors = ['#FF00FF', '#00FFFF', '#FFFF00', '#00FF00', '#FF0080', '#8000FF', '#0080FF', '#FF8000']
  return wjs_random_item(colors)
}

/**
 * wjs_random_warm_color
 * @returns {*} 返回值
 * wjs created by 2024-05-10
 */
function wjs_random_warm_color() {
  var r = Math.floor(Math.random() * 100) + 155
  var g = Math.floor(Math.random() * 80) + 80
  var b = Math.floor(Math.random() * 50) + 50
  return 'rgb(' + r + ',' + g + ',' + b + ')'
}

/**
 * wjs_random_cool_color
 * @returns {*} 返回值
 * wjs created by 2024-06-15
 */
function wjs_random_cool_color() {
  var r = Math.floor(Math.random() * 80) + 50
  var g = Math.floor(Math.random() * 100) + 100
  var b = Math.floor(Math.random() * 100) + 155
  return 'rgb(' + r + ',' + g + ',' + b + ')'
}

/**
 * wjs_random_palette
 * @param {number} count - 数量
 * @returns {*} 返回值
 * wjs created by 2024-07-20
 */
function wjs_random_palette(count) {
  var palette = []
  for (var i = 0; i < count; i++) {
    palette.push(wjs_random_hex_color())
  }
  return palette
}

/**
 * wjs_random_gradients
 * @param {number} count - 数量
 * @returns {*} 返回值
 * wjs created by 2024-08-10
 */
function wjs_random_gradients(count) {
  var gradients = []
  for (var i = 0; i < count; i++) {
    gradients.push(wjs_random_hex_color() + ' to ' + wjs_random_hex_color())
  }
  return gradients
}

/**
 * wjs_random_font_family
 * @returns {*} 返回值
 * wjs created by 2024-09-15
 */
function wjs_random_font_family() {
  var fonts = ['Arial', 'Times New Roman', 'Georgia', 'Verdana', 'Helvetica', 'Courier New', 'Impact', 'Comic Sans MS']
  return wjs_random_item(fonts)
}

/**
 * wjs_random_font_size
 * @returns {*} 返回值
 * wjs created by 2024-10-20
 */
function wjs_random_font_size() {
  return wjs_random_int(12, 72) + 'px'
}

/**
 * wjs_random_line_height
 * @returns {*} 返回值
 * wjs created by 2024-11-10
 */
function wjs_random_line_height() {
  return wjs_random_float(1.2, 2.5).toFixed(2)
}

/**
 * wjs_random_letter_spacing
 * @returns {*} 返回值
 * wjs created by 2024-12-05
 */
function wjs_random_letter_spacing() {
  return wjs_random_float(-1, 5).toFixed(1) + 'px'
}

/**
 * wjs_random_word_spacing
 * @returns {*} 返回值
 * wjs created by 2025-01-15
 */
function wjs_random_word_spacing() {
  return wjs_random_float(0, 10).toFixed(1) + 'px'
}

/**
 * wjs_random_shadow
 * @returns {*} 返回值
 * wjs created by 2025-02-10
 */
function wjs_random_shadow() {
  return wjs_random_int(-10, 10) + 'px ' + wjs_random_int(-10, 10) + 'px ' + wjs_random_int(0, 20) + 'px ' + wjs_random_hex_color()
}

/**
 * wjs_random_border_radius
 * @returns {*} 返回值
 * wjs created by 2025-03-20
 */
function wjs_random_border_radius() {
  return wjs_random_int(0, 50) + 'px'
}

/**
 * wjs_random_opacity
 * @returns {*} 返回值
 * wjs created by 2025-04-15
 */
function wjs_random_opacity() {
  return wjs_random_float(0.1, 1).toFixed(2)
}

/**
 * wjs_random_transform
 * @returns {*} 返回值
 * wjs created by 2025-05-10
 */
function wjs_random_transform() {
  var transforms = ['rotate', 'scale', 'translate', 'skew']
  var type = wjs_random_item(transforms)
  switch (type) {
    case 'rotate': return 'rotate(' + wjs_random_int(-180, 180) + 'deg)'
    case 'scale': return 'scale(' + wjs_random_float(0.5, 1.5).toFixed(2) + ')'
    case 'translate': return 'translate(' + wjs_random_int(-100, 100) + 'px, ' + wjs_random_int(-100, 100) + 'px)'
    case 'skew': return 'skew(' + wjs_random_int(-30, 30) + 'deg, ' + wjs_random_int(-30, 30) + 'deg)'
    default: return 'none'
  }
}

/**
 * wjs_random_css_value
 * @returns {*} 返回值
 * wjs created by 2025-06-15
 */
function wjs_random_css_value() {
  var types = ['color', 'font-size', 'margin', 'padding', 'border-radius', 'opacity', 'shadow']
  switch (wjs_random_item(types)) {
    case 'color': return wjs_random_hex_color()
    case 'font-size': return wjs_random_font_size()
    case 'margin': return wjs_random_int(0, 50) + 'px'
    case 'padding': return wjs_random_int(0, 30) + 'px'
    case 'border-radius': return wjs_random_border_radius()
    case 'opacity': return wjs_random_opacity()
    case 'shadow': return wjs_random_shadow()
    default: return 'inherit'
  }
}

/**
 * wjs_random_animation_duration
 * @returns {*} 返回值
 * wjs created by 2025-07-20
 */
function wjs_random_animation_duration() {
  return wjs_random_float(0.1, 5).toFixed(2) + 's'
}

/**
 * wjs_random_animation_timing
 * @returns {*} 返回值
 * wjs created by 2025-08-10
 */
function wjs_random_animation_timing() {
  var timings = ['linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out', 'cubic-bezier(0.4, 0, 0.2, 1)']
  return wjs_random_item(timings)
}

/**
 * wjs_random_fps
 * @returns {*} 返回值
 * wjs created by 2025-09-15
 */
function wjs_random_fps() {
  return wjs_random_int(15, 120)
}

/**
 * wjs_random_bitrate
 * @returns {*} 返回值
 * wjs created by 2025-10-20
 */
function wjs_random_bitrate() {
  return wjs_random_float(128, 2560).toFixed(0) + ' kbps'
}

/**
 * wjs_random_latency
 * @returns {*} 返回值
 * wjs created by 2025-11-10
 */
function wjs_random_latency() {
  return wjs_random_int(1, 500) + ' ms'
}

/**
 * wjs_random_bandwidth
 * @returns {*} 返回值
 * wjs created by 2025-12-05
 */
function wjs_random_bandwidth() {
  return wjs_random_float(1, 1000).toFixed(1) + ' Mbps'
}

/**
 * wjs_random_error_rate
 * @returns {*} 返回值
 * wjs created by 2026-01-15
 */
function wjs_random_error_rate() {
  return wjs_random_float(0, 5).toFixed(2) + '%'
}

/**
 * wjs_random_retry_delay
 * @returns {*} 返回值
 * wjs created by 2026-02-10
 */
function wjs_random_retry_delay() {
  return wjs_random_int(100, 5000) + ' ms'
}

/**
 * wjs_random_timeout
 * @returns {*} 返回值
 * wjs created by 2026-03-20
 */
function wjs_random_timeout() {
  return wjs_random_int(1000, 30000) + ' ms'
}

/**
 * wjs_random_backoff
 * @returns {Object} 返回值
 * wjs created by 2026-04-15
 */
function wjs_random_backoff() {
  var base = wjs_random_int(100, 1000)
  var multiplier = wjs_random_float(1.5, 2.5).toFixed(1)
  var max = wjs_random_int(1000, 30000)
  return { base: base, multiplier: parseFloat(multiplier), max: max }
}
