import { Request, Response } from "express";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import httpStatus from "http-status";
import { SpecialityService } from "./speciality.service";
import { IImageFile } from "../../../interfaces/IImageFile";

const createSpeciality = catchAsync(async (req: Request, res: Response) => {
  const result = await SpecialityService.createSpeciality(
    req.body,
    req.file as IImageFile
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Speciality created successfully!",
    data: result,
  });
});

const getAllFromDB = catchAsync(async (req: Request, res: Response) => {
  const result = await SpecialityService.getAllFromDB();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Speciality data fetched successfully",
    data: result,
  });
});

const deleteFromDB = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await SpecialityService.deleteFromDB(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Speciality deleted successfully",
    data: result,
  });
});

export const SpecialityController = {
  createSpeciality,
  getAllFromDB,
  deleteFromDB,
};
