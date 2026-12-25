const { DataTypes } = require("sequelize");
const { postgres } = require("../config/database");

const userModel = postgres.define("users", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
    },

    username: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },  

    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    bio: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    role:{
        type: DataTypes.ENUM("user", "admin"),
        defaultValue: "user",
    },
}, {
    paranoid: true,
});

//order ko model

module.exports = userModel;