const dotenv = require("dotenv")
dotenv.config();

const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const SECRET_KEY = process.env.SECRET_KEY;
const DB_NAME = process.env.DB_NAME
const DB_USER = process.env.DB_USER
const DB_PASS = process.env.DB_PASS
const DB_PORT = process.env.DB_PORT

module.exports = {
    SMTP_PASS,
    SMTP_USER,
    SECRET_KEY,
    DB_NAME,
    DB_PASS,
    DB_PORT,
    DB_USER
}