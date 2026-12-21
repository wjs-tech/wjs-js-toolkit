/**
 * 颜色转换与计算工具
 *
 * wjs-js-toolkit 工具库
 * 包含 hex / rgb / hsl 互转、明暗调整、混合与 WCAG 对比度计算
 *
 * @module color
 * @author wjs
 */

/**
 * 数值钳制
 * @param {number} value - 原始值
 * @param {number} min - 下限
 * @param {number} max - 上限
 * @returns {number} - 钳制后的值
 *
 * wjs created by 2026-02-03
 */
function wjs_color_clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

/**
 * 十六进制颜色转 rgb 对象
 * @param {string} hex - #rgb / #rrggbb / #rrggbbaa
 * @returns {Object|null} - { r, g, b }，非法输入返回 null
 *
 * wjs created by 2026-02-03
 */
function wjs_color_hexToRgb(hex) {
  var h = String(hex || '').replace(/^#/, '').trim()
  if (h.length === 3 || h.length === 4) {
    h = h.split('').map(function(c) { return c + c }).join('')
  }
  if (h.length === 8) h = h.slice(0, 6)
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16)
  }
}

/**
 * rgb 转十六进制
 * @param {number|Object} r - 红通道或 { r, g, b } 对象
 * @param {number} g - 绿通道
 * @param {number} b - 蓝通道
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-04
 */
function wjs_color_rgbToHex(r, g, b) {
  var c = typeof r === 'object' ? r : { r: r, g: g, b: b }
  return '#' + ['r', 'g', 'b'].map(function(k) {
    var v = wjs_color_clamp(Math.round(Number(c[k]) || 0), 0, 255)
    return ('0' + v.toString(16)).slice(-2)
  }).join('')
}

/**
 * rgb 转 hsl
 * @param {number|Object} r - 红通道或 { r, g, b } 对象
 * @param {number} g - 绿通道
 * @param {number} b - 蓝通道
 * @returns {Object} - { h, s, l }，h 为度，s/l 为百分比
 *
 * wjs created by 2026-02-04
 */
function wjs_color_rgbToHsl(r, g, b) {
  var c = typeof r === 'object' ? r : { r: r, g: g, b: b }
  var rr = c.r / 255, gg = c.g / 255, bb = c.b / 255
  var max = Math.max(rr, gg, bb), min = Math.min(rr, gg, bb)
  var d = max - min
  var h = 0
  var l = (max + min) / 2
  var s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
  if (d !== 0) {
    if (max === rr) h = ((gg - bb) / d) % 6
    else if (max === gg) h = (bb - rr) / d + 2
    else h = (rr - gg) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h: h, s: s * 100, l: l * 100 }
}

/**
 * hsl 转 rgb
 * @param {number|Object} h - 色相或 { h, s, l } 对象
 * @param {number} s - 饱和度（百分比）
 * @param {number} l - 亮度（百分比）
 * @returns {Object} - { r, g, b }
 *
 * wjs created by 2026-02-05
 */
function wjs_color_hslToRgb(h, s, l) {
  var c = typeof h === 'object' ? h : { h: h, s: s, l: l }
  var hh = c.h % 360
  var ss = wjs_color_clamp(c.s, 0, 100) / 100
  var ll = wjs_color_clamp(c.l, 0, 100) / 100
  var k = function(n) { return (n + hh / 30) % 12 }
  var a = ss * Math.min(ll, 1 - ll)
  var f = function(n) {
    return ll - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))
  }
  return {
    r: Math.round(f(0) * 255),
    g: Math.round(f(8) * 255),
    b: Math.round(f(4) * 255)
  }
}

/**
 * hex 转 hsl
 * @param {string} hex - 十六进制颜色
 * @returns {Object|null} - { h, s, l } 或 null
 *
 * wjs created by 2026-02-05
 */
function wjs_color_hexToHsl(hex) {
  var rgb = wjs_color_hexToRgb(hex)
  return rgb ? wjs_color_rgbToHsl(rgb) : null
}

/**
 * hsl 转 hex
 * @param {number|Object} h - 色相或 { h, s, l } 对象
 * @param {number} s - 饱和度
 * @param {number} l - 亮度
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-06
 */
function wjs_color_hslToHex(h, s, l) {
  return wjs_color_rgbToHex(wjs_color_hslToRgb(h, s, l))
}

/**
 * 解析任意常见颜色写法
 * @param {string|Object} color - #hex / rgb() / hsl() / { r, g, b }
 * @returns {Object|null} - { r, g, b, a } 或 null
 *
 * wjs created by 2026-02-06
 */
function wjs_color_parseColor(color) {
  if (color && typeof color === 'object') {
    return { r: Number(color.r) || 0, g: Number(color.g) || 0, b: Number(color.b) || 0, a: color.a === undefined ? 1 : color.a }
  }
  var str = String(color || '').trim()
  if (str.charAt(0) === '#') {
    var rgb = wjs_color_hexToRgb(str)
    return rgb ? { r: rgb.r, g: rgb.g, b: rgb.b, a: 1 } : null
  }
  var m = str.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i)
  if (m) {
    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] }
  }
  var hs = str.match(/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*([\d.]+)\s*)?\)$/i)
  if (hs) {
    var c = wjs_color_hslToRgb(+hs[1], +hs[2], +hs[3])
    return { r: c.r, g: c.g, b: c.b, a: hs[4] === undefined ? 1 : +hs[4] }
  }
  return null
}

/**
 * 转成 rgba() 字符串
 * @param {string|Object} color - 任意颜色
 * @param {number} alpha - 透明度 0~1
 * @returns {string} - rgba() 字符串
 *
 * wjs created by 2026-02-07
 */
function wjs_color_rgbaString(color, alpha) {
  var c = wjs_color_parseColor(color)
  if (!c) return 'rgba(0, 0, 0, 0)'
  var a = alpha === undefined ? c.a : wjs_color_clamp(alpha, 0, 1)
  return 'rgba(' + c.r + ', ' + c.g + ', ' + c.b + ', ' + a + ')'
}

/**
 * 提亮颜色（按 HSL 亮度）
 * @param {string|Object} color - 任意颜色
 * @param {number} amount - 提升的亮度百分点
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-07
 */
function wjs_color_lighten(color, amount) {
  var c = wjs_color_parseColor(color)
  if (!c) return '#000000'
  var hsl = wjs_color_rgbToHsl(c)
  hsl.l = wjs_color_clamp(hsl.l + (amount === undefined ? 10 : amount), 0, 100)
  return wjs_color_hslToHex(hsl)
}

/**
 * 压暗颜色（按 HSL 亮度）
 * @param {string|Object} color - 任意颜色
 * @param {number} amount - 降低的亮度百分点
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-08
 */
function wjs_color_darken(color, amount) {
  return wjs_color_lighten(color, -(amount === undefined ? 10 : amount))
}

/**
 * 按权重混合两个颜色
 * @param {string|Object} c1 - 颜色一
 * @param {string|Object} c2 - 颜色二
 * @param {number} weight - 颜色一的权重 0~1，默认 0.5
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-08
 */
function wjs_color_mix(c1, c2, weight) {
  var a = wjs_color_parseColor(c1), b = wjs_color_parseColor(c2)
  if (!a || !b) return '#000000'
  var w = weight === undefined ? 0.5 : wjs_color_clamp(weight, 0, 1)
  return wjs_color_rgbToHex({
    r: Math.round(a.r * w + b.r * (1 - w)),
    g: Math.round(a.g * w + b.g * (1 - w)),
    b: Math.round(a.b * w + b.b * (1 - w))
  })
}

/**
 * 取补色
 * @param {string|Object} color - 任意颜色
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-09
 */
function wjs_color_complement(color) {
  var c = wjs_color_parseColor(color)
  if (!c) return '#000000'
  var hsl = wjs_color_rgbToHsl(c)
  return wjs_color_hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l)
}

/**
 * 反相
 * @param {string|Object} color - 任意颜色
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-09
 */
function wjs_color_invert(color) {
  var c = wjs_color_parseColor(color)
  if (!c) return '#000000'
  return wjs_color_rgbToHex({ r: 255 - c.r, g: 255 - c.g, b: 255 - c.b })
}

/**
 * WCAG 相对亮度
 * @param {string|Object} color - 任意颜色
 * @returns {number} - 0~1
 *
 * wjs created by 2026-02-10
 */
function wjs_color_luminance(color) {
  var c = wjs_color_parseColor(color)
  if (!c) return 0
  var ch = ['r', 'g', 'b'].map(function(k) {
    var v = wjs_color_clamp(c[k], 0, 255) / 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
}

/**
 * WCAG 对比度
 * @param {string|Object} c1 - 颜色一
 * @param {string|Object} c2 - 颜色二
 * @returns {number} - 1~21
 *
 * wjs created by 2026-02-10
 */
function wjs_color_contrastRatio(c1, c2) {
  var l1 = wjs_color_luminance(c1), l2 = wjs_color_luminance(c2)
  var light = Math.max(l1, l2), dark = Math.min(l1, l2)
  return (light + 0.05) / (dark + 0.05)
}

/**
 * 是否属于深色（可据此选前景文字色）
 * @param {string|Object} color - 任意颜色
 * @returns {boolean} - 判定结果
 *
 * wjs created by 2026-02-11
 */
function wjs_color_isDark(color) {
  return wjs_color_luminance(color) < 0.5
}

/**
 * 是否属于浅色
 * @param {string|Object} color - 任意颜色
 * @returns {boolean} - 判定结果
 *
 * wjs created by 2026-02-11
 */
function wjs_color_isLight(color) {
  return !wjs_color_isDark(color)
}

/**
 * 转灰度（按感知亮度加权）
 * @param {string|Object} color - 任意颜色
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-12
 */
function wjs_color_toGrayscale(color) {
  var c = wjs_color_parseColor(color)
  if (!c) return '#000000'
  var v = Math.round(0.299 * c.r + 0.587 * c.g + 0.114 * c.b)
  return wjs_color_rgbToHex({ r: v, g: v, b: v })
}

/**
 * 调整饱和度
 * @param {string|Object} color - 任意颜色
 * @param {number} amount - 饱和度变化的百分点，可为负
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-12
 */
function wjs_color_saturate(color, amount) {
  var c = wjs_color_parseColor(color)
  if (!c) return '#000000'
  var hsl = wjs_color_rgbToHsl(c)
  hsl.s = wjs_color_clamp(hsl.s + (amount || 0), 0, 100)
  return wjs_color_hslToHex(hsl)
}

/**
 * 前景色叠加到背景色（alpha 混合）
 * @param {string|Object} fg - 前景色（带 alpha）
 * @param {string|Object} bg - 背景色
 * @returns {string} - #rrggbb
 *
 * wjs created by 2026-02-13
 */
function wjs_color_alphaBlend(fg, bg) {
  var f = wjs_color_parseColor(fg), b = wjs_color_parseColor(bg)
  if (!f || !b) return '#000000'
  var a = wjs_color_clamp(f.a, 0, 1)
  return wjs_color_rgbToHex({
    r: Math.round(f.r * a + b.r * (1 - a)),
    g: Math.round(f.g * a + b.g * (1 - a)),
    b: Math.round(f.b * a + b.b * (1 - a))
  })
}

/**
 * 生成一组邻近色（色相等间距）
 * @param {string|Object} color - 基准色
 * @param {number} count - 生成数量，默认 5
 * @param {number} step - 每次色相偏移角度，默认 30
 * @returns {Array} - 十六进制颜色数组
 *
 * wjs created by 2026-02-13
 */
function wjs_color_palette(color, count, step) {
  var c = wjs_color_parseColor(color)
  if (!c) return []
  var hsl = wjs_color_rgbToHsl(c)
  var n = count || 5
  var s = step || 30
  var out = []
  for (var i = 0; i < n; i++) {
    out.push(wjs_color_hslToHex((hsl.h + i * s + 360) % 360, hsl.s, hsl.l))
  }
  return out
}

// ============================================================
// 导出模块
// ============================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    wjs_color_clamp,
    wjs_color_hexToRgb,
    wjs_color_rgbToHex,
    wjs_color_rgbToHsl,
    wjs_color_hslToRgb,
    wjs_color_hexToHsl,
    wjs_color_hslToHex,
    wjs_color_parseColor,
    wjs_color_rgbaString,
    wjs_color_lighten,
    wjs_color_darken,
    wjs_color_mix,
    wjs_color_complement,
    wjs_color_invert,
    wjs_color_luminance,
    wjs_color_contrastRatio,
    wjs_color_isDark,
    wjs_color_isLight,
    wjs_color_toGrayscale,
    wjs_color_saturate,
    wjs_color_alphaBlend,
    wjs_color_palette
  }
}
