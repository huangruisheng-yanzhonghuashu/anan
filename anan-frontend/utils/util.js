/**
 * 安安 - 工具函数库
 */

/**
 * 格式化日期
 * @param {Date|string|number} date - 日期
 * @param {string} format - 格式 'YYYY-MM-DD' | 'MM-DD' | 'YYYY/MM/DD'
 */
function formatDate(date, format = 'YYYY-MM-DD') {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  switch (format) {
    case 'MM-DD':
      return `${month}-${day}`;
    case 'YYYY/MM/DD':
      return `${year}/${month}/${day}`;
    default:
      return `${year}-${month}-${day}`;
  }
}

/**
 * 格式化时间
 * @param {Date|string|number} date - 日期
 */
function formatTime(date) {
  const d = new Date(date);
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * 获取星期几
 * @param {Date} date - 日期
 */
function getWeekday(date) {
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return weekdays[new Date(date).getDay()];
}

/**
 * 获取最近N天
 * @param {number} days - 天数
 */
function getLastDays(days = 7) {
  const result = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    result.push({
      date: formatDate(date),
      day: date.getDate(),
      weekday: getWeekday(date),
      isToday: i === 0,
    });
  }

  return result;
}

/**
 * 验证手机号
 * @param {string} phone - 手机号
 */
function validatePhone(phone) {
  return /^1[3-9]\d{9}$/.test(phone);
}

/**
 * 脱敏手机号
 * @param {string} phone - 手机号
 */
function maskPhone(phone) {
  if (!phone || phone.length !== 11) return phone;
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
}

/**
 * 生成唯一ID
 */
function generateId() {
  return Date.now() + Math.random().toString(36).substr(2, 9);
}

/**
 * 深拷贝
 * @param {any} obj - 对象
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof Array) return obj.map(item => deepClone(item));
  if (obj instanceof Object) {
    const copy = {};
    Object.keys(obj).forEach(key => {
      copy[key] = deepClone(obj[key]);
    });
    return copy;
  }
}

/**
 * 节流函数
 * @param {Function} fn - 函数
 * @param {number} delay - 延迟
 */
function throttle(fn, delay = 300) {
  let timer = null;
  return function (...args) {
    if (timer) return;
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, delay);
  };
}

/**
 * 防抖函数
 * @param {Function} fn - 函数
 * @param {number} delay - 延迟
 */
function debounce(fn, delay = 300) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

/**
 * 本地存储封装
 */
const storage = {
  get(key, defaultValue = null) {
    try {
      const value = wx.getStorageSync(key);
      return value !== '' ? value : defaultValue;
    } catch (e) {
      console.error('Storage get error:', e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      wx.setStorageSync(key, value);
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },

  remove(key) {
    try {
      wx.removeStorageSync(key);
      return true;
    } catch (e) {
      console.error('Storage remove error:', e);
      return false;
    }
  },

  clear() {
    try {
      wx.clearStorageSync();
      return true;
    } catch (e) {
      console.error('Storage clear error:', e);
      return false;
    }
  },
};

/**
 * 显示Toast
 * @param {string} title - 提示文字
 * @param {string} icon - 图标 success|none|error|loading
 */
function showToast(title, icon = 'none') {
  wx.showToast({ title, icon, duration: 2000 });
}

/**
 * 显示Loading
 * @param {string} title - 提示文字
 */
function showLoading(title = '加载中...') {
  wx.showLoading({ title, mask: true });
}

/**
 * 隐藏Loading
 */
function hideLoading() {
  wx.hideLoading();
}

/**
 * 显示Modal
 * @param {Object} options - 配置
 */
function showModal(options) {
  return new Promise((resolve, reject) => {
    wx.showModal({
      ...options,
      success: (res) => resolve(res),
      fail: (err) => reject(err),
    });
  });
}

/**
 * 获取位置
 */
function getLocation() {
  return new Promise((resolve, reject) => {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => resolve(res),
      fail: (err) => reject(err),
    });
  });
}

/**
 * 检查登录状态
 */
function checkLogin() {
  return new Promise((resolve) => {
    const userInfo = storage.get('userInfo');
    if (userInfo) {
      resolve(userInfo);
    } else {
      resolve(null);
    }
  });
}

/**
 * 跳转到页面（带登录检查）
 * @param {string} url - 页面路径
 */
function navigateTo(url) {
  return new Promise((resolve, reject) => {
    const userInfo = storage.get('userInfo');
    if (userInfo) {
      wx.navigateTo({ url, success: resolve, fail: reject });
    } else {
      wx.showModal({
        title: '提示',
        content: '请先登录',
        confirmText: '去登录',
        success: (res) => {
          if (res.confirm) {
            // 跳转到首页登录
            wx.switchTab({ url: '/pages/index/index' });
          }
        },
      });
    }
  });
}

module.exports = {
  formatDate,
  formatTime,
  getWeekday,
  getLastDays,
  validatePhone,
  maskPhone,
  generateId,
  deepClone,
  throttle,
  debounce,
  storage,
  showToast,
  showLoading,
  hideLoading,
  showModal,
  getLocation,
  checkLogin,
  navigateTo,
};
