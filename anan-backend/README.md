# 安安后端服务

## 技术栈

- Spring Boot 3.2.0
- MyBatis 3.0.3
- MySQL 8.0
- Druid 1.2.20
- Redis
- JDK 17

## 项目结构

```
anan-backend/
├── src/main/java/com/aa/
│   ├── AnanBackendApplication.java    # 启动类
│   ├── config/                        # 配置类
│   │   ├── CorsConfig.java
│   │   └── MybatisPlusConfig.java
│   ├── common/                        # 通用类
│   │   ├── Result.java               # 统一响应
│   │   ├── PageResult.java           # 分页响应
│   │   ├── BusinessException.java    # 业务异常
│   │   └── GlobalExceptionHandler.java # 全局异常处理
│   ├── entity/                        # 实体类
│   │   ├── User.java
│   │   ├── Guardian.java
│   │   ├── CheckInRecord.java
│   │   └── EmergencyRecord.java
│   ├── mapper/                        # Mapper接口
│   │   ├── UserMapper.java
│   │   ├── GuardianMapper.java
│   │   ├── CheckInRecordMapper.java
│   │   └── EmergencyRecordMapper.java
│   ├── service/                       # 服务层
│   │   ├── UserService.java
│   │   ├── GuardianService.java
│   │   ├── CheckInService.java
│   │   └── EmergencyService.java
│   └── controller/                    # 控制层
│       ├── UserController.java
│       ├── GuardianController.java
│       ├── CheckInController.java
│       ├── EmergencyController.java
│       └── HealthController.java
├── src/main/resources/
│   ├── mapper/                        # Mapper XML
│   ├── db/                            # 数据库脚本
│   │   ├── schema.sql                # 建表脚本
│   │   └── data.sql                  # 初始化数据
│   └── application.yml               # 配置文件
└── pom.xml
```

## 快速开始

### 1. 数据库准备

```bash
# 登录MySQL
mysql -u root -p

# 执行建表脚本
source src/main/resources/db/schema.sql

# 插入测试数据（可选）
source src/main/resources/db/data.sql
```

### 2. 修改配置

编辑 `src/main/resources/application.yml`：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/anan_db?useUnicode=true&characterEncoding=utf-8&useSSL=false&serverTimezone=Asia/Shanghai
    username: your_username
    password: your_password
  redis:
    host: localhost
    port: 6379
```

### 3. 运行项目

```bash
# 方式1：Maven命令
mvn spring-boot:run

# 方式2：IDE运行
直接运行 AnanBackendApplication 主类

# 方式3：打包运行
mvn clean package
java -jar target/anan-backend-1.0.0-SNAPSHOT.jar
```

### 4. 访问服务

- 健康检查: http://localhost:8080/api/health
- Druid监控: http://localhost:8080/api/druid (admin/admin123)

## API 文档

### 用户接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /user/{id} | 根据ID查询用户 |
| GET | /user/openid/{openid} | 根据openid查询用户 |
| POST | /user/login | 微信登录 |
| PUT | /user/{id} | 更新用户信息 |
| GET | /user/list | 查询所有用户 |
| POST | /user/{id}/vip | 升级会员 |

### 守护者接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /guardian/list/{userId} | 查询守护者列表 |
| POST | /guardian/add/{userId} | 添加守护者 |
| PUT | /guardian/update/{userId} | 更新守护者 |
| DELETE | /guardian/delete/{userId}/{guardianId} | 删除守护者 |
| GET | /guardian/count/{userId} | 统计守护者数量 |

### 报到接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /checkin/today/{userId} | 查询今日报到 |
| GET | /checkin/recent/{userId} | 查询最近报到记录 |
| GET | /checkin/month/{userId} | 查询某月报到记录 |
| POST | /checkin/{userId} | 报到 |
| GET | /checkin/stats/{userId} | 获取报到统计 |

### 紧急求助接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /emergency/{userId} | 发起紧急求助 |
| GET | /emergency/list/{userId} | 查询求助记录 |
| POST | /emergency/handle/{recordId} | 处理求助 |
| GET | /emergency/pending | 查询待处理求助 |

## 配置文件说明

### 多环境配置

- `dev`：开发环境（默认）
- `prod`：生产环境

切换环境：
```bash
java -jar anan-backend.jar --spring.profiles.active=prod
```

### Druid监控

- URL: http://localhost:8080/api/druid
- 用户名: admin
- 密码: admin123

## 注意事项

1. 确保MySQL 8.0已安装并运行
2. 确保Redis已安装并运行（可选，用于缓存）
3. 修改配置文件中的数据库连接信息
4. 生产环境请修改Druid监控密码
