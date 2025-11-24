import { z } from "zod";

const createSpecialitySchema = z.object({
  body: z.object({
    title: z.string({
      required_error: "Speciality title is required!",
    }),
  }),
});

export const SpecialityZodValidtaion = {
  createSpecialitySchema,
};
