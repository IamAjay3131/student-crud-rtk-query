import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type{ Student } from "../models/students";

export const studntApi = createApi({

    baseQuery : fetchBaseQuery({
        baseUrl : "https://68b57ef7e5dc090291af3ad6.mockapi.io", 
    }),

    tagTypes : ["Student"],
    
    endpoints : (builder) => ({
        getStudents : builder.query <Student[] , void>({
            query : () => "/students",
            providesTags : ["Student"],
        }),
        getStudent : builder.query <Student , string>({
            query : (id) => `/students/${id}`,
            providesTags : ["Student"],
        }),
        updateStudent: builder.mutation<void, Student>({
            query: (student) => ({
                url: `/students/${student.id}`,
                method: "PUT",
                body: student,
            }),
            invalidatesTags: ["Student"],
            }),

        addStudent : builder.mutation<void,Student>({
            query : (student) => ({
                url:"/students",
                method : "POST",
                body : student,
            }),
            invalidatesTags : ["Student"],
        }),
        deleteStudent : builder.mutation<void,string>({
            query : (id) => ({
                url:`/students/${id}`,
                method : "DELETE",
            }),
            invalidatesTags : ["Student"],
        }),
    }),
});

export const {useGetStudentsQuery, useAddStudentMutation , useDeleteStudentMutation, useGetStudentQuery,useUpdateStudentMutation} = studntApi;