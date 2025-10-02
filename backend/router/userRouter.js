import express from "express";
import {
  patientRegister,
  login,
  addNewAdmin,
  addNewDoctor,
  getAllDoctors,
  getUserDetails,
  logoutAdmin,
  logoutPatient,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/patient/register", patientRegister);
router.post("/login", login);
router.post("/admin/register", addNewAdmin);
router.post("/doctor/register", addNewDoctor);
router.get("/doctors", getAllDoctors);
router.get("/me", getUserDetails);
router.get("/logout/admin", logoutAdmin);
router.get("/logout/patient", logoutPatient);

export default router;
