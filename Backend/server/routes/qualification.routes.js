import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import qualificationCtrl from "../controllers/qualification.controller.js";

const router = express.Router();
const admin = [authCtrl.requireSignin, authCtrl.isAdmin];

router
  .route("/api/qualifications")
  .get(qualificationCtrl.list)
  .post(admin, qualificationCtrl.create)
  .delete(admin, qualificationCtrl.removeAll);

router
  .route("/api/qualifications/:id")
  .get(qualificationCtrl.read)
  .put(admin, qualificationCtrl.update)
  .delete(admin, qualificationCtrl.remove);

router.param("id", qualificationCtrl.qualificationByID);

export default router;
