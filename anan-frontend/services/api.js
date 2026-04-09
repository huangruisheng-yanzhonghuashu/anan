/**
 * 安安 - API服务
 * 后端API对接
 */

const { API_BASE_URL } = require('../config/constants');

/**
 * 请求封装
 */
function request(options) {
  const { url, method = 'GET', data = {}, header = {} } = options;

  return new Promise((resolve, reject) => {
    wx.showLoading({ title: '加载中...', mask: true });

    wx.request({
      url: `${API_BASE_URL}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...header,
      },
      success: (res) => {
        wx.hideLoading();
        if (res.statusCode === 200) {
          const result = res.data;
          if (result.code === 200) {
            resolve(result);
          } else {
            wx.showToast({
              title: result.message || '请求失败',
              icon: 'none',
            });
            reject(result);
          }
        } else if (res.statusCode === 404) {
          wx.showToast({
            title: '请求的资源不存在',
            icon: 'none',
          });
          reject(res);
        } else {
          wx.showToast({
            title: `服务器错误(${res.statusCode})`,
            icon: 'none',
          });
          reject(res);
        }
      },
      fail: (err) => {
        wx.hideLoading();
        wx.showToast({
          title: '网络请求失败',
          icon: 'none',
        });
        reject(err);
      },
    });
  });
}

/**
 * 用户相关API
 */
const userAPI = {
  // 登录 - POST /user/login
  login(openid, nickname, avatarUrl) {
    return request({
      url: `/user/login`,
      method: 'POST',
      data: { openid, nickname, avatarUrl },
    });
  },

  // 根据ID获取用户信息 - GET /user/{id}
  getById(id) {
    return request({
      url: `/user/${id}`,
      method: 'GET',
    });
  },

  // 根据openid获取用户信息 - GET /user/openid/{openid}
  getByOpenid(openid) {
    return request({
      url: `/user/openid/${openid}`,
      method: 'GET',
    });
  },

  // 更新用户信息 - PUT /user/{id}
  update(id, userData) {
    return request({
      url: `/user/${id}`,
      method: 'PUT',
      data: userData,
    });
  },

  // 查询所有用户 - GET /user/list
  list() {
    return request({
      url: `/user/list`,
      method: 'GET',
    });
  },

  // 升级会员 - POST /user/{id}/vip
  upgradeVip(id, days) {
    return request({
      url: `/user/${id}/vip`,
      method: 'POST',
      data: { days },
    });
  },
};

/**
 * 平安状态(报到)相关API
 */
const checkInAPI = {
  // 查询今日报到记录 - GET /checkin/today/{userId}
  getToday(userId) {
    return request({
      url: `/checkin/today/${userId}`,
      method: 'GET',
    });
  },

  // 查询最近报到记录 - GET /checkin/recent/{userId}?limit=
  getRecent(userId, limit = 7) {
    return request({
      url: `/checkin/recent/${userId}`,
      method: 'GET',
      data: { limit },
    });
  },

  // 查询某月报到记录 - GET /checkin/month/{userId}?year=&month=
  getMonth(userId, year, month) {
    return request({
      url: `/checkin/month/${userId}`,
      method: 'GET',
      data: { year, month },
    });
  },

  // 报到 - POST /checkin/{userId}
  checkIn(userId, status, latitude, longitude, address) {
    return request({
      url: `/checkin/${userId}`,
      method: 'POST',
      data: { status, latitude, longitude, address },
    });
  },

  // 获取报到统计 - GET /checkin/stats/{userId}
  getStats(userId) {
    return request({
      url: `/checkin/stats/${userId}`,
      method: 'GET',
    });
  },
};

/**
 * 守护者相关API
 */
const guardianAPI = {
  // 查询用户守护者列表 - GET /guardian/list/{userId}
  listByUserId(userId) {
    return request({
      url: `/guardian/list/${userId}`,
      method: 'GET',
    });
  },

  // 添加守护者 - POST /guardian/add/{userId}
  add(userId, guardian) {
    return request({
      url: `/guardian/add/${userId}`,
      method: 'POST',
      data: guardian,
    });
  },

  // 更新守护者 - PUT /guardian/update/{userId}
  update(userId, guardian) {
    return request({
      url: `/guardian/update/${userId}`,
      method: 'PUT',
      data: guardian,
    });
  },

  // 删除守护者 - DELETE /guardian/delete/{userId}/{guardianId}
  delete(userId, guardianId) {
    return request({
      url: `/guardian/delete/${userId}/${guardianId}`,
      method: 'DELETE',
    });
  },

  // 统计守护者数量 - GET /guardian/count/{userId}
  count(userId) {
    return request({
      url: `/guardian/count/${userId}`,
      method: 'GET',
    });
  },
};

/**
 * 紧急求助相关API
 */
const emergencyAPI = {
  // 发起紧急求助 - POST /emergency/{userId}
  create(userId, latitude, longitude, address) {
    return request({
      url: `/emergency/${userId}`,
      method: 'POST',
      data: { latitude, longitude, address },
    });
  },

  // 查询用户求助记录 - GET /emergency/list/{userId}?limit=
  listByUserId(userId, limit = 10) {
    return request({
      url: `/emergency/list/${userId}`,
      method: 'GET',
      data: { limit },
    });
  },

  // 处理求助 - POST /emergency/handle/{recordId}
  handle(recordId, remark) {
    return request({
      url: `/emergency/handle/${recordId}`,
      method: 'POST',
      data: { remark },
    });
  },

  // 查询待处理求助 - GET /emergency/pending
  listPending() {
    return request({
      url: `/emergency/pending`,
      method: 'GET',
    });
  },
};

module.exports = {
  request,
  userAPI,
  checkInAPI,
  guardianAPI,
  emergencyAPI,
};
