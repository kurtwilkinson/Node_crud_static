import { Sequelize, DataTypes } from "sequelize";
import sequelize from "../database.js";

const UserModel = sequelize.define("User", {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

export default UserModel
