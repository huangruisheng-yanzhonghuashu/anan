package com.aa.service;

import com.aa.common.BusinessException;
import com.aa.entity.EmergencyRecord;
import com.aa.entity.Guardian;
import com.aa.entity.User;
import com.aa.mapper.EmergencyRecordMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 紧急求助服务
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class EmergencyService {

    private final EmergencyRecordMapper emergencyRecordMapper;
    private final UserService userService;
    private final GuardianService guardianService;

    /**
     * 发起紧急求助
     */
    @Transactional(rollbackFor = Exception.class)
    public EmergencyRecord createEmergency(Long userId, Double latitude, Double longitude, String address) {
        // 检查用户是否是会员
        User user = userService.getById(userId);
        if (user == null || user.getIsVip() == 0) {
            throw new BusinessException("只有会员才能使用紧急求助功能");
        }

        // 检查是否有守护者
        List<Guardian> guardians = guardianService.listByUserId(userId);
        if (guardians.isEmpty()) {
            throw new BusinessException("请先设置守护者");
        }

        // 创建求助记录
        EmergencyRecord record = new EmergencyRecord();
        record.setUserId(userId);
        record.setLatitude(latitude);
        record.setLongitude(longitude);
        record.setAddress(address);
        emergencyRecordMapper.insert(record);

        // TODO: 发送短信通知守护者
        log.info("紧急求助已创建: userId={}, recordId={}, 守护者数量={}", userId, record.getId(), guardians.size());

        return record;
    }

    /**
     * 查询用户求助记录
     */
    public List<EmergencyRecord> listByUserId(Long userId, Integer limit) {
        return emergencyRecordMapper.selectByUserId(userId, limit);
    }

    /**
     * 处理求助
     */
    @Transactional(rollbackFor = Exception.class)
    public void handleEmergency(Long recordId, String remark) {
        EmergencyRecord record = emergencyRecordMapper.selectById(recordId);
        if (record == null) {
            throw new BusinessException("求助记录不存在");
        }

        record.setStatus(1);
        record.setHandleTime(LocalDateTime.now());
        record.setHandleRemark(remark);
        emergencyRecordMapper.updateStatus(record);

        log.info("求助已处理: recordId={}", recordId);
    }

    /**
     * 查询待处理求助
     */
    public List<EmergencyRecord> listPending() {
        return emergencyRecordMapper.selectPending();
    }
}
