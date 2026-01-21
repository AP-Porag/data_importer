require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    multipleStatements: true,
    charset: 'utf8mb4',

    // ✅ CORRECT mysql2 v2+ OPTION
    infileStreamFactory: (path) => fs.createReadStream(path)
});

module.exports = db;
