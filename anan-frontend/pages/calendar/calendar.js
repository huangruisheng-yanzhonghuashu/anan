// pages/calendar/calendar.js
Page({
  data: {
    currentYear: new Date().getFullYear(),
    currentMonth: new Date().getMonth() + 1,
    calendarDays: [],
    monthRecords: [],
    statistics: {
      total: 0,
      safe: 0,
      tired: 0,
      danger: 0,
    },
    selectedDay: null,
  },

  onLoad: function() {
    this.initCalendar();
  },

  onShow: function() {
    this.loadMonthRecords();
  },

  onPullDownRefresh: function() {
    this.loadMonthRecords();
    wx.stopPullDownRefresh();
  },

  initCalendar: function() {
    var currentYear = this.data.currentYear;
    var currentMonth = this.data.currentMonth;
    this.generateCalendarDays(currentYear, currentMonth);
  },

  generateCalendarDays: function(year, month) {
    var firstDay = new Date(year, month - 1, 1).getDay();
    var daysInMonth = new Date(year, month, 0).getDate();
    var daysInPrevMonth = new Date(year, month - 1, 0).getDate();

    var days = [];

    for (var i = firstDay - 1; i >= 0; i--) {
      days.push({
        day: daysInPrevMonth - i,
        isPrevMonth: true,
        date: '',
      });
    }

    var today = this.formatDate(new Date());
    for (var i = 1; i <= daysInMonth; i++) {
      var date = year + '-' + this.padZero(month) + '-' + this.padZero(i);
      days.push({
        day: i,
        isPrevMonth: false,
        isToday: date === today,
        date: date,
      });
    }

    var remaining = 42 - days.length;
    for (var i = 1; i <= remaining; i++) {
      days.push({
        day: i,
        isNextMonth: true,
        date: '',
      });
    }

    this.setData({ calendarDays: days });
    this.loadMonthRecords();
  },

  padZero: function(num) {
    return num < 10 ? '0' + num : '' + num;
  },

  loadMonthRecords: function() {
    var currentYear = this.data.currentYear;
    var currentMonth = this.data.currentMonth;
    var monthStr = currentYear + '-' + this.padZero(currentMonth);

    var allRecords = wx.getStorageSync('checkInRecords') || [];
    var monthRecords = [];
    for (var i = 0; i < allRecords.length; i++) {
      if (allRecords[i].date && allRecords[i].date.indexOf(monthStr) === 0) {
        monthRecords.push(allRecords[i]);
      }
    }

    var calendarDays = this.data.calendarDays.map(function(day) {
      if (day.date) {
        for (var j = 0; j < monthRecords.length; j++) {
          if (monthRecords[j].date === day.date) {
            day.status = monthRecords[j].status;
            break;
          }
        }
      }
      return day;
    });

    var statistics = {
      total: monthRecords.length,
      safe: 0,
      tired: 0,
      danger: 0,
    };
    for (var k = 0; k < monthRecords.length; k++) {
      if (monthRecords[k].status === 'safe') statistics.safe++;
      else if (monthRecords[k].status === 'tired') statistics.tired++;
      else if (monthRecords[k].status === 'danger') statistics.danger++;
    }

    this.setData({ calendarDays: calendarDays, monthRecords: monthRecords, statistics: statistics });
  },

  formatDate: function(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1);
    var day = String(date.getDate());
    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;
    return year + '-' + month + '-' + day;
  },

  prevMonth: function() {
    var currentYear = this.data.currentYear;
    var currentMonth = this.data.currentMonth;
    if (currentMonth === 1) {
      currentMonth = 12;
      currentYear--;
    } else {
      currentMonth--;
    }
    this.setData({ currentYear: currentYear, currentMonth: currentMonth });
    this.generateCalendarDays(currentYear, currentMonth);
  },

  nextMonth: function() {
    var currentYear = this.data.currentYear;
    var currentMonth = this.data.currentMonth;
    if (currentMonth === 12) {
      currentMonth = 1;
      currentYear++;
    } else {
      currentMonth++;
    }
    this.setData({ currentYear: currentYear, currentMonth: currentMonth });
    this.generateCalendarDays(currentYear, currentMonth);
  },

  selectDay: function(e) {
    var index = e.currentTarget.dataset.index;
    var day = this.data.calendarDays[index];

    if (!day.date || day.isPrevMonth || day.isNextMonth) return;

    var record = null;
    for (var i = 0; i < this.data.monthRecords.length; i++) {
      if (this.data.monthRecords[i].date === day.date) {
        record = this.data.monthRecords[i];
        break;
      }
    }

    this.setData({ selectedDay: record || { date: day.date, status: null } });
  },

  closeDetail: function() {
    this.setData({ selectedDay: null });
  },
});
