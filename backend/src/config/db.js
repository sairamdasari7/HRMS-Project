import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME,  // database name
  process.env.DB_USER,  // MySQL username
  process.env.DB_PASS,  // MySQL password
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false
  }
);

sequelize.authenticate()
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log("DB Error:", err));
