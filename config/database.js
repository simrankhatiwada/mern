const { Sequelize } = require("sequelize");
const { DB_NAME, DB_USER, DB_PASS, DB_PORT } = require("./env");

const postgres = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    dialect: "postgres", 
    port: DB_PORT,
    host: "localhost",
    logging: false,
}); //1st is dbname, 2nd is dbUsername, 3rd dbPassword

const connectDB = async () => {
    try {
        await postgres.authenticate();
        console.log("Database Connected Sucessfully")
        await postgres.sync(alter=true);
        console.log("Postgres Synced Sucessfully");
    } catch (error) {
        console.log(`Error Connecting to database ${error.message}`);
    }
}

module.exports = {postgres, connectDB};