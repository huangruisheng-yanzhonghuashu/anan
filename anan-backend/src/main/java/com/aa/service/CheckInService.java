package com.aa.service;

import com.aa.common.BusinessException;
import com.aa.entity.CheckInRecord;
import com.aa.mapper.CheckInRecordMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

/**
 * 报到服务
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class CheckInService {

    private final CheckInRecordMapper checkInRecordMapper;
    private final UserService userService;

    /**
     * 查询用户今日报到记录
     */
    public CheckInRecord getTodayRecord(Long userId) {
        return checkInRecordMapper.selectByUserIdAndDate(userId, LocalDate.now());
    }

    /**
     * 查询用户最近报到记录
     */
    public List<CheckInRecord> getRecentRecords(Long userId, Integer limit) {
        return checkInRecordMapper.selectRecentByUserId(userId, limit);
    }

    /**
     * 查询用户某月报到记录
     */
    public List<CheckInRecord> getMonthRecords(Long userId, Integer year, Integer month) {
        return checkInRecordMapper.selectByUserIdAndMonth(userId, year, month);
    }

    /**
     * 报到
     */
    @Transactional(rollbackFor = Exception.class)
    public CheckInRecord checkIn(Long userId, String status, Double latitude, Double longitude, String address) {
        LocalDate today = LocalDate.now();

        // 检查今日是否已报到
        CheckInRecord exist = checkInRecordMapper.selectByUserIdAndDate(userId, today);
        if (exist != null) {
            // 更新报到记录
            exist.setStatus(status);
            exist.setLatitude(latitude);
            exist.setLongitude(longitude);
            exist.setAddress(address);
            checkInRecordMapper.update(exist);
            log.info("更新报到记录: userId={}, status={}", userId, status);
            return exist;
        }

        // 创建新记录
        CheckInRecord record = new CheckInRecord();
        record.setUserId(userId);
        record.setCheckInDate(today);
        record.setCheckInTime(LocalTime.now());
        record.setStatus(status);
        record.setLatitude(latitude);
        record.setLongitude(longitude);
        record.setAddress(address);
        checkInRecordMapper.insert(record);

        // 更新用户最后报到时间
        userService.updateLastCheckInTime(userId);

        log.info("创建报到记录: userId={}, status={}", userId, status);
        return record;
    }

    /**
     * 获取用户报到统计
     */
    public CheckInStats getStats(Long userId) {
        int totalDays = checkInRecordMapper.countByUserId(userId);
        int safeDays = checkInRecordMapper.countSafeDaysByUserId(userId);

        CheckInStats stats = new CheckInStats();
        stats.setTotalDays(totalDays);
        stats.setSafeDays(safeDays);
        return stats;
    }

    /**
     * 报到统计DTO
     */
    @lombok.Data
    public static class CheckInStats {
        private Integer totalDays;
        private Integer safeDays;
    }
}
