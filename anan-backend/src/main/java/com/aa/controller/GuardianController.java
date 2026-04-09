package com.aa.controller;

import com.aa.common.Result;
import com.aa.entity.Guardian;
import com.aa.service.GuardianService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 守护者Controller
 */
@RestController
@RequestMapping("/guardian")
@RequiredArgsConstructor
public class GuardianController {

    private final GuardianService guardianService;

    /**
     * 查询用户守护者列表
     */
    @GetMapping("/list/{userId}")
    public Result<List<Guardian>> listByUserId(@PathVariable Long userId) {
        List<Guardian> list = guardianService.listByUserId(userId);
        return Result.success(list);
    }

    /**
     * 添加守护者
     */
    @PostMapping("/add/{userId}")
    public Result<Void> add(@PathVariable Long userId, @RequestBody Guardian guardian) {
        guardianService.addGuardian(userId, guardian);
        return Result.success("添加成功");
    }

    /**
     * 更新守护者
     */
    @PutMapping("/update/{userId}")
    public Result<Void> update(@PathVariable Long userId, @RequestBody Guardian guardian) {
        guardianService.updateGuardian(userId, guardian);
        return Result.success("更新成功");
    }

    /**
     * 删除守护者
     */
    @DeleteMapping("/delete/{userId}/{guardianId}")
    public Result<Void> delete(@PathVariable Long userId, @PathVariable Long guardianId) {
        guardianService.deleteGuardian(userId, guardianId);
        return Result.success("删除成功");
    }

    /**
     * 统计守护者数量
     */
    @GetMapping("/count/{userId}")
    public Result<Integer> count(@PathVariable Long userId) {
        int count = guardianService.countByUserId(userId);
        return Result.success(count);
    }
}
