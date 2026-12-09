import User from "../models/user.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// POST /api/users  (sign up)
const create = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = new User({ name, email, password });
    await user.save();
    return res.status(201).json(user); // password removed by toJSON
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/users
const list = async (req, res) => {
  try {
    const users = await User.find().select("name email created updated");
    return res.json(users);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// Runs for every route with :id — loads the user into req.profile
const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    req.profile = user;
    return next();
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/users/:id
const read = (req, res) => res.json(req.profile);

// PUT /api/users/:id
const update = async (req, res) => {
  try {
    const user = req.profile;
    const { name, email, password } = req.body;
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (password !== undefined) user.password = password; // re-hashed by pre("save")
    user.updated = Date.now();
    await user.save();
    return res.json(user);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/users/:id
const remove = async (req, res) => {
  try {
    await req.profile.deleteOne();
    return res.json({ message: "User deleted successfully", deleted: req.profile });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/users
const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});
    return res.json({ message: "All users deleted successfully", deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, userByID, read, update, remove, removeAll };
