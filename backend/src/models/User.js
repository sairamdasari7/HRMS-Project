import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const User = sequelize.define("User", {
  orgName: { type: DataTypes.STRING, allowNull: false },
  email:    { type: DataTypes.STRING, unique: true },
  password: { type: DataTypes.STRING }
});
