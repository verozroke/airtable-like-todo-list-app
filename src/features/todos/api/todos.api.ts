import { baseQuery } from "@/app/base-query";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { Todo } from "../../../shared/types/todo";


export type CreateTodoRequest = Pick<Todo, "page_id" | "title"> &
  Partial<Pick<Todo, "status" | "deadline" | "description" | "completed">>

export type TodoPatch = Partial<Pick<Todo, "title" | "status" | "deadline" | "description" | "completed">>

type UpdateTodoRequest = TodoPatch & { id: number }

// A list depends on every task in it and on "LIST", which changes when tasks appear or go away.
const listTags = (result: Todo[] | undefined) => [
  { type: "Todos" as const, id: "LIST" },
  ...(result ?? []).map(({ id }) => ({ type: "Todos" as const, id })),
]


export const todosApi = createApi({
  baseQuery,
  reducerPath: 'todosApi',
  tagTypes: ["Todos"], // для кеш-инвалидаторов
  endpoints: builder => ({

    // GET TODOS OF ONE PAGE
    getTodosByPageId: builder.query<Todo[], number>({
      query: (pageId) => `/todos/page/${pageId}`,
      providesTags: listTags
    }),

    // CREATE TODO
    createTodo: builder.mutation<Todo, CreateTodoRequest>({
      query: (body) => ({
        url: '/todos',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: "Todos", id: "LIST" }] // обновляет кэш при мутации
    }),

    // UPDATE TODO
    updateTodo: builder.mutation<Todo, UpdateTodoRequest>({
      query: ({ id, ...patch }) => ({
        url: `/todos/${id}`,
        method: 'PUT',
        body: patch,
      }),
      // The cell shows the new value at once and goes back if the server refuses it.
      async onQueryStarted({ id, ...patch }, { dispatch, getState, queryFulfilled }) {
        const undo = todosApi.util
          .selectInvalidatedBy(getState(), [{ type: "Todos", id }])
          .filter((query) => query.endpointName === "getTodosByPageId")
          .map((query) => dispatch(todosApi.util.updateQueryData("getTodosByPageId", query.originalArgs as number, (todos) => {
            const todo = todos.find((t) => t.id === id)
            if (todo) Object.assign(todo, patch)
          })))
        queryFulfilled.catch(() => undo.forEach((patchResult) => patchResult.undo()))
      },
      invalidatesTags: (_result, _error, { id }) => [{ type: "Todos", id }]
    }),


    // DELETE TODO
    deleteTodo: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: "Todos", id: "LIST" }]
    }),
  })
})


export const {
  useGetTodosByPageIdQuery,
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} = todosApi
