// pages/about/about.js
Page({
  data: {
    version: '1.0.0',
    features: [
      {
        icon: '🤝',
        title: '温暖陪伴',
        desc: '每日平安互动，让安安守护你的每一天',
      },
      {
        icon: '⏰',
        title: '智能预警',
        desc: '静默预警系统，超时自动通知守护者',
      },
      {
        icon: '🆘',
        title: '紧急求助',
        desc: '一键求助，快速获取帮助',
      },
      {
        icon: '💝',
        title: '守护传递',
        desc: '让关爱你的人时刻了解你的平安',
      },
    ],
  },

  onLoad() {
    this.checkVersion();
  },

  checkVersion() {
    try {
      const info = wx.getAccountInfoSync();
      this.setData({ version: info.miniProgram.version || '1.0.0' });
    } catch (e) {
      console.error('获取版本信息失败', e);
    }
  },

  goToPrivacy() {
    wx.navigateTo({ url: '/pages/privacy/privacy' });
  },

  contactSupport() {
    wx.showModal({
      title: '联系客服',
      content: '如有问题，请联系客服邮箱：support@anan.com',
      showCancel: false,
      confirmText: '知道了',
    });
  },
});
