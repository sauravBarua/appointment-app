export type IPatientFilterRequest = {
  searchTerm?: string | undefined;
  email?: string | undefined;
  contactNo?: string | undefined;
};

export type IPatientUpdate = {
  email: string;
  name: string;
  profileImg: string;
  contactNumber: string;
  address: string;
};
