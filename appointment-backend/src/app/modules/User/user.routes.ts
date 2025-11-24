import express from "express";
import { UserController } from "./user.controller";
import auth from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { userZodValidationSchema } from "./user.validation";
import { multerUpload } from "../../../config/multer.config";
import { parseBody } from "../../middlewares/bodyParser";
import { UserRole } from "@prisma/client";

const router = express.Router();

router.get(
  "/me",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT),
  UserController.getMyProfile
);

router.post(
  "/create-admin",
  // auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
  validateRequest(userZodValidationSchema.createAdmin),
  UserController.createAdmin
);

router.post(
  "/create-doctor",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
  multerUpload.single("file"),
  parseBody,
  validateRequest(userZodValidationSchema.createDoctor),
  UserController.createDoctor
);

router.post(
  "/create-patient",
  validateRequest(userZodValidationSchema.createPatient),
  UserController.createPatient
);

router.patch(
  "/:id/status",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
  validateRequest(userZodValidationSchema.updateStatus),
  UserController.changeProfileStatus
);

router.patch(
  "/update-my-profile",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT),
  multerUpload.single("file"),
  parseBody,
  validateRequest(userZodValidationSchema.updateMyProfile),
  UserController.updateMyProfile
);

export const UserRoutes = router;
