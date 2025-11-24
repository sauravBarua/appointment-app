import { baseApi } from "./baseApi";
import { tagTypes } from "../tag-types";
import { IMeta } from "@/types/common";

export const appointmentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createAppointment: build.mutation({
      query: (data) => ({
        url: "/appointment",
        method: "POST",
        data,
      }),
      invalidatesTags: [tagTypes.appointment],
    }),
    getAllAppointments: build.query({
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      query: (arg: Record<string, any>) => {
        return {
          url: "/appointment",
          method: "GET",
          params: arg,
        };
      },
      transformResponse: (response: [], meta: IMeta) => {
        return {
          appointments: response,
          meta,
        };
      },
      providesTags: [tagTypes.appointment],
    }),
    getMyAppointments: build.query({
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      query: (arg: Record<string, any>) => {
        return {
          url: "/appointment/my-appointment",
          method: "GET",
          params: arg,
        };
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      transformResponse: (response: any, meta: IMeta) => {
        return {
          appointments: response?.data || response,
          meta,
        };
      },
      providesTags: [tagTypes.appointment],
    }),
    getAppointment: build.query({
      query: (id: string | string[] | undefined) => ({
        url: `/appointment/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.appointment],
    }),
    appointmentStatusChange: build.mutation({
      query: (data) => ({
        url: `/appointment/status/${data.id}`,
        method: "PATCH",
        data: data.body,
      }),
      invalidatesTags: [tagTypes.appointment],
    }),
    deleteAppointment: build.mutation({
      query: (id) => ({
        url: `/appointment/soft/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.appointment],
    }),
    sendConfirmationEmail: build.mutation({
      query: (appointmentId: string) => ({
        url: `/appointment/send-confirmation/${appointmentId}`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.appointment],
    }),
    confirmAppointment: build.mutation({
      query: (token: string) => ({
        url: `/appointment/confirm/${token}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.appointment],
    }),
  }),
  overrideExisting: true,
});

export const {
  useCreateAppointmentMutation,
  useGetAllAppointmentsQuery,
  useGetMyAppointmentsQuery,
  useGetAppointmentQuery,
  useAppointmentStatusChangeMutation,
  useDeleteAppointmentMutation,
  useSendConfirmationEmailMutation,
  useConfirmAppointmentMutation,
} = appointmentApi;
