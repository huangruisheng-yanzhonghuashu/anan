-- 初始化数据

USE anan_db;

-- 插入测试用户
INSERT INTO `user` (`openid`, `nickname`, `avatar_url`, `is_vip`, `reminder_hours`, `status`) VALUES
('test_openid_1', '测试用户1', 'https://example.com/avatar1.jpg', 1, 48, 1),
('test_openid_2', '测试用户2', 'https://example.com/avatar2.jpg', 0, 48, 1);

-- 插入测试守护者
INSERT INTO `guardian` (`user_id`, `name`, `phone`, `authorized`, `sort_order`) VALUES
(1, '爸爸', '13800138001', 1, 1),
(1, '妈妈', '13800138002', 1, 2);

-- 插入测试报到记录
INSERT INTO `check_in_record` (`user_id`, `check_in_date`, `check_in_time`, `status`, `remark`) VALUES
(1, CURDATE(), CURTIME(), 'safe', '今天很好'),
(1, DATE_SUB(CURDATE(), INTERVAL 1 DAY), '08:30:00', 'safe', NULL),
(1, DATE_SUB(CURDATE(), INTERVAL 2 DAY), '09:00:00', 'tired', '有点累');
