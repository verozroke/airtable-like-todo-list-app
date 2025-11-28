export type Todo = {
  id: number
  user_id: number
  title: string
  status: "not started" | "pending" | "in-progress" | "completed"
  deadline: string
  description: string
  completed: boolean
  created_at: Date
}