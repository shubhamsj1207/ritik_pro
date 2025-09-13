import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://tutorials.codebetter.in:7084/api/',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getUserList: builder.query({
      query: () => 'user/list',
    }),
    updateUser: builder.mutation({
      query: (data) => ({
        url: 'user/update',
        method: 'PUT',
        body: data,
      }),
    }),
    changePassword: builder.mutation({
      query: (data) => ({
        url: 'user/changepassword',
        method: 'PUT',
        body: data,
      }),
    }),
    getMyInfo: builder.query({
      query: () => 'user/me',
    }),
    uploadProfilePic: builder.mutation({
      query: (data) => ({
        url: 'user/uploadpic',
        method: 'PUT',
        body: data,
      }),
    }),
    postMessage: builder.mutation({
      query: (data) => ({
        url: 'post/save',
        method: 'POST',
        body: data,
      }),
    }),
    getPosts: builder.query({
      query: () => 'post/list',
    }),
  }),
});

export const {
  useGetUserListQuery,
  useUpdateUserMutation,
  useChangePasswordMutation,
  useGetMyInfoQuery,
  useUploadProfilePicMutation,
  usePostMessageMutation,
  useGetPostsQuery,
} = apiSlice;
