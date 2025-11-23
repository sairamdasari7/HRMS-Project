import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Team = sequelize.define("Team", {
  name: { type: DataTypes.STRING, allowNull: false }
});
