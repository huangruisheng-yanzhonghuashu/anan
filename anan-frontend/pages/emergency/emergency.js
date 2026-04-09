// pages/emergency/emergency.js
const app = getApp();

Page({
  data: {
    isLoading: false,
    location: null,
    locationAddress: '',
    guardians: [],
    memo: '',
    step: 1, // 1: 确认, 2: 获取位置, 3: 发送通知
    emergencyId: null,
    countdown: 5,
    canCancel: true,
  },

  onLoad() {
    this.checkVipStatus();
    this.loadGuardians();
    this.loadMemo();
  },

  checkVipStatus() {
    if (!app.globalData.isVip) {
      wx.showModal({
        title: '紧急求助',
        content: '紧急求助功能需要开通「守护安安」会员',
        confirmText: '立即开通',
        cancelText: '暂不需要',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({ url: '/pages/upgrade/upgrade' });
          } else {
            wx.navigateBack();
          }
        },
      });
    }
  },

  loadGuardians() {
    const guardians = wx.getStorageSync('guardians') || [];
    this.setData({ guardians });

    if (guardians.length === 0) {
      wx.showModal({
        title: '提示',
        content: '您还未设置守护者，无法使用紧急求助功能',
        confirmText: '去设置',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({ url: '/pages/guardians/guardians' });
          } else {
            wx.navigateBack();
          }
        },
      });
    }
  },

  loadMemo() {
    const memo = wx.getStorageSync('memo') || '';
    this.setData({ memo });
  },

  startEmergency() {
    this.setData({ step: 2, canCancel: true });
    this.getLocation();
  },

  getLocation() {
    wx.showLoading({ title: '正在获取位置...' });

    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        const location = {
          latitude: res.latitude,
          longitude: res.longitude,
        };

        // 生成地图短链接
        const mapUrl = `https://uri.amap.com/marker?position=${res.longitude},${res.latitude}`;

        this.setData({
          location,
          locationAddress: mapUrl,
        });

        this.sendEmergencyNotification();
      },
      fail: (err) => {
        wx.hideLoading();
        console.error('获取位置失败', err);
        wx.showModal({
          title: '获取位置失败',
          content: '无法获取您的位置信息，求助通知将不包含位置',
          confirmText: '继续发送',
          cancelText: '取消',
          success: (res) => {
            if (res.confirm) {
              this.setData({ location: null, locationAddress: '位置获取失败' });
              this.sendEmergencyNotification();
            } else {
              wx.navigateBack();
            }
          },
        });
      },
    });
  },

  sendEmergencyNotification() {
    wx.hideLoading();
    this.setData({ step: 3, canCancel: false });

    const userInfo = app.globalData.userInfo;
    const { guardians, location, locationAddress, memo } = this.data;

    // 生成求助记录
    const emergencyId = Date.now();
    const emergencyRecord = {
      id: emergencyId,
      time: new Date().toLocaleString('zh-CN'),
      location: locationAddress,
      notified: false,
      guardians: guardians.map((g) => g.name),
    };

    // 保存求助记录
    const records = wx.getStorageSync('emergencyRecords') || [];
    records.unshift(emergencyRecord);
    wx.setStorageSync('emergencyRecords', records);

    this.setData({ emergencyId });

    // 模拟发送短信通知
    wx.showLoading({ title: '正在通知守护者...' });

    setTimeout(() => {
      // 更新记录状态
      const updatedRecords = wx.getStorageSync('emergencyRecords') || [];
      const recordIndex = updatedRecords.findIndex((r) => r.id === emergencyId);
      if (recordIndex >= 0) {
        updatedRecords[recordIndex].notified = true;
        wx.setStorageSync('emergencyRecords', updatedRecords);
      }

      wx.hideLoading();

      // 发送模板消息通知守护者
      this.sendTemplateMessage(userInfo, guardians, locationAddress, memo);

      // 显示成功提示
      wx.showModal({
        title: '求助已发出',
        content: `已通知 ${guardians.length} 位守护者，请保持冷静等待回应`,
        showCancel: false,
        confirmText: '我知道了',
      });

      // 设置安全确认标记
      wx.setStorageSync('needSafetyConfirm', true);

      // 返回首页
      setTimeout(() => {
        wx.switchTab({ url: '/pages/index/index' });
      }, 2000);
    }, 2000);
  },

  sendTemplateMessage(userInfo, guardians, location, memo) {
    // 这里应该调用云开发或后端接口发送模板消息
    // 实际项目中需要：
    // 1. 调用云函数发送短信
    // 2. 或调用微信模板消息接口
    console.log('发送求助通知:', {
      user: userInfo?.nickName || '用户',
      guardians,
      location,
      memo,
    });

    // 模拟发送成功
    guardians.forEach((guardian, index) => {
      setTimeout(() => {
        console.log(`已发送短信给 ${guardian.name}:`, guardian.phone);
      }, index * 500);
    });
  },

  cancelEmergency() {
    if (!this.data.canCancel) return;

    wx.showModal({
      title: '取消求助',
      content: '确定要取消这次紧急求助吗？',
      success: (res) => {
        if (res.confirm) {
          wx.navigateBack();
        }
      },
    });
  },

  onShareAppMessage() {
    return {
      title: '安安 - 你的平安伙伴',
      path: '/pages/index/index',
      imageUrl: '/assets/icons/share.png',
    };
  },
});
