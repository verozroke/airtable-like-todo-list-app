import { addDays, format, subDays } from "date-fns";
import type { Page } from "@/shared/types/page";
import type { Project } from "@/shared/types/project";
import type { Todo } from "@/shared/types/todo";
import type { User } from "@/shared/types/user";
import type { Workspace } from "@/shared/types/workspace";

export type Db = {
  nextId: number
  users: (User & { secret: string })[]
  workspaces: Workspace[]
  projects: Project[]
  pages: Page[]
  todos: Todo[]
}

type Status = Todo["status"]
/** title, status, deadline in days from today (null: none), description */
type Task = [string, Status, number | null, string]

const TREE: Record<string, Record<string, Record<string, Task[]>>> = {
  "Studio team": {
    "Website launch": {
      "Launch plan": [
        ["Agree on the page list with the client", "completed", -9, "Home, services, prices, about, contacts"],
        ["Collect photos of finished kitchens", "completed", -6, "At least 12 photos, horizontal, no watermarks"],
        ["Write the text for the services page", "in-progress", 1, "Three services, two or three sentences each"],
        ["Fix the menu on small phones", "in-progress", 0, "The last item is cut off at 360px"],
        ["Get the price list from accounting", "pending", -1, "Asked on Monday, remind them if there is no answer"],
        ["Connect the request form to the team mailbox", "not started", 3, "Send a test request after connecting"],
        ["Check the site in Safari", "not started", 4, "iPhone and iPad, both orientations"],
        ["Move the domain to the new hosting", "pending", 6, "Waiting for access from the client"],
        ["Show the final version to the client", "not started", 7, "Call on Thursday, 40 minutes"],
        ["Turn on the site and check redirects", "not started", 10, "Old addresses must lead to the new pages"],
      ],
      "Content": [
        ["Answers to common questions", "in-progress", 2, "Delivery, guarantee, payment in parts"],
        ["Photo for the About page", "pending", 5, "Photographer confirmed the slot, waiting for the exact time"],
        ["Translate the main page into Kazakh", "not started", 8, "Send to the translator as one document"],
        ["Proofread all pages", "not started", 9, ""],
        ["Prices for the winter season", "completed", -3, "Approved by the manager"],
      ],
      "Ideas for later": [],
    },
    "Office renovation": {
      "Works": [
        ["Measure the meeting room", "completed", -12, "4.2 by 3.6 m, ceiling 2.9 m"],
        ["Choose the wall colour", "completed", -8, "Warm white, matt"],
        ["Replace the sockets by the window", "in-progress", 0, "Six double sockets, electrician comes at 10:00"],
        ["Paint the walls", "pending", 4, "Starts after the electrician finishes"],
        ["Lay the carpet tiles", "not started", 8, "22 square metres including spare tiles"],
        ["Hang the whiteboard", "not started", 11, ""],
        ["Take out the construction waste", "not started", 12, "Order a truck two days ahead"],
      ],
      "Purchases": [
        ["Six desks", "pending", 3, "Supplier holds the price until Friday"],
        ["Office chairs", "in-progress", 5, "Try two models in the showroom before ordering"],
        ["Desk lamps", "not started", null, "Warm light, with a clamp"],
        ["Coffee machine", "not started", null, "Compare rent and purchase"],
        ["Paint and rollers", "completed", -2, "20 litres, receipt is in the folder"],
      ],
    },
  },
  "Personal": {
    "Home": {
      "This week": [
        ["Pay for the internet", "not started", 2, ""],
        ["Book a dentist appointment", "pending", 1, "Morning is better"],
        ["Change the car to winter tyres", "completed", -20, "Summer set is stored at the garage"],
        ["Buy a present for mum", "in-progress", 6, "She mentioned a warm shawl"],
      ],
    },
  },
}

export const DEMO_LOGIN = { email: "dana@example.com", password: "demo-table" }

/** Enough to compare passwords inside the demo without keeping them as text. Not real security. */
export function scramble(text: string): string {
  let hash = 5381
  for (const char of text) hash = (hash * 33 + char.codePointAt(0)!) % 4294967291
  return hash.toString(36)
}

export function createSeed(today = new Date()): Db {
  let id = 0
  const stamp = (days: number) => subDays(today, days).toISOString()
  const user = { id: ++id, name: "Dana Omarova", email: DEMO_LOGIN.email, created_at: stamp(60), secret: scramble(DEMO_LOGIN.password) }
  const db: Db = { nextId: 0, users: [user], workspaces: [], projects: [], pages: [], todos: [] }
  for (const [workspaceTitle, projects] of Object.entries(TREE)) {
    const workspace = { id: ++id, user_id: user.id, title: workspaceTitle, created_at: stamp(60) }
    db.workspaces.push(workspace)
    for (const [projectTitle, pages] of Object.entries(projects)) {
      const project = { id: ++id, workspace_id: workspace.id, title: projectTitle, created_at: stamp(40) }
      db.projects.push(project)
      for (const [pageTitle, tasks] of Object.entries(pages)) {
        const page = { id: ++id, project_id: project.id, title: pageTitle, created_at: stamp(30) }
        db.pages.push(page)
        tasks.forEach(([title, status, due, description], index) => {
          db.todos.push({
            id: ++id,
            user_id: user.id,
            page_id: page.id,
            title,
            status,
            deadline: due === null ? "" : format(addDays(today, due), "yyyy-MM-dd"),
            description,
            completed: status === "completed",
            created_at: stamp(24 - index),
          })
        })
      }
    }
  }
  db.nextId = id + 1
  return db
}
