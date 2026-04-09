// pages/profile/profile.js
const app = getApp();

Page({
  data: {
    userInfo: null,
    isVip: false,
    vipExpireDate: '',
    stats: {
      totalDays: 0,
      safeDays: 0,
      consecutiveDays: 0,
    },
    menuItems: [
      { id: 'guardians', icon: '👥', title: '守护设置', subTitle: '设置守护者', badge: '' },
      { id: 'reminder', icon: '⏰', title: '预警设置', subTitle: '设置预警时长', badge: '' },
      { id: 'upgrade', icon: '🌟', title: '会员升级', subTitle: '守护安安', badge: '推荐' },
      { id: 'about', icon: '💝', title: '关于安安', subTitle: '了解更多', badge: '' },
      { id: 'privacy', icon: '📜', title: '隐私政策', subTitle: '了解我们如何保护您的隐私', badge: '' },
    ],
  },

  onLoad() {
    this.checkVipStatus();
  },

  onShow() {
    this.checkLoginStatus();
    this.calculateStats();
    this.updateMenuBadges();
  },

  checkLoginStatus() {
    const userInfo = app.globalData.userInfo;
    const isVip = app.globalData.isVip;

    this.setData({
      userInfo,
      isVip,
    });
  },

  checkVipStatus() {
    const userInfo = app.globalData.userInfo;
    if (userInfo?.vipExpireDate) {
      const expireDate = new Date(userInfo.vipExpireDate);
      const now = new Date();
      const isVip = expireDate > now;
      this.setData({ isVip, vipExpireDate: userInfo.vipExpireDate });
    }
  },

  calculateStats() {
    const records = wx.getStorageSync('checkInRecords') || [];

    // 统计总天数
    const totalDays = records.length;

    // 统计平安天数
    const safeDays = records.filter((r) => r.status === 'safe').length;

    // 计算连续天数
    let consecutiveDays = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateStr = this.formatDate(checkDate);
      const record = records.find((r) => r.date === dateStr);

      if (record && record.status === 'safe') {
        consecutiveDays++;
      } else if (i > 0) {
        break;
      }
    }

    this.setData({
      stats: { totalDays, safeDays, consecutiveDays },
    });
  },

  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  updateMenuBadges() {
    const userInfo = this.data.userInfo;
    const guardians = wx.getStorageSync('guardians') || [];
    const reminder = wx.getStorageSync('reminderSetting') || null;

    const menuItems = this.data.menuItems.map((item) => {
      if (item.id === 'guardians') {
        return { ...item, badge: guardians.length > 0 ? `${guardians.length}位` : '' };
      }
      if (item.id === 'reminder') {
        return { ...item, badge: reminder ? `${reminder.hours}小时` : '未设置' };
      }
      return item;
    });

    this.setData({ menuItems });
  },

  handleMenuClick(e) {
    const id = e.currentTarget.dataset.id;

    const routes = {
      guardians: '/pages/guardians/guardians',
      reminder: '/pages/guardians/guardians?tab=reminder',
      upgrade: '/pages/upgrade/upgrade',
      about: '/pages/about/about',
      privacy: '/pages/privacy/privacy',
    };

    if (id === 'reminder' && !this.data.isVip) {
      wx.showModal({
        title: '预警设置',
        content: '预警功能需要开通「守护安安」会员才能使用',
        confirmText: '立即开通',
        cancelText: '稍后',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({ url: '/pages/upgrade/upgrade' });
          }
        },
      });
      return;
    }

    wx.navigateTo({ url: routes[id] });
  },

  onLogin() {
    if (!this.data.userInfo) {
      app.login(() => {
        this.checkLoginStatus();
      });
    }
  },

  onLogout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync();
          app.globalData.userInfo = null;
          app.globalData.isLoggedIn = false;
          app.globalData.isVip = false;
          this.checkLoginStatus();
          wx.showToast({ title: '已退出', icon: 'success' });
        }
      },
    });
  },
});
