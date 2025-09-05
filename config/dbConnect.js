const { Pool } = require("pg");
require("dotenv").config();

const db = new Pool({
    host: process.env.HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

// test connection once
db.connect()
    .then(() => console.log("Database connected successfully"))
    .catch(err => console.error("Database connection failed:", err.stack));

module.exports = db;