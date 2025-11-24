import { UserRole } from "@prisma/client";
import { IAuthUser } from "../../../interfaces/common";
import prisma from "../../../shared/prisma";

export const MetaService = {
  fetchDashboardMetaData: async (user: IAuthUser) => {
    switch (user?.role) {
      case UserRole.SUPER_ADMIN:
        return getSuperAdminMetaData();
      case UserRole.ADMIN:
        return getAdminMetaData();
      case UserRole.DOCTOR:
        return getDoctorMetaData(user);
      case UserRole.PATIENT:
        return getPatientMetaData(user);
      default:
        throw new Error("Invalid user role!");
    }
  },
};

const getSuperAdminMetaData = async () => {
  const adminCount = await prisma.admin.count({
    where: { isDeleted: false },
  });
  const doctorCount = await prisma.doctor.count({
    where: { isDeleted: false },
  });
  const patientCount = await prisma.patient.count({
    where: { isDeleted: false },
  });
  const appointmentCount = await prisma.appointment.count();

  return {
    adminCount,
    doctorCount,
    patientCount,
    appointmentCount,
  };
};

const getAdminMetaData = async () => {
  const doctorCount = await prisma.doctor.count({
    where: { isDeleted: false },
  });
  const patientCount = await prisma.patient.count({
    where: { isDeleted: false },
  });
  const appointmentCount = await prisma.appointment.count();

  return {
    doctorCount,
    patientCount,
    appointmentCount,
  };
};

const getDoctorMetaData = async (user: IAuthUser) => {
  const doctor = await prisma.doctor.findUnique({
    where: { userId: user?.userId },
  });

  if (!doctor) throw new Error("Doctor not found");

  const appointmentStats = await prisma.appointment.groupBy({
    by: ["status"],
    where: {
      doctorId: doctor.id,
    },
    _count: true,
  });

  const totalPatients = await prisma.appointment
    .findMany({
      where: {
        doctorId: doctor.id,
        status: "COMPLETED",
      },
      distinct: ["patientId"],
    })
    .then((appointments: any) => appointments.length);

  return {
    appointmentStats,
    totalPatients,
  };
};

const getPatientMetaData = async (user: IAuthUser) => {
  const patient = await prisma.patient.findUnique({
    where: { userId: user?.userId },
  });

  if (!patient) throw new Error("Patient not found");

  const appointmentStats = await prisma.appointment.groupBy({
    by: ["status"],
    where: {
      patientId: patient.id,
    },
    _count: true,
  });

  const upcomingAppointments = await prisma.appointment.count({
    where: {
      patientId: patient.id,
      status: "CONFIRMED",
      schedule: {
        startDate: {
          gt: new Date(),
        },
      },
    },
  });

  return {
    appointmentStats,
    upcomingAppointments,
  };
};
