// pages/history/history.js
Page({
  data: {
    records: [],
    emergencyRecords: [],
    selectedTab: 'checkin',
    page: 1,
    pageSize: 10,
    hasMore: true,
    isLoading: false,
  },

  onLoad() {
    this.loadRecords();
    this.loadEmergencyRecords();
  },

  onShow() {
    this.refresh();
  },

  onPullDownRefresh() {
    this.refresh();
    wx.stopPullDownRefresh();
  },

  refresh() {
    this.setData({ page: 1, records: [], hasMore: true });
    this.loadRecords();
    this.loadEmergencyRecords();
  },

  loadRecords() {
    const allRecords = wx.getStorageSync('checkInRecords') || [];
    const sortedRecords = allRecords.sort((a, b) => b.id - a.id);

    this.setData({
      records: sortedRecords,
      hasMore: sortedRecords.length > this.data.page * this.data.pageSize,
    });
  },

  loadEmergencyRecords() {
    const emergencyRecords = wx.getStorageSync('emergencyRecords') || [];
    this.setData({ emergencyRecords });
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ selectedTab: tab });
  },

  onReachBottom() {
    if (!this.data.hasMore) return;

    const nextPage = this.data.page + 1;
    const allRecords = wx.getStorageSync('checkInRecords') || [];
    const start = 0;
    const end = nextPage * this.data.pageSize;

    this.setData({
      records: allRecords.slice(start, end),
      page: nextPage,
      hasMore: allRecords.length > end,
    });
  },

  formatDate(dateStr) {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekday = weekdays[date.getDay()];
    return `${month}月${day}日 ${weekday}`;
  },

  getStatusText(status) {
    const map = { safe: '平安', tired: '疲惫', danger: '求助' };
    return map[status] || '未知';
  },

  getStatusIcon(status) {
    const map = { safe: '✓', tired: '~', danger: '!' };
    return map[status] || '?';
  },

  deleteRecord(e) {
    const id = e.currentTarget.dataset.id;

    wx.showModal({
      title: '删除记录',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          let records = wx.getStorageSync('checkInRecords') || [];
          records = records.filter((r) => r.id !== id);
          wx.setStorageSync('checkInRecords', records);
          this.loadRecords();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      },
    });
  },

  clearAllRecords() {
    wx.showModal({
      title: '清空记录',
      content: '确定要清空所有平安记录吗？此操作不可恢复！',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('checkInRecords');
          this.loadRecords();
          wx.showToast({ title: '已清空', icon: 'success' });
        }
      },
    });
  },

  exportRecords() {
    const records = this.data.records;
    if (records.length === 0) {
      wx.showToast({ title: '暂无记录', icon: 'none' });
      return;
    }

    const text = records
      .map((r) => `${r.date} ${r.time} - ${this.getStatusText(r.status)}`)
      .join('\n');

    wx.setClipboardData({
      data: `安安平安记录：\n${text}`,
      success: () => {
        wx.showToast({ title: '已复制到剪贴板', icon: 'success' });
      },
    });
  },
});
