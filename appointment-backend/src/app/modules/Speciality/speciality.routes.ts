import express from "express";
import auth from "../../middlewares/auth";
import { SpecialityController } from "./speciality.controller";
import { SpecialityZodValidtaion } from "./speciality.validation";
import { parseBody } from "../../middlewares/bodyParser";
import { multerUpload } from "../../../config/multer.config";
import validateRequest from "../../middlewares/validateRequest";
import { UserRole } from "@prisma/client";

const router = express.Router();

router.get("/", SpecialityController.getAllFromDB);

router.post(
  "/",
  auth(UserRole.ADMIN),
  multerUpload.single("file"),
  parseBody,
  validateRequest(SpecialityZodValidtaion.createSpecialitySchema),
  SpecialityController.createSpeciality
);

router.delete("/:id", auth(UserRole.ADMIN), SpecialityController.deleteFromDB);

export const SpecialityRoutes = router;
