import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import contactCtrl from "../controllers/contact.controller.js";

const router = express.Router();
const admin = [authCtrl.requireSignin, authCtrl.isAdmin];

router
  .route("/api/contacts")
  .get(authCtrl.requireSignin, contactCtrl.list)
  .post(contactCtrl.create)
  .delete(admin, contactCtrl.removeAll);

router
  .route("/api/contacts/:id")
  .get(authCtrl.requireSignin, contactCtrl.read)
  .put(admin, contactCtrl.update)
  .delete(admin, contactCtrl.remove);

router.param("id", contactCtrl.contactByID);

export default router;
