import { IAuthUser } from "../../../interfaces/common";
import prisma from "../../../shared/prisma";
import { jwtHelpers } from "../../../helpers/jwtHelpers";
import emailSender from "../Auth/emailSender";
import config from "../../../config";
import { paginationHelpers } from "../../../helpers/pagination.helpers";
import { IPaginationOptions } from "../../../interfaces";
import { Appointment, Prisma, UserRole } from "@prisma/client";

const createAppointment = async (
  user: IAuthUser,
  payload: any
): Promise<Appointment> => {
  const patientData = await prisma.patient.findFirstOrThrow({
    where: {
      user: {
        email: user?.email,
      },
    },
  });

  const doctorData = await prisma.doctor.findUniqueOrThrow({
    where: {
      id: payload.doctorId,
    },
  });

  await prisma.doctorSchedule.findFirstOrThrow({
    where: {
      doctorId: doctorData.id,
      scheduleId: payload.scheduleId,
      isBooked: false,
    },
  });

  const result = await prisma.$transaction(async (tx) => {
    const appointmentData = await tx.appointment.create({
      data: {
        patientId: patientData.id,
        doctorId: doctorData.id,
        scheduleId: payload.scheduleId,
      },
      include: {
        patient: true,
        doctor: true,
        schedule: true,
      },
    });

    await tx.doctorSchedule.update({
      where: {
        doctorId_scheduleId: {
          doctorId: doctorData.id,
          scheduleId: payload.scheduleId,
        },
      },
      data: {
        isBooked: true,
        appointmentId: appointmentData.id,
      },
    });

    return appointmentData;
  });

  return result;
};

const getMyAppointment = async (
  user: IAuthUser,
  filters: any,
  options: IPaginationOptions
): Promise<Appointment[]> => {
  const { limit, page, skip } = paginationHelpers.calculatePagination(options);
  const { ...filterData } = filters;

  const andConditions: Prisma.AppointmentWhereInput[] = [];

  // Add status: CONFIRMED condition
  andConditions.push({
    status: {
      equals: "CONFIRMED",
    },
  });

  if (user?.role === UserRole.PATIENT) {
    andConditions.push({
      patient: {
        user: {
          email: {
            equals: user?.email,
          },
        },
      },
    });
  } else if (user?.role === UserRole.DOCTOR) {
    andConditions.push({
      doctor: {
        user: {
          email: {
            equals: user?.email,
          },
        },
      },
    });
  }

  if (Object.keys(filterData).length > 0) {
    const filterConditions = Object.keys(filterData).map((key) => ({
      [key]: {
        equals: (filterData as any)[key],
      },
    }));
    andConditions.push(...filterConditions);
  }

  const whereConditions: Prisma.AppointmentWhereInput =
    andConditions.length > 0 ? { AND: andConditions } : {};

  const result = await prisma.appointment.findMany({
    where: whereConditions,
    skip,
    take: limit,
    orderBy:
      options.sortBy && options.sortOrder
        ? { [options.sortBy]: options.sortOrder }
        : { createdAt: "desc" },
    include:
      user?.role === UserRole.PATIENT
        ? { doctor: { include: { user: true } }, schedule: true }
        : { patient: { include: { user: true } }, schedule: true },
  });

  return result;
};

// Send confirmation email
const sendConfirmationEmail = async (
  appointmentId: string
): Promise<{ success: boolean; message: string }> => {
  const appointment = await prisma.appointment.findUniqueOrThrow({
    where: { id: appointmentId },
    include: { patient: { include: { user: true } } },
  });

  if (appointment.status !== "PENDING") {
    throw { status: 400, message: "Invalid or already confirmed appointment." };
  }

  const token = jwtHelpers.generateToken(
    { appointmentId },
    config.jwt.jwt_secret!,
    config.jwt.expires_in!
  );

  // Use frontend URL from environment variable
  const frontendUrl = config.frontendUrl || "http://localhost:3000";

  const confirmationLink = `${frontendUrl}/appointment/confirm?token=${token}`;

  await emailSender(
    appointment.patient.user.email,
    `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h2 style="color: #333; margin-bottom: 20px;">Confirm Your Appointment</h2>
      <p style="color: #666; font-size: 16px; line-height: 1.5; margin-bottom: 20px;">
        Thank you for booking an appointment. Please click the button below to confirm your appointment:
      </p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${confirmationLink}" 
           style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
          Confirm Appointment
        </a>
      </div>
      <p style="color: #888; font-size: 14px; margin-top: 30px;">
        If the button doesn't work, you can also click this link:<br>
        <a href="${confirmationLink}" style="color: #007bff;">${confirmationLink}</a>
      </p>
    </div>`,
    "Confirm Your Appointment",
    "Appointment System"
  );

  return { success: true, message: "Confirmation email sent." };
};

// Confirm appointment
const confirmAppointment = async (token: string): Promise<Appointment> => {
  const decoded = jwtHelpers.verifyToken(token, config.jwt.jwt_secret!);

  const appointment = await prisma.appointment.update({
    where: { id: decoded.appointmentId },
    data: { status: "CONFIRMED" },
  });

  return appointment;
};

// Get all appointments from DB with filters and pagination
const getAllFromDB = async (
  filters: any,
  options: IPaginationOptions
): Promise<{
  meta: {
    total: number;
    page?: number;
    limit?: number;
  };
  data: Appointment[];
}> => {
  const { limit, page, skip } = paginationHelpers.calculatePagination(options);
  const { patientEmail, doctorEmail, ...filterData } = filters;
  const andConditions: Prisma.AppointmentWhereInput[] = [];

  if (patientEmail) {
    andConditions.push({
      patient: {
        user: {
          email: {
            equals: patientEmail,
          },
        },
      },
    });
  }
  if (doctorEmail) {
    andConditions.push({
      doctor: {
        user: {
          email: {
            equals: doctorEmail,
          },
        },
      },
    });
  }

  if (Object.keys(filterData).length > 0) {
    Object.keys(filterData).forEach((key) => {
      andConditions.push({
        [key]: {
          equals: (filterData as any)[key],
        },
      });
    });
  }

  const whereConditions: Prisma.AppointmentWhereInput =
    andConditions.length > 0 ? { AND: andConditions } : {};

  const result = await prisma.appointment.findMany({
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
      doctor: true,
      patient: true,
    },
  });
  const total = await prisma.appointment.count({
    where: whereConditions,
  });

  return {
    meta: {
      total,
      ...(limit ? { page, limit } : {}),
    },
    data: result,
  };
};

// const cancelAppointment = async () => {
//   // Current time
//   const now = new Date();
//   // 24 hours from now
//   const twentyFourHoursFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

//   const appointmentsToCancel = await prisma.appointment.findMany({
//     where: {
//       // Find appointments scheduled within the next 24 hours
//       appointmentTime: {
//         lte: twentyFourHoursFromNow,
//         gte: now, // Optional: ensures we don't touch past appointments
//       },
//       status: "CONFIRMED",
//     },
//   });

//   const appointmentIdsToCancel = appointmentsToCancel.map(
//     (appointment) => appointment.id
//   );

//   await prisma.$transaction(async (tx) => {
//     // Delete the appointments
//     await tx.appointment.deleteMany({
//       where: {
//         id: {
//           in: appointmentIdsToCancel,
//         },
//         status: "CONFIRMED",
//       },
//     });

//     // Update doctor schedules
//     for (const appointment of appointmentIdsToCancel) {
//       await tx.doctorSchedule.updateMany({
//         where: {
//           doctorId: appointment.doctorId,
//           scheduleId: appointment.scheduleId,
//         },
//         data: {
//           isBooked: false,
//         },
//       });
//     }
//   });
// };
export const AppointmentService = {
  createAppointment,
  getMyAppointment,
  sendConfirmationEmail,
  confirmAppointment,
  getAllFromDB,
  //   cancelUnpaidAppointments,
};
