import express from "express";
import { PatientController } from "./patient.controller";
import validateRequest from "../../middlewares/validateRequest";
import { userValidation } from "./patient.validation";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";

const router = express.Router();

router.get(
  "/",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT),
  PatientController.getAllFromDB
);

router.get(
  "/:id",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT),
  PatientController.getByIdFromDB
);

router.patch(
  "/:id",
  auth(UserRole.PATIENT),
  validateRequest(userValidation.updatePatient),
  PatientController.updateIntoDB
);

router.delete(
  "/delete/:id",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
  PatientController.deleteFromDB
);

router.delete(
  "/soft/:id",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.PATIENT),
  PatientController.softDeleteFromDB
);

export const PatientRoutes = router;
