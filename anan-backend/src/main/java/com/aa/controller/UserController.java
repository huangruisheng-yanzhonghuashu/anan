package com.aa.controller;

import com.aa.common.Result;
import com.aa.entity.User;
import com.aa.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 用户Controller
 */
@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /**
     * 根据ID查询用户
     */
    @GetMapping("/{id}")
    public Result<User> getById(@PathVariable Long id) {
        User user = userService.getById(id);
        if (user == null) {
            return Result.notFound("用户不存在");
        }
        return Result.success(user);
    }

    /**
     * 根据openid查询用户
     */
    @GetMapping("/openid/{openid}")
    public Result<User> getByOpenid(@PathVariable String openid) {
        User user = userService.getByOpenid(openid);
        if (user == null) {
            return Result.notFound("用户不存在");
        }
        return Result.success(user);
    }

    /**
     * 微信登录
     */
    @PostMapping("/login")
    public Result<User> login(@RequestParam String openid,
                              @RequestParam String nickname,
                              @RequestParam String avatarUrl) {
        User user = userService.createOrUpdateUser(openid, nickname, avatarUrl);
        return Result.success("登录成功", user);
    }

    /**
     * 更新用户信息
     */
    @PutMapping("/{id}")
    public Result<Void> update(@PathVariable Long id, @RequestBody User user) {
        user.setId(id);
        userService.updateUser(user);
        return Result.success("更新成功");
    }

    /**
     * 查询所有用户
     */
    @GetMapping("/list")
    public Result<List<User>> list() {
        List<User> list = userService.listAll();
        return Result.success(list);
    }

    /**
     * 升级会员
     */
    @PostMapping("/{id}/vip")
    public Result<Void> upgradeVip(@PathVariable Long id, @RequestParam Integer days) {
        userService.upgradeVip(id, days);
        return Result.success("升级成功");
    }
}
