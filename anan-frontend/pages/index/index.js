// pages/index/index.js
const app = getApp();

Page({
  data: {
    userInfo: null,
    isLoggedIn: false,
    isVip: false,
    greeting: '',
    todayStatus: null,
    last7Days: [],
    showLoginModal: false,
    isLoading: false,
  },

  onLoad: function() {
    this.checkLoginAndLoad();
  },

  onShow: function() {
    this.checkLoginAndLoad();
    this.updateGreeting();
  },

  onPullDownRefresh: function() {
    this.loadData();
    wx.stopPullDownRefresh();
  },

  checkLoginAndLoad: function() {
    var userInfo = app.globalData.userInfo;
    var isLoggedIn = app.globalData.isLoggedIn;
    var isVip = app.globalData.isVip;

    this.setData({
      userInfo: userInfo,
      isLoggedIn: isLoggedIn,
      isVip: isVip,
    });

    if (!isLoggedIn) {
      this.showLoginGuide();
    } else {
      this.loadData();
    }
  },

  updateGreeting: function() {
    var hour = new Date().getHours();
    var greeting = '你好';

    if (hour >= 5 && hour < 12) {
      greeting = '早上好';
    } else if (hour >= 12 && hour < 14) {
      greeting = '中午好';
    } else if (hour >= 14 && hour < 18) {
      greeting = '下午好';
    } else if (hour >= 18 && hour < 22) {
      greeting = '晚上好';
    } else {
      greeting = '夜深了';
    }

    this.setData({ greeting: greeting });
  },

  showLoginGuide: function() {
    wx.showModal({
      title: '遇见安安',
      content: '嗨，你好！我是安安，你的平安伙伴。\n\n为了更好地守护你，请先允许获取昵称和头像哦~',
      confirmText: '好的',
      cancelText: '稍后',
      success: function(res) {
        if (res.confirm) {
          this.handleLogin();
        }
      }.bind(this),
    });
  },

  handleLogin: function() {
    var self = this;
    app.login(function(userInfo) {
      self.setData({
        userInfo: userInfo,
        isLoggedIn: true,
      });
      self.loadData();
    });
  },

  loadData: function() {
    this.getTodayStatus();
    this.getLast7DaysStatus();
    this.checkWarningStatus();
  },

  getTodayStatus: function() {
    var today = this.formatDate(new Date());
    var records = wx.getStorageSync('checkInRecords') || [];
    var todayRecord = null;
    for (var i = 0; i < records.length; i++) {
      if (records[i].date === today) {
        todayRecord = records[i];
        break;
      }
    }

    this.setData({
      todayStatus: todayRecord || null,
    });
  },

  getLast7DaysStatus: function() {
    var records = wx.getStorageSync('checkInRecords') || [];
    var days = [];
    var weekdays = ['日', '一', '二', '三', '四', '五', '六'];

    for (var i = 6; i >= 0; i--) {
      var date = new Date();
      date.setDate(date.getDate() - i);
      var dateStr = this.formatDate(date);
      var record = null;
      for (var j = 0; j < records.length; j++) {
        if (records[j].date === dateStr) {
          record = records[j];
          break;
        }
      }

      days.push({
        date: dateStr,
        day: date.getDate(),
        weekday: weekdays[date.getDay()],
        status: record ? record.status : null,
        isToday: i === 0,
      });
    }

    this.setData({ last7Days: days });
  },

  formatDate: function(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1);
    var day = String(date.getDate());
    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;
    return year + '-' + month + '-' + day;
  },

  checkWarningStatus: function() {
    app.checkWarningStatus();
  },

  handleCheckIn: function(e) {
    var status = e.currentTarget.dataset.status;
    var self = this;
    if (!this.data.isLoggedIn) {
      this.handleLogin();
      return;
    }

    var content = '';
    if (status === 'safe') {
      content = '确认你今天状态很好，一切平安？';
    } else if (status === 'tired') {
      content = '确认你今天有点累，需要多休息？';
    } else {
      content = '紧急情况，请确认是否需要求助？';
    }

    wx.showModal({
      title: '确认平安状态',
      content: content,
      confirmText: '确认',
      cancelText: '取消',
      success: function(res) {
        if (res.confirm) {
          self.submitCheckIn(status);
        }
      },
    });
  },

  submitCheckIn: function(status) {
    var userInfo = this.data.userInfo;
    var now = new Date();
    var timeStr = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    var record = {
      id: Date.now(),
      date: this.formatDate(now),
      time: timeStr,
      status: status,
      nickname: (userInfo && userInfo.nickName) ? userInfo.nickName : '用户',
    };

    var records = wx.getStorageSync('checkInRecords') || [];
    var today = this.formatDate(new Date());
    var existingIndex = -1;
    for (var i = 0; i < records.length; i++) {
      if (records[i].date === today) {
        existingIndex = i;
        break;
      }
    }

    if (existingIndex >= 0) {
      records[existingIndex] = record;
    } else {
      records.push(record);
    }

    wx.setStorageSync('checkInRecords', records);
    app.globalData.lastCheckInTime = Date.now();
    wx.removeStorageSync('needSafetyConfirm');

    this.showCheckInResponse(status);
    this.getTodayStatus();
    this.getLast7DaysStatus();

    if (!this.data.isVip && status !== 'danger') {
      this.showVipPromotion();
    }
  },

  showCheckInResponse: function(status) {
    var messages = {
      safe: {
        title: '收到！',
        content: '安安很高兴你一切平安~\n记得照顾好自己哦！',
      },
      tired: {
        title: '安安知道了',
        content: '辛苦了，好好休息~\n有什么事可以告诉安安',
      },
      danger: {
        title: '紧急求助已启动',
        content: '安安正在获取位置...\n守护者即将收到通知',
      },
    };

    var msg = messages[status];
    var self = this;

    wx.showModal({
      title: msg.title,
      content: msg.content,
      showCancel: false,
      confirmText: '好的',
    });

    if (status === 'danger') {
      setTimeout(function() {
        wx.navigateTo({ url: '/pages/emergency/emergency' });
      }, 500);
    }
  },

  showVipPromotion: function() {
    wx.showModal({
      title: '解锁更多守护能力',
      content: '升级「守护安安」会员，解锁短信预警与紧急求助功能，让守护者时刻守护你的安全~',
      confirmText: '了解详情',
      cancelText: '暂不需要',
      success: function(res) {
        if (res.confirm) {
          wx.navigateTo({ url: '/pages/upgrade/upgrade' });
        }
      },
    });
  },

  goToCalendar: function() {
    wx.switchTab({ url: '/pages/calendar/calendar' });
  },

  goToGuardians: function() {
    var self = this;
    if (!this.data.isVip) {
      wx.showModal({
        title: '守护者功能',
        content: '设置守护者需要开通「守护安安」会员，解锁短信预警与紧急求助功能',
        confirmText: '立即开通',
        cancelText: '稍后',
        success: function(res) {
          if (res.confirm) {
            wx.navigateTo({ url: '/pages/upgrade/upgrade' });
          }
        },
      });
      return;
    }
    wx.navigateTo({ url: '/pages/guardians/guardians' });
  },

  goToEmergency: function() {
    wx.navigateTo({ url: '/pages/emergency/emergency' });
  },
});
