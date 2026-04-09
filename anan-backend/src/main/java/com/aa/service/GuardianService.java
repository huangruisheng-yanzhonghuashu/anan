package com.aa.service;

import com.aa.common.BusinessException;
import com.aa.entity.Guardian;
import com.aa.entity.User;
import com.aa.mapper.GuardianMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 守护者服务
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class GuardianService {

    private final GuardianMapper guardianMapper;
    private final UserService userService;

    /**
     * 查询用户的守护者列表
     */
    public List<Guardian> listByUserId(Long userId) {
        return guardianMapper.selectByUserId(userId);
    }

    /**
     * 添加守护者
     */
    @Transactional(rollbackFor = Exception.class)
    public void addGuardian(Long userId, Guardian guardian) {
        // 检查用户是否是会员
        User user = userService.getById(userId);
        if (user == null || user.getIsVip() == 0) {
            throw new BusinessException("只有会员才能添加守护者");
        }

        // 检查守护者数量
        int count = guardianMapper.countByUserId(userId);
        if (count >= 2) {
            throw new BusinessException("最多只能添加2位守护者");
        }

        guardian.setUserId(userId);
        guardian.setSortOrder(count + 1);
        guardianMapper.insert(guardian);
        log.info("添加守护者成功: userId={}, name={}", userId, guardian.getName());
    }

    /**
     * 更新守护者
     */
    @Transactional(rollbackFor = Exception.class)
    public void updateGuardian(Long userId, Guardian guardian) {
        Guardian exist = guardianMapper.selectById(guardian.getId());
        if (exist == null || !exist.getUserId().equals(userId)) {
            throw new BusinessException("守护者不存在");
        }
        guardianMapper.update(guardian);
    }

    /**
     * 删除守护者
     */
    @Transactional(rollbackFor = Exception.class)
    public void deleteGuardian(Long userId, Long guardianId) {
        Guardian exist = guardianMapper.selectById(guardianId);
        if (exist == null || !exist.getUserId().equals(userId)) {
            throw new BusinessException("守护者不存在");
        }
        guardianMapper.deleteById(guardianId);
    }

    /**
     * 获取守护者数量
     */
    public int countByUserId(Long userId) {
        return guardianMapper.countByUserId(userId);
    }
}
