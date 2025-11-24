export const appointmentFilterableFields: string[] = [
  "searchTerm",
  "status",
  "patientEmail",
  "doctorEmail",
];

export const appointmentRelationalFields: string[] = [
  "patientEmail",
  "doctorEmail",
];

export const appointmentRelationalFieldsMapper: { [key: string]: string } = {
  patientEmail: "patient",
  doctorEmail: "doctor",
};
