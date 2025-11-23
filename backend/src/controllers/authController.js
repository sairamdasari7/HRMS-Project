import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { logAction } from "../middleware/logger.js";

export const register = async (req, res) => {
  try {
    const { orgName, email, password } = req.body;
    const hash = bcrypt.hashSync(password, 10);
    const user = await User.create({ orgName, email, password: hash });
    logAction(`User '${email}' registered organisation '${orgName}'`);
    res.json({ msg: "Registered Successfully", user: { id: user.id, email: user.email, orgName: user.orgName } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Registration failed", error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ msg: "User not found" });
    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ msg: "Wrong password" });
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET);
    logAction(`User '${email}' logged in`);
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Login failed", error: err.message });
  }
};
