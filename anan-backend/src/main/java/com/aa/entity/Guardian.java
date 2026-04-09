package com.aa.entity;

import lombok.Data;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * 守护者实体
 */
@Data
public class Guardian implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 守护者ID
     */
    private Long id;

    /**
     * 用户ID
     */
    private Long userId;

    /**
     * 称呼
     */
    private String name;

    /**
     * 手机号
     */
    private String phone;

    /**
     * 是否已获得授权 0-否 1-是
     */
    private Integer authorized;

    /**
     * 排序
     */
    private Integer sortOrder;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    private LocalDateTime updateTime;
}
