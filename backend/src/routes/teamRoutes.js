import express from "express";
import { createTeam, assignEmployee, getTeams } from "../controllers/teamController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get("/", authMiddleware, getTeams);
router.post("/", authMiddleware, createTeam);
router.post("/assign", authMiddleware, assignEmployee);
export default router;
