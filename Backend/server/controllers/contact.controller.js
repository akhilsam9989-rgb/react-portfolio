import Contact from "../models/contact.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// POST /api/contacts
const create = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    return res.status(201).json(contact);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/contacts
const list = async (req, res) => {
  try {
    const contacts = await Contact.find();
    return res.json(contacts);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// Runs for every route with :id — loads the document into req.contact
const contactByID = async (req, res, next, id) => {
  try {
    const contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({ error: "Contact not found" });
    }
    req.contact = contact;
    return next();
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET /api/contacts/:id
const read = (req, res) => res.json(req.contact);

// PUT /api/contacts/:id
const update = async (req, res) => {
  try {
    const contact = Object.assign(req.contact, req.body);
    await contact.save();
    return res.json(contact);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/contacts/:id
const remove = async (req, res) => {
  try {
    await req.contact.deleteOne();
    return res.json({ message: "Contact deleted successfully", deleted: req.contact });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/contacts
const removeAll = async (req, res) => {
  try {
    const result = await Contact.deleteMany({});
    return res.json({ message: "All contacts deleted successfully", deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, contactByID, read, update, remove, removeAll };
