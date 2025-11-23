import { Employee } from "../models/Employee.js";
import { logAction } from "../middleware/logger.js";
import { Team } from "../models/Team.js";

export const createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    logAction(`User '${req.user.email}' created employee '${employee.id}'`);
    res.json(employee);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Create failed', error: err.message });
  }
};

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll({ include: Team });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ msg: 'Fetch failed', error: err.message });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    await Employee.update(req.body, { where: { id: req.params.id } });
    logAction(`User '${req.user.email}' updated employee '${req.params.id}'`);
    res.json({ msg: "Updated" });
  } catch (err) {
    res.status(500).json({ msg: 'Update failed', error: err.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    await Employee.destroy({ where: { id: req.params.id } });
    logAction(`User '${req.user.email}' deleted employee '${req.params.id}'`);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ msg: 'Delete failed', error: err.message });
  }
};
