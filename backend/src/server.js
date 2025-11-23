import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import { User } from "./models/User.js";
import { Employee } from "./models/Employee.js";
import { Team } from "./models/Team.js";
import "./models/EmployeeTeam.js"; // setup associations
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/teams", teamRoutes);
const PORT = process.env.PORT || 5000;
(async () => {
  try {
    await sequelize.sync();
    console.log('DB synced');
    app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
  }
})();
