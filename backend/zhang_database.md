# 姓名：张钧乔| 学号：24002100213 | 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash

# 数据库记录（只追加，不覆盖）

> 说明：本文档按执行顺序记录所有建表、改表与测试数据 SQL，仅凭本文件即可在新机器上完整重建数据库。

## 2026-11-30 14:31:30

初始化阶段暂未建表，后续按业务需求追加建表与测试数据 SQL。

```sql
-- 创建项目数据库
CREATE DATABASE IF NOT EXISTS zhang_damai
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE zhang_damai;
```

## 2026-12-02 08:44:33

补录科技新闻表 `zhang_news`（该表此前已存在，此处记录其完整建表语句与测试数据，保证仅凭本文件可重建）。

```sql
USE zhang_damai;

-- 创建科技新闻表
CREATE TABLE IF NOT EXISTS `zhang_news` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '新闻主键',
  `zhang_title` varchar(120) NOT NULL COMMENT '新闻标题',
  `zhang_summary` varchar(255) NOT NULL DEFAULT '' COMMENT '新闻摘要',
  `zhang_author` varchar(40) NOT NULL DEFAULT '张钧乔' COMMENT '作者',
  `zhang_source` varchar(60) NOT NULL DEFAULT '' COMMENT '来源',
  `zhang_category` varchar(30) NOT NULL DEFAULT '科技' COMMENT '分类',
  `zhang_views` int unsigned NOT NULL DEFAULT '0' COMMENT '阅读量',
  `zhang_publish_time` datetime NOT NULL COMMENT '发布时间',
  PRIMARY KEY (`zhang_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='科技新闻表';

-- 测试数据（8 条）
INSERT IGNORE INTO `zhang_news`
  (`zhang_id`, `zhang_title`, `zhang_summary`, `zhang_author`, `zhang_source`, `zhang_category`, `zhang_views`, `zhang_publish_time`)
VALUES
  (1, '国产大模型发布多模态推理新版本', '新一代国产大模型支持图文混合推理，在数学与代码任务上表现提升明显，并开放了开发者调用接口。', '张钧乔', '科技日报', '人工智能', 1286, '2026-11-08 09:30:00'),
  (2, '3nm 工艺芯片量产良率突破八成', '国内晶圆厂宣布 3nm 工艺试产良率超过 80%，首批芯片已交付移动设备客户。', '张钧乔', '半导体观察', '芯片制造', 964, '2026-11-07 14:10:00'),
  (3, '低轨卫星互联网完成首次全球组网测试', '由数百颗低轨卫星组成的星座完成全球通信测试，偏远地区时延降至 30 毫秒以内。', '张钧乔', '航天快讯', '航天通信', 1532, '2026-11-06 10:45:00'),
  (4, '固态电池能量密度提升至 400Wh/kg', '新型固态电解质方案通过中试验证，电池能量密度达到 400Wh/kg，循环寿命超过 2000 次。', '张钧乔', '新能源前沿', '新能源', 1105, '2026-11-05 16:20:00'),
  (5, '开源操作系统发布 6.0 版本内核', '新版本内核优化了调度算法与文件系统性能，服务器场景下吞吐提升约 15%。', '张钧乔', '开源社区', '操作系统', 738, '2026-11-04 11:00:00'),
  (6, '智能眼镜实现全天候实时翻译', '新款智能眼镜支持 40 种语言实时翻译，续航提升至 10 小时，重量减轻至 48 克。', '张钧乔', '消费电子报', '消费电子', 1420, '2026-11-03 15:35:00'),
  (7, '自动驾驶路测里程突破千万公里', '国内自动驾驶企业累计路测里程突破一千万公里，城市复杂路况接管率下降四成。', '张钧乔', '智能出行', '自动驾驶', 892, '2026-11-02 09:15:00'),
  (8, '量子计算原型机完成 200 比特纠缠', '科研团队实现 200 比特超导量子纠缠，关键门操作保真度达到 99.2%。', '张钧乔', '科学在线', '量子计算', 1764, '2026-11-01 13:40:00');
```

## 2026-12-02 08:49:38

新建演出图文表 `zhang_show_photo`，并插入 8 条测试数据（封面图为 AI 生成图链接）。

```sql
USE zhang_damai;

-- 创建演出图文表
CREATE TABLE IF NOT EXISTS `zhang_show_photo` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '图文主键',
  `zhang_title` varchar(100) NOT NULL COMMENT '演出名称',
  `zhang_intro` varchar(255) NOT NULL DEFAULT '' COMMENT '简介',
  `zhang_image` varchar(500) NOT NULL DEFAULT '' COMMENT '封面图链接',
  `zhang_category` varchar(30) NOT NULL DEFAULT '演唱会' COMMENT '分类',
  `zhang_city` varchar(30) NOT NULL DEFAULT '北京' COMMENT '城市',
  `zhang_venue` varchar(60) NOT NULL DEFAULT '' COMMENT '场馆',
  `zhang_price` int unsigned NOT NULL DEFAULT 0 COMMENT '最低票价（元）',
  `zhang_publish_time` datetime NOT NULL COMMENT '发布时间',
  PRIMARY KEY (`zhang_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='演出图文表';

-- 测试数据（8 条，封面图为 AI 生成图链接）
INSERT IGNORE INTO `zhang_show_photo`
  (`zhang_id`, `zhang_title`, `zhang_intro`, `zhang_image`, `zhang_category`, `zhang_city`, `zhang_venue`, `zhang_price`, `zhang_publish_time`)
VALUES
  (1, '星河巡回演唱会·北京站', '全新舞台设计融合灯光矩阵与升降机关，带来沉浸式视听体验。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=concert%20stage%20with%20pink%20and%20blue%20neon%20lights%2C%20singer%20silhouette%2C%20crowd%20holding%20light%20sticks%2C%20cinematic%20photography&image_size=landscape_4_3', '演唱会', '北京', '国家体育场（鸟巢）', 380, '2026-11-28 10:00:00'),
  (2, '时光音乐会·上海站', '以钢琴与弦乐为主的治愈系现场，重温经典旋律。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=acoustic%20concert%20stage%20with%20warm%20golden%20lighting%2C%20grand%20piano%2C%20intimate%20atmosphere%2C%20soft%20bokeh&image_size=landscape_4_3', '演唱会', '上海', '梅赛德斯-奔驰文化中心', 480, '2026-11-26 14:30:00'),
  (3, '经典话剧《茶馆》复排', '老舍经典作品复排，三幕跨越半个世纪的时代浮沉。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20theater%20stage%2C%20vintage%20teahouse%20set%2C%20dramatic%20warm%20spotlight%2C%20actors%20in%20period%20costumes&image_size=landscape_4_3', '话剧', '北京', '首都剧场', 280, '2026-11-24 09:20:00'),
  (4, '悬疑话剧《雾中来客》', '密闭空间中的心理博弈，结局反转出人意料。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dark%20mystery%20theater%20stage%2C%20thick%20fog%2C%20single%20spotlight%2C%20tense%20cinematic%20atmosphere&image_size=landscape_4_3', '话剧', '上海', '上海大剧院', 320, '2026-11-22 16:40:00'),
  (5, '夏日星空音乐节', '连续三天三十组乐队，草原夜空下的音乐狂欢。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=outdoor%20music%20festival%20at%20night%2C%20colorful%20stage%20lights%2C%20excited%20crowd%2C%20starry%20sky%2C%20wide%20shot&image_size=landscape_4_3', '音乐节', '成都', '成都露天音乐公园', 260, '2026-11-20 11:10:00'),
  (6, '城市民谣音乐节', '民谣歌手集结，木吉他与人声的温柔午后。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=outdoor%20folk%20music%20festival%20in%20daytime%2C%20acoustic%20guitars%2C%20greenery%2C%20relaxed%20crowd%2C%20warm%20sunlight&image_size=landscape_4_3', '音乐节', '杭州', '杭州西湖文化广场', 198, '2026-11-18 15:00:00'),
  (7, '敦煌数字艺术展', '高精度壁画复刻与沉浸投影，重现丝路文明。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=immersive%20digital%20art%20exhibition%2C%20glowing%20projections%20of%20dunhuang%20murals%2C%20blue%20and%20gold%20light%2C%20futuristic%20gallery&image_size=landscape_4_3', '展览', '北京', '今日美术馆', 120, '2026-11-16 10:30:00'),
  (8, '未来科技互动展', '可触摸的全息交互装置，体验未来生活方式。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20interactive%20technology%20exhibition%20hall%2C%20holographic%20displays%2C%20neon%20blue%20lighting%2C%20people%20exploring&image_size=landscape_4_3', '展览', '深圳', '深圳会展中心', 150, '2026-11-14 13:50:00');
```

## 2026-12-07 10:20:00

新建演出票务核心业务表（zhang_show / zhang_session / zhang_order / zhang_favorite / zhang_comment），重建 zhang_user 种子用户（bcrypt 密码），并插入演出 20 条、场次 40 条、订单 20 条、收藏 30 条、评论 40 条测试数据。完整脚本同时保存为 backend/data/zhang_init.sql。

```sql

-- 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash
-- 大麦网票务平台数据库初始化脚本（仅 MySQL）
-- 执行顺序：建库 → 建表 → 重建用户 → 演出/场次 → 订单 → 收藏 → 评论

CREATE DATABASE IF NOT EXISTS `zhang_damai`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `zhang_damai`;

-- ============ 1. 演出表 ============
DROP TABLE IF EXISTS `zhang_show`;
CREATE TABLE `zhang_show` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '演出主键',
  `zhang_title` varchar(120) NOT NULL COMMENT '演出标题',
  `zhang_category` varchar(20) NOT NULL COMMENT '品类：演唱会/话剧/音乐剧/儿童剧/音乐会/展览',
  `zhang_city` varchar(20) NOT NULL COMMENT '城市',
  `zhang_venue` varchar(80) NOT NULL COMMENT '场馆',
  `zhang_show_time` datetime NOT NULL COMMENT '首场时间',
  `zhang_min_price` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '最低票价',
  `zhang_max_price` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '最高票价',
  `zhang_tags` varchar(120) NOT NULL DEFAULT '' COMMENT '标签，逗号分隔',
  `zhang_cover` varchar(200) NOT NULL DEFAULT '' COMMENT '封面图（本地路径）',
  `zhang_description` text COMMENT '演出简介',
  `zhang_artist` varchar(80) NOT NULL DEFAULT '' COMMENT '艺人/演出团体',
  `zhang_notice` text COMMENT '购票须知',
  `zhang_view_count` int unsigned NOT NULL DEFAULT '0' COMMENT '浏览量',
  `zhang_fav_count` int unsigned NOT NULL DEFAULT '0' COMMENT '收藏数',
  `zhang_order_count` int unsigned NOT NULL DEFAULT '0' COMMENT '订单数',
  `zhang_status` tinyint NOT NULL DEFAULT '1' COMMENT '1 上架 0 下架',
  `zhang_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`zhang_id`),
  KEY `idx_show_category` (`zhang_category`),
  KEY `idx_show_city` (`zhang_city`),
  KEY `idx_show_time` (`zhang_show_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='演出表';

-- ============ 2. 场次表 ============
DROP TABLE IF EXISTS `zhang_session`;
CREATE TABLE `zhang_session` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '场次主键',
  `zhang_show_id` int unsigned NOT NULL COMMENT '所属演出',
  `zhang_session_time` datetime NOT NULL COMMENT '开演时间',
  `zhang_price` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '该场次基准票价',
  `zhang_stock` int NOT NULL DEFAULT '100' COMMENT '余票数量',
  `zhang_status` tinyint NOT NULL DEFAULT '1' COMMENT '1 可售 0 停售',
  PRIMARY KEY (`zhang_id`),
  KEY `idx_session_show` (`zhang_show_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='演出场次表';

-- ============ 3. 订单表 ============
DROP TABLE IF EXISTS `zhang_order`;
CREATE TABLE `zhang_order` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '订单主键',
  `zhang_order_no` varchar(32) NOT NULL COMMENT '订单号',
  `zhang_user_id` int unsigned NOT NULL COMMENT '下单用户',
  `zhang_show_id` int unsigned NOT NULL COMMENT '演出',
  `zhang_session_id` int unsigned NOT NULL COMMENT '场次',
  `zhang_seats` varchar(255) NOT NULL DEFAULT '' COMMENT '座位，逗号分隔',
  `zhang_quantity` int NOT NULL DEFAULT '1' COMMENT '购票数量',
  `zhang_total_amount` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '订单总额',
  `zhang_status` varchar(10) NOT NULL DEFAULT '待支付' COMMENT '待支付/已支付/已取消',
  `zhang_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '下单时间',
  PRIMARY KEY (`zhang_id`),
  UNIQUE KEY `uk_order_no` (`zhang_order_no`),
  KEY `idx_order_user` (`zhang_user_id`),
  KEY `idx_order_show` (`zhang_show_id`),
  KEY `idx_order_created` (`zhang_created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单表';

-- ============ 4. 收藏表 ============
DROP TABLE IF EXISTS `zhang_favorite`;
CREATE TABLE `zhang_favorite` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '收藏主键',
  `zhang_user_id` int unsigned NOT NULL COMMENT '用户',
  `zhang_show_id` int unsigned NOT NULL COMMENT '演出',
  `zhang_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '收藏时间',
  PRIMARY KEY (`zhang_id`),
  UNIQUE KEY `uk_fav_user_show` (`zhang_user_id`, `zhang_show_id`),
  KEY `idx_fav_show` (`zhang_show_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='收藏表';

-- ============ 5. 评论表 ============
DROP TABLE IF EXISTS `zhang_comment`;
CREATE TABLE `zhang_comment` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '评论主键',
  `zhang_user_id` int unsigned NOT NULL COMMENT '用户',
  `zhang_show_id` int unsigned NOT NULL COMMENT '演出',
  `zhang_content` varchar(255) NOT NULL COMMENT '评论内容',
  `zhang_rating` tinyint unsigned NOT NULL DEFAULT '5' COMMENT '评分 1-5',
  `zhang_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '评论时间',
  PRIMARY KEY (`zhang_id`),
  KEY `idx_comment_show` (`zhang_show_id`),
  KEY `idx_comment_user` (`zhang_user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='演出评论表';

-- ============ 6. 用户数据（bcrypt 哈希：admin/admin123，其余 123456） ============
DELETE FROM `zhang_user`;
ALTER TABLE `zhang_user` AUTO_INCREMENT = 1;
INSERT INTO `zhang_user`
  (`zhang_id`, `zhang_username`, `zhang_nickname`, `zhang_password`, `zhang_salt`, `zhang_role`, `zhang_email`, `zhang_phone`, `zhang_status`, `zhang_last_login`, `zhang_created_at`)
VALUES
  (1, 'admin', '系统管理员', '$2b$10$KjDRwOLQ5Ed2U85QVEfKVO2cm0F1o1drV/6UlqiSboY6fqv6fWeq.', '', 'admin', 'admin@damai.cn', '13800000001', 1, '2026-12-07 09:00:00', '2026-11-20 10:00:00'),
  (2, 'zhangjunqiao', '张钧乔', '$2b$10$KjDRwOLQ5Ed2U85QVEfKVO2cm0F1o1drV/6UlqiSboY6fqv6fWeq.', '', 'admin', 'zhangjunqiao@damai.cn', '13800000002', 1, '2026-12-06 20:30:00', '2026-11-20 10:05:00'),
  (3, 'user1', '演出发烧友', '$2b$10$SSUykl14CGXg79jdQE0RvO5MVWfs8oJA8xyDz5i9knndjkDGVNqS6', '', 'user', 'user1@example.com', '13900000001', 1, '2026-12-06 21:10:00', '2026-11-21 09:00:00'),
  (4, 'user2', '剧迷小林', '$2b$10$SSUykl14CGXg79jdQE0RvO5MVWfs8oJA8xyDz5i9knndjkDGVNqS6', '', 'user', 'user2@example.com', '13900000002', 1, '2026-12-05 19:20:00', '2026-11-21 09:10:00'),
  (5, 'user3', '音乐节常客', '$2b$10$SSUykl14CGXg79jdQE0RvO5MVWfs8oJA8xyDz5i9knndjkDGVNqS6', '', 'user', 'user3@example.com', '13900000003', 1, '2026-12-04 18:00:00', '2026-11-22 09:00:00'),
  (6, 'user4', '看展爱好者', '$2b$10$SSUykl14CGXg79jdQE0RvO5MVWfs8oJA8xyDz5i9knndjkDGVNqS6', '', 'user', 'user4@example.com', '13900000004', 1, '2026-12-03 16:40:00', '2026-11-22 09:20:00'),
  (7, 'user5', '亲子观演', '$2b$10$SSUykl14CGXg79jdQE0RvO5MVWfs8oJA8xyDz5i9knndjkDGVNqS6', '', 'user', 'user5@example.com', '13900000005', 1, '2026-12-02 12:30:00', '2026-11-23 09:00:00'),
  (8, 'user6', '城市漫游者', '$2b$10$SSUykl14CGXg79jdQE0RvO5MVWfs8oJA8xyDz5i9knndjkDGVNqS6', '', 'user', 'user6@example.com', '13900000006', 1, NULL, '2026-11-24 09:00:00'),
  (9, 'user7', '深夜听歌', '$2b$10$SSUykl14CGXg79jdQE0RvO5MVWfs8oJA8xyDz5i9knndjkDGVNqS6', '', 'user', 'user7@example.com', '13900000007', 1, '2026-12-01 22:10:00', '2026-11-25 09:00:00');

-- ============ 7. 演出测试数据（20 条） ============
INSERT INTO `zhang_show`
  (`zhang_id`, `zhang_title`, `zhang_category`, `zhang_city`, `zhang_venue`, `zhang_show_time`, `zhang_min_price`, `zhang_max_price`, `zhang_tags`, `zhang_cover`, `zhang_description`, `zhang_artist`, `zhang_notice`, `zhang_view_count`, `zhang_fav_count`, `zhang_order_count`, `zhang_status`, `zhang_created_at`)
VALUES
  (1, '周深「深时深刻」世界巡回演唱会·上海站', '演唱会', '上海', '梅赛德斯-奔驰文化中心', '2026-12-20 19:30:00', 380.00, 1680.00, '流行,巡演,实力唱将', 'images/zhang_poster_1.jpg', '周深以清澈空灵的嗓音著称，本次巡演升级舞台机械与灯光矩阵，呈现《大鱼》《化身孤岛的鲸》等代表作，带来沉浸式视听体验。', '周深', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 18620, 326, 120, 1, '2026-11-25 10:00:00'),
  (2, '五月天「好好好想见到你」跨年演唱会·北京站', '演唱会', '北京', '国家体育场（鸟巢）', '2026-12-31 19:30:00', 355.00, 1555.00, '摇滚,乐队,跨年', 'images/zhang_poster_2.jpg', '华语摇滚天团五月天跨年开唱，全场大合唱陪你告别旧岁迎接新年，经典曲目与全新编曲一次听够。', '五月天', '跨年场次入场安检时间提前至 17:00；请勿携带荧光棒以外的发光道具；现场提供寄存服务。', 26480, 512, 210, 1, '2026-11-24 10:00:00'),
  (3, '林俊杰 JJ20 世界巡回演唱会·广州站', '演唱会', '广州', '广州体育馆', '2026-12-18 20:00:00', 380.00, 1580.00, '流行,情歌,巡演', 'images/zhang_poster_1.jpg', 'JJ 林俊杰携二十周年巡演登陆广州，钢琴弹唱与乐队现场结合，重现《江南》《修炼爱情》等经典情歌。', '林俊杰', '本场演出实行实名制购票，入场需携带本人身份证件；1.2 米以下儿童谢绝入场。', 15430, 288, 98, 1, '2026-11-23 10:00:00'),
  (4, '薛之谦「天外来物」巡回演唱会·成都站', '演唱会', '成都', '成都凤凰山体育公园', '2026-12-26 19:30:00', 317.00, 1317.00, '流行,情歌,热门', 'images/zhang_poster_1.jpg', '薛之谦用细腻歌词与舞台故事讲述平凡人的情感，全场灯光随旋律变换，打造温暖又热烈的夜晚。', '薛之谦', '请提前 90 分钟到场；场内禁止吸烟；散场请按工作人员指引有序离场。', 13290, 241, 86, 1, '2026-11-22 10:00:00'),
  (5, '李荣浩「纵横四海」巡回演唱会·杭州站', '演唱会', '杭州', '杭州奥体中心体育场', '2026-12-12 19:30:00', 280.00, 1280.00, '流行,创作歌手,巡演', 'images/zhang_poster_2.jpg', '创作歌手李荣浩带来《模特》《年少有为》等代表作，现场乐队与弦乐编制让经典作品焕发新声。', '李荣浩', '演出当日请携带购票时使用的身份证件；儿童一律凭票入场。', 11860, 196, 74, 1, '2026-11-21 10:00:00'),
  (6, '痛仰乐队「不要停止我的音乐」摇滚专场', '演唱会', '北京', '北京展览馆剧场', '2026-12-14 20:00:00', 199.00, 699.00, '摇滚,乐队,现场', 'images/zhang_poster_2.jpg', '痛仰乐队用最直接的现场表达摇滚的力量，从《公路之歌》到《西湖》，和乐迷一起唱到最后一秒。', '痛仰乐队', '本场为站席演出，请穿着舒适鞋服；场内禁止携带瓶装饮料。', 8640, 152, 63, 1, '2026-11-20 10:00:00'),
  (7, '经典话剧《雷雨》全新重排·上海站', '话剧', '上海', '上海大剧院', '2026-12-15 19:30:00', 180.00, 880.00, '经典,名著,话剧', 'images/zhang_poster_3.jpg', '曹禺经典名作《雷雨》全新重排，以现代舞台语汇重现周鲁两家三十年的恩怨纠葛，人物命运层层推进。', '上海话剧艺术中心', '演出时长约 150 分钟，含中场休息；1.2 米以下儿童谢绝入场；请准时入场，迟到观众需等待幕间。', 7930, 134, 52, 1, '2026-11-19 10:00:00'),
  (8, '赖声川话剧《暗恋桃花源》北京站', '话剧', '北京', '保利剧院', '2026-12-21 19:30:00', 280.00, 980.00, '喜剧,经典,赖声川', 'images/zhang_poster_3.jpg', '两个不相干的剧组争用同一舞台，悲喜交错的经典之作，在笑声与泪水中讲述错过的爱情与执念。', '表演工作坊', '演出全程禁止摄影摄像；剧场内请将手机调至静音；演出票遗失不补。', 9120, 178, 66, 1, '2026-11-18 10:00:00'),
  (9, '老舍经典话剧《茶馆》广州站', '话剧', '广州', '广州大剧院', '2027-01-03 19:30:00', 220.00, 880.00, '经典,老舍,京味', 'images/zhang_poster_3.jpg', '裕泰茶馆里三教九流来来往往，老舍用一间茶馆写尽半个世纪的时代变迁，京味台词耐人寻味。', '北京人民艺术剧院', '本场演出语言为普通话；请提前 30 分钟入场；场内提供中文字幕屏。', 6840, 121, 43, 1, '2026-11-17 10:00:00'),
  (10, '百老汇音乐剧《猫》中文版·上海站', '音乐剧', '上海', '上海文化广场', '2026-12-19 19:30:00', 280.00, 1280.00, '音乐剧,百老汇,经典', 'images/zhang_poster_4.jpg', '韦伯经典音乐剧《猫》中文版驻演上海，杰里科猫家族的舞会之夜，Memory 旋律响起时全场动容。', '中文版剧组', '演出时长约 140 分钟；请勿携带宠物入场；剧场内禁止饮食。', 14260, 264, 92, 1, '2026-11-16 10:00:00'),
  (11, '音乐剧《剧院魅影》巡演·北京站', '音乐剧', '北京', '天桥艺术中心', '2026-12-24 19:30:00', 380.00, 1580.00, '音乐剧,经典,浪漫', 'images/zhang_poster_4.jpg', '巴黎歌剧院的地下迷宫、神秘的面具与炽热的爱情，《剧院魅影》以恢弘舞美再现浪漫传奇。', '巡演剧组', '建议 8 岁以上观众观看；演出含烟雾与闪光效果；迟到观众需等待合适时机入场。', 16870, 302, 108, 1, '2026-11-15 10:00:00'),
  (12, '法语音乐剧《巴黎圣母院》成都站', '音乐剧', '成都', '四川大剧院', '2026-12-28 19:30:00', 280.00, 1180.00, '音乐剧,法语,名著', 'images/zhang_poster_4.jpg', '改编自雨果名著的法国音乐剧，摇滚与古典交织的旋律讲述卡西莫多与爱斯梅拉达的悲剧。', '法语原版剧组', '本场为法语演出，提供中文字幕；演出票不支持退换；请对号入座。', 10340, 187, 71, 1, '2026-11-14 10:00:00'),
  (13, '亲子儿童剧《小王子》上海站', '儿童剧', '上海', '上海儿童艺术剧场', '2026-12-13 10:30:00', 80.00, 380.00, '亲子,童话,儿童剧', 'images/zhang_poster_5.jpg', '改编自圣埃克苏佩里同名童话，用木偶与真人表演讲述小王子的星际旅行，适合 3-12 岁儿童观看。', '上海儿童艺术剧团', '儿童一律凭票入场；演出时长约 70 分钟无中场；剧场内请勿奔跑喧哗。', 7420, 158, 54, 1, '2026-11-13 10:00:00'),
  (14, '儿童剧《冰雪奇缘》欢乐版·北京站', '儿童剧', '北京', '中国儿童剧场', '2026-12-20 10:30:00', 100.00, 480.00, '亲子,童话,互动', 'images/zhang_poster_5.jpg', '艾莎与安娜的冰雪王国来到舞台，全场互动合唱与飘雪效果，让孩子在故事中感受勇气与爱。', '中国儿童艺术剧院', '建议 3 岁以上儿童观看；现场设亲子互动环节；请家长照看好随行儿童。', 8960, 176, 61, 1, '2026-11-12 10:00:00'),
  (15, '儿童剧《绿野仙踪》杭州站', '儿童剧', '杭州', '杭州大剧院', '2026-12-27 14:30:00', 80.00, 420.00, '亲子,冒险,童话', 'images/zhang_poster_5.jpg', '桃乐丝与稻草人、铁皮人、狮子一起踏上寻找勇气的旅程，色彩缤纷的舞台带孩子走进童话世界。', '杭州儿童艺术剧团', '演出时长约 80 分钟；请提前 20 分钟入场；场内禁止携带食品。', 6180, 132, 47, 1, '2026-11-11 10:00:00'),
  (16, '2027 新年交响音乐会·上海站', '音乐会', '上海', '上海交响乐团音乐厅', '2026-12-31 20:00:00', 280.00, 1280.00, '交响,新年,古典', 'images/zhang_poster_6.jpg', '上海交响乐团新年音乐会，施特劳斯家族圆舞曲与中外名曲轮番上演，在金色旋律中迎接新年。', '上海交响乐团', '请着正装出席；演出期间请勿使用闪光灯；1.2 米以下儿童谢绝入场。', 9760, 204, 69, 1, '2026-11-10 10:00:00'),
  (17, '维也纳童声合唱团新年音乐会·北京站', '音乐会', '北京', '国家大剧院音乐厅', '2027-01-02 19:30:00', 380.00, 1080.00, '合唱,古典,新年', 'images/zhang_poster_6.jpg', '拥有五百年历史的维也纳童声合唱团献唱新年音乐会，天籁童声演绎古典与民谣经典。', '维也纳童声合唱团', '本场演出谢绝 6 岁以下儿童入场；请保持安静；演出票一经售出不退不换。', 8340, 168, 58, 1, '2026-11-09 10:00:00'),
  (18, '久石让·宫崎骏动漫作品音乐会·广州站', '音乐会', '广州', '星海音乐厅', '2026-12-25 20:00:00', 180.00, 880.00, '动漫,经典,交响', 'images/zhang_poster_6.jpg', '交响乐团现场演奏《天空之城》《千与千寻》等经典配乐，搭配大屏动画片段，重温宫崎骏的奇幻世界。', '广州交响乐团', '演出时长约 100 分钟含中场；请勿录像；儿童凭票入场。', 12580, 236, 84, 1, '2026-11-08 10:00:00'),
  (19, '梵高沉浸式光影艺术展·上海站', '展览', '上海', '上海当代艺术博物馆', '2026-12-10 10:00:00', 120.00, 220.00, '艺术,光影,沉浸', 'images/zhang_poster_7.jpg', '以数字投影技术重现梵高《星月夜》《向日葵》等名作，360 度环绕光影空间带来沉浸式艺术体验。', '梵高博物馆授权', '展览开放时间 10:00-18:00（17:30 停止入场）；周一闭馆；展厅内请勿触碰投影设备。', 15640, 312, 96, 1, '2026-11-07 10:00:00'),
  (20, 'teamLab 无界美术馆沉浸展·成都站', '展览', '成都', '成都东郊记忆', '2026-12-11 10:00:00', 199.00, 299.00, '沉浸,数字艺术,亲子', 'images/zhang_poster_8.jpg', 'teamLab 打造的无界数字艺术空间，光影花朵随观众移动绽放，适合亲子与朋友一起探索拍照。', 'teamLab', '建议穿着浅色衣物便于拍照；场内部分区域光线较暗；请照看好随行儿童。', 18320, 348, 112, 1, '2026-11-06 10:00:00');

-- ============ 8. 场次测试数据（每场演出 2 个场次，共 40 条） ============
INSERT INTO `zhang_session` (`zhang_id`, `zhang_show_id`, `zhang_session_time`, `zhang_price`, `zhang_stock`, `zhang_status`) VALUES
  (1, 1, '2026-12-20 19:30:00', 380.00, 120, 1),
  (2, 1, '2026-12-21 19:30:00', 480.00, 86, 1),
  (3, 2, '2026-12-31 19:30:00', 355.00, 200, 1),
  (4, 2, '2027-01-01 19:30:00', 455.00, 150, 1),
  (5, 3, '2026-12-18 20:00:00', 380.00, 110, 1),
  (6, 3, '2026-12-19 20:00:00', 480.00, 92, 1),
  (7, 4, '2026-12-26 19:30:00', 317.00, 130, 1),
  (8, 4, '2026-12-27 19:30:00', 417.00, 105, 1),
  (9, 5, '2026-12-12 19:30:00', 280.00, 140, 1),
  (10, 5, '2026-12-13 19:30:00', 380.00, 118, 1),
  (11, 6, '2026-12-14 20:00:00', 199.00, 160, 1),
  (12, 6, '2026-12-15 20:00:00', 299.00, 132, 1),
  (13, 7, '2026-12-15 19:30:00', 180.00, 90, 1),
  (14, 7, '2026-12-16 19:30:00', 280.00, 72, 1),
  (15, 8, '2026-12-21 19:30:00', 280.00, 100, 1),
  (16, 8, '2026-12-22 19:30:00', 380.00, 84, 1),
  (17, 9, '2027-01-03 19:30:00', 220.00, 95, 1),
  (18, 9, '2027-01-04 19:30:00', 320.00, 76, 1),
  (19, 10, '2026-12-19 19:30:00', 280.00, 150, 1),
  (20, 10, '2026-12-20 19:30:00', 380.00, 126, 1),
  (21, 11, '2026-12-24 19:30:00', 380.00, 130, 1),
  (22, 11, '2026-12-25 19:30:00', 480.00, 108, 1),
  (23, 12, '2026-12-28 19:30:00', 280.00, 120, 1),
  (24, 12, '2026-12-29 19:30:00', 380.00, 98, 1),
  (25, 13, '2026-12-13 10:30:00', 80.00, 180, 1),
  (26, 13, '2026-12-13 15:30:00', 140.00, 160, 1),
  (27, 14, '2026-12-20 10:30:00', 100.00, 170, 1),
  (28, 14, '2026-12-20 15:30:00', 160.00, 148, 1),
  (29, 15, '2026-12-27 14:30:00', 80.00, 190, 1),
  (30, 15, '2026-12-27 19:30:00', 120.00, 165, 1),
  (31, 16, '2026-12-31 20:00:00', 280.00, 140, 1),
  (32, 16, '2027-01-01 20:00:00', 380.00, 115, 1),
  (33, 17, '2027-01-02 19:30:00', 380.00, 120, 1),
  (34, 17, '2027-01-03 19:30:00', 480.00, 100, 1),
  (35, 18, '2026-12-25 20:00:00', 180.00, 150, 1),
  (36, 18, '2026-12-26 20:00:00', 280.00, 128, 1),
  (37, 19, '2026-12-10 10:00:00', 120.00, 300, 1),
  (38, 19, '2026-12-11 10:00:00', 120.00, 280, 1),
  (39, 20, '2026-12-11 10:00:00', 199.00, 260, 1),
  (40, 20, '2026-12-12 10:00:00', 199.00, 240, 1);

-- ============ 9. 订单测试数据（20 条，覆盖近 7 天） ============
INSERT INTO `zhang_order`
  (`zhang_id`, `zhang_order_no`, `zhang_user_id`, `zhang_show_id`, `zhang_session_id`, `zhang_seats`, `zhang_quantity`, `zhang_total_amount`, `zhang_status`, `zhang_created_at`)
VALUES
  (1, 'DM2026120100001', 3, 1, 1, 'A区2排6座', 1, 380.00, '已支付', '2026-12-01 10:12:00'),
  (2, 'DM2026120100002', 4, 7, 13, 'B区5排3座,B区5排4座', 2, 360.00, '已支付', '2026-12-01 15:30:00'),
  (3, 'DM2026120100003', 5, 2, 3, 'C区8排12座', 1, 355.00, '待支付', '2026-12-01 20:05:00'),
  (4, 'DM2026120200001', 6, 19, 37, '普通票', 2, 240.00, '已支付', '2026-12-02 09:40:00'),
  (5, 'DM2026120200002', 7, 13, 25, 'A区3排8座,A区3排9座', 2, 160.00, '已取消', '2026-12-02 11:20:00'),
  (6, 'DM2026120200003', 8, 10, 19, '池座6排10座', 1, 280.00, '已支付', '2026-12-02 16:15:00'),
  (7, 'DM2026120300001', 3, 16, 31, 'A区4排2座,A区4排3座', 2, 560.00, '已支付', '2026-12-03 10:00:00'),
  (8, 'DM2026120300002', 4, 11, 21, 'B区2排7座', 1, 380.00, '已支付', '2026-12-03 14:25:00'),
  (9, 'DM2026120300003', 5, 20, 39, '成人票', 3, 597.00, '待支付', '2026-12-03 19:50:00'),
  (10, 'DM2026120400001', 6, 8, 15, 'C区1排5座', 1, 280.00, '已支付', '2026-12-04 09:10:00'),
  (11, 'DM2026120400002', 7, 14, 27, 'A区2排4座,A区2排5座', 2, 200.00, '已支付', '2026-12-04 13:35:00'),
  (12, 'DM2026120400003', 9, 4, 7, 'B区6排9座', 1, 317.00, '已取消', '2026-12-04 18:05:00'),
  (13, 'DM2026120500001', 3, 18, 35, 'A区3排1座,A区3排2座', 2, 360.00, '已支付', '2026-12-05 10:45:00'),
  (14, 'DM2026120500002', 4, 12, 23, '池座4排6座', 1, 280.00, '已支付', '2026-12-05 15:20:00'),
  (15, 'DM2026120500003', 8, 5, 9, 'C区10排20座', 1, 280.00, '待支付', '2026-12-05 20:30:00'),
  (16, 'DM2026120600001', 5, 17, 33, 'A区5排8座', 1, 380.00, '已支付', '2026-12-06 09:05:00'),
  (17, 'DM2026120600002', 6, 9, 17, 'B区3排4座,B区3排5座', 2, 440.00, '已支付', '2026-12-06 12:40:00'),
  (18, 'DM2026120600003', 7, 15, 29, 'A区1排10座,A区1排11座', 2, 160.00, '已支付', '2026-12-06 16:10:00'),
  (19, 'DM2026120700001', 3, 6, 11, '站票', 2, 398.00, '已支付', '2026-12-07 09:20:00'),
  (20, 'DM2026120700002', 9, 3, 5, 'A区7排3座', 1, 380.00, '待支付', '2026-12-07 10:05:00');

-- ============ 10. 收藏测试数据（30 条） ============
INSERT INTO `zhang_favorite` (`zhang_user_id`, `zhang_show_id`, `zhang_created_at`) VALUES
  (3, 1, '2026-12-01 10:20:00'), (3, 2, '2026-12-01 10:25:00'), (3, 10, '2026-12-02 09:00:00'),
  (3, 16, '2026-12-03 09:00:00'), (3, 19, '2026-12-04 09:00:00'),
  (4, 7, '2026-12-01 15:40:00'), (4, 8, '2026-12-02 10:00:00'), (4, 9, '2026-12-02 10:10:00'),
  (4, 11, '2026-12-03 11:00:00'), (4, 12, '2026-12-03 11:10:00'),
  (5, 2, '2026-12-01 20:10:00'), (5, 3, '2026-12-02 20:10:00'), (5, 4, '2026-12-03 20:10:00'),
  (5, 5, '2026-12-04 20:10:00'), (5, 6, '2026-12-05 20:10:00'),
  (6, 19, '2026-12-02 09:50:00'), (6, 20, '2026-12-02 09:55:00'), (6, 1, '2026-12-03 10:00:00'),
  (6, 10, '2026-12-04 10:00:00'),
  (7, 13, '2026-12-02 11:30:00'), (7, 14, '2026-12-02 11:35:00'), (7, 15, '2026-12-03 11:40:00'),
  (8, 8, '2026-12-02 16:20:00'), (8, 10, '2026-12-03 16:20:00'), (8, 11, '2026-12-04 16:20:00'),
  (9, 3, '2026-12-04 18:10:00'), (9, 4, '2026-12-05 18:10:00'), (9, 5, '2026-12-06 18:10:00'),
  (4, 1, '2026-12-05 12:00:00'), (5, 17, '2026-12-06 12:00:00');

-- ============ 11. 评论测试数据（每场演出 2 条，共 40 条） ============
INSERT INTO `zhang_comment` (`zhang_user_id`, `zhang_show_id`, `zhang_content`, `zhang_rating`, `zhang_created_at`) VALUES
  (3, 1, '现场氛围太好了，周深的嗓音真的很干净，高音稳到起鸡皮疙瘩。', 5, '2026-12-01 10:30:00'),
  (4, 1, '舞台灯光设计很用心，座位视野也不错，值得二刷。', 5, '2026-12-02 11:00:00'),
  (3, 2, '跨年场太燃了，全场大合唱，散场还意犹未尽。', 5, '2026-12-01 20:20:00'),
  (5, 2, '鸟巢安检比较严格，建议早点到场排队。', 4, '2026-12-02 20:30:00'),
  (5, 3, 'JJ 的钢琴弹唱环节是全场最佳，情歌现场比录音室更动人。', 5, '2026-12-02 20:40:00'),
  (6, 3, '舞台延伸台设计很好，后排也能看清。', 4, '2026-12-03 12:00:00'),
  (6, 4, '薛之谦的舞台故事感很强，整体节奏张弛有度。', 5, '2026-12-03 12:10:00'),
  (7, 4, '音响效果不错，就是散场人比较多。', 4, '2026-12-04 12:20:00'),
  (7, 5, '李荣浩现场比预想的更稳，乐队编制很满。', 5, '2026-12-04 12:30:00'),
  (8, 5, '体育场场子大，建议买内场票体验更好。', 4, '2026-12-05 12:40:00'),
  (8, 6, '痛仰现场就是纯粹的摇滚能量，站席氛围拉满。', 5, '2026-12-05 12:50:00'),
  (9, 6, '小剧场离舞台近，能清楚看到乐手的表情。', 5, '2026-12-06 12:00:00'),
  (4, 7, '《雷雨》重排很有新意，演员台词功底扎实。', 5, '2026-12-02 15:00:00'),
  (5, 7, '三个小时的戏一点不觉得长，经典就是经典。', 5, '2026-12-03 15:10:00'),
  (5, 8, '笑中带泪，赖声川的调度太妙了，两个剧组同台的设定很绝。', 5, '2026-12-03 15:20:00'),
  (6, 8, '剧场音效很好，台词听得清楚。', 4, '2026-12-04 15:30:00'),
  (6, 9, '老舍的文字配上京味表演，越看越有味道。', 5, '2026-12-04 15:40:00'),
  (7, 9, '字幕屏对南方观众很友好，细节到位。', 4, '2026-12-05 15:50:00'),
  (7, 10, '中文版《猫》的舞蹈很有感染力，Memory 一响就破防。', 5, '2026-12-05 16:00:00'),
  (8, 10, '舞美还原度很高，适合带孩子一起看。', 5, '2026-12-06 16:10:00'),
  (8, 11, '魅影的舞台机关很惊艳，地下湖那段太美了。', 5, '2026-12-06 16:20:00'),
  (9, 11, '唱段密度高，建议提前了解一下剧情。', 4, '2026-12-07 09:00:00'),
  (9, 12, '法语原版的唱腔很有力量，大教堂场景震撼。', 5, '2026-12-07 09:10:00'),
  (3, 12, '字幕位置合理，基本不影响看舞台。', 4, '2026-12-07 09:20:00'),
  (3, 13, '木偶小王子太可爱了，孩子全程都很投入。', 5, '2026-12-01 11:00:00'),
  (4, 13, '时长对小朋友很友好，互动环节设计得不错。', 5, '2026-12-02 11:10:00'),
  (4, 14, '飘雪效果出来的瞬间全场小朋友都在欢呼。', 5, '2026-12-02 11:20:00'),
  (5, 14, '建议家长提前给孩子讲一下故事背景。', 4, '2026-12-03 11:30:00'),
  (5, 15, '舞台色彩很丰富，孩子看得目不转睛。', 5, '2026-12-03 11:40:00'),
  (6, 15, '剧院交通方便，周边吃饭的地方也多。', 4, '2026-12-04 11:50:00'),
  (6, 16, '新年音乐会仪式感很强，最后一首拉德斯基进行曲全场打拍子。', 5, '2026-12-04 12:00:00'),
  (7, 16, '音乐厅声学效果一流，弦乐层次很清楚。', 5, '2026-12-05 12:10:00'),
  (7, 17, '童声合唱纯净得像天使，圣诞氛围拉满。', 5, '2026-12-05 12:20:00'),
  (8, 17, '曲目安排兼顾古典与民谣，很适合入门。', 5, '2026-12-06 12:30:00'),
  (8, 18, '久石让的旋律一响就回到童年，配合大屏动画很感动。', 5, '2026-12-06 12:40:00'),
  (9, 18, '交响乐团的演绎很有层次，推荐动漫迷来看。', 5, '2026-12-07 09:30:00'),
  (9, 19, '光影效果很梦幻，拍照特别出片。', 5, '2026-12-07 09:40:00'),
  (3, 19, '周末人比较多，建议工作日错峰观展。', 4, '2026-12-07 09:50:00'),
  (3, 20, 'teamLab 的互动装置很有意思，孩子玩得不想走。', 5, '2026-12-01 12:00:00'),
  (4, 20, '穿浅色衣服拍照效果更好，场馆里很凉快。', 4, '2026-12-02 12:10:00');


```

## 2026-12-07 14:14:20

将 20 条演出的封面从 `images/zhang_poster_1~8.jpg` 更新为「图片」文件夹素材复制后的本地封面（已执行，受影响 20 行）；`backend/data/zhang_init.sql` 中的 INSERT 值已同步修改。

```sql
USE zhang_damai;

UPDATE zhang_show SET zhang_cover = CASE zhang_id
  WHEN 1 THEN 'images/zhang_cover_music_1.jpeg'
  WHEN 2 THEN 'images/zhang_cover_music_2.jpeg'
  WHEN 3 THEN 'images/zhang_cover_music_3.jpeg'
  WHEN 4 THEN 'images/zhang_cover_music_4.jpeg'
  WHEN 5 THEN 'images/zhang_cover_music_5.jpeg'
  WHEN 6 THEN 'images/zhang_cover_music_6.jpeg'
  WHEN 7 THEN 'images/zhang_cover_drama_1.jpeg'
  WHEN 8 THEN 'images/zhang_cover_drama_2.jpeg'
  WHEN 9 THEN 'images/zhang_cover_drama_3.jpeg'
  WHEN 10 THEN 'images/zhang_cover_musical_1.jpg'
  WHEN 11 THEN 'images/zhang_cover_musical_2.jpeg'
  WHEN 12 THEN 'images/zhang_cover_musical_3.jpeg'
  WHEN 13 THEN 'images/zhang_cover_kids_1.png'
  WHEN 14 THEN 'images/zhang_cover_kids_2.jpeg'
  WHEN 15 THEN 'images/zhang_cover_kids_3.jpeg'
  WHEN 16 THEN 'images/zhang_cover_concert_1.jpeg'
  WHEN 17 THEN 'images/zhang_cover_concert_2.jpeg'
  WHEN 18 THEN 'images/zhang_cover_concert_3.jpg'
  WHEN 19 THEN 'images/zhang_cover_art_1.jpeg'
  WHEN 20 THEN 'images/zhang_cover_art_2.jpg'
END
WHERE zhang_id BETWEEN 1 AND 20;
```

## 2026-12-07 14:28:49

按图片实际画面内容重新匹配 20 场演出封面（避免“觉醒年代”“脱口秀”等与演出文字冲突的图片），并同步更新 `backend/data/zhang_init.sql`。已执行，受影响 20 行。

```sql
USE zhang_damai;

UPDATE zhang_show SET zhang_cover = CASE zhang_id
  WHEN 1 THEN 'images/zhang_cover_music_5.jpeg'      -- 周深：男歌手特写
  WHEN 2 THEN 'images/zhang_cover_concert_1.jpeg'    -- 五月天：体育馆灯海
  WHEN 3 THEN 'images/zhang_cover_concert_2.jpeg'    -- 林俊杰：环形舞台
  WHEN 4 THEN 'images/zhang_cover_music_3.jpeg'      -- 薛之谦：星空舞台
  WHEN 5 THEN 'images/zhang_cover_music_1.jpeg'      -- 李荣浩：音乐节舞台
  WHEN 6 THEN 'images/zhang_cover_music_2.jpeg'      -- 痛仰：摇滚乐队现场
  WHEN 7 THEN 'images/zhang_cover_drama_3.jpeg'      -- 雷雨：剧照
  WHEN 8 THEN 'images/zhang_cover_drama_1.jpeg'      -- 暗恋桃花源：民国群像
  WHEN 9 THEN 'images/zhang_cover_drama_2.jpeg'      -- 茶馆：老北京街景
  WHEN 10 THEN 'images/zhang_cover_musical_4.jpeg'   -- 猫：金色剧院
  WHEN 11 THEN 'images/zhang_cover_musical_1.jpeg'   -- 剧院魅影：幽蓝布景
  WHEN 12 THEN 'images/zhang_cover_musical_2.jpeg'   -- 巴黎圣母院：古典剧院
  WHEN 13 THEN 'images/zhang_cover_kids_4.jpeg'      -- 小王子：奇幻装置
  WHEN 14 THEN 'images/zhang_cover_kids_2.jpeg'      -- 冰雪奇缘：嘉年华彩灯
  WHEN 15 THEN 'images/zhang_cover_kids_5.png'       -- 绿野仙踪：孩童田野
  WHEN 16 THEN 'images/zhang_cover_concert_4.jpeg'   -- 新年交响：红色剧院空场
  WHEN 17 THEN 'images/zhang_cover_concert_5.jpeg'   -- 维也纳童声：现代音乐厅
  WHEN 18 THEN 'images/zhang_cover_concert_3.jpg'    -- 久石让：大屏演出现场
  WHEN 19 THEN 'images/zhang_cover_art_3.jpeg'       -- 梵高展：圆形光影作品
  WHEN 20 THEN 'images/zhang_cover_art_2.jpg'        -- teamLab：沉浸装置
END
WHERE zhang_id BETWEEN 1 AND 20;
```


## 2026-12-07 15:40:00 演出封面去场馆化与剧照表

需求：每个详情页展示对应剧照；封面不使用场馆照片，场馆照片归入剧照。

```sql
-- 2026-12-07 更新演出封面（去除场馆图，改用宣传剧照）
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_band_1.jpg' WHERE `zhang_id` = 2;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_singer_3.jpg' WHERE `zhang_id` = 3;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_musical_5.jpg' WHERE `zhang_id` = 10;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_musical_6.jpg' WHERE `zhang_id` = 12;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_kids_6.jpg' WHERE `zhang_id` = 15;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_concert_6.jpg' WHERE `zhang_id` = 16;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_concert_7.jpg' WHERE `zhang_id` = 17;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_concert_8.jpg' WHERE `zhang_id` = 18;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_art_4.jpg' WHERE `zhang_id` = 19;

-- 演出剧照表：每场演出 3 张（2 张舞台剧照 + 1 张场馆实景）
CREATE TABLE IF NOT EXISTS `zhang_show_still` (
  `zhang_id` int NOT NULL AUTO_INCREMENT COMMENT '主键',
  `zhang_show_id` int NOT NULL COMMENT '演出 id',
  `zhang_image` varchar(300) NOT NULL DEFAULT '' COMMENT '剧照路径',
  `zhang_caption` varchar(50) NOT NULL DEFAULT '' COMMENT '图片说明',
  `zhang_sort` tinyint NOT NULL DEFAULT 0 COMMENT '排序',
  `zhang_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`zhang_id`),
  KEY `zhang_show_id` (`zhang_show_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='演出剧照';

INSERT INTO `zhang_show_still` (`zhang_show_id`, `zhang_image`, `zhang_caption`, `zhang_sort`) VALUES
(1, 'images/zhang_still_music_2.jpg', '演出现场', 1),
(1, 'images/zhang_still_music_7.jpg', '主唱现场', 2),
(1, 'images/zhang_still_venue_music_2.jpg', '场馆实景', 3),
(2, 'images/zhang_still_music_3.jpg', '乐队现场', 1),
(2, 'images/zhang_still_music_4.jpg', '舞台演出', 2),
(2, 'images/zhang_still_venue_music_1.jpg', '场馆实景', 3),
(3, 'images/zhang_still_music_7.jpg', '演唱现场', 1),
(3, 'images/zhang_still_music_2.jpg', '舞台灯光', 2),
(3, 'images/zhang_still_venue_music_1.jpg', '场馆实景', 3),
(4, 'images/zhang_still_music_4.jpg', '舞台演出', 1),
(4, 'images/zhang_still_music_5.jpg', '歌手现场', 2),
(4, 'images/zhang_still_venue_stadium_1.jpg', '场馆实景', 3),
(5, 'images/zhang_still_music_2.jpg', '演出现场', 1),
(5, 'images/zhang_still_music_1.jpg', '乐队现场', 2),
(5, 'images/zhang_still_venue_stadium_2.jpg', '场馆实景', 3),
(6, 'images/zhang_still_music_1.jpg', '乐队现场', 1),
(6, 'images/zhang_still_music_3.jpg', '摇滚现场', 2),
(6, 'images/zhang_still_venue_theatre_6.jpg', '场馆实景', 3),
(7, 'images/zhang_still_drama_2.jpg', '舞台剧照', 1),
(7, 'images/zhang_still_drama_4.jpg', '舞台剧照', 2),
(7, 'images/zhang_still_venue_theatre_1.jpg', '场馆实景', 3),
(8, 'images/zhang_still_drama_5.jpg', '舞台剧照', 1),
(8, 'images/zhang_still_drama_3.jpg', '舞台剧照', 2),
(8, 'images/zhang_still_venue_theatre_2.jpg', '场馆实景', 3),
(9, 'images/zhang_still_drama_7.jpg', '舞台剧照', 1),
(9, 'images/zhang_still_drama_6.jpg', '舞台剧照', 2),
(9, 'images/zhang_still_venue_theatre_5.jpg', '场馆实景', 3),
(10, 'images/zhang_still_drama_1.jpg', '舞台剧照', 1),
(10, 'images/zhang_still_drama_5.jpg', '舞台剧照', 2),
(10, 'images/zhang_still_venue_theatre_4.jpg', '场馆实景', 3),
(11, 'images/zhang_still_drama_4.jpg', '舞台剧照', 1),
(11, 'images/zhang_still_drama_7.jpg', '舞台剧照', 2),
(11, 'images/zhang_still_venue_theatre_3.jpg', '场馆实景', 3),
(12, 'images/zhang_still_drama_2.jpg', '舞台剧照', 1),
(12, 'images/zhang_still_drama_6.jpg', '舞台剧照', 2),
(12, 'images/zhang_still_venue_theatre_5.jpg', '场馆实景', 3),
(13, 'images/zhang_still_kids_1.jpg', '舞台剧照', 1),
(13, 'images/zhang_still_kids_4.jpg', '舞台剧照', 2),
(13, 'images/zhang_still_venue_kids_4.jpg', '场馆实景', 3),
(14, 'images/zhang_still_kids_2.jpg', '舞台剧照', 1),
(14, 'images/zhang_still_kids_5.jpg', '舞台剧照', 2),
(14, 'images/zhang_still_venue_kids_2.jpg', '场馆实景', 3),
(15, 'images/zhang_still_kids_1.jpg', '舞台剧照', 1),
(15, 'images/zhang_still_kids_5.jpg', '舞台剧照', 2),
(15, 'images/zhang_still_venue_kids_1.jpg', '场馆实景', 3),
(16, 'images/zhang_still_music_4.jpg', '乐团演奏', 1),
(16, 'images/zhang_still_music_2.jpg', '舞台现场', 2),
(16, 'images/zhang_still_venue_theatre_3.jpg', '场馆实景', 3),
(17, 'images/zhang_still_music_2.jpg', '舞台现场', 1),
(17, 'images/zhang_still_music_6.jpg', '乐团演奏', 2),
(17, 'images/zhang_still_venue_theatre_1.jpg', '场馆实景', 3),
(18, 'images/zhang_still_music_6.jpg', '乐团演奏', 1),
(18, 'images/zhang_still_music_4.jpg', '舞台现场', 2),
(18, 'images/zhang_still_venue_music_4.jpg', '场馆实景', 3),
(19, 'images/zhang_still_art_1.jpg', '展览现场', 1),
(19, 'images/zhang_still_art_2.jpg', '沉浸光影', 2),
(19, 'images/zhang_still_venue_art_1.jpg', '场馆实景', 3),
(20, 'images/zhang_still_art_2.jpg', '沉浸光影', 1),
(20, 'images/zhang_still_art_3.jpg', '互动装置', 2),
(20, 'images/zhang_still_venue_art_2.jpg', '场馆实景', 3);
```

## 2026-12-07 16:10:00 交换林俊杰与薛之谦演出封面

封面互换，图片文件不变：演出 id=3（林俊杰 JJ20 广州站）改用音乐节舞台图，id=4（薛之谦 天外来物 成都站）改用歌手特写图。

```sql
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_music_3.jpeg' WHERE `zhang_id` = 3;
UPDATE `zhang_show` SET `zhang_cover` = 'images/zhang_cover_singer_3.jpg' WHERE `zhang_id` = 4;
```

## 2026-12-07 16:30:00 演出 id=1 文案改为周杰伦

封面、场馆、场次不变；首页轮播按用户要求保持周深。

```sql
UPDATE `zhang_show`
SET `zhang_title` = '周杰伦「嘉年华」世界巡回演唱会·上海站',
    `zhang_artist` = '周杰伦',
    `zhang_tags` = '流行,巡演,华语天王',
    `zhang_description` = '华语乐坛天王周杰伦携「嘉年华」世界巡回演唱会登陆上海，钢琴独奏、中国风舞台与经典金曲轮番上演，《七里香》《青花瓷》《晴天》一次听够，带你重回青春现场。'
WHERE `zhang_id` = 1;

UPDATE `zhang_comment`
SET `zhang_content` = '现场氛围太好了，周杰伦的现场真的很稳，经典歌一首接一首，全场大合唱太感动了。'
WHERE `zhang_show_id` = 1 AND `zhang_content` LIKE '%周深%';
```


## 2026-12-08 10:20:00 补充 32 场演出（填满首页分类小卡）

每个品类补足到 9 场（1 张大卡 + 8 张小卡），新增演出 id 23~54，并为每场新增 2 个场次。

```sql
INSERT INTO `zhang_show` (`zhang_id`, `zhang_title`, `zhang_category`, `zhang_city`, `zhang_venue`, `zhang_show_time`, `zhang_min_price`, `zhang_max_price`, `zhang_tags`, `zhang_cover`, `zhang_description`, `zhang_artist`, `zhang_notice`, `zhang_view_count`, `zhang_fav_count`, `zhang_order_count`, `zhang_status`, `zhang_created_at`) VALUES
(23, '陈奕迅「FEAR AND DREAMS」世界巡回演唱会·北京站', '演唱会', '北京', '国家体育场（鸟巢）', '2027-01-09 19:30:00', 480, 1880, '流行,巡演,粤语', 'images/zhang_cover_live_1.jpg', '陈奕迅携「FEAR AND DREAMS」巡演登陆北京，粤语金曲与升级舞台一次看够，《十年》《浮夸》《孤勇者》轮番唱响。', '陈奕迅', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 15800, 289, 96, 1, '2026-12-08 10:00:00'),
(24, '华晨宇「火星演唱会」上海站', '演唱会', '上海', '梅赛德斯-奔驰文化中心', '2027-01-16 19:00:00', 380, 1280, '流行,巡演,火星', 'images/zhang_cover_live_2.jpg', '华晨宇「火星演唱会」以升级舞台与视觉唱响《烟火里的尘埃》《齐天》，与歌迷共度火星之夜。', '华晨宇', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 12900, 210, 73, 1, '2026-12-08 10:00:00'),
(25, '话剧《白鹿原》北京站', '话剧', '北京', '国家话剧院剧场', '2027-01-08 19:30:00', 180, 680, '话剧,文学改编,经典', 'images/zhang_cover_drama_stage_1.jpg', '陕西人艺版《白鹿原》以白、鹿两家恩怨展现关中五十年变迁，舞台厚重、表演扎实。', '陕西人民艺术剧院', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 8600, 132, 41, 1, '2026-12-08 10:00:00'),
(26, '话剧《四世同堂》上海站', '话剧', '上海', '上海大剧院', '2027-01-15 19:30:00', 220, 780, '话剧,老舍,经典', 'images/zhang_cover_drama_stage_2.jpg', '老舍经典《四世同堂》以小羊圈胡同为背景，讲述北平沦陷时期普通人的坚守与挣扎。', '中国国家话剧院', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 9200, 156, 53, 1, '2026-12-08 10:00:00'),
(27, '话剧《平凡的世界》西安站', '话剧', '西安', '陕西大剧院', '2027-01-22 19:30:00', 160, 580, '话剧,茅盾文学奖,陕北', 'images/zhang_cover_drama_stage_3.jpg', '路遥茅盾文学奖作品改编，陕北高原上的平凡人生在舞台上徐徐展开，质朴动人。', '西安话剧院', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 7400, 118, 36, 1, '2026-12-08 10:00:00'),
(28, '话剧《恋爱的犀牛》北京站', '话剧', '北京', '蜂巢剧场', '2027-02-05 19:30:00', 120, 480, '话剧,先锋,爱情', 'images/zhang_cover_drama_stage_4.jpg', '孟京辉先锋话剧代表作，讲述偏执爱情与城市孤独，经典台词与现场乐队令人难忘。', '孟京辉戏剧工作室', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 11200, 205, 68, 1, '2026-12-08 10:00:00'),
(29, '话剧《玩偶之家》杭州站', '话剧', '杭州', '杭州大剧院', '2027-02-12 19:30:00', 150, 520, '话剧,易卜生,女性', 'images/zhang_cover_drama_stage_5.jpg', '易卜生经典名作全新排演，聚焦女性自我觉醒与家庭关系，台词锋利、余味悠长。', '上海话剧艺术中心', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 6800, 96, 29, 1, '2026-12-08 10:00:00'),
(30, '百老汇音乐剧《猫》北京站', '音乐剧', '北京', '天桥艺术中心', '2027-01-10 19:30:00', 280, 1080, '音乐剧,百老汇,经典', 'images/zhang_cover_musical_5.jpg', '百老汇经典音乐剧《猫》中文版，唱段《Memory》与华丽舞蹈带你走进杰里科猫的夜晚。', '《猫》中文版剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 13400, 268, 87, 1, '2026-12-08 10:00:00'),
(31, '音乐剧《剧院魅影》上海站', '音乐剧', '上海', '上海文化广场', '2027-01-17 19:30:00', 380, 1280, '音乐剧,百老汇,经典', 'images/zhang_cover_musical_1.jpeg', '韦伯殿堂级音乐剧《剧院魅影》巡演上海，水晶吊灯与管风琴响起，再现巴黎歌剧院的爱与执念。', '《剧院魅影》巡演剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 14200, 296, 95, 1, '2026-12-08 10:00:00'),
(32, '法语音乐剧《巴黎圣母院》北京站', '音乐剧', '北京', '保利剧院', '2027-01-24 19:30:00', 320, 1180, '音乐剧,法语,经典', 'images/zhang_cover_musical_6.jpg', '法语音乐剧《巴黎圣母院》以摇滚编曲演绎雨果名著，恢弘舞台与经典唱段震撼人心。', '《巴黎圣母院》剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 10800, 187, 61, 1, '2026-12-08 10:00:00'),
(33, '音乐剧《悲惨世界》中文版·上海站', '音乐剧', '上海', '上海大剧院', '2027-02-06 19:30:00', 380, 1380, '音乐剧,中文版,经典', 'images/zhang_cover_musical_stage_1.jpg', '音乐剧《悲惨世界》中文版，以歌声讲述冉·阿让的一生，群像合唱与旋转舞台极具感染力。', '《悲惨世界》中文版剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 9800, 176, 58, 1, '2026-12-08 10:00:00'),
(34, '音乐剧《妈妈咪呀！》中文版·北京站', '音乐剧', '北京', '世纪剧院', '2027-02-13 19:30:00', 260, 980, '音乐剧,中文版,喜剧', 'images/zhang_cover_musical_stage_2.jpg', '百老汇音乐剧《妈妈咪呀！》中文版，ABBA 金曲串联的欢乐故事，适合全家一起观看。', '《妈妈咪呀！》中文版剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 8700, 149, 47, 1, '2026-12-08 10:00:00'),
(35, '音乐剧《摇滚莫扎特》广州站', '音乐剧', '广州', '广州大剧院', '2027-02-20 19:30:00', 320, 1080, '音乐剧,法语,摇滚', 'images/zhang_cover_musical_stage_3.jpg', '法语音乐剧《摇滚莫扎特》以摇滚舞台重现天才音乐家的一生，旋律华丽、现场氛围热烈。', '《摇滚莫扎特》剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 7900, 138, 44, 1, '2026-12-08 10:00:00'),
(36, '儿童剧《白雪公主》上海站', '儿童剧', '上海', '上海儿童艺术剧场', '2027-01-09 10:30:00', 80, 280, '儿童剧,经典童话,亲子', 'images/zhang_cover_kids_stage_1.jpg', '经典童话《白雪公主》搬上舞台，七个小矮人与魔镜同台，适合 3 岁以上亲子观看。', '上海儿童艺术剧院', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 6200, 118, 66, 1, '2026-12-08 10:00:00'),
(37, '儿童剧《丑小鸭》北京站', '儿童剧', '北京', '中国木偶剧院', '2027-01-10 10:30:00', 80, 260, '儿童剧,励志,亲子', 'images/zhang_cover_kids_stage_2.jpg', '励志童话《丑小鸭》以歌舞与偶戏呈现成长故事，鼓励孩子勇敢做自己。', '中国木偶剧院', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 5400, 96, 55, 1, '2026-12-08 10:00:00'),
(38, '儿童剧《三只小猪》广州站', '儿童剧', '广州', '广州蓓蕾剧院', '2027-01-16 10:30:00', 60, 220, '儿童剧,经典童话,亲子', 'images/zhang_cover_kids_stage_3.jpg', '经典童话《三只小猪》互动版，小朋友可上台参与盖房子，笑声不断的亲子时光。', '广州蓓蕾剧团', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 4900, 88, 51, 1, '2026-12-08 10:00:00'),
(39, '儿童剧《海底小纵队》杭州站', '儿童剧', '杭州', '杭州剧院', '2027-01-23 10:30:00', 100, 320, '儿童剧,IP改编,冒险', 'images/zhang_cover_kids_stage_4.jpg', '《海底小纵队》舞台剧全新冒险，巴克队长带领小队探索深海，沉浸式舞台布景。', '《海底小纵队》剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 7100, 142, 78, 1, '2026-12-08 10:00:00'),
(40, '儿童剧《小猪佩奇》成都站', '儿童剧', '成都', '成都城市音乐厅', '2027-01-30 10:30:00', 120, 380, '儿童剧,IP改编,亲子', 'images/zhang_cover_kids_stage_5.jpg', '《小猪佩奇》舞台剧欢乐开演，佩奇一家与朋友们的雨天冒险，适合低龄亲子观众。', '《小猪佩奇》剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 6800, 135, 72, 1, '2026-12-08 10:00:00'),
(41, '儿童剧《托马斯小火车》武汉站', '儿童剧', '武汉', '武汉琴台大剧院', '2027-02-06 10:30:00', 80, 280, '儿童剧,IP改编,亲子', 'images/zhang_cover_kids_stage_6.jpg', '《托马斯小火车》舞台剧带来多多岛的友谊故事，小火车们与大朋友小朋友一起出发。', '《托马斯小火车》剧组', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 5100, 92, 49, 1, '2026-12-08 10:00:00'),
(42, '柏林爱乐乐团新年音乐会·上海站', '音乐会', '上海', '上海东方艺术中心', '2027-01-02 19:30:00', 480, 1680, '音乐会,交响乐,古典', 'images/zhang_cover_concert_1.jpeg', '柏林爱乐乐团新年音乐会，施特劳斯家族圆舞曲与经典交响曲目陪你迎接新年。', '柏林爱乐乐团', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 7600, 164, 52, 1, '2026-12-08 10:00:00'),
(43, '郎朗钢琴独奏音乐会·北京站', '音乐会', '北京', '国家大剧院音乐厅', '2027-01-09 19:30:00', 380, 1580, '音乐会,钢琴,古典', 'images/zhang_cover_concert_2.jpeg', '郎朗钢琴独奏音乐会，从肖邦到李斯特，指尖技巧与音乐表达一次听够。', '郎朗', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 8900, 198, 63, 1, '2026-12-08 10:00:00'),
(44, '马克西姆「跨界钢琴」音乐会·广州站', '音乐会', '广州', '广州星海音乐厅', '2027-01-15 19:30:00', 280, 1080, '音乐会,钢琴,跨界', 'images/zhang_cover_concert_3.jpg', '马克西姆「跨界钢琴」音乐会，古典与流行融合，《克罗地亚狂想曲》现场奏响。', '马克西姆', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 8200, 173, 57, 1, '2026-12-08 10:00:00'),
(45, '国家大剧院管弦乐团音乐会·北京站', '音乐会', '北京', '国家大剧院音乐厅', '2027-01-23 19:30:00', 180, 880, '音乐会,交响乐,古典', 'images/zhang_cover_concert_4.jpeg', '国家大剧院管弦乐团音乐会，中外经典交响作品同台，感受剧院级声场。', '国家大剧院管弦乐团', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 6100, 109, 34, 1, '2026-12-08 10:00:00'),
(46, '迪士尼动画视听交响音乐会·上海站', '音乐会', '上海', '上海交响乐团音乐厅', '2027-01-30 19:30:00', 220, 980, '音乐会,电影原声,亲子', 'images/zhang_cover_concert_5.jpeg', '迪士尼动画视听交响音乐会，《冰雪奇缘》《狮子王》等经典旋律与画面同步呈现。', '上海交响乐团', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 9500, 214, 71, 1, '2026-12-08 10:00:00'),
(47, '久石让与宫崎骏经典音乐会·深圳站', '音乐会', '深圳', '深圳音乐厅', '2027-02-13 19:30:00', 180, 680, '音乐会,动漫,经典', 'images/zhang_cover_concert_new_1.jpg', '久石让与宫崎骏经典音乐会，《天空之城》《千与千寻》旋律在音乐厅重现。', '深圳交响乐团', '请于开演前 60 分钟凭电子票入场；演出票一经售出概不退换；禁止携带专业摄影设备。', 10300, 236, 79, 1, '2026-12-08 10:00:00'),
(48, '莫奈与印象派大师展·上海站', '展览', '上海', '上海博物馆东馆', '2027-01-05 10:00:00', 88, 188, '展览,印象派,艺术', 'images/zhang_cover_art_stage_1.jpg', '莫奈与印象派大师展，汇集《睡莲》系列与多位印象派名家作品，沉浸式光影呈现。', '上海博物馆', '请于闭馆前 60 分钟入场；展览票一经售出概不退换；部分展区禁止拍照。', 12400, 312, 105, 1, '2026-12-08 10:00:00'),
(49, '敦煌石窟艺术特展·北京站', '展览', '北京', '中国国家博物馆', '2027-01-12 09:30:00', 68, 168, '展览,敦煌,传统文化', 'images/zhang_cover_art_stage_2.jpg', '敦煌石窟艺术特展，壁画临摹、彩塑与数字复原同台，感受丝路文明。', '中国国家博物馆', '请于闭馆前 60 分钟入场；展览票一经售出概不退换；部分展区禁止拍照。', 15600, 386, 132, 1, '2026-12-08 10:00:00'),
(50, '国家地理经典影像展·广州站', '展览', '广州', '广州K11美术馆', '2027-01-18 10:00:00', 78, 158, '展览,摄影,自然', 'images/zhang_cover_art_stage_3.jpg', '国家地理经典影像展，百余幅经典摄影作品记录自然与人文的震撼瞬间。', '国家地理', '请于闭馆前 60 分钟入场；展览票一经售出概不退换；部分展区禁止拍照。', 9800, 245, 84, 1, '2026-12-08 10:00:00'),
(51, '毕加索真迹展·上海站', '展览', '上海', '上海当代艺术博物馆', '2027-01-26 10:00:00', 128, 228, '展览,现代艺术,大师', 'images/zhang_cover_art_stage_4.jpg', '毕加索真迹展，从蓝色时期到立体主义，近距离观看大师原作与版画。', '上海当代艺术博物馆', '请于闭馆前 60 分钟入场；展览票一经售出概不退换；部分展区禁止拍照。', 11900, 298, 97, 1, '2026-12-08 10:00:00'),
(52, '安迪·沃霍尔波普艺术展·北京站', '展览', '北京', '798艺术区UCCA', '2027-02-03 10:00:00', 98, 198, '展览,波普艺术,大师', 'images/zhang_cover_art_stage_5.jpg', '安迪·沃霍尔波普艺术展，罐头、玛丽莲与波普色彩，感受流行文化的力量。', 'UCCA尤伦斯当代艺术中心', '请于闭馆前 60 分钟入场；展览票一经售出概不退换；部分展区禁止拍照。', 8700, 219, 76, 1, '2026-12-08 10:00:00'),
(53, '故宫博物院文创特展·杭州站', '展览', '杭州', '浙江省博物馆', '2027-02-10 09:30:00', 58, 128, '展览,故宫,文创', 'images/zhang_cover_art_stage_6.jpg', '故宫博物院文创特展，宫廷器物与文创设计同台，把故宫美学带回家。', '故宫博物院', '请于闭馆前 60 分钟入场；展览票一经售出概不退换；部分展区禁止拍照。', 7300, 186, 62, 1, '2026-12-08 10:00:00'),
(54, '古埃及文明展·成都站', '展览', '成都', '成都博物馆', '2027-02-18 09:30:00', 88, 168, '展览,古文明,文物', 'images/zhang_cover_art_stage_7.jpg', '古埃及文明展，木乃伊、黄金面具与神庙浮雕，揭开尼罗河文明的神秘面纱。', '成都博物馆', '请于闭馆前 60 分钟入场；展览票一经售出概不退换；部分展区禁止拍照。', 14100, 342, 118, 1, '2026-12-08 10:00:00');

INSERT INTO `zhang_session` (`zhang_show_id`, `zhang_session_time`, `zhang_price`, `zhang_stock`, `zhang_status`) VALUES
(23, '2027-01-09 19:30:00', 480, 180, 1),
(23, '2027-01-10 19:30:00', 1880, 120, 1),
(24, '2027-01-16 19:00:00', 380, 180, 1),
(24, '2027-01-17 19:00:00', 1280, 120, 1),
(25, '2027-01-08 19:30:00', 180, 180, 1),
(25, '2027-01-09 19:30:00', 680, 120, 1),
(26, '2027-01-15 19:30:00', 220, 180, 1),
(26, '2027-01-16 19:30:00', 780, 120, 1),
(27, '2027-01-22 19:30:00', 160, 180, 1),
(27, '2027-01-23 19:30:00', 580, 120, 1),
(28, '2027-02-05 19:30:00', 120, 180, 1),
(28, '2027-02-06 19:30:00', 480, 120, 1),
(29, '2027-02-12 19:30:00', 150, 180, 1),
(29, '2027-02-13 19:30:00', 520, 120, 1),
(30, '2027-01-10 19:30:00', 280, 180, 1),
(30, '2027-01-11 19:30:00', 1080, 120, 1),
(31, '2027-01-17 19:30:00', 380, 180, 1),
(31, '2027-01-18 19:30:00', 1280, 120, 1),
(32, '2027-01-24 19:30:00', 320, 180, 1),
(32, '2027-01-25 19:30:00', 1180, 120, 1),
(33, '2027-02-06 19:30:00', 380, 180, 1),
(33, '2027-02-07 19:30:00', 1380, 120, 1),
(34, '2027-02-13 19:30:00', 260, 180, 1),
(34, '2027-02-14 19:30:00', 980, 120, 1),
(35, '2027-02-20 19:30:00', 320, 180, 1),
(35, '2027-02-21 19:30:00', 1080, 120, 1),
(36, '2027-01-09 10:30:00', 80, 180, 1),
(36, '2027-01-10 10:30:00', 280, 120, 1),
(37, '2027-01-10 10:30:00', 80, 180, 1),
(37, '2027-01-11 10:30:00', 260, 120, 1),
(38, '2027-01-16 10:30:00', 60, 180, 1),
(38, '2027-01-17 10:30:00', 220, 120, 1),
(39, '2027-01-23 10:30:00', 100, 180, 1),
(39, '2027-01-24 10:30:00', 320, 120, 1),
(40, '2027-01-30 10:30:00', 120, 180, 1),
(40, '2027-01-31 10:30:00', 380, 120, 1),
(41, '2027-02-06 10:30:00', 80, 180, 1),
(41, '2027-02-07 10:30:00', 280, 120, 1),
(42, '2027-01-02 19:30:00', 480, 180, 1),
(42, '2027-01-03 19:30:00', 1680, 120, 1),
(43, '2027-01-09 19:30:00', 380, 180, 1),
(43, '2027-01-10 19:30:00', 1580, 120, 1),
(44, '2027-01-15 19:30:00', 280, 180, 1),
(44, '2027-01-16 19:30:00', 1080, 120, 1),
(45, '2027-01-23 19:30:00', 180, 180, 1),
(45, '2027-01-24 19:30:00', 880, 120, 1),
(46, '2027-01-30 19:30:00', 220, 180, 1),
(46, '2027-01-31 19:30:00', 980, 120, 1),
(47, '2027-02-13 19:30:00', 180, 180, 1),
(47, '2027-02-14 19:30:00', 680, 120, 1),
(48, '2027-01-05 10:00:00', 88, 180, 1),
(48, '2027-01-06 10:00:00', 188, 120, 1),
(49, '2027-01-12 09:30:00', 68, 180, 1),
(49, '2027-01-13 09:30:00', 168, 120, 1),
(50, '2027-01-18 10:00:00', 78, 180, 1),
(50, '2027-01-19 10:00:00', 158, 120, 1),
(51, '2027-01-26 10:00:00', 128, 180, 1),
(51, '2027-01-27 10:00:00', 228, 120, 1),
(52, '2027-02-03 10:00:00', 98, 180, 1),
(52, '2027-02-04 10:00:00', 198, 120, 1),
(53, '2027-02-10 09:30:00', 58, 180, 1),
(53, '2027-02-11 09:30:00', 128, 120, 1),
(54, '2027-02-18 09:30:00', 88, 180, 1),
(54, '2027-02-19 09:30:00', 168, 120, 1);
```

## 2026-12-10　补充：其余 7 张表（用户、图库、媒体、消息、评价、AI 知识库）

以下语句取自当前运行库 `zhang_damai` 的真实结构快照，按顺序执行即可重建；测试数据为库中的真实业务数据。为避免公开真实密码哈希，`zhang_user` 中的密码哈希已统一替换为演示密码 `123456` 的 bcrypt 哈希。

### zhang_user

```sql
CREATE TABLE `zhang_user` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '用户主键',
  `zhang_username` varchar(40) NOT NULL COMMENT '登录用户名',
  `zhang_nickname` varchar(40) NOT NULL DEFAULT '' COMMENT '昵称',
  `zhang_password` char(64) NOT NULL COMMENT '密码哈希：SHA256(salt+明文)',
  `zhang_salt` char(16) NOT NULL COMMENT '密码盐',
  `zhang_role` enum('user','admin') NOT NULL DEFAULT 'user' COMMENT '角色：user 普通用户 / admin 管理员',
  `zhang_email` varchar(80) NOT NULL DEFAULT '' COMMENT '邮箱',
  `zhang_phone` varchar(20) NOT NULL DEFAULT '' COMMENT '手机号',
  `zhang_status` tinyint unsigned NOT NULL DEFAULT '1' COMMENT '状态：1 正常 / 0 禁用',
  `zhang_last_login` datetime DEFAULT NULL COMMENT '最近登录时间',
  `zhang_created_at` datetime NOT NULL COMMENT '注册时间',
  PRIMARY KEY (`zhang_id`),
  UNIQUE KEY `zhang_uniq_username` (`zhang_username`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户表';
INSERT INTO `zhang_user` VALUES (1,'admin','系统管理员','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','admin','admin@damai.cn','13800000001',1,'2026-12-09 17:08:39','2026-11-20 10:00:00'),(2,'zhangjunqiao','张钧乔','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','admin','zhangjunqiao@damai.cn','13800000002',1,'2026-12-06 20:30:00','2026-11-20 10:05:00'),(3,'user1','演出发烧友','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','user','user1@example.com','13900000001',1,'2026-12-08 22:45:42','2026-11-21 09:00:00'),(4,'user2','剧迷小林','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','user','user2@example.com','13900000002',1,'2026-12-05 19:20:00','2026-11-21 09:10:00'),(5,'user3','音乐节常客','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','user','user3@example.com','13900000003',1,'2026-12-04 18:00:00','2026-11-22 09:00:00'),(6,'user4','看展爱好者','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','user','user4@example.com','13900000004',1,'2026-12-03 16:40:00','2026-11-22 09:20:00'),(7,'user5','亲子观演','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','user','user5@example.com','13900000005',1,'2026-12-02 12:30:00','2026-11-23 09:00:00'),(8,'user6','城市漫游者','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','user','user6@example.com','13900000006',1,NULL,'2026-11-24 09:00:00'),(9,'user7','深夜听歌','$2b$10$D0cJMr3kYRHQJCsQ7wi.t.IF6UyVfwCY5ZTlXyAJRK1pcnVIkNGoy','','user','user7@example.com','13900000007',1,'2026-12-01 22:10:00','2026-11-25 09:00:00');
```

### zhang_gallery

```sql
CREATE TABLE `zhang_gallery` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '图文主键',
  `zhang_title` varchar(100) NOT NULL COMMENT '图文标题',
  `zhang_desc` varchar(255) NOT NULL DEFAULT '' COMMENT '图文简介',
  `zhang_image` varchar(500) NOT NULL DEFAULT '' COMMENT '封面图片地址',
  `zhang_category` varchar(30) NOT NULL DEFAULT '演出' COMMENT '分类',
  `zhang_city` varchar(30) NOT NULL DEFAULT '北京' COMMENT '城市',
  `zhang_publisher` varchar(40) NOT NULL DEFAULT '大麦网' COMMENT '主办方',
  `zhang_hot` int unsigned NOT NULL DEFAULT '0' COMMENT '热度值',
  `zhang_publish_time` datetime NOT NULL COMMENT '发布时间',
  PRIMARY KEY (`zhang_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='演出图文表';
INSERT INTO `zhang_gallery` VALUES (1,'万人演唱会现场直击','粉色霓虹灯海点亮全场，主舞台升降与合唱环节成为当晚最热片段。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=live%20concert%20stage%20with%20pink%20neon%20lights%20and%20excited%20crowd%20night%20photography&image_size=landscape_4_3','演唱会','上海','大麦现场',9821,'2026-11-08 20:00:00'),(2,'经典话剧全新复排','红色幕布与聚光灯下，经典剧本以当代视角重新演绎，连续加演三场。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=theater%20stage%20with%20red%20curtains%20and%20dramatic%20spotlight%20classic%20drama%20performance&image_size=landscape_4_3','话剧','北京','首都剧场',6412,'2026-11-07 19:30:00'),(3,'落日音乐节开票','草坪、晚风与彩色旗帜，八组乐队连唱十小时，早鸟票当日售罄。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=outdoor%20music%20festival%20at%20sunset%20with%20colorful%20flags%20and%20cheerful%20audience&image_size=landscape_4_3','音乐节','成都','麦田文化',8735,'2026-11-06 16:00:00'),(4,'当代艺术大展开幕','百余件抽象绘画与装置作品同场展出，观众可在互动区参与共创。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20art%20exhibition%20gallery%20with%20colorful%20abstract%20paintings%20and%20visitors&image_size=landscape_4_3','艺术展','深圳','城市美术馆',5290,'2026-11-05 10:00:00'),(5,'现代舞专场巡演','蓝色灯光勾勒舞者剪影，六支作品串联成一场关于时间的叙事。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=contemporary%20dance%20performance%20on%20stage%20with%20blue%20lighting%20and%20elegant%20silhouettes&image_size=landscape_4_3','舞蹈','广州','云门舞集',4678,'2026-11-04 19:00:00'),(6,'相声专场笑声不断','老茶馆式舞台搭配暖色灯笼，传统段子与新编包袱交替登场。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20comedy%20teahouse%20stage%20with%20warm%20lanterns%20and%20wooden%20furniture&image_size=landscape_4_3','相声','天津','相声茶馆',7120,'2026-11-03 19:30:00'),(7,'亲子木偶剧周末加场','色彩明快的舞台布景与互动环节，让小朋友在故事中认识友谊。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=family%20friendly%20puppet%20show%20colorful%20stage%20set%20with%20children%20watching%20happily&image_size=landscape_4_3','亲子剧','杭州','小不点剧场',3865,'2026-11-02 14:00:00'),(8,'职业篮球主场之夜','全场灯光秀拉开序幕，末节逆转把气氛推向顶点。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=indoor%20basketball%20arena%20with%20bright%20lights%20and%20energetic%20crowd&image_size=landscape_4_3','体育赛事','北京','城市体育中心',9045,'2026-11-01 19:35:00');
```

### zhang_media

```sql
CREATE TABLE `zhang_media` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '记录主键',
  `zhang_type` varchar(10) NOT NULL DEFAULT '语音' COMMENT '识别类型：语音/图片',
  `zhang_file_name` varchar(120) NOT NULL DEFAULT '' COMMENT '文件名',
  `zhang_file_size` int unsigned NOT NULL DEFAULT '0' COMMENT '文件大小（字节）',
  `zhang_model` varchar(60) NOT NULL DEFAULT '' COMMENT '使用的模型',
  `zhang_result` text NOT NULL COMMENT '识别结果',
  `zhang_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '识别时间',
  PRIMARY KEY (`zhang_id`),
  KEY `zhang_idx_type` (`zhang_type`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='多模态识别记录表';
INSERT INTO `zhang_media` VALUES (1,'语音','zhang_record_1.webm',48213,'Qwen/Qwen3-ASR-1.7B','今天北京的天气非常好，适合去国家大剧院看演出。','2026-11-19 09:10:00'),(2,'语音','zhang_record_2.webm',53820,'Qwen/Qwen3-ASR-1.7B','麻烦帮我把两张周六晚上的话剧票改签到周日。','2026-11-19 09:18:00'),(3,'语音','zhang_record_3.webm',41200,'Qwen/Qwen3-ASR-1.7B','这场演唱会的音响效果比上次好很多，安可环节也很精彩。','2026-11-19 09:26:00'),(4,'语音','zhang_record_4.webm',60114,'Qwen/Qwen3-ASR-1.7B','请问场馆附近有地铁站吗，散场之后好不好打车。','2026-11-19 09:34:00'),(5,'图片','zhang_poster_concert.jpg',204345,'deepseek-ai/DeepSeek-V4.1-Flash','图片是一场夜间演唱会现场，舞台被粉色霓虹灯与蓝色聚光灯照亮，台下观众举起手机欢呼。','2026-11-19 10:02:00'),(6,'图片','zhang_poster_drama.jpg',187902,'deepseek-ai/DeepSeek-V4.1-Flash','图片展示话剧舞台，红色幕布与顶光聚光灯下演员正在表演，舞台右侧摆放木质道具。','2026-11-19 10:11:00'),(7,'图片','zhang_poster_festival.jpg',241877,'deepseek-ai/DeepSeek-V4.1-Flash','图片为落日时分的户外音乐节，草坪上人群密集，舞台两侧挂满彩色旗帜。','2026-11-19 10:19:00'),(8,'图片','zhang_poster_basketball.jpg',226540,'deepseek-ai/DeepSeek-V4.1-Flash','图片是室内篮球场馆，场地中央正在进行比赛，四周看台坐满观众，灯光很亮。','2026-11-19 10:27:00'),(16,'语音','zhang_asr_test.wav',271128,'Qwen/Qwen3-ASR-1.7B','今天北京的天气非常好，适合去国家大剧院看演出。','2026-11-19 13:38:13'),(17,'图片','zhang_vision_test.jpg',204345,'deepseek-ai/DeepSeek-V4.1-Flash','这张图片展示了一个充满活力的**现场音乐会（演唱会）**场景。以下是主要内容的具体描述：\n\n1. **舞台与灯光**：舞台设计极其抢眼，四周被明亮的**粉红色霓虹灯管**勾勒出巨大的框架（包括顶部的拱形横梁和两侧的立柱）。舞台正上方打下数道**蓝色的聚光灯**，与粉红色的环境光形成强烈的冷暖对比。\n2. **乐队与背景**：舞台中央有三位乐手正在演出（左右两侧为吉他手/贝斯手，中间为鼓手），周围摆放着音箱和乐器设备。舞台正后方有一个巨大的**粉色霓虹灯招牌**，上面的文字是类似草书的艺术字（带有明显的AI生成痕迹）。\n3. **观众**：画面的前景是密密麻麻的观众背影（呈剪影状态），许多人高举手臂欢呼，还有不少人举着发光的手机正在拍照或录像，氛围非常热烈。\n4. **其他细节**：图片右下角带有“**AI生成**”的水印标识，说明这是一张由人工智能创作的图像。','2026-11-19 13:38:31'),(18,'语音','zhang_record.webm',72063,'Qwen/Qwen3-ASR-1.7B','一二三，一二三。','2026-11-19 13:46:48'),(19,'语音','zhang_record.webm',56543,'Qwen/Qwen3-ASR-1.7B','一二三，一二三。','2026-11-19 14:31:36'),(20,'图片','6456d107b8b464fa5ecd7d172cb057f.jpg',140355,'deepseek-ai/DeepSeek-V4.1-Flash','这张图片的主体是一位年轻帅气的男明星，他正安静地注视着镜头。他身穿一件粉色灯芯绒外套，内搭带有卡通图案的白色T恤，脖子上佩戴着一条银色项链，发型打理得精致利落。背景是虚化的城市夜景，点缀着冷色调的蓝色和暖色光斑，营造出都市氛围。在画面的最前方，有一条散发着暖黄色光芒的小串灯作为前景，与背景的冷光形成对比，极大地丰富了画面的层次感。','2026-11-23 14:56:28'),(21,'语音','zhang_record.webm',56527,'Qwen/Qwen3-ASR-1.7B','一二三，一二三。','2026-11-23 14:57:25'),(22,'语音','zhang_record.webm',31269,'Qwen/Qwen3-ASR-1.7B','一二三，一二三。','2026-11-24 09:27:23'),(23,'图片','4ca5e1ea606bcac393c6a8a9808862f.png',3982586,'deepseek-ai/DeepSeek-V4.1-Flash','这张图片展现了一位身穿棕色外套的年轻男子，他正托腮倚靠在粗糙的水泥石台上，目光沉静地望向远方。场景设置于傍晚的水边，柔和的粉橘色霞光笼罩着宽阔的河面、模糊的船只以及远处的连绵山脉。画面采用了浅景深的摄影手法，将背景虚化，从而突出了人物略带忧郁的侧颜轮廓与沉思的状态。图片右下角带有“@环球人物杂志”的水印标志。','2026-11-24 09:28:28');
```

### zhang_message

```sql
CREATE TABLE `zhang_message` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '消息主键',
  `zhang_user_id` int unsigned NOT NULL DEFAULT '0' COMMENT '所属用户ID',
  `zhang_role` varchar(20) NOT NULL DEFAULT 'user' COMMENT '消息角色 user/assistant',
  `zhang_content` text NOT NULL COMMENT '消息内容',
  `zhang_model` varchar(80) NOT NULL DEFAULT '' COMMENT '回复模型',
  `zhang_tokens` int unsigned NOT NULL DEFAULT '0' COMMENT '消耗 tokens',
  `zhang_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '消息时间',
  PRIMARY KEY (`zhang_id`),
  KEY `zhang_idx_user` (`zhang_user_id`,`zhang_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='AI 聊天消息表';
INSERT INTO `zhang_message` VALUES (1,1,'user','大麦网最近有哪些热门演唱会？','',0,'2026-11-18 09:00:00'),(2,1,'assistant','近期热门演出有上海站万人演唱会、北京站音乐节和广州站 livehouse 专场，可以在演出图文页查看详情。','deepseek-ai/DeepSeek-V4.1-Flash',186,'2026-11-18 09:00:12'),(3,1,'user','购票后如何申请退款？','',0,'2026-11-18 09:05:00'),(4,1,'assistant','可以在订单详情页提交退款申请，主办方审核通过后原路退回，通常 1-3 个工作日到账。','deepseek-ai/DeepSeek-V4.1-Flash',172,'2026-11-18 09:05:10'),(5,1,'user','帮我写一条演唱会宣传文案。','',0,'2026-11-18 09:10:00'),(6,1,'assistant','万人合唱的夜晚来了！灯光、音浪与荧光海全部就位，点击购票，和喜欢的人一起奔赴现场。','deepseek-ai/DeepSeek-V4.1-Flash',158,'2026-11-18 09:10:08'),(7,1,'user','大麦网支持哪些支付方式？','',0,'2026-11-18 09:15:00'),(8,1,'assistant','支持支付宝、微信支付以及主流银行卡支付，下单后 15 分钟内完成付款即可锁定座位。','deepseek-ai/DeepSeek-V4.1-Flash',165,'2026-11-18 09:15:09');
```

### zhang_review

```sql
CREATE TABLE `zhang_review` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '评论主键',
  `zhang_batch` varchar(32) NOT NULL DEFAULT '' COMMENT '批次号',
  `zhang_row_index` int unsigned NOT NULL DEFAULT '0' COMMENT '批次内序号',
  `zhang_file_name` varchar(120) NOT NULL DEFAULT '' COMMENT '上传文件名',
  `zhang_model` varchar(80) NOT NULL DEFAULT '' COMMENT '评价使用模型',
  `zhang_content` varchar(500) NOT NULL COMMENT '评论内容',
  `zhang_sentiment` varchar(10) NOT NULL DEFAULT '中评' COMMENT '大模型判定结果：好评/中评/差评',
  `zhang_score` tinyint unsigned NOT NULL DEFAULT '60' COMMENT '情感得分 0-100',
  `zhang_reason` varchar(255) NOT NULL DEFAULT '' COMMENT '判定理由',
  `zhang_featured` tinyint NOT NULL DEFAULT '0' COMMENT '是否精选 1 是 0 否',
  `zhang_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '入库时间',
  PRIMARY KEY (`zhang_id`),
  KEY `zhang_idx_batch` (`zhang_batch`)
) ENGINE=InnoDB AUTO_INCREMENT=78 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='商业评论与情感判定表';
INSERT INTO `zhang_review` VALUES (1,'seed-2026-11-16',1,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','演出很精彩，灯光舞美都在线，入场流程也很快，工作人员引导清晰。','好评',92,'对演出内容与入场服务均给出明确肯定',1,'2026-11-16 10:00:00'),(2,'seed-2026-11-16',2,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','票面价格合理，座位视角比想象中好，音响效果很清楚，会推荐朋友来。','好评',88,'价格、视角、音响三项正向评价，且有推荐意愿',1,'2026-11-16 10:00:00'),(3,'seed-2026-11-16',3,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','节目整体还行，就是中场休息时间有点长，希望下次能优化一下节奏。','中评',62,'整体认可但指出中场节奏问题，情绪中性偏弱',0,'2026-11-16 10:00:00'),(4,'seed-2026-11-16',4,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','排队进场花了一个多小时，现场指示不清，散场时非常拥堵。','差评',30,'集中抱怨入场效率、指示与疏散秩序',0,'2026-11-16 10:00:00'),(5,'seed-2026-11-16',5,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','音响一直有杂音，后排几乎听不清，客服电话也打不通。','差评',22,'明确反映音响故障与客服失联，情绪强烈负面',0,'2026-11-16 10:00:00'),(6,'seed-2026-11-16',6,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','演出内容不错，节奏紧凑，主持人互动也自然。','好评',80,'对内容节奏与主持互动给出正面评价',0,'2026-11-16 10:00:00'),(7,'seed-2026-11-16',7,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','内容还可以，但票价偏高，性价比一般般。','中评',55,'内容认可但认为票价偏高，整体评价中庸',0,'2026-11-16 10:00:00'),(8,'seed-2026-11-16',8,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','临开场前才通知改期，退款流程走了半个月还没到账。','差评',35,'对通知时效与退款效率严重不满',1,'2026-11-16 10:00:00'),(16,'r1794808221671',1,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','演唱会现场氛围太好了，全场大合唱，鸡皮疙瘩都起来了，值回票价。','好评',92,'现场氛围热烈，大合唱感人，值回票价',0,'2026-11-16 13:50:21'),(17,'r1794808221671',2,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','音响声音有点闷，靠后排基本听不清主唱在唱什么，体验打折。','差评',35,'音响闷且后排听不清，体验差',1,'2026-11-16 13:50:21'),(18,'r1794808221671',3,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','入场排队排了四十分钟，检票口太少，建议增加通道。','中评',55,'排队时间长，建议增加通道，中性建议',1,'2026-11-16 13:50:21'),(19,'r1794808221671',4,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','舞台灯光设计很震撼，配合音乐节奏变化，视觉和听觉都很享受。','好评',90,'灯光震撼，视听享受',0,'2026-11-16 13:50:21'),(20,'r1794808221671',5,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','票价偏贵，内场最贵档要两千多，感觉性价比一般。','中评',50,'票价贵性价比一般，态度中性',0,'2026-11-16 13:50:21'),(21,'r1794808221671',6,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','安可环节返场三首，主唱状态很好，唱功比 CD 还好听。','好评',95,'安可返场，唱功出色',0,'2026-11-16 13:50:21'),(22,'r1794808221671',7,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','座位间距太窄，膝盖一直顶着前排椅背，坐着很不舒服。','差评',30,'座位窄不舒服，负面体验',1,'2026-11-16 13:50:21'),(23,'r1794808221671',8,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','主办方流程安排专业，开场准时，换场间隔控制在十分钟以内，很舒服。','好评',88,'流程专业准时，体验舒适',0,'2026-11-16 13:50:21'),(24,'r1794808221671',9,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','现场大屏有点卡，回放镜头经常延迟，观感受影响。','差评',40,'大屏卡顿延迟，影响观感',1,'2026-11-16 13:50:21'),(25,'r1794808221671',10,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','朋友推荐来的，第一次看演唱会，整体很惊喜，下次还来。','好评',90,'首次观演惊喜，有推荐意愿',0,'2026-11-16 13:50:21'),(26,'r1794808221671',11,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','散场疏导很差，所有人挤在同一个出口，走了半小时才出馆。','差评',25,'散场疏导差，拥挤耗时',1,'2026-11-16 13:50:21'),(27,'r1794808221671',12,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','周边售卖点排队太长，演出都开始了还没买到纪念 T 恤。','差评',30,'周边排队久，错过演出',1,'2026-11-16 13:50:21'),(28,'r1794808221671',13,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','中场休息时间有点久，二十分钟里大家只能干坐着。','中评',50,'中场休息久，中性不满',0,'2026-11-16 13:50:21'),(29,'r1794808221671',14,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','这首歌的舞美用了全息投影，现场效果比视频里好太多。','好评',93,'全息投影效果好，超出预期',0,'2026-11-16 13:50:21'),(30,'r1794808221671',15,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','座位视角和官方预览图差别不大，基本没有被遮挡。','好评',85,'视角无遮挡，符合预期',0,'2026-11-16 13:50:21'),(31,'r1794808221671',16,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','天气热但场馆空调很足，观演过程很舒适，组织方考虑周到。','好评',90,'空调足舒适，考虑周到',0,'2026-11-16 13:50:21'),(32,'r1794808221671',17,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','票务系统开票秒没，加价黄牛随处可见，希望能加强管控。','差评',20,'票务秒没黄牛多，强烈不满',1,'2026-11-16 13:50:21'),(33,'r1794808221671',18,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','舞台升降台出现了十几秒故障，工作人员处理得还算及时。','中评',60,'舞台故障但处理及时，褒贬参半',1,'2026-11-16 13:50:21'),(34,'r1794808221671',19,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','整体编排有些散，不同段落衔接生硬，像拼盘演出。','差评',40,'编排散乱衔接生硬，负面评价',1,'2026-11-16 13:50:21'),(35,'r1794808221671',20,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','客服回复很快，改签问题十分钟就解决了，服务态度不错。','好评',88,'客服高效，服务态度好',0,'2026-11-16 13:50:21'),(36,'r1794808280734',1,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','话剧演员台词功底扎实，两个半小时全程没有出戏。','好评',90,'台词功底扎实，全程沉浸',0,'2026-11-16 13:51:20'),(37,'r1794808280734',2,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','剧场座椅很旧，坐着腰疼，中途一直调整姿势。','差评',30,'座椅老旧，腰疼不适',0,'2026-11-16 13:51:20'),(38,'r1794808280734',3,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','剧本改编得不错，加入了当代视角，比老版本更有共鸣。','好评',85,'改编有当代视角，共鸣强',0,'2026-11-16 13:51:20'),(39,'r1794808280734',4,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','字幕屏位置太高，前排观众需要一直抬头看，脖子很累。','差评',30,'字幕屏位置高，脖子受累',1,'2026-11-16 13:51:20'),(40,'r1794808280734',5,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','中场休息只有十分钟，卫生间排队根本来不及。','差评',35,'中场休息短，排队来不及',1,'2026-11-16 13:51:20'),(41,'r1794808280734',6,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','灯光很有层次，几处独白用追光处理得很细腻。','好评',82,'灯光层次细腻，追光处理',0,'2026-11-16 13:51:20'),(42,'r1794808280734',7,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','票价三百多偏贵，但演员阵容确实是实力派，勉强能接受。','中评',60,'票价高但实力派，勉强接受',0,'2026-11-16 13:51:20'),(43,'r1794808280734',8,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','道具换景有两次明显拖沓，听得到台后搬东西的声音。','差评',30,'换景拖沓有声响，影响沉浸',1,'2026-11-16 13:51:20'),(44,'r1794808280734',9,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','剧场空调太冷，建议提醒观众带外套。','中评',55,'空调太冷，提醒带外套',0,'2026-11-16 13:51:20'),(45,'r1794808280734',10,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','整体节奏偏慢，第一幕有点拖，第二幕才进入状态。','中评',50,'节奏慢，第一幕拖沓',0,'2026-11-16 13:51:20'),(46,'r1794808280734',11,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','演出结束后有十分钟主创交流，导演分享创作细节，很有收获。','好评',88,'主创交流分享细节，有收获',0,'2026-11-16 13:51:20'),(47,'r1794808280734',12,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','翻译版本台词偏书面化，听起来不够口语，有点出戏。','差评',40,'台词书面化，出戏',0,'2026-11-16 13:51:20'),(48,'r1794808280734',13,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','座位是阶梯式的，前后排视野都不错，这点很加分。','好评',80,'座位阶梯式视野好',0,'2026-11-16 13:51:20'),(49,'r1794808280734',14,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','开场晚了二十分钟，也没有任何解释说明，体验很差。','差评',25,'开场迟到20分钟无解释，体验差',1,'2026-11-16 13:51:20'),(50,'r1794808280734',15,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','小剧场近距离观演很有代入感，演员的表情细节都能看清。','好评',85,'小剧场近距离有代入感',1,'2026-11-16 13:51:20'),(51,'r1794808280734',16,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','演出质量不错，但剧场周边停车非常不方便，建议公共交通前往。','中评',60,'演出好但停车不便，建议公共交通',0,'2026-11-16 13:51:20'),(52,'r1794808280734',17,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','返场谢幕很用心，演员二次出来鞠躬致谢，观众掌声持续很久。','好评',82,'返场谢幕用心，掌声久',0,'2026-11-16 13:51:20'),(53,'r1794808280734',18,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','剧情后半段逻辑有点乱，几个人物动机没交代清楚。','差评',30,'剧情后半段逻辑乱，动机不清',1,'2026-11-16 13:51:20'),(54,'r1794808280734',19,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','电子票入场很顺畅，扫码即进，比纸质票方便很多。','好评',80,'电子票扫码顺畅方便',0,'2026-11-16 13:51:20'),(55,'r1794808280734',20,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','希望多引进一些原创作品，不要总是翻拍经典。','中评',50,'希望多引进原创作品',0,'2026-11-16 13:51:20'),(56,'r1794810238939',1,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','购票流程很顺畅，选座界面清晰，支付完成立即收到电子票。','好评',88,'购票流程顺畅，界面清晰，支付即时收到票',0,'2026-11-16 14:23:58'),(57,'r1794810238939',2,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','退款申请三天了还在审核，客服电话一直占线，很失望。','差评',20,'退款审核慢，客服联系不上，体验差',1,'2026-11-16 14:23:58'),(58,'r1794810238939',3,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','开票提醒推送很及时，帮我在高峰期抢到了理想座位。','好评',85,'推送及时，帮助抢到理想座位',0,'2026-11-16 14:23:58'),(59,'r1794810238939',4,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','同一个演出不同渠道加价差三四百，官方渠道反而更贵了。','差评',35,'渠道加价差异大，官方更贵，不满',1,'2026-11-16 14:23:58'),(60,'r1794810238939',5,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','实名制信息填错后无法修改，最后只能重新买一张。','差评',25,'实名信息无法修改，被迫重买',1,'2026-11-16 14:23:58'),(61,'r1794810238939',6,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','App 页面加载偏慢，抢票的时候卡了两次，差点没抢到。','中评',55,'页面加载慢，抢票卡顿，但未完全失败',0,'2026-11-16 14:23:58'),(62,'r1794810238939',7,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','会员权益缩水明显，原本的优先购票变成了抽签，体验下降。','差评',30,'会员权益缩水，优先购票变抽签',1,'2026-11-16 14:23:58'),(63,'r1794810238939',8,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','发票申请两天就开出来了，报销很顺利。','好评',90,'发票开具快速，报销顺利',0,'2026-11-16 14:23:58'),(64,'r1794810238939',9,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','客服态度礼貌，但权限有限，很多问题要转好几层才能解决。','中评',60,'客服礼貌但权限有限，效率低',0,'2026-11-16 14:23:58'),(65,'r1794810238939',10,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','改期通知当天才发短信，行程全部打乱，希望提前告知。','差评',40,'改期通知太晚，行程被打乱',1,'2026-11-16 14:23:58'),(66,'r1794810238939',11,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','退票手续费按阶梯收取还算透明，规则页写得很清楚。','好评',82,'退票手续费透明，规则清晰',0,'2026-11-16 14:23:58'),(67,'r1794810238939',12,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','取票码在演出前一小时才显示，营销活动信息每天都推，干扰很大。','差评',30,'取票码显示晚，营销推送干扰大',1,'2026-11-16 14:23:58'),(68,'r1794810238939',13,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','价格和座位视角预览基本一致，没有被坑的感觉。','好评',85,'价格与预览一致，无欺骗感',0,'2026-11-16 14:23:58'),(69,'r1794810238939',14,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','演出临时取消，退款到账用了七个工作日，速度可以接受。','中评',65,'退款到账时间可接受，但稍慢',0,'2026-11-16 14:23:58'),(70,'r1794810238939',15,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','账号被判定异常订单直接取消，申诉渠道很不明确。','差评',15,'订单被异常取消，申诉渠道不明',1,'2026-11-16 14:23:58'),(71,'r1794810238939',16,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','购票时强制绑定观演人，家人临时不能去也没法转赠，不够灵活。','中评',50,'强制绑定观演人，转赠不灵活',1,'2026-11-16 14:23:58'),(72,'r1794810238939',17,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','小程序和 App 的订单信息不同步，查订单要在两个地方来回看。','差评',35,'订单信息不同步，查询不便',0,'2026-11-16 14:23:58'),(73,'r1794810238939',18,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','新用户优惠力度挺大，首单减了五十，体验不错。','好评',87,'新用户优惠大，首单减五十',0,'2026-11-16 14:23:58'),(74,'r1794810238939',19,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','夜间客服响应慢，等了二十分钟才有人工接入。','差评',30,'夜间客服响应慢，等待时间长',0,'2026-11-16 14:23:58'),(75,'r1794810238939',20,'zhang_review_mock.xlsx','deepseek-ai/DeepSeek-V4.1-Flash','整体使用两年多，稳定性越来越好，希望继续优化退款效率。','好评',78,'整体稳定，但退款效率待提升',0,'2026-11-16 14:23:58'),(76,'r1795416890512',1,'','','这里填写一条商业评论，例如：演出很精彩，灯光舞美都在线，但入场排队时间较长。','中评',60,'演出精彩但排队较长，褒贬参半',0,'2026-11-23 14:54:50'),(77,'r1795416890512',2,'','','第二条评论……','中评',50,'评论内容不完整，无法判断',0,'2026-11-23 14:54:50');
```

### zhang_kb_document

```sql
CREATE TABLE `zhang_kb_document` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '文档主键',
  `zhang_name` varchar(160) NOT NULL COMMENT '文档名称',
  `zhang_type` varchar(20) NOT NULL DEFAULT 'txt' COMMENT '文件类型（txt/md/pdf）',
  `zhang_size` int unsigned NOT NULL DEFAULT '0' COMMENT '文件字节数',
  `zhang_char_count` int unsigned NOT NULL DEFAULT '0' COMMENT '正文字符总数',
  `zhang_chunk_count` int unsigned NOT NULL DEFAULT '0' COMMENT '分片数量',
  `zhang_source` varchar(20) NOT NULL DEFAULT 'upload' COMMENT '来源：upload 上传 / seed 预置',
  `zhang_created_time` datetime NOT NULL COMMENT '入库时间',
  PRIMARY KEY (`zhang_id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='知识库文档表';
INSERT INTO `zhang_kb_document` VALUES (1,'大麦网购票流程说明.txt','txt',641,219,2,'seed','2026-11-12 09:00:00'),(2,'退票与改签规则.txt','txt',601,209,2,'seed','2026-11-12 09:02:00'),(3,'儿童票与特殊人群票.txt','txt',510,182,2,'seed','2026-11-12 09:04:00'),(4,'实名制购票与入场核验.pdf','pdf',546,186,2,'seed','2026-11-12 09:06:00'),(5,'取票与电子票使用说明.txt','txt',520,182,2,'seed','2026-11-12 09:08:00'),(6,'发票与报销说明.txt','txt',531,181,2,'seed','2026-11-12 09:10:00'),(7,'场馆交通与停车指南.txt','txt',518,202,2,'seed','2026-11-12 09:12:00'),(8,'会员积分与优惠券规则.txt','txt',526,194,2,'seed','2026-11-12 09:14:00'),(11,'大麦网观演须知与安检规定.txt','txt',2165,783,3,'upload','2026-11-12 14:58:00'),(12,'实名制购票与退票手续费规则.txt','txt',2137,777,3,'upload','2026-11-12 14:58:00'),(13,'演出延期取消与防诈骗指南.txt','txt',2083,741,3,'upload','2026-11-12 14:58:00'),(14,'演出购票与选座指南.txt','txt',2151,751,3,'upload','2026-11-12 14:58:00');
```

### zhang_kb_chunk

```sql
CREATE TABLE `zhang_kb_chunk` (
  `zhang_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '分片主键',
  `zhang_doc_id` int unsigned NOT NULL COMMENT '所属文档主键',
  `zhang_chunk_index` int unsigned NOT NULL DEFAULT '0' COMMENT '分片序号（从 0 开始）',
  `zhang_content` text NOT NULL COMMENT '分片文本内容',
  `zhang_char_count` int unsigned NOT NULL DEFAULT '0' COMMENT '分片字符数',
  `zhang_created_time` datetime NOT NULL COMMENT '创建时间',
  PRIMARY KEY (`zhang_id`),
  KEY `zhang_kb_chunk_doc_index` (`zhang_doc_id`),
  CONSTRAINT `zhang_kb_chunk_doc_fk` FOREIGN KEY (`zhang_doc_id`) REFERENCES `zhang_kb_document` (`zhang_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='知识库分片表';
INSERT INTO `zhang_kb_chunk` VALUES (1,1,0,'第一步：在首页或搜索框查找演出，进入演出详情页查看场次、票价与座位图。第二步：选择场次和票档，点击立即购买，进入选座页面。第三步：选座后确认订单信息，包括观演人、联系电话与取票方式。第四步：提交订单并在 15 分钟内完成支付，超时订单将自动取消。',123,'2026-11-12 09:00:00'),(2,1,1,'支付方式支持支付宝、微信支付和银行卡。支付成功后订单状态变为已支付，可在我的订单中查看电子票或取票码。若支付失败，系统会在 15 分钟后释放锁定的座位。企业团购订单需联系客服开通批量下单权限。',96,'2026-11-12 09:00:00'),(3,2,0,'演出票属于特殊商品，除演出取消或延期外原则上不支持退换。若演出因主办方原因取消，用户可在公告发布后 7 个工作日内通过我的订单申请全额退款，退款原路返回，到账时间为 1 至 7 个工作日。因个人原因无法观演的订单不支持退票。',112,'2026-11-12 09:02:00'),(4,2,1,'未出票的订单可在开演前 48 小时申请改签至同一演出的其他场次，每个订单仅支持一次改签，改签不收手续费但需补差价。已取实体票的订单不支持改签和退票。涉及实名制的演出改签需重新核验观演人身份信息。',97,'2026-11-12 09:02:00'),(5,3,0,'身高 1.2 米以下儿童在成人陪同下可免票入场，一名成人仅限携带一名免票儿童，免票儿童不单独占座。身高 1.2 米至 1.5 米的儿童需购买儿童票，儿童票价格为同场次同票档成人票的 5 折。',95,'2026-11-12 09:04:00'),(6,3,1,'部分亲子剧和儿童音乐剧实行全场一人一票制，不设免票身高标准，购票前请在演出详情页确认。持有效证件的残障人士、现役军人可购买优惠票，入场时需出示证件原件，否则需补齐全价票差额。',87,'2026-11-12 09:04:00'),(7,4,0,'标注实名制的演出，每个证件号码限购 1 至 2 张票，下单时必须填写观演人真实姓名与身份证号，观演人信息提交后不可修改。购票成功后不支持转让和二次销售，入场时须持本人身份证原件核验。',91,'2026-11-12 09:06:00'),(8,4,1,'入场核验流程：现场闸机刷身份证读取观演人信息，人脸比对通过后开闸入场。证件人证不符、证件过期或使用他人证件的，主办方有权拒绝入场且不退款。电子票二维码仅为辅助凭证，最终以身份证核验结果为准。',95,'2026-11-12 09:06:00'),(9,5,0,'电子票用户无需换票，可直接凭电子票二维码入场，建议提前将二维码加入手机钱包或截图保存，避免入场时网络不稳定。需要实体票的用户可在开演前 2 小时到场馆自助取票机，凭取票码和身份证自助打印。',94,'2026-11-12 09:08:00'),(10,5,1,'快递送票需在开演前 5 个工作日下单，偏远地区需提前 7 个工作日。快递票丢失不补不退，请妥善保管。若自助取票机故障，可到场馆服务台人工取票，人工窗口在开演前 90 分钟开放。',88,'2026-11-12 09:08:00'),(11,6,0,'订单支付成功后可在我的订单中申请电子发票，支持增值税普通发票和增值税专用发票。普通发票在申请后 1 个工作日内开具；专用发票需先提交公司名称、纳税人识别号、开户行及账号，审核通过后 3 个工作日内开具。',101,'2026-11-12 09:10:00'),(12,6,1,'发票金额为订单实付金额，不含优惠券抵扣部分。演出取消并全额退款的订单，已开具的发票需先申请红冲后方可退款。发票抬头一经开具不可修改，如需变更请在开具前核对信息。',80,'2026-11-12 09:10:00'),(13,7,0,'大麦城市演艺中心位于地铁 2 号线文化广场站 B 出口步行 300 米处，也可乘坐公交 12 路、38 路、夜班 5 路至演艺中心站。演出日场馆周边道路会实施临时交通管制，建议优先选择地铁出行。',97,'2026-11-12 09:12:00'),(14,7,1,'场馆地下停车场共有 420 个车位，演出日只对持票观众开放，停车费每小时 8 元，单日封顶 60 元。散场后停车场离场通道为 B1 层 B 区，建议提前 15 分钟离场避开高峰。场馆设有轮椅通道与无障碍卫生间。',105,'2026-11-12 09:12:00'),(15,8,0,'会员每消费 1 元累计 1 积分，积分自获取之日起 12 个月内有效，过期自动清零。积分可在会员中心按 100 积分抵扣 1 元，单笔订单最多抵扣订单金额的 20%。退票订单对应积分将同步扣回。',97,'2026-11-12 09:14:00'),(16,8,1,'优惠券分为满减券、折扣券和专享券，一张订单只能使用一张优惠券，优惠券不可与积分抵扣同时使用（专享券除外）。优惠券需在有效期内使用，过期不补。会员等级每年 1 月 1 日根据上一年消费额重新评定。',97,'2026-11-12 09:14:00'),(19,11,0,'大麦网观演须知与安检规定\n一、入场时间与检票\n大型演唱会、音乐节通常建议观众在演出开始前约 120 分钟到场，开演前 60 至 90 分钟开始检票。演出票仅限当日当场次使用，一人一票，副券撕下无效，票面涂改无效，损坏或遗失不补。入场后请对号入座，不占用通道、不遮挡邻座视线、不翻越护栏、不踩踏座椅，进出场听从现场工作人员指引。二、禁止携带物品\n由于安保和版权原因，大多数演出、展览及比赛场所禁止携带以下物品入场：\n1. 打火机、冷烟火、烟花爆竹等易燃易爆物品；2. 管制刀具、仿真枪等危险物品；3. 软硬包装饮料、各类液态饮品、食品及包裹；4. 激光笔、扩音器、专业摄录设备及三脚架；5. 大体积行李、易碎容器、尖锐物品、长柄伞；',315,'2026-11-12 14:58:00'),(20,11,1,'料、各类液态饮品、食品及包裹；4. 激光笔、扩音器、专业摄录设备及三脚架；5. 大体积行李、易碎容器、尖锐物品、长柄伞；6. LED 应援牌、旗帜、横幅、标语、喷涂颜料；7. 宠物（导盲犬除外）。多数场馆不设寄存处，请自行保管随身物品，贵重物品请尽量少带。三、儿童与特殊人群\n演唱会门票一般不设儿童免票政策，儿童一律凭票入场；未成年人需由成人陪同入场。未办理身份证的儿童可携带户口本原件，走人工通道核验入场。孕妇、患有严重心脏疾病的人群、7 岁以下及 70 岁以上观众不建议入场观演，请根据自身身体状况谨慎购票。部分亲子剧、儿童剧另有身高标准，需以演出详情页说明为准。四、现场秩序与财物安全\n请自觉排队、配合安检，不插队抢行、不起哄喧闹。',319,'2026-11-12 14:58:00'),(21,11,2,'子剧、儿童剧另有身高标准，需以演出详情页说明为准。四、现场秩序与财物安全\n请自觉排队、配合安检，不插队抢行、不起哄喧闹。带老人、小孩观演务必全程看护，避免走失。自驾观众停车后请检查车门车窗是否锁闭，车内不放置贵重财物。散场时请随手带走垃圾，不刻画、不折损公共设施，不踩踏绿植。五、票务凭证说明\n电子票为入场主要凭证，建议提前将二维码加入手机钱包或截图保存，避免入场时网络不稳定。现场任何以“工作人员名义”兜售工作证件、承诺带人入场的行为均属违法，请勿相信。',228,'2026-11-12 14:58:00'),(22,12,0,'实名制购票与退票手续费规则\n一、实名购票规则\n多数热门演出实行实名制购票，一张门票对应一个证件，每个证件号码限购 1 至 2 张，具体限购数量以演出详情页为准。支持的证件类型包括：居民身份证、港澳居民来往内地通行证、台湾居民来往大陆通行证、外国人永久居留身份证、外国护照。下单时填写的观演人须与实际观演人保持一致，信息提交后不可修改。二、强实名入场核验\n实行“强实名”政策的演出，入场时将严格核验观演人身份证原件、电子票及人脸信息，人、证、票三者一致方可入场。除官方核验流程外，无任何其他入场方式。门票不支持转赠与转售，不得更名，请根据个人时间与行程谨慎购买。三、退票阶梯手续费',289,'2026-11-12 14:58:00'),(23,12,1,'除官方核验流程外，无任何其他入场方式。门票不支持转赠与转售，不得更名，请根据个人时间与行程谨慎购买。三、退票阶梯手续费\n演出票为有价票券，非普通商品，其承载的文化服务具有时效性与稀缺性。部分演出在开票后一定时间内支持有条件退票，手续费按申请退票的时间阶梯计算。以某巡回演唱会为例：\n1. 开票后 24 小时内申请退票，手续费 0%；2. 开票后 24 至 48 小时申请退票，手续费 20%；3. 开票后 48 至 72 小时申请退票，手续费 50%；4. 超过上述时限后，除法定的不可抗力因素外，不再接受任何形式的退换票。所有退票仅支持整单整退，即一个订单号下的多张门票无法拆分退票。四、退款到账与发票处理',304,'2026-11-12 14:58:00'),(24,12,2,'因素外，不再接受任何形式的退换票。所有退票仅支持整单整退，即一个订单号下的多张门票无法拆分退票。四、退款到账与发票处理\n退票审核通过后，款项按原支付渠道退回，通常 1 至 7 个工作日到账。已开具发票的订单需先申请发票红冲后方可退款。使用优惠券或积分的订单，退款时优惠金额与积分按规则同步扣回。五、异常订购行为\n对于异常订购行为，平台有权在订单成立或生效后取消订单并退款。异常订购包括但不限于：通过同一账号订购超出限购张数的订单；经合理判断认为非真实消费者的下单行为，例如使用批量相同或虚构的支付账号、收货地址、收件人、电话号码下单。',267,'2026-11-12 14:58:00'),(25,13,0,'演出延期取消处理与防诈骗指南\n一、演出延期或取消的处理\n若演出受不可抗力影响（如极端天气、公共卫生事件、场地故障等）延期或取消，平台将按项目官方通知方案处理已售门票，通常包括无条件退票或换场处理。因观演产生的交通、住宿等其他费用需由观众自行承担，建议出行前关注演出主办方与购票平台的官方公告。二、退票受理时限\n演出取消公告发布后，一般需在 7 个工作日内通过订单详情页提交退票申请，逾期可能无法受理。整单退票、全额退款，款项按原支付渠道退回，1 至 7 个工作日到账。三、购票防诈骗提醒\n1. 请认准官方购票渠道，不要相信“代抢票”“黄牛”“个人转让”“内部渠道”“大麦员工”等名义的私下兜售，此类行为均存在诈骗风险；',309,'2026-11-12 14:58:00'),(26,13,1,'准官方购票渠道，不要相信“代抢票”“黄牛”“个人转让”“内部渠道”“大麦员工”等名义的私下兜售，此类行为均存在诈骗风险；2. 现场任何以工作人员名义兜售工作证件、承诺带人入场的行为均属违法行为，请勿上当；3. 凡是绕开正规平台、通过私下交易付款，或以各种理由要求反复付款、缴纳保证金、退款交保证金的，都是诈骗；4. 保管好个人账号、密码、短信验证码，切勿告知他人，也不要向他人透露银行卡号与验证码；5. 如不幸被骗，请保存好聊天记录、转账凭证等证据，及时拨打 96110 报警，警方可对涉诈账户快速止付、冻结。四、平台风控与公平购票',266,'2026-11-12 14:58:00'),(27,13,2,'，请保存好聊天记录、转账凭证等证据，及时拨打 96110 报警，警方可对涉诈账户快速止付、冻结。四、平台风控与公平购票\n为维护公平购票环境，平台会启用高级别安全防御机制，通过技术手段实时识别并拦截使用虚拟设备、不安全插件、外挂软件、网络代理等恶意抢票行为，打击黑灰产刷票与黄牛倒卖。对使用外挂抢票、批量虚假账号下单的订单，平台有权取消并限制相关账号购票。五、购票前提示\n购买前请提前规划行程，做好相应准备，避免影响正常观演。热门场次开票即售罄时，请继续关注官方后续放票信息，切勿转向非官方渠道加价购买。',251,'2026-11-12 14:58:00'),(28,14,0,'演出购票与选座实用指南\n一、开票前的准备\n热门演唱会的开票窗口往往只有几分钟，真正决定成败的是开票前的准备。建议先在平台完成实名信息预填，并设置好常用观演城市、预算区间与座位偏好；随后在演出详情页点击“开票提醒”，系统会在开票前 15 分钟推送通知。如果对某位艺人特别关注，可以订阅其艺人主页，新场次上线时订阅用户会优先收到消息，通常比首页热卖榜更早一步。二、选座与视角判断\n同一场演出不同座位的体验差距可能很大。购票页提供场馆平面图，标注了舞台朝向、音控台位置以及可能存在的视线遮挡区域。预算有限时，二层看台正对舞台的中区通常比一层侧区更划算。',273,'2026-11-12 14:58:00'),(29,14,1,'馆平面图，标注了舞台朝向、音控台位置以及可能存在的视线遮挡区域。预算有限时，二层看台正对舞台的中区通常比一层侧区更划算。建议同时打开座位视角预览，参考真实观众拍摄的照片：若更在意氛围，内场靠后区域往往比看台更有现场感；若更在意完整舞台调度与视觉呈现，看台中区更合适。三、票价档位与购票渠道\n演出的票价通常分为看台票与内场票多个档位，价格随离舞台距离与视角递增。部分演出设有 VIP 票，包含提前入场、专属通道或周边礼包等权益，入场顺序一般为 VIP 票优先于全价票。请以官方公布的售票平台为准，同一演出可能有多个官方售票渠道，切勿在非官方渠道加价购买。四、订单与发票',283,'2026-11-12 14:58:00'),(30,14,2,'票优先于全价票。请以官方公布的售票平台为准，同一演出可能有多个官方售票渠道，切勿在非官方渠道加价购买。四、订单与发票\n支付成功后订单状态变为已支付，可在订单详情页查看电子票或取票码，并支持转赠、行程提醒与入场凭证归档（具体以演出规则为准）。需要报销的观众可在演出开始前于订单详情页提交发票申请，平台会将电子发票发送至预留邮箱。发票金额为订单实付金额，不含优惠券抵扣部分。五、观演小贴士\n演出时长通常在 120 分钟左右，以现场为准。建议提前查看场馆交通与周边餐饮，优先选择地铁出行，避开演出日场馆周边的临时交通管制。演出期间请遵守现场规定，文明观演，共同维护良好的现场环境。',287,'2026-11-12 14:58:00');
```

### 2026-12-10 补充：`zhang_news` 与 `zhang_show_photo` 测试数据（各 8 条）

```sql
INSERT INTO `zhang_news` VALUES (1,'国产大模型发布多模态推理新版本','新一代国产大模型支持图文混合推理，在数学与代码任务上表现提升明显，并开放了开发者调用接口。','张钧乔','科技日报','人工智能',1286,'2026-11-08 09:30:00'),(2,'3nm 工艺芯片量产良率突破八成','国内晶圆厂宣布 3nm 工艺试产良率超过 80%，首批芯片已交付移动设备客户。','张钧乔','半导体观察','芯片制造',964,'2026-11-07 14:10:00'),(3,'低轨卫星互联网完成首次全球组网测试','由数百颗低轨卫星组成的星座完成全球通信测试，偏远地区时延降至 30 毫秒以内。','张钧乔','航天快讯','航天通信',1532,'2026-11-06 10:45:00'),(4,'固态电池能量密度提升至 400Wh/kg','新型固态电解质方案通过中试验证，电池能量密度达到 400Wh/kg，循环寿命超过 2000 次。','张钧乔','新能源前沿','新能源',1105,'2026-11-05 16:20:00'),(5,'开源操作系统发布 6.0 版本内核','新版本内核优化了调度算法与文件系统性能，服务器场景下吞吐提升约 15%。','张钧乔','开源社区','操作系统',738,'2026-11-04 11:00:00'),(6,'智能眼镜实现全天候实时翻译','新款智能眼镜支持 40 种语言实时翻译，续航提升至 10 小时，重量减轻至 48 克。','张钧乔','消费电子报','消费电子',1420,'2026-11-03 15:35:00'),(7,'自动驾驶路测里程突破千万公里','国内自动驾驶企业累计路测里程突破一千万公里，城市复杂路况接管率下降四成。','张钧乔','智能出行','自动驾驶',892,'2026-11-02 09:15:00'),(8,'量子计算原型机完成 200 比特纠缠','科研团队实现 200 比特超导量子纠缠，关键门操作保真度达到 99.2%。','张钧乔','科学在线','量子计算',1764,'2026-11-01 13:40:00');
INSERT INTO `zhang_show_photo` VALUES (1,'星河巡回演唱会·北京站','全新舞台设计融合灯光矩阵与升降机关，带来沉浸式视听体验。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=concert%20stage%20with%20pink%20and%20blue%20neon%20lights%2C%20singer%20silhouette%2C%20crowd%20holding%20light%20sticks%2C%20cinematic%20photography&image_size=landscape_4_3','演唱会','北京','国家体育场（鸟巢）',380,'2026-11-28 10:00:00'),(2,'时光音乐会·上海站','以钢琴与弦乐为主的治愈系现场，重温经典旋律。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=acoustic%20concert%20stage%20with%20warm%20golden%20lighting%2C%20grand%20piano%2C%20intimate%20atmosphere%2C%20soft%20bokeh&image_size=landscape_4_3','演唱会','上海','梅赛德斯-奔驰文化中心',480,'2026-11-26 14:30:00'),(3,'经典话剧《茶馆》复排','老舍经典作品复排，三幕跨越半个世纪的时代浮沉。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20theater%20stage%2C%20vintage%20teahouse%20set%2C%20dramatic%20warm%20spotlight%2C%20actors%20in%20period%20costumes&image_size=landscape_4_3','话剧','北京','首都剧场',280,'2026-11-24 09:20:00'),(4,'悬疑话剧《雾中来客》','密闭空间中的心理博弈，结局反转出人意料。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dark%20mystery%20theater%20stage%2C%20thick%20fog%2C%20single%20spotlight%2C%20tense%20cinematic%20atmosphere&image_size=landscape_4_3','话剧','上海','上海大剧院',320,'2026-11-22 16:40:00'),(5,'夏日星空音乐节','连续三天三十组乐队，草原夜空下的音乐狂欢。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=outdoor%20music%20festival%20at%20night%2C%20colorful%20stage%20lights%2C%20excited%20crowd%2C%20starry%20sky%2C%20wide%20shot&image_size=landscape_4_3','音乐节','成都','成都露天音乐公园',260,'2026-11-20 11:10:00'),(6,'城市民谣音乐节','民谣歌手集结，木吉他与人声的温柔午后。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=outdoor%20folk%20music%20festival%20in%20daytime%2C%20acoustic%20guitars%2C%20greenery%2C%20relaxed%20crowd%2C%20warm%20sunlight&image_size=landscape_4_3','音乐节','杭州','杭州西湖文化广场',198,'2026-11-18 15:00:00'),(7,'敦煌数字艺术展','高精度壁画复刻与沉浸投影，重现丝路文明。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=immersive%20digital%20art%20exhibition%2C%20glowing%20projections%20of%20dunhuang%20murals%2C%20blue%20and%20gold%20light%2C%20futuristic%20gallery&image_size=landscape_4_3','展览','北京','今日美术馆',120,'2026-11-16 10:30:00'),(8,'未来科技互动展','可触摸的全息交互装置，体验未来生活方式。','https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20interactive%20technology%20exhibition%20hall%2C%20holographic%20displays%2C%20neon%20blue%20lighting%2C%20people%20exploring&image_size=landscape_4_3','展览','深圳','深圳会展中心',150,'2026-11-14 13:50:00');
```
