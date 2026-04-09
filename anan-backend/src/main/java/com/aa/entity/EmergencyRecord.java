package com.aa.entity;

import lombok.Data;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * 紧急求助记录实体
 */
@Data
public class EmergencyRecord implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 记录ID
     */
    private Long id;

    /**
     * 用户ID
     */
    private Long userId;

    /**
     * 位置纬度
     */
    private Double latitude;

    /**
     * 位置经度
     */
    private Double longitude;

    /**
     * 位置地址
     */
    private String address;

    /**
     * 状态 0-处理中 1-已处理
     */
    private Integer status;

    /**
     * 处理时间
     */
    private LocalDateTime handleTime;

    /**
     * 处理备注
     */
    private String handleRemark;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;
}
