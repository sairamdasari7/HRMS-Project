import { Team } from "../models/Team.js";
import { EmployeeTeam } from "../models/EmployeeTeam.js";
import { Employee } from "../models/Employee.js";
import { logAction } from "../middleware/logger.js";

export const createTeam = async (req, res) => {
  try {
    const team = await Team.create(req.body);
    logAction(`User '${req.user.email}' created team '${team.id}'`);
    res.json(team);
  } catch (err) {
    res.status(500).json({ msg: 'Create team failed', error: err.message });
  }
};

export const getTeams = async (req, res) => {
  try {
    const teams = await Team.findAll({ include: Employee });
    res.json(teams);
  } catch (err) {
    res.status(500).json({ msg: 'Fetch teams failed', error: err.message });
  }
};

export const assignEmployee = async (req, res) => {
  try {
    const { empId, teamId } = req.body;
    await EmployeeTeam.create({ EmployeeId: empId, TeamId: teamId });
    logAction(`User '${req.user.email}' assigned employee '${empId}' to team '${teamId}'`);
    res.json({ msg: "Assigned" });
  } catch (err) {
    res.status(500).json({ msg: 'Assign failed', error: err.message });
  }
};
