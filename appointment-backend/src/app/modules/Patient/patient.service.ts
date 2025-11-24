import prisma from "../../../shared/prisma";
import { patientSearchableFields } from "./patient.constants";
import { IPatientFilterRequest } from "./patient.interface";
import { IGenericResponse } from "../../../interfaces/common";
import { paginationHelpers } from "../../../helpers/pagination.helpers";
import { IPaginationOptions } from "../../../interfaces";
import { Patient, Prisma, User, UserStatus } from "@prisma/client";

const getAllFromDB = async (
  filters: IPatientFilterRequest,
  options: IPaginationOptions
): Promise<IGenericResponse<Patient[]>> => {
  const { limit, page, skip } = paginationHelpers.calculatePagination(options);
  const { searchTerm, ...filterData } = filters;

  const andConditions = [];

  if (searchTerm) {
    andConditions.push({
      OR: patientSearchableFields.map((field) => ({
        [field]: {
          contains: searchTerm,
          mode: "insensitive",
        },
      })),
    });
  }

  if (Object.keys(filterData).length > 0) {
    andConditions.push({
      AND: Object.keys(filterData).map((key) => {
        if (key === "email") {
          return {
            user: {
              email: {
                equals: (filterData as any)[key],
              },
            },
          };
        }
        return {
          [key]: {
            equals: (filterData as any)[key],
          },
        };
      }),
    });
  }
  andConditions.push({
    isDeleted: false,
  });

  const whereConditions: Prisma.PatientWhereInput =
    andConditions.length > 0 ? { AND: andConditions } : {};

  const result = await prisma.patient.findMany({
    where: whereConditions,
    skip,
    take: limit,
    orderBy:
      options.sortBy && options.sortOrder
        ? { [options.sortBy]: options.sortOrder }
        : {
            createdAt: "desc",
          },
    include: {
      user: {
        select: {
          email: true,
        },
      },
    },
  });
  const total = await prisma.patient.count({
    where: whereConditions,
  });
  const flattenedResult = result.map((patient: any) => ({
    email: patient.user?.email || null,
    ...patient,
    user: undefined, // Remove the nested user object
  }));

  return {
    meta: {
      total,
      page,
      limit,
    },
    data: flattenedResult,
  };
};

const getByIdFromDB = async (id: string): Promise<Patient | null> => {
  const result = await prisma.patient.findUnique({
    where: {
      id,
      isDeleted: false,
    },
  });

  return result;
};

const updateIntoDB = async (
  id: string,
  body: Partial<Patient & User>
): Promise<Patient | User | null> => {
  const result = await prisma.$transaction(
    async (tx) => {
      const patientData = {
        name: body.name,
        profilePhoto: body.profileImg,
        contactNumber: body.contactNumber,
        address: body.address,
        isDeleted: body.isDeleted,
      };

      const userData = {
        email: body.email,
        needPasswordChange: body.needPasswordChange,
        status: body.status,
      };

      const updatepatient = await tx.patient.update({
        where: { id },
        data: patientData,
      });
      await tx.user.update({
        where: { id: updatepatient.userId },
        data: userData,
      });

      return updatepatient;
    }
  );

  return result;
};

const deleteFromDB = async (id: string): Promise<Patient | null> => {
  await prisma.patient.findUniqueOrThrow({
    where: {
      id,
    },
  });

  const result = await prisma.$transaction(
    async (tx) => {
      const patientDeletedData = await tx.patient.delete({
        where: {
          id,
        },
      });

      await tx.user.delete({
        where: {
          id: patientDeletedData.userId,
        },
      });
      // await tx.appointment.delete({
      //   where: {
      //     id: patientDeletedData.appointmentId,
      //   },
      // });

      return patientDeletedData;
    }
  );

  return result;
};

const softDeleteFromDB = async (id: string): Promise<Patient | null> => {
  await prisma.patient.findUniqueOrThrow({
    where: {
      id,
      isDeleted: false,
    },
  });

  const result = await prisma.$transaction(
    async (tx) => {
      const patientDeletedData = await tx.patient.update({
        where: {
          id,
        },
        data: {
          isDeleted: true,
        },
      });

      await tx.user.update({
        where: {
          id: patientDeletedData.userId,
        },
        data: {
          status: UserStatus.DELETED,
        },
      });

      return patientDeletedData;
    }
  );

  return result;
};

export const PatientService = {
  getAllFromDB,
  getByIdFromDB,
  updateIntoDB,
  deleteFromDB,
  softDeleteFromDB,
};
