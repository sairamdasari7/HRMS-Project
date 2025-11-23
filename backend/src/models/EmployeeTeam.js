import { sequelize } from "../config/db.js";
import { Employee } from "./Employee.js";
import { Team } from "./Team.js";
import { DataTypes } from "sequelize";

export const EmployeeTeam = sequelize.define("EmployeeTeam", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true }
}, { timestamps: false });

Employee.belongsToMany(Team, { through: EmployeeTeam });
Team.belongsToMany(Employee, { through: EmployeeTeam });
