import prisma from "../../../shared/prisma";
import ApiError from "../../../errors/ApiError";
import httpStatus from "http-status";
import { IGenericResponse } from "../../../interfaces/common";
import { IPaginationOptions } from "../../../interfaces";
import { paginationHelpers } from "../../../helpers/pagination.helpers";
import { Admin, Prisma, User, UserStatus } from "@prisma/client";
import { IAdmin } from "./admin.interface";

const getAllFromDB = async (
  options: IPaginationOptions = {}
): Promise<IGenericResponse<Admin[]>> => {
  const { limit, page, skip } = paginationHelpers.calculatePagination(options);
  const result = await prisma.admin.findMany({
    include: {
      user: {
        select: { email: true },
      },
    },
    skip,
    take: limit,
  });
  // Map to flatten email to top-level
  const flattenedResult = result.map((admin: IAdmin) => ({
    email: admin.user?.email || null,
    ...admin,
    user: undefined, // Optionally remove the nested user object
  }));

  const total = await prisma.admin.count();

  return {
    meta: {
      total,
      page,
      limit,
    },
    data: flattenedResult,
  };
};

const getByIdFromDB = async (id: string): Promise<Admin | null> => {
  const result = await prisma.admin.findUnique({
    where: {
      id,
      isDeleted: false,
    },
  });

  return result;
};

const updateIntoDB = async (
  id: string,
  body: Partial<Admin & User>
): Promise<Admin | User | null> => {
  const admin = await prisma.admin.findUnique({
    where: {
      id,
      isDeleted: false,
    },
  });
  if (!admin) {
    throw new ApiError(httpStatus.NOT_FOUND, "This admin does not exist");
  }
  const result = await prisma.$transaction(
    async (tx) => {
      const adminData = {
        name: body.name,
        email: body.email,
        address: body.address,
        profileImg: body.profileImg,
        contactNumber: body.contactNumber,
        isDeleted: body.isDeleted,
      };

      const userData = {
        email: body.email,
        needPasswordChange: body.needPasswordChange,
        status: body.status,
      };

      const updateAdmin = await tx.admin.update({
        where: { id },
        data: adminData,
      });
      await tx.user.update({
        where: { id: updateAdmin.userId },
        data: userData,
      });

      return updateAdmin;
    }
  );

  return result;
};

const deleteFromDB = async (id: string): Promise<Admin | null> => {
  await prisma.admin.findUniqueOrThrow({
    where: {
      id,
    },
  });

  const result = await prisma.$transaction(
    async (tx) => {
      const adminDeletedData = await tx.admin.delete({
        where: {
          id,
        },
      });

      await tx.user.delete({
        where: {
          id: adminDeletedData.userId,
        },
      });

      return adminDeletedData;
    }
  );

  return result;
};

const softDeleteFromDB = async (id: string): Promise<Admin | null> => {
  await prisma.admin.findUniqueOrThrow({
    where: {
      id,
      isDeleted: false,
    },
  });

  const result = await prisma.$transaction(
    async (tx) => {
      const adminDeletedData = await tx.admin.update({
        where: {
          id,
        },
        data: {
          isDeleted: true,
        },
      });

      await tx.user.update({
        where: {
          id: adminDeletedData.userId,
        },
        data: {
          status: UserStatus.DELETED,
        },
      });

      return adminDeletedData;
    }
  );

  return result;
};

export const AdminService = {
  getAllFromDB,
  getByIdFromDB,
  updateIntoDB,
  deleteFromDB,
  softDeleteFromDB,
};
