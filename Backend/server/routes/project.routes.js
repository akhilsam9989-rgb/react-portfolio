import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import projectCtrl from "../controllers/project.controller.js";

const router = express.Router();
const admin = [authCtrl.requireSignin, authCtrl.isAdmin];

router
  .route("/api/projects")
  .get(projectCtrl.list)
  .post(admin, projectCtrl.create)
  .delete(admin, projectCtrl.removeAll);

router
  .route("/api/projects/:id")
  .get(projectCtrl.read)
  .put(admin, projectCtrl.update)
  .delete(admin, projectCtrl.remove);

router.param("id", projectCtrl.projectByID);

export default router;
