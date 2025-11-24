import { z } from "zod";

const updatePatient = z.object({
  body: z.object({
    name: z.string().optional(),
    email: z
      .string()
      .email({ message: "Invalid email format" })
      .optional(),
    profileImg: z.string().optional(),
    contactNumber: z.string().optional(),
    address: z.string().optional(),
    isDeleted: z.boolean().optional(),
  }),
});

export const userValidation = {
  updatePatient,
};
