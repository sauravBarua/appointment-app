export interface ISuperAdminMetaData {
  adminCount: number;
  doctorCount: number;
  patientCount: number;
  appointmentCount: number;
}

export interface IAdminMetaData {
  doctorCount: number;
  patientCount: number;
  appointmentCount: number;
}

export interface IDoctorMetaData {
  appointmentStats: {
    status: string;
    _count: number;
  }[];
  totalPatients: number;
}

export interface IPatientMetaData {
  appointmentStats: {
    status: string;
    _count: number;
  }[];
  upcomingAppointments: number;
}

export type IDashboardMetaData =
  | ISuperAdminMetaData
  | IAdminMetaData
  | IDoctorMetaData
  | IPatientMetaData;
