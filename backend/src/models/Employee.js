import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Employee = sequelize.define("Employee", {
  name: { type: DataTypes.STRING, allowNull: false },
  role: DataTypes.STRING,
  salary: DataTypes.INTEGER
});
