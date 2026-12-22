export type TodoStatus = "not started" | "pending" | "in-progress" | "completed"

export type Todo = {
  id: number
  user_id: number
  page_id: number
  title: string
  status: TodoStatus
  /** yyyy-MM-dd, empty when there is no deadline */
  deadline: string
  description: string
  completed: boolean
  created_at: string
}
