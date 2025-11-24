import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";

const specialtiesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createspeciality: build.mutation({
      query: (data) => ({
        url: "/speciality",
        method: "POST",
        contentType: "multipart/form-data",
        data,
      }),
      invalidatesTags: [tagTypes.speciality],
    }),

    getAllSpecialties: build.query({
      query: () => ({
        url: "/speciality",
        method: "GET",
      }),
      providesTags: [tagTypes.speciality],
    }),

    deletespeciality: build.mutation({
      query: (id) => ({
        url: `/speciality/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.speciality],
    }),
  }),
});

export const {
  useCreatespecialityMutation,
  useGetAllSpecialtiesQuery,
  useDeletespecialityMutation,
} = specialtiesApi;
