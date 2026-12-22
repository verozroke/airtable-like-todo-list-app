// The API of the app, answered inside the browser (build with VITE_DEMO=true).
// Data lives in localStorage when it is available and in memory otherwise.

import type { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import type { Page } from "@/shared/types/page";
import type { Project } from "@/shared/types/project";
import type { Todo } from "@/shared/types/todo";
import type { User } from "@/shared/types/user";
import type { Workspace } from "@/shared/types/workspace";
import { createSeed, scramble, type Db } from "./seed";

const KEY = "tasks-table-demo-v1"
const STATUSES: Todo["status"][] = ["not started", "pending", "in-progress", "completed"]

class HttpError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

function load(): Db {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Db | null
    if (saved?.users && saved.todos) return saved
  } catch {
    // storage is blocked or damaged: start from the sample data
  }
  return createSeed()
}

let db = load()

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
  } catch {
    // keep working from memory
  }
}

/** Puts the sample data back. */
export function resetDemo() {
  db = createSeed()
  save()
}

type Body = Record<string, unknown>

const publicUser = ({ id, name, email, created_at }: User): User => ({ id, name, email, created_at })

function text(value: unknown, field: string): string {
  const result = typeof value === "string" ? value.trim() : ""
  if (!result) throw new HttpError(400, `${field} is required`)
  return result
}

function find<T extends { id: number }>(items: T[], id: number, allowed: (item: T) => boolean): T {
  const item = items.find((i) => i.id === id)
  if (!item || !allowed(item)) throw new HttpError(404, "Not found")
  return item
}

function route(method: string, url: string, body: Body, token: string | null): unknown {
  const [path] = url.split("?")

  if (method === "POST" && path === "/auth/login") {
    const email = text(body.email, "Email").toLowerCase()
    const user = db.users.find((u) => u.email === email && u.secret === scramble(String(body.password)))
    if (!user) throw new HttpError(401, "Invalid email or password")
    return { user: publicUser(user), token: `demo-${user.id}` }
  }
  if (method === "POST" && path === "/auth/signup") {
    const email = text(body.email, "Email").toLowerCase()
    if (db.users.some((u) => u.email === email)) throw new HttpError(409, "This email is already registered")
    const user = {
      id: db.nextId++,
      name: text(body.name, "Name"),
      email,
      created_at: new Date().toISOString(),
      secret: scramble(text(body.password, "Password")),
    }
    db.users.push(user)
    return { user: publicUser(user), token: `demo-${user.id}` }
  }

  const me = db.users.find((u) => token === `demo-${u.id}`)
  if (!me) throw new HttpError(401, "Please sign in again")
  if (path === "/auth/me") return publicUser(me)

  const ownsWorkspace = (w: Workspace) => w.user_id === me.id
  const workspaceOf = (id: number) => find(db.workspaces, id, ownsWorkspace)
  const ownsProject = (p: Project) => db.workspaces.some((w) => w.id === p.workspace_id && ownsWorkspace(w))
  const projectOf = (id: number) => find(db.projects, id, ownsProject)
  const ownsPage = (p: Page) => db.projects.some((x) => x.id === p.project_id && ownsProject(x))
  const pageOf = (id: number) => find(db.pages, id, ownsPage)
  const todoOf = (id: number) => find(db.todos, id, (t) => db.pages.some((p) => p.id === t.page_id && ownsPage(p)))

  const dropPages = (gone: Page[]) => {
    const ids = new Set(gone.map((p) => p.id))
    db.pages = db.pages.filter((p) => !ids.has(p.id))
    db.todos = db.todos.filter((t) => !ids.has(t.page_id))
  }
  const dropProjects = (gone: Project[]) => {
    const ids = new Set(gone.map((p) => p.id))
    dropPages(db.pages.filter((p) => ids.has(p.project_id)))
    db.projects = db.projects.filter((p) => !ids.has(p.id))
  }
  const created_at = new Date().toISOString()

  const match = /^(?:\/api)?\/(workspaces|projects|pages|todos)(?:\/(user|workspace|project|page))?(?:\/(\d+))?$/.exec(path)
  if (!match) throw new HttpError(404, "Not found")
  const [, resource, parent, rawId] = match
  const id = Number(rawId)

  if (method === "GET" && parent) {
    if (resource === "workspaces") return db.workspaces.filter((w) => ownsWorkspace(w) && w.user_id === id)
    if (resource === "projects") return db.projects.filter((p) => p.workspace_id === workspaceOf(id).id)
    if (resource === "pages") return db.pages.filter((p) => p.project_id === projectOf(id).id)
    return db.todos.filter((t) => t.page_id === pageOf(id).id)
  }
  if (method === "GET" && !rawId) {
    if (resource === "workspaces") return db.workspaces.filter(ownsWorkspace)
    if (resource === "projects") return db.projects.filter(ownsProject)
    if (resource === "pages") return db.pages.filter(ownsPage)
    return db.todos.filter((t) => t.user_id === me.id)
  }

  if (resource === "todos") {
    if (method === "POST") {
      const status = (body.status as Todo["status"]) ?? "not started"
      if (!STATUSES.includes(status)) throw new HttpError(400, "Unknown status")
      const todo: Todo = {
        id: db.nextId++,
        user_id: me.id,
        page_id: pageOf(Number(body.page_id)).id,
        title: text(body.title, "Title"),
        status,
        deadline: String(body.deadline ?? ""),
        description: String(body.description ?? ""),
        completed: status === "completed",
        created_at,
      }
      db.todos.push(todo)
      return todo
    }
    const todo = todoOf(id)
    if (method === "PUT") {
      if ("title" in body) todo.title = text(body.title, "Title")
      if ("deadline" in body) todo.deadline = String(body.deadline ?? "")
      if ("description" in body) todo.description = String(body.description ?? "")
      if ("status" in body) {
        if (!STATUSES.includes(body.status as Todo["status"])) throw new HttpError(400, "Unknown status")
        todo.status = body.status as Todo["status"]
        todo.completed = todo.status === "completed"
      }
      return todo
    }
    if (method === "DELETE") {
      db.todos = db.todos.filter((t) => t !== todo)
      return { success: true, id }
    }
    return todo
  }

  if (method === "POST") {
    const title = text(body.title, "Title")
    if (resource === "workspaces") {
      const workspace = { id: db.nextId++, user_id: me.id, title, created_at }
      db.workspaces.push(workspace)
      return workspace
    }
    if (resource === "projects") {
      const project = { id: db.nextId++, workspace_id: workspaceOf(Number(body.workspace_id)).id, title, created_at }
      db.projects.push(project)
      return project
    }
    const page = { id: db.nextId++, project_id: projectOf(Number(body.project_id)).id, title, created_at }
    db.pages.push(page)
    return page
  }

  const item = resource === "workspaces" ? workspaceOf(id) : resource === "projects" ? projectOf(id) : pageOf(id)
  if (method === "PUT") {
    item.title = text(body.title, "Title")
  } else if (method === "DELETE") {
    if (resource === "workspaces") {
      dropProjects(db.projects.filter((p) => p.workspace_id === id))
      db.workspaces = db.workspaces.filter((w) => w.id !== id)
    } else if (resource === "projects") dropProjects([item as Project])
    else dropPages([item as Page])
    return { success: true, id }
  }
  return item
}

export function handle(
  method: string,
  url: string,
  body: unknown,
  token: string | null,
): { data: unknown } | { error: FetchBaseQueryError } {
  try {
    const data = route(method, url, (body ?? {}) as Body, token)
    if (method !== "GET") save()
    return { data: structuredClone(data) } // the store freezes what it receives
  } catch (error) {
    if (!(error instanceof HttpError)) throw error
    return { error: { status: error.status, data: { message: error.message } } }
  }
}
