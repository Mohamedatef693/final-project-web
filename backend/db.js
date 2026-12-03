// MySQL connection (XAMPP defaults: user root, empty password).
// You can change the values with environment variables if your setup is different.
const mysql = require('mysql2/promise');
const connectionConfig = require('./db-config');

const pool = mysql.createPool({
  ...connectionConfig,
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
