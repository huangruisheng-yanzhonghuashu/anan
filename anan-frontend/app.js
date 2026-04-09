// app.js - 安安全局应用逻辑
App({
  onLaunch(options) {
    // 初始化云开发
    if (wx.cloud) {
      wx.cloud.init({
        env: 'anan-peace-xxxx',
        traceUser: true,
      });
    }

    // 检查登录状态
    this.checkLoginStatus();

    // 获取系统信息
    const systemInfo = wx.getSystemInfoSync();
    this.globalData.systemInfo = systemInfo;

    // 设置安全区域
    this.setSafeArea();
  },

  onShow(options) {
    // 检查预警状态
    this.checkWarningStatus();
  },

  onHide() {
    // 保存用户状态
    this.saveUserState();
  },

  globalData: {
    userInfo: null,
    isLoggedIn: false,
    isVip: false,
    openid: '',
    systemInfo: null,
    safeArea: {},
    warningTimeout: null,
    lastCheckInTime: null,
  },

  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.globalData.userInfo = userInfo;
      this.globalData.isLoggedIn = true;
      this.globalData.isVip = userInfo.isVip || false;
    }
  },

  setSafeArea() {
    const systemInfo = this.globalData.systemInfo;
    if (systemInfo) {
      this.globalData.safeArea = {
        top: systemInfo.statusBarHeight + 44,
        bottom: systemInfo.safeArea ? systemInfo.safeArea.bottom : systemInfo.windowHeight,
      };
    }
  },

  checkWarningStatus() {
    const userInfo = this.globalData.userInfo;
    if (!userInfo) return;

    // 检查是否需要显示安全确认
    const needConfirm = wx.getStorageSync('needSafetyConfirm');
    if (needConfirm) {
      wx.showModal({
        title: '安安关心你',
        content: '你还好吗？请点击确认安全。',
        confirmText: '我安全了',
        cancelText: '需要帮助',
        success: (res) => {
          if (res.confirm) {
            wx.removeStorageSync('needSafetyConfirm');
          } else {
            wx.navigateTo({ url: '/pages/emergency/emergency' });
          }
        },
      });
    }
  },

  saveUserState() {
    if (this.globalData.userInfo) {
      wx.setStorageSync('userInfo', this.globalData.userInfo);
    }
  },

  login(callback) {
    wx.getUserProfile({
      desc: '用于个性化称呼',
      success: (res) => {
        const userInfo = Object.assign({}, this.globalData.userInfo, res.userInfo, {
          loginTime: Date.now(),
        });
        this.globalData.userInfo = userInfo;
        this.globalData.isLoggedIn = true;
        wx.setStorageSync('userInfo', userInfo);
        if (callback) callback(userInfo);
      },
      fail: (err) => {
        console.error('登录失败', err);
        wx.showToast({ title: '登录失败', icon: 'none' });
      },
    });
  },
});
