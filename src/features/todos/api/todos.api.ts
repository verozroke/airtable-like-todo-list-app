import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { Todo } from "../../../shared/types/todo";
import type { RootState } from "../../../app/store";


type CreateTodoRequest = {
  user_id: number
  title: string
  completed: boolean
}

type UpdateTodoRequest = {
  id: number
  title?: string
  completed?: boolean
}


export const todosApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000',
    prepareHeaders(headers, { getState }) {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers
    }
  }),
  reducerPath: 'todosApi',
  tagTypes: ["Todos"], // для кеш-инвалидаторов
  endpoints: builder => ({

    // GET ALL TODOS
    getTodos: builder.query<Todo[], void>({
      query: () => '/todos',
      providesTags: ["Todos"]
    }),

    // GET TODO BY ID 
    getTodo: builder.query<Todo, number>({
      query: (id) => `/todos/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Todos", id }]
    }),


    // CREATE TODO
    createTodo: builder.mutation<Todo, CreateTodoRequest>({
      query: (body) => ({
        url: '/todos',
        method: 'POST',
        body,
      }),
      invalidatesTags: ["Todos"] // обновляет кэш при мутации
    }),

    // UPDATE TODO
    updateTodo: builder.mutation<Todo, UpdateTodoRequest>({
      query: ({ id, ...patch }) => ({
        url: `/todos/${id}`,
        method: 'PUT',
        body: patch,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: "Todos", id }]
    }),


    // DELETE TODO
    deleteTodo: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [{ type: "Todos", id }]
    }),
  })
})


export const {
  useGetTodosQuery,
  useGetTodoQuery,
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} = todosApi