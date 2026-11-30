// 姓名：张钧乔| 学号：24002100213 | 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash

/**
 * MySQL 连接池配置（MVC 中的 Model 层基础设施）
 * 数据库凭据统一从 backend/.env 读取，不硬编码
 */
const path = require('path');
const mysql = require('mysql2/promise');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const zhangPool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  connectTimeout: 3000,
  charset: 'utf8mb4'
});

module.exports = zhangPool;
