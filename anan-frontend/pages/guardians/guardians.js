// pages/guardians/guardians.js
const app = getApp();

Page({
  data: {
    isVip: false,
    guardians: [],
    reminderSetting: null,
    memo: '',
    selectedTab: 'guardians',
    reminderOptions: [
      { hours: 48, label: '48小时' },
      { hours: 72, label: '72小时' },
    ],
    showAddModal: false,
    editingGuardian: null,
    formData: {
      name: '',
      phone: '',
      authorized: false,
    },
  },

  onLoad(options) {
    const tab = options?.tab || 'guardians';
    this.setData({ selectedTab: tab });
    this.checkVipStatus();
    this.loadData();
  },

  checkVipStatus() {
    const isVip = app.globalData.isVip;
    this.setData({ isVip });
  },

  loadData() {
    const guardians = wx.getStorageSync('guardians') || [];
    const reminderSetting = wx.getStorageSync('reminderSetting') || null;
    const memo = wx.getStorageSync('memo') || '';

    this.setData({ guardians, reminderSetting, memo });
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ selectedTab: tab });
  },

  // 守护者相关
  openAddGuardian() {
    if (this.data.guardians.length >= 2) {
      wx.showToast({ title: '最多添加2位守护者', icon: 'none' });
      return;
    }

    this.setData({
      showAddModal: true,
      editingGuardian: null,
      formData: { name: '', phone: '', authorized: false },
    });
  },

  editGuardian(e) {
    const index = e.currentTarget.dataset.index;
    const guardian = this.data.guardians[index];

    this.setData({
      showAddModal: true,
      editingGuardian: index,
      formData: { ...guardian },
    });
  },

  closeModal() {
    this.setData({ showAddModal: false, editingGuardian: null });
  },

  onFormInput(e) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    this.setData({ [`formData.${field}`]: value });
  },

  onFormCheckbox(e) {
    const value = e.detail.value;
    this.setData({ 'formData.authorized': value.length > 0 });
  },

  saveGuardian() {
    const { name, phone, authorized } = this.data.formData;

    if (!name.trim()) {
      wx.showToast({ title: '请输入称呼', icon: 'none' });
      return;
    }

    if (!phone.trim()) {
      wx.showToast({ title: '请输入手机号', icon: 'none' });
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '手机号格式不正确', icon: 'none' });
      return;
    }

    if (!authorized) {
      wx.showToast({ title: '请勾选授权声明', icon: 'none' });
      return;
    }

    let guardians = [...this.data.guardians];
    const guardian = { name: name.trim(), phone: phone.trim(), authorized };

    if (this.data.editingGuardian !== null) {
      guardians[this.data.editingGuardian] = guardian;
    } else {
      guardians.push(guardian);
    }

    wx.setStorageSync('guardians', guardians);
    this.setData({ guardians, showAddModal: false });
    wx.showToast({ title: '保存成功', icon: 'success' });
  },

  deleteGuardian(e) {
    const index = e.currentTarget.dataset.index;

    wx.showModal({
      title: '删除守护者',
      content: '确定要删除这位守护者吗？',
      success: (res) => {
        if (res.confirm) {
          const guardians = this.data.guardians.filter((_, i) => i !== index);
          wx.setStorageSync('guardians', guardians);
          this.setData({ guardians });
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      },
    });
  },

  // 预警设置相关
  selectReminder(e) {
    const hours = e.currentTarget.dataset.hours;
    const setting = { hours, enabled: true };
    wx.setStorageSync('reminderSetting', setting);
    this.setData({ reminderSetting: setting });
    wx.showToast({ title: '已设置', icon: 'success' });
  },

  toggleReminder(e) {
    const enabled = e.detail.value;
    const reminderSetting = this.data.reminderSetting;

    if (reminderSetting) {
      reminderSetting.enabled = enabled;
      wx.setStorageSync('reminderSetting', reminderSetting);
      this.setData({ reminderSetting });
    }
  },

  // 备忘相关
  onMemoInput(e) {
    this.setData({ memo: e.detail.value });
  },

  saveMemo() {
    wx.setStorageSync('memo', this.data.memo);
    wx.showToast({ title: '已保存', icon: 'success' });
  },

  goToUpgrade() {
    wx.navigateTo({ url: '/pages/upgrade/upgrade' });
  },
});
