package com.aa.entity;

import lombok.Data;

import java.io.Serializable;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

/**
 * 报到记录实体
 */
@Data
public class CheckInRecord implements Serializable {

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
     * 报到日期
     */
    private LocalDate checkInDate;

    /**
     * 报到时间
     */
    private LocalTime checkInTime;

    /**
     * 状态 safe-平安 tired-疲惫 danger-求助
     */
    private String status;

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
     * 备注
     */
    private String remark;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;
}
