package com.aa.controller;

import com.aa.common.Result;
import com.aa.entity.EmergencyRecord;
import com.aa.service.EmergencyService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 紧急求助Controller
 */
@RestController
@RequestMapping("/emergency")
@RequiredArgsConstructor
public class EmergencyController {

    private final EmergencyService emergencyService;

    /**
     * 发起紧急求助
     */
    @PostMapping("/{userId}")
    public Result<EmergencyRecord> create(@PathVariable Long userId,
                                          @RequestParam(required = false) Double latitude,
                                          @RequestParam(required = false) Double longitude,
                                          @RequestParam(required = false) String address) {
        EmergencyRecord record = emergencyService.createEmergency(userId, latitude, longitude, address);
        return Result.success("求助已发起", record);
    }

    /**
     * 查询用户求助记录
     */
    @GetMapping("/list/{userId}")
    public Result<List<EmergencyRecord>> listByUserId(@PathVariable Long userId,
                                                       @RequestParam(defaultValue = "10") Integer limit) {
        List<EmergencyRecord> list = emergencyService.listByUserId(userId, limit);
        return Result.success(list);
    }

    /**
     * 处理求助
     */
    @PostMapping("/handle/{recordId}")
    public Result<Void> handle(@PathVariable Long recordId, @RequestParam String remark) {
        emergencyService.handleEmergency(recordId, remark);
        return Result.success("处理成功");
    }

    /**
     * 查询待处理求助
     */
    @GetMapping("/pending")
    public Result<List<EmergencyRecord>> listPending() {
        List<EmergencyRecord> list = emergencyService.listPending();
        return Result.success(list);
    }
}
