import prisma from "../../../shared/prisma";
import { IAuthUser } from "../../../interfaces/common";
import { IImageFile } from "../../../interfaces/IImageFile";
import { hashedPassword } from "../../../helpers/hashPasswordHelper";
import ApiError from "../../../errors/ApiError";
import httpStatus from "http-status";
import { ICreateAdmin, ICreateDoctor, ICreatePatient } from "./user.interface";
import {
  Admin,
  Doctor,
  Patient,
  Prisma,
  User,
  UserRole,
  UserStatus,
} from "@prisma/client";

const createAdmin = async (data: ICreateAdmin): Promise<Admin> => {
  const { password, email } = data;
  const hashPassword: string = await hashedPassword(password);

  const result = await prisma.$transaction(async (tx) => {
    // Check if a user with the email exists
    let createdUser = await tx.user.findUnique({
      where: { email },
    });

    if (!createdUser) {
      // Create new user if none exists
      createdUser = await tx.user.create({
        data: {
          email,
          password: hashPassword,
          role: UserRole.ADMIN,
        },
      });
    } else {
      // Optionally update the existing user's role
      if (createdUser.role !== UserRole.ADMIN) {
        createdUser = await tx.user.update({
          where: { id: createdUser.id },
          data: { role: UserRole.ADMIN },
        });
      }
    }

    // Check if the user already has an admin record
    const existingAdmin = await tx.admin.findUnique({
      where: { userId: createdUser.id },
    });

    if (existingAdmin) {
      throw new Error("An admin record already exists for this user");
    }

    const { ...adminData } = data.admin;

    // Create the admin record
    const createdAdminData = await tx.admin.create({
      data: {
        ...adminData,
        userId: createdUser.id,
      },
    });

    return createdAdminData;
  });

  return result;
};

const createDoctor = async (
  data: ICreateDoctor,
  profileImg: IImageFile
): Promise<Doctor> => {
  // Validate required images
  if (!profileImg) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Image is required");
  }

  const hashPassword: string = await hashedPassword(data.password);

  const result = await prisma.$transaction(async (tx) => {
    // Check if a user with the email already exists
    let createdUser = await tx.user.findUnique({
      where: { email: data.email },
    });

    if (!createdUser) {
      // Create new user if none exists
      createdUser = await tx.user.create({
        data: {
          email: data.email,
          password: hashPassword,
          role: UserRole.DOCTOR,
        },
      });
    } else {
      // Optionally update the existing user's role to DOCTOR
      if (createdUser.role !== UserRole.DOCTOR) {
        createdUser = await tx.user.update({
          where: { id: createdUser.id },
          data: { role: UserRole.DOCTOR },
        });
      }
    }

    // Check if the user already has a doctor record
    const existingDoctor = await tx.doctor.findUnique({
      where: { userId: createdUser.id },
    });

    if (existingDoctor) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "A doctor record already exists for this user"
      );
    }

    const { ...doctorData } = data.doctor;

    // Create the doctor record
    const createdDoctorData = await tx.doctor.create({
      data: {
        ...doctorData,
        userId: createdUser.id,
        profileImg: profileImg?.path || null,
      },
    });

    return createdDoctorData;
  });

  return result;
};

const createPatient = async (data: ICreatePatient): Promise<Patient> => {
  const { password, email } = data;
  const hashPassword: string = await hashedPassword(password);

  const result = await prisma.$transaction(
    async (tx) => {
      // Check if a user with the email already exists
      let createdUser = await tx.user.findUnique({
        where: { email },
      });

      if (!createdUser) {
        // Create new user if none exists
        createdUser = await tx.user.create({
          data: {
            email,
            password: hashPassword,
            role: UserRole.PATIENT,
          },
        });
      } else {
        // Optionally update the existing user's role to PATIENT
        if (createdUser.role !== UserRole.PATIENT) {
          createdUser = await tx.user.update({
            where: { id: createdUser.id },
            data: { role: UserRole.PATIENT },
          });
        }
      }

      // Check if the user already has a patient record
      const existingPatient = await tx.patient.findUnique({
        where: { userId: createdUser.id },
      });

      if (existingPatient) {
        throw new ApiError(
          httpStatus.BAD_REQUEST,
          "A patient record already exists for this user"
        );
      }

      const { ...patientData } = data.patient;

      // Create the patient record
      const createdPatientData = await tx.patient.create({
        data: {
          ...patientData,
          userId: createdUser.id,
        },
      });

      return createdPatientData;
    }
  );

  return result;
};

const changeProfileStatus = async (
  id: string,
  status: UserRole
): Promise<User> => {
  await prisma.user.findUniqueOrThrow({
    where: {
      id,
    },
  });

  const updateUserStatus = await prisma.user.update({
    where: {
      id,
    },
    data: status,
  });

  return updateUserStatus;
};

const getMyProfile = async (
  user: IAuthUser
): Promise<{
  id: string;
  email: string;
  needPasswordChange: boolean;
  role: UserRole;
  status: UserStatus;
  [key: string]: any;
}> => {
  const userInfo = await prisma.user.findUniqueOrThrow({
    where: {
      email: user?.email,
      status: UserStatus.ACTIVE,
    },
    select: {
      id: true,
      email: true,
      needPasswordChange: true,
      role: true,
      status: true,
    },
  });

  let profileInfo;
  console.log("userInfo", userInfo);

  if (userInfo.role === UserRole.SUPER_ADMIN) {
    profileInfo = await prisma.admin.findUnique({
      where: {
        userId: userInfo.id,
      },
    });
  } else if (userInfo.role === UserRole.ADMIN) {
    profileInfo = await prisma.admin.findUnique({
      where: {
        userId: userInfo.id,
      },
    });
  } else if (userInfo.role === UserRole.DOCTOR) {
    profileInfo = await prisma.doctor.findUnique({
      where: {
        userId: userInfo.id,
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
      },
    });
  } else if (userInfo.role === UserRole.PATIENT) {
    profileInfo = await prisma.patient.findUnique({
      where: {
        userId: userInfo.id,
      },
    });
  }

  return { ...userInfo, ...profileInfo };
};

const updateMyProfile = async (
  user: IAuthUser,
  req: any,
  profileImg?: IImageFile
): Promise<Admin | Doctor | Patient> => {
  const userInfo = await prisma.user.findUniqueOrThrow({
    where: {
      email: user?.email,
      status: UserStatus.ACTIVE,
    },
  });

  let profileInfo: Admin | Doctor | Patient;

  if (userInfo.role === UserRole.SUPER_ADMIN) {
    profileInfo = await prisma.admin.update({
      where: {
        userId: userInfo.id,
      },
      data: {
        ...req.body,
        ...(profileImg && { profileImg: profileImg.path }),
      },
    });
  } else if (userInfo.role === UserRole.ADMIN) {
    profileInfo = await prisma.admin.update({
      where: {
        userId: userInfo.id,
      },
      data: {
        ...req.body,
        ...(profileImg && { profileImg: profileImg.path }),
      },
    });
  } else if (userInfo.role === UserRole.DOCTOR) {
    profileInfo = await prisma.doctor.update({
      where: {
        userId: userInfo.id,
      },
      data: {
        ...req.body,
        ...(profileImg && { profileImg: profileImg.path }),
      },
    });
  } else if (userInfo.role === UserRole.PATIENT) {
    profileInfo = await prisma.patient.update({
      where: {
        userId: userInfo.id,
      },
      data: {
        ...req.body,
        ...(profileImg && { profileImg: profileImg.path }),
      },
    });
  } else {
    throw new Error("Invalid user role");
  }

  return profileInfo;
};

export const UserService = {
  createAdmin,
  createDoctor,
  createPatient,
  changeProfileStatus,
  getMyProfile,
  updateMyProfile,
};
