import { z } from "zod";

const update = z.object({
  body: z.object({
    name: z.string().optional(),
    profileImg: z.string().optional(),
    contactNumber: z.string().optional(),
    registrationNumber: z.string().optional(),
    experience: z.number().optional(),
    gender: z.string().optional(),
    appointmentFee: z.number().optional(),
    qualification: z.string().optional(),
    currentWorkingPlace: z.string().optional(),
    designation: z.string().optional(),
    specialities: z
      .array(
        z.object({
          specialityId: z.string(),
          isDeleted: z.boolean().optional(), // default to false if not provided
        })
      )
      .optional(),
  }),
});

export const doctorValidationSchemas = {
  update,
};
