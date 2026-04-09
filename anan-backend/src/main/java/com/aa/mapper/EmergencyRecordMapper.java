package com.aa.mapper;

import com.aa.entity.EmergencyRecord;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 紧急求助记录Mapper
 */
@Mapper
public interface EmergencyRecordMapper {

    /**
     * 根据ID查询
     */
    EmergencyRecord selectById(Long id);

    /**
     * 根据用户ID查询列表
     */
    List<EmergencyRecord> selectByUserId(@Param("userId") Long userId, @Param("limit") Integer limit);

    /**
     * 插入
     */
    int insert(EmergencyRecord record);

    /**
     * 更新状态
     */
    int updateStatus(EmergencyRecord record);

    /**
     * 查询待处理的求助记录
     */
    List<EmergencyRecord> selectPending();
}
