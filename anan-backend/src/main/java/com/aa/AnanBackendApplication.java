package com.aa;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

/**
 * 安安后端服务启动类
 */
@SpringBootApplication
@EnableCaching
public class AnanBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(AnanBackendApplication.class, args);
    }
}
