package com.aa.mapper;

import com.aa.entity.CheckInRecord;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDate;
import java.util.List;

/**
 * 报到记录Mapper
 */
@Mapper
public interface CheckInRecordMapper {

    /**
     * 根据ID查询
     */
    CheckInRecord selectById(Long id);

    /**
     * 根据用户ID和日期查询
     */
    CheckInRecord selectByUserIdAndDate(@Param("userId") Long userId, @Param("date") LocalDate date);

    /**
     * 查询用户最近报到记录
     */
    List<CheckInRecord> selectRecentByUserId(@Param("userId") Long userId, @Param("limit") Integer limit);

    /**
     * 查询用户某月报到记录
     */
    List<CheckInRecord> selectByUserIdAndMonth(@Param("userId") Long userId, @Param("year") Integer year, @Param("month") Integer month);

    /**
     * 插入
     */
    int insert(CheckInRecord record);

    /**
     * 更新
     */
    int update(CheckInRecord record);

    /**
     * 删除
     */
    int deleteById(Long id);

    /**
     * 统计用户报到天数
     */
    int countByUserId(Long userId);

    /**
     * 统计用户平安天数
     */
    int countSafeDaysByUserId(Long userId);
}
