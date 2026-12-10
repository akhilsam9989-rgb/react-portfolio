import Qualification from "../models/qualification.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// POST /api/qualifications
const create = async (req, res) => {
  try {
    const qualification = new Qualification(req.body);
    await qualification.save();
    return res.status(201).json(qualification);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/qualifications
const list = async (req, res) => {
  try {
    const qualifications = await Qualification.find();
    return res.json(qualifications);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// Runs for every route with :id — loads the document into req.qualification
const qualificationByID = async (req, res, next, id) => {
  try {
    const qualification = await Qualification.findById(id);
    if (!qualification) {
      return res.status(404).json({ error: "Qualification not found" });
    }
    req.qualification = qualification;
    return next();
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/qualifications/:id
const read = (req, res) => res.json(req.qualification);

// PUT /api/qualifications/:id
const update = async (req, res) => {
  try {
    const qualification = Object.assign(req.qualification, req.body);
    await qualification.save();
    return res.json(qualification);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/qualifications/:id
const remove = async (req, res) => {
  try {
    await req.qualification.deleteOne();
    return res.json({ message: "Qualification deleted successfully", deleted: req.qualification });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/qualifications
const removeAll = async (req, res) => {
  try {
    const result = await Qualification.deleteMany({});
    return res.json({ message: "All qualifications deleted successfully", deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, qualificationByID, read, update, remove, removeAll };
