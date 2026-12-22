import { errorMessage } from "@/app/base-query"
import type { Todo } from "@/shared/types/todo"
import { toast } from "sonner"
import { useCreateTodoMutation, useDeleteTodoMutation, useGetTodosByPageIdQuery, useUpdateTodoMutation, type TodoPatch } from "../api/todos.api"

export type TodoDraft = TodoPatch & { title: string }

/** "completed" is the same fact as the last status, so the two always travel together. */
function inSync<T extends TodoPatch>(patch: T): T {
  return patch.status ? { ...patch, completed: patch.status === "completed" } : patch
}

const count = (n: number) => (n === 1 ? "Task" : `${n} tasks`)

/** Tasks of a page and everything that can be done with them. Failures end up in a toast. */
export const useTodos = (pageId: number) => {
  const { data: todos, isLoading, isError, refetch } = useGetTodosByPageIdQuery(pageId)
  const [createTodo] = useCreateTodoMutation()
  const [updateTodo] = useUpdateTodoMutation()
  const [deleteTodo] = useDeleteTodoMutation()

  const attempt = async (work: () => Promise<unknown>, failure: string) => {
    try {
      await work()
      return true
    } catch (error) {
      toast.error(errorMessage(error, failure))
      return false
    }
  }

  const create = (draft: TodoDraft) =>
    attempt(() => createTodo(inSync({ ...draft, page_id: pageId })).unwrap(), "Could not add the task")

  const update = (ids: number[], patch: TodoPatch) =>
    attempt(
      () => Promise.all(ids.map((id) => updateTodo({ id, ...inSync(patch) }).unwrap())),
      "Could not save the changes",
    )

  const duplicate = ({ title, status, deadline, description }: Todo) =>
    create({ title: `${title} (copy)`, status, deadline, description })

  const remove = async (gone: Todo[]) => {
    const done = await attempt(
      () => Promise.all(gone.map(({ id }) => deleteTodo(id).unwrap())),
      "Could not delete",
    )
    if (!done) return
    toast(`${count(gone.length)} deleted`, {
      action: {
        label: "Undo",
        onClick: async () => {
          for (const { title, status, deadline, description } of gone) {
            await create({ title, status, deadline, description })
          }
        },
      },
    })
  }

  return { todos, isLoading, isError, refetch, create, update, duplicate, remove }
}

export type TodoActions = Pick<ReturnType<typeof useTodos>, "create" | "update" | "duplicate" | "remove">
