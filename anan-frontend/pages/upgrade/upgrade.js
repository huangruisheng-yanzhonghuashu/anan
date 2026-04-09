// pages/upgrade/upgrade.js
const app = getApp();

Page({
  data: {
    isVip: false,
    vipExpireDate: '',
    features: [
      { icon: '📱', title: '短信预警', desc: '超时自动通知守护者' },
      { icon: '🆘', title: '紧急求助', desc: '一键呼叫守护者' },
      { icon: '👥', title: '守护者设置', desc: '最多设置2位守护者' },
      { icon: '📝', title: '应急备忘', desc: '记录重要信息' },
      { icon: '🎨', title: '专属外观', desc: '解锁专属主题色' },
      { icon: '☁️', title: '云端同步', desc: '数据安全存储' },
    ],
    price: '39.9',
    priceDesc: '元/年',
    isProcessing: false,
  },

  onLoad() {
    this.checkVipStatus();
  },

  onShow() {
    this.checkVipStatus();
  },

  checkVipStatus() {
    const isVip = app.globalData.isVip;
    const userInfo = app.globalData.userInfo;
    this.setData({
      isVip,
      vipExpireDate: userInfo?.vipExpireDate || '',
    });
  },

  handleUpgrade() {
    if (this.data.isVip) {
      wx.showToast({ title: '您已是会员', icon: 'none' });
      return;
    }

    if (this.data.isProcessing) return;

    this.setData({ isProcessing: true });

    // 模拟支付流程
    wx.showModal({
      title: '确认开通',
      content: `确定支付 ¥${this.data.price} 开通「守护安安」会员吗？`,
      confirmText: '确认支付',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          this.processPayment();
        } else {
          this.setData({ isProcessing: false });
        }
      },
      fail: () => {
        this.setData({ isProcessing: false });
      },
    });
  },

  processPayment() {
    // 模拟支付成功
    wx.showLoading({ title: '支付中...' });

    setTimeout(() => {
      wx.hideLoading();

      // 设置VIP状态
      const expireDate = new Date();
      expireDate.setFullYear(expireDate.getFullYear() + 1);

      const userInfo = {
        ...app.globalData.userInfo,
        isVip: true,
        vipExpireDate: expireDate.toISOString(),
      };

      app.globalData.userInfo = userInfo;
      app.globalData.isVip = true;
      wx.setStorageSync('userInfo', userInfo);

      this.setData({ isVip: true, isProcessing: false, vipExpireDate: expireDate.toISOString() });

      wx.showModal({
        title: '开通成功',
        content: '恭喜您已成为「守护安安」会员，开始享受全方位守护！',
        showCancel: false,
        confirmText: '去设置',
        success: () => {
          wx.navigateTo({ url: '/pages/guardians/guardians' });
        },
      });
    }, 1500);
  },

  checkVipBenefits() {
    wx.showModal({
      title: '会员权益',
      content: '1. 解锁短信预警功能\n2. 解锁紧急求助功能\n3. 可设置2位守护者\n4. 可记录1条应急备忘\n5. 解锁专属外观\n\n会员有效期：开通后1年',
      showCancel: false,
      confirmText: '知道了',
    });
  },
});
