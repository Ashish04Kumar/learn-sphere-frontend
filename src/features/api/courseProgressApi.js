import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const courseProgressApi = createApi({
  reducerPath: "courseProgressApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_COURSE_PROGRESS_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    getCourseProgress: builder.query({
      query: (courseId) => ({
        url: `${courseId}`,
        method: "GET",
      }),
    }),
    updateLectureProgress: builder.mutation({
      query: ({ courseId, lectureId }) => ({
        url: `${courseId}/lecture/${lectureId}/view`,
        method: "POST",
      }),
    }),
    completeCourse: builder.mutation({
      query: (courseId) => ({
        url: `${courseId}/complete`,
        method: "POST",
      }),
    }),
    incompleteCourse: builder.mutation({
      query: (courseId) => ({
        url: `${courseId}/incomplete`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  useCompleteCourseMutation,
  useIncompleteCourseMutation,
  useUpdateLectureProgressMutation,
  useGetCourseProgressQuery
} = courseProgressApi;
