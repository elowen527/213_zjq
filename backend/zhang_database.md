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
