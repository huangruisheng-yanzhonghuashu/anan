package com.aa.controller;

import com.aa.common.Result;
import com.aa.entity.CheckInRecord;
import com.aa.service.CheckInService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 报到Controller
 */
@RestController
@RequestMapping("/checkin")
@RequiredArgsConstructor
public class CheckInController {

    private final CheckInService checkInService;

    /**
     * 查询今日报到记录
     */
    @GetMapping("/today/{userId}")
    public Result<CheckInRecord> getToday(@PathVariable Long userId) {
        CheckInRecord record = checkInService.getTodayRecord(userId);
        return Result.success(record);
    }

    /**
     * 查询最近报到记录
     */
    @GetMapping("/recent/{userId}")
    public Result<List<CheckInRecord>> getRecent(@PathVariable Long userId,
                                                  @RequestParam(defaultValue = "7") Integer limit) {
        List<CheckInRecord> list = checkInService.getRecentRecords(userId, limit);
        return Result.success(list);
    }

    /**
     * 查询某月报到记录
     */
    @GetMapping("/month/{userId}")
    public Result<List<CheckInRecord>> getMonth(@PathVariable Long userId,
                                                 @RequestParam Integer year,
                                                 @RequestParam Integer month) {
        List<CheckInRecord> list = checkInService.getMonthRecords(userId, year, month);
        return Result.success(list);
    }

    /**
     * 报到
     */
    @PostMapping("/{userId}")
    public Result<CheckInRecord> checkIn(@PathVariable Long userId,
                                          @RequestParam String status,
                                          @RequestParam(required = false) Double latitude,
                                          @RequestParam(required = false) Double longitude,
                                          @RequestParam(required = false) String address) {
        CheckInRecord record = checkInService.checkIn(userId, status, latitude, longitude, address);
        return Result.success("报到成功", record);
    }

    /**
     * 获取报到统计
     */
    @GetMapping("/stats/{userId}")
    public Result<CheckInService.CheckInStats> getStats(@PathVariable Long userId) {
        CheckInService.CheckInStats stats = checkInService.getStats(userId);
        return Result.success(stats);
    }
}
