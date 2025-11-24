import { Request, Response } from "express";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import httpStatus from "http-status";
import { IAuthUser } from "../../../interfaces/common";
import { AppointmentService } from "./appointment.services";
import pick from "../../../shared/pick";
import { appointmentFilterableFields } from "./appointment.constants";

const createAppointment = catchAsync(
  async (req: Request & { user?: IAuthUser }, res: Response) => {
    const user = req.user;

    const result = await AppointmentService.createAppointment(
      user as IAuthUser,
      req.body
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Appointment booked successfully!",
      data: result,
    });
  }
);

const getMyAppointment = catchAsync(
  async (req: Request & { user?: IAuthUser }, res: Response) => {
    const user = req.user;
    const filters = pick(req.query, ["status"]);
    const options = pick(req.query, ["limit", "page", "sortBy", "sortOrder"]);

    const result = await AppointmentService.getMyAppointment(
      user as IAuthUser,
      filters,
      options
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "My Appointment retrive successfully",
      data: result,
    });
  }
);

const sendConfirmationEmail = catchAsync(async (req, res) => {
  const { appointmentId } = req.params;
  const response = await AppointmentService.sendConfirmationEmail(
    appointmentId
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Send confirmation email successfully",
    data: response,
  });
});

const confirmAppointment = catchAsync(async (req, res) => {
  const { token } = req.params;
  try {
    const response = await AppointmentService.confirmAppointment(token);

    // Check if request is from frontend fetch or direct browser access
    const acceptHeader = req.headers.accept || "";
    const isApiCall = acceptHeader.includes("application/json");

    if (isApiCall) {
      // Return JSON response for API calls
      sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Appointment confirmed successfully",
        data: response,
      });
    } else {
      // Redirect to frontend confirmation page with success status for browser access
      res.redirect(`http://localhost:3000/appointment/confirm?status=success`);
    }
  } catch (error) {
    const acceptHeader = req.headers.accept || "";
    const isApiCall = acceptHeader.includes("application/json");

    if (isApiCall) {
      // Return JSON error response for API calls
      sendResponse(res, {
        statusCode: httpStatus.BAD_REQUEST,
        success: false,
        message: "Failed to confirm appointment",
        data: null,
      });
    } else {
      // Redirect to frontend confirmation page with error status for browser access
      res.redirect(`http://localhost:3000/appointment/confirm?status=error`);
    }
  }
});

const getAllFromDB = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, appointmentFilterableFields);
  const options = pick(req.query, ["limit", "page", "sortBy", "sortOrder"]);
  const result = await AppointmentService.getAllFromDB(filters, options);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Appointment retrieval successfully",
    meta: result.meta,
    data: result.data,
  });
});

export const AppointmentController = {
  createAppointment,
  getMyAppointment,
  sendConfirmationEmail,
  confirmAppointment,
  getAllFromDB,
  //   changeAppointmentStatus,
};
