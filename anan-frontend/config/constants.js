/**
 * 安安 - 配置常量
 */

module.exports = {
  // 应用信息
  APP_NAME: '安安',
  APP_SLOGAN: '你的AI平安伙伴',

  // 版本信息
  VERSION: '1.0.0',

  // API配置 - 后端地址 http://localhost:8080/api
  // 微信小程序开发时需要配置不校验合法域名，或使用开发者工具的真机调试
  API_BASE_URL: 'http://localhost:8080/api',

  // 存储键名
  STORAGE_KEYS: {
    USER_INFO: 'userInfo',
    CHECK_IN_RECORDS: 'checkInRecords',
    GUARDIANS: 'guardians',
    REMINDER_SETTING: 'reminderSetting',
    MEMO: 'memo',
    EMERGENCY_RECORDS: 'emergencyRecords',
    NEED_SAFETY_CONFIRM: 'needSafetyConfirm',
    VIP_EXPIRE_DATE: 'vipExpireDate',
  },

  // 平安状态
  STATUS: {
    SAFE: 'safe',
    TIRED: 'tired',
    DANGER: 'danger',
  },

  STATUS_TEXT: {
    safe: '平安',
    tired: '疲惫',
    danger: '求助',
  },

  // 预警时长选项（小时）
  REMINDER_OPTIONS: [
    { hours: 48, label: '48小时', desc: '两天未报到' },
    { hours: 72, label: '72小时', desc: '三天未报到' },
  ],

  // 守护者限制
  GUARDIAN_LIMITS: {
    FREE: 0,     // 免费版不能设置守护者
    VIP: 2,      // VIP最多2位
  },

  // 备忘限制
  MEMO_LIMITS: {
    FREE: 0,     // 免费版不能使用
    VIP: 200,    // VIP最多200字
  },

  // 消息提示
  MESSAGES: {
    LOGIN_GUIDE: '登录后可以记录平安状态，设置守护者接收通知',
    VIP_REQUIRED: '此功能需要开通「守护安安」会员',
    NO_GUARDIAN: '您还未设置守护者，无法使用此功能',
    EMERGENCY_TIP: '请保持冷静，等待守护者回应',
  },

  // 颜色主题
  COLORS: {
    PRIMARY: '#4A90D9',
    SUCCESS: '#67C23A',
    WARNING: '#E6A23C',
    DANGER: '#F56C6C',
    INFO: '#909399',
    TEXT_PRIMARY: '#303133',
    TEXT_SECONDARY: '#606266',
    TEXT_HINT: '#C0C4CC',
    BG_WHITE: '#FFFFFF',
    BG_LIGHT: '#F5F7FA',
    BORDER: '#DCDFE6',
  },

  // 页面路径
  PAGES: {
    INDEX: '/pages/index/index',
    CALENDAR: '/pages/calendar/calendar',
    HISTORY: '/pages/history/history',
    PROFILE: '/pages/profile/profile',
    GUARDIANS: '/pages/guardians/guardians',
    EMERGENCY: '/pages/emergency/emergency',
    UPGRADE: '/pages/upgrade/upgrade',
    ABOUT: '/pages/about/about',
    PRIVACY: '/pages/privacy/privacy',
  },
};
