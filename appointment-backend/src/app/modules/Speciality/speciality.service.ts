import prisma from "../../../shared/prisma";
import { IImageFile } from "../../../interfaces/IImageFile";
import ApiError from "../../../errors/ApiError";
import httpStatus from "http-status";
import { Speciality } from "@prisma/client";

const createSpeciality = async (
  specialityData: Partial<Speciality>,
  logo: IImageFile
): Promise<Speciality> => {
  // Ensure required fields are present
  if (!specialityData.title) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Brand name is required.");
  }

  // Assign logo path if provided
  const iconPath = logo?.path ?? "";

  const result = await prisma.speciality.create({
    data: {
      title: specialityData.title,
      icon: iconPath,
    },
  });

  return result;
};

const getAllFromDB = async (): Promise<Speciality[]> => {
  return await prisma.speciality.findMany();
};

const deleteFromDB = async (id: string): Promise<Speciality> => {
  const result = await prisma.speciality.delete({
    where: {
      id,
    },
  });
  return result;
};

export const SpecialityService = {
  createSpeciality,
  getAllFromDB,
  deleteFromDB,
};
