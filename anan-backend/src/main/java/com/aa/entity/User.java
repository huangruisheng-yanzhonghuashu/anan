package com.aa.entity;

import lombok.Data;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * 用户实体
 */
@Data
public class User implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 用户ID
     */
    private Long id;

    /**
     * 微信openid
     */
    private String openid;

    /**
     * 微信unionid
     */
    private String unionid;

    /**
     * 昵称
     */
    private String nickname;

    /**
     * 头像URL
     */
    private String avatarUrl;

    /**
     * 手机号
     */
    private String phone;

    /**
     * 是否会员 0-否 1-是
     */
    private Integer isVip;

    /**
     * 会员到期时间
     */
    private LocalDateTime vipExpireTime;

    /**
     * 预警时长(小时) 48或72
     */
    private Integer reminderHours;

    /**
     * 备忘信息
     */
    private String memo;

    /**
     * 上次报到时间
     */
    private LocalDateTime lastCheckInTime;

    /**
     * 状态 0-禁用 1-正常
     */
    private Integer status;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    private LocalDateTime updateTime;
}
