import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import reducer from "../authSlice";

export const purchaseCourseApi = createApi({
  reducerPath: "purchaseCourseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_PURCHASE_COURSE_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    createCheckoutSession: builder.mutation({
      query: (courseId) => ({
        url: `/checkout/create-checkout-session`,
        method: "POST",
        body: { courseId },
      }),
    }),
    getCourseDetailWithStatus: builder.query({
      query: (courseId) => ({
        url: `/course/${courseId}/details-with-status`,
        method: "GET",
      }),
    }),
    getPurchaseCourses: builder.query({
      query: () => ({
        url: `/`,
        method: "GET",
      }),
    }),
  }),
});

export const { useCreateCheckoutSessionMutation, useGetCourseDetailWithStatusQuery,useGetPurchaseCoursesQuery } = purchaseCourseApi;
