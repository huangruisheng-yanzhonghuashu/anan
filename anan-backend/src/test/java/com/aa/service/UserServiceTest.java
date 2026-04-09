package com.aa.service;

import com.aa.entity.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class UserServiceTest {

    @Autowired
    private UserService userService;

    @Test
    void testCreateOrUpdateUser() {
        String openid = "test_openid_new";
        String nickname = "新用户";
        String avatarUrl = "https://example.com/avatar.jpg";

        User user = userService.createOrUpdateUser(openid, nickname, avatarUrl);

        assertNotNull(user);
        assertEquals(openid, user.getOpenid());
        assertEquals(nickname, user.getNickname());
        assertEquals(0, user.getIsVip());
    }

    @Test
    void testGetByOpenid() {
        String openid = "test_openid_1";
        User user = userService.getByOpenid(openid);

        assertNotNull(user);
        assertEquals(openid, user.getOpenid());
    }
}
