package com.aa.service;

import com.aa.common.BusinessException;
import com.aa.entity.User;
import com.aa.mapper.UserMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 用户服务
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserMapper userMapper;

    /**
     * 根据ID查询用户
     */
    public User getById(Long id) {
        return userMapper.selectById(id);
    }

    /**
     * 根据openid查询用户
     */
    public User getByOpenid(String openid) {
        return userMapper.selectByOpenid(openid);
    }

    /**
     * 创建或更新用户（微信登录）
     */
    @Transactional(rollbackFor = Exception.class)
    public User createOrUpdateUser(String openid, String nickname, String avatarUrl) {
        User user = userMapper.selectByOpenid(openid);
        if (user == null) {
            user = new User();
            user.setOpenid(openid);
            user.setNickname(nickname);
            user.setAvatarUrl(avatarUrl);
            user.setIsVip(0);
            user.setReminderHours(48);
            user.setStatus(1);
            userMapper.insert(user);
            log.info("创建新用户: openid={}", openid);
        } else {
            user.setNickname(nickname);
            user.setAvatarUrl(avatarUrl);
            userMapper.update(user);
        }
        return user;
    }

    /**
     * 更新用户信息
     */
    @Transactional(rollbackFor = Exception.class)
    public void updateUser(User user) {
        int rows = userMapper.update(user);
        if (rows == 0) {
            throw new BusinessException("用户不存在");
        }
    }

    /**
     * 更新会员信息
     */
    @Transactional(rollbackFor = Exception.class)
    public void upgradeVip(Long userId, Integer days) {
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BusinessException("用户不存在");
        }

        LocalDateTime now = LocalDateTime.now();
        LocalDateTime expireTime = user.getVipExpireTime();

        if (expireTime == null || expireTime.isBefore(now)) {
            expireTime = now.plusDays(days);
        } else {
            expireTime = expireTime.plusDays(days);
        }

        user.setIsVip(1);
        user.setVipExpireTime(expireTime);
        userMapper.update(user);
    }

    /**
     * 检查并更新会员状态
     */
    @Transactional(rollbackFor = Exception.class)
    public void checkVipStatus(Long userId) {
        User user = userMapper.selectById(userId);
        if (user == null || user.getIsVip() == 0) {
            return;
        }

        if (user.getVipExpireTime() != null && user.getVipExpireTime().isBefore(LocalDateTime.now())) {
            user.setIsVip(0);
            userMapper.update(user);
            log.info("用户会员已过期: userId={}", userId);
        }
    }

    /**
     * 更新报到时间
     */
    @Transactional(rollbackFor = Exception.class)
    public void updateLastCheckInTime(Long userId) {
        User user = new User();
        user.setId(userId);
        user.setLastCheckInTime(LocalDateTime.now());
        userMapper.update(user);
    }

    /**
     * 查询所有用户
     */
    public List<User> listAll() {
        return userMapper.selectAll();
    }
}
