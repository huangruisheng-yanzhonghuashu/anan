package com.aa.mapper;

import com.aa.entity.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 用户Mapper
 */
@Mapper
public interface UserMapper {

    /**
     * 根据ID查询用户
     */
    User selectById(Long id);

    /**
     * 根据openid查询用户
     */
    User selectByOpenid(String openid);

    /**
     * 插入用户
     */
    int insert(User user);

    /**
     * 更新用户
     */
    int update(User user);

    /**
     * 删除用户
     */
    int deleteById(Long id);

    /**
     * 查询所有用户
     */
    List<User> selectAll();

    /**
     * 根据ID列表查询用户
     */
    List<User> selectByIds(@Param("ids") List<Long> ids);
}
