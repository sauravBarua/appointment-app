import prisma from "../../../shared/prisma";
import {
  IDoctorFilterRequest,
  IDoctorUpdate,
  ISpecialty,
} from "./doctor.interface";
import { IGenericResponse } from "../../../interfaces/common";
import { doctorSearchableFields } from "./doctor.constants";
import ApiError from "../../../errors/ApiError";
import httpStatus from "http-status";
import { IPaginationOptions } from "../../../interfaces";
import { paginationHelpers } from "../../../helpers/pagination.helpers";
import { Doctor, Prisma, UserStatus } from "@prisma/client";

// Service Code
const getAllFromDB = async (
  filters: IDoctorFilterRequest,
  options: IPaginationOptions
): Promise<IGenericResponse<Doctor[]>> => {
  const { limit, page, skip } = paginationHelpers.calculatePagination(options);
  const { searchTerm, specialties, ...filterData } = filters;

  const andConditions: Prisma.DoctorWhereInput[] = [];

  if (searchTerm) {
    andConditions.push({
      OR: doctorSearchableFields.map((field) => ({
        [field]: {
          contains: searchTerm,
          mode: "insensitive",
        },
      })),
    });
  }

  if (specialties && specialties.length > 0) {
    andConditions.push({
      doctorSpecialities: {
        some: {
          speciality: {
            title: {
              in: Array.isArray(specialties) ? specialties : [specialties],
              mode: "insensitive",
            },
          },
        },
      },
    });
  }
  if (Object.keys(filterData).length > 0) {
    const filterConditions = Object.keys(filterData).map((key) => ({
      [key]: {
        equals: filterData[key as keyof typeof filterData],
      },
    }));
    andConditions.push(...filterConditions);
  }

  andConditions.push({
    isDeleted: false,
  });

  const whereConditions: Prisma.DoctorWhereInput =
    andConditions.length > 0 ? { AND: andConditions } : {};

  const result = await prisma.doctor.findMany({
    where: whereConditions,
    ...(limit ? { skip, take: limit } : {}),
    orderBy:
      options.sortBy && options.sortOrder
        ? { [options.sortBy]: options.sortOrder }
        : { createdAt: "desc" },
    include: {
      doctorSpecialities: {
        include: {
          speciality: true,
        },
      },
      user: {
        select: { email: true },
      },
    },
  });

  // Flatten email to top-level
  const flattenedResult = result.map((doctor) => ({
    email: doctor.user?.email || null,
    ...doctor,
    user: undefined, // Optionally remove the nested user object
  }));

  const total = await prisma.doctor.count({
    where: whereConditions,
  });

  return {
    meta: {
      total,
      ...(limit ? { page, limit } : {}),
    },
    data: flattenedResult,
  };
};

const getByIdFromDB = async (id: string): Promise<any> => {
  const result = await prisma.doctor.findUnique({
    where: {
      id,
      isDeleted: false,
    },
    include: {
      doctorSpecialities: {
        include: {
          speciality: true,
        },
      },
      doctorSchedules: {
        include: {
          schedule: true,
        },
      },
      user: {
        select: { email: true },
      },
    },
  });

  if (!result) return null;

  // Flatten email to top-level
  const { user, ...doctorData } = result;
  return {
    email: user?.email || null,
    ...doctorData,
  };
};

const updateIntoDB = async (
  id: string,
  payload: Partial<IDoctorUpdate>
): Promise<Doctor | null> => {
  const { specialities, ...doctorData } = payload;

  // First check if doctor exists
  const doctor = await prisma.doctor.findUnique({
    where: { id },
    include: {
      doctorSpecialities: true,
    },
  });

  if (!doctor) {
    throw new ApiError(httpStatus.NOT_FOUND, "Doctor not found");
  }

  const result = await prisma.$transaction(async (tx) => {
    // Update doctor basic info
    const updatedDoctor = await tx.doctor.update({
      where: { id },
      data: doctorData,
    });

    if (specialities && specialities.length > 0) {
      // Validate that all specialties exist before proceeding
      for (const speciality of specialities) {
        const specialtyExists = await tx.speciality.findUnique({
          where: { id: speciality.specialityId },
        });

        if (!specialtyExists) {
          throw new ApiError(
            httpStatus.BAD_REQUEST,
            `Specialty with id ${speciality.specialityId} does not exist`
          );
        }
      }

      // Handle deletions
      const deleteSpecialities = specialities.filter(
        (speciality: ISpecialty) =>
          speciality.specialityId && speciality.isDeleted
      );

      if (deleteSpecialities.length > 0) {
        await tx.doctorSpecialities.deleteMany({
          where: {
            doctorId: id,
            specialityId: {
              in: deleteSpecialities.map((spec) => spec.specialityId),
            },
          },
        });
      }

      // Handle additions
      const newSpecialities = specialities.filter(
        (speciality: ISpecialty) =>
          speciality.specialityId && !speciality.isDeleted
      );

      for (const speciality of newSpecialities) {
        // First try to find if the relation exists
        const existingRelation = await tx.doctorSpecialities.findUnique({
          where: {
            specialityId_doctorId: {
              specialityId: speciality.specialityId,
              doctorId: id,
            },
          },
        });

        if (!existingRelation) {
          // Create new relation if it doesn't exist
          await tx.doctorSpecialities.create({
            data: {
              doctorId: id,
              specialityId: speciality.specialityId,
            },
          });
        }
      }
    }

    // Return the updated doctor with specialties
    return tx.doctor.findUnique({
      where: { id },
      include: {
        doctorSpecialities: {
          include: {
            speciality: true,
          },
        },
      },
    });
  });

  return result;
};

const deleteFromDB = async (id: string): Promise<Doctor | null> => {
  await prisma.doctor.findUniqueOrThrow({
    where: {
      id,
    },
  });

  const result = await prisma.$transaction(async (tx) => {
    // First delete all doctor specialties relationships
    await tx.doctorSpecialities.deleteMany({
      where: {
        doctorId: id,
      },
    });

    // Then delete the doctor
    const doctorDeletedData = await tx.doctor.delete({
      where: {
        id,
      },
    });

    // Finally delete the associated user
    await tx.user.delete({
      where: {
        id: doctorDeletedData.userId,
      },
    });

    return doctorDeletedData;
  });

  return result;
};

const softDeleteFromDB = async (id: string): Promise<Doctor | null> => {
  await prisma.doctor.findUniqueOrThrow({
    where: {
      id,
      isDeleted: false,
    },
  });

  const result = await prisma.$transaction(async (tx) => {
    const doctorDeletedData = await tx.doctor.update({
      where: {
        id,
      },
      data: {
        isDeleted: true,
      },
    });

    await tx.user.update({
      where: {
        id: doctorDeletedData.userId,
      },
      data: {
        status: UserStatus.DELETED,
      },
    });

    return doctorDeletedData;
  });

  return result;
};

export const DoctorService = {
  getAllFromDB,
  getByIdFromDB,
  updateIntoDB,
  deleteFromDB,
  softDeleteFromDB,
};
