import { Gender, UserStatus } from "@prisma/client";
import { z } from "zod";

const createAdmin = z.object({
  body: z.object({
    password: z.string({
      required_error: "Password is required",
    }),
    email: z.string({
      required_error: "Email is required!",
    }),
    admin: z.object({
      name: z.string({
        required_error: "Name is required!",
      }),
      contactNumber: z.string({
        required_error: "Contact Number is required!",
      }),
    }),
  }),
});

const createDoctor = z.object({
  body: z.object({
    password: z.string({
      required_error: "Password is required",
    }),
    email: z.string({
      required_error: "Email is required!",
    }),
    doctor: z.object({
      name: z.string({
        required_error: "Name is required!",
      }),
      contactNumber: z.string({
        required_error: "Contact Number is required!",
      }),
      address: z.string().optional(),
      registrationNumber: z.string({
        required_error: "Reg number is required",
      }),
      experience: z.number().optional(),
      gender: z.enum([Gender.MALE, Gender.FEMALE]),
      appointmentFee: z.number({
        required_error: "appointment fee is required",
      }),
      qualification: z.string({
        required_error: "quilification is required",
      }),
      currentWorkingPlace: z.string({
        required_error: "Current working place is required!",
      }),
      designation: z.string({
        required_error: "Designation is required!",
      }),
    }),
  }),
});

const createPatient = z.object({
  body: z.object({
    password: z.string({
      required_error: "Password is required",
    }),
    email: z.string({
      required_error: "Email is required!",
    }),
    patient: z.object({
      name: z.string({
        required_error: "Name is required!",
      }),
    }),
  }),
});

const updateStatus = z.object({
  body: z.object({
    status: z.enum([UserStatus.ACTIVE, UserStatus.BLOCKED, UserStatus.DELETED]),
  }),
});

const updateMyProfile = z.object({
  body: z.object({
    name: z.string().optional(),
    email: z
      .string()
      .email()
      .optional(),
    contactNumber: z.string().optional(),
    address: z.string().optional(),
    gender: z.enum([Gender.MALE, Gender.FEMALE]).optional(),
    profileImg: z.string().optional(),
    // Doctor specific fields
    registrationNumber: z.string().optional(),
    experience: z.number().optional(),
    appointmentFee: z.number().optional(),
    qualification: z.string().optional(),
    currentWorkingPlace: z.string().optional(),
    designation: z.string().optional(),
  }),
});

export const userZodValidationSchema = {
  createAdmin,
  createDoctor,
  createPatient,
  updateStatus,
  updateMyProfile,
};
