// export interface IDoctor {
//   id: string;
//   email: string;
//   name: string;
//   profilePhoto: string;
//   contactNumber: string;
//   address: string;
//   registrationNumber: string;
//   experience: number;
//   gender: "MALE" | "FEMALE" | "OTHER";
//   appointmentFee: number;
//   qualification: string;
//   currentWorkingPlace: string;
//   designation: string;
//   isDeleted: boolean;
//   createdAt: string;
//   updatedAt: string;
//   averageRating: number;
//   review: Review[];
//   doctorSpecialties: DoctorSpecialty[];
// }

export interface DoctorSpecialty {
  specialtiesId: string;
  doctorId: string;
  specialties: ISpecialties;
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  patientId: string;
  doctorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface IDoctor {
  id: string;
  name: string;
  email: string;
  profileImg: string;
  contactNumber: string;
  address: string;
  registrationNumber: string;
  experience: number | undefined;
  gender: "MALE" | "FEMALE";
  appointmentFee: number | undefined;
  qualification: string;
  currentWorkingPlace: string;
  designation: string;
  specialties?: ISpecialties[];
}

export interface ISpecialties {
  specialtiesId: string;
  isDeleted?: null;
}

export interface IDoctorFormData {
  doctor: IDoctor;
  password: string;
}
