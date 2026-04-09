package com.aa.mapper;

import com.aa.entity.Guardian;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 守护者Mapper
 */
@Mapper
public interface GuardianMapper {

    /**
     * 根据ID查询
     */
    Guardian selectById(Long id);

    /**
     * 根据用户ID查询守护者列表
     */
    List<Guardian> selectByUserId(Long userId);

    /**
     * 插入
     */
    int insert(Guardian guardian);

    /**
     * 更新
     */
    int update(Guardian guardian);

    /**
     * 删除
     */
    int deleteById(Long id);

    /**
     * 根据用户ID删除
     */
    int deleteByUserId(Long userId);

    /**
     * 统计用户守护者数量
     */
    int countByUserId(Long userId);

    /**
     * 批量插入
     */
    int batchInsert(@Param("list") List<Guardian> list);
}
