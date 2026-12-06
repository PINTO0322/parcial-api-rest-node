const mysql = require('mysql2/promise');

module.exports = mysql.createPool({
  host: process.env.MYSQL_HOST || '127.0.0.1',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE || 'parcial_api_rest',
  connectionLimit: 5,
  connectTimeout: 5000
});
