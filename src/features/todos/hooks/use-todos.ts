import { useCreateTodoMutation, useDeleteTodoMutation, useGetTodosQuery, useUpdateTodoMutation } from "../api/todos.api"

export const useTodos = () => {
  const { data: todos, isLoading, isError } = useGetTodosQuery()


  const [createTodo] = useCreateTodoMutation()
  const [updateTodo] = useUpdateTodoMutation()
  const [deleteTodo] = useDeleteTodoMutation()



  return {
    todos,
    isLoading,
    isError,
    createTodo,
    updateTodo,
    deleteTodo,
  }
}