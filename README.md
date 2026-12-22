# Todo List App

Tasks in the spirit of Airtable: workspaces hold projects, projects hold pages,
and every page is a table of tasks. The same tasks can be seen as a board by
status.

- edit the title, status, deadline and description right in the cells
- select several rows and change or delete them at once
- search, filter by status, sort, hide columns
- move cards on the board with a mouse, or change the status on the card
- on a phone the table turns into a list with the same actions

**Stack:** React 19, TypeScript, Vite, Redux Toolkit Query, React Router,
TanStack Table, shadcn/ui, Tailwind CSS 4.

## Run

```bash
npm install
npm run dev                    # expects the API at http://localhost:3000
VITE_DEMO=true npm run dev     # sample data, no server
```

| Variable           | Default                 | Meaning                                                      |
| ------------------ | ----------------------- | ------------------------------------------------------------ |
| `VITE_API_URL`     | `http://localhost:3000` | Address of the API                                           |
| `VITE_DEMO`        | none                    | `true` answers the requests in the browser                   |
| `VITE_HASH_ROUTER` | none                    | `true` keeps the route after `#`, for hosting without rewrites |

## Demo

`src/demo` is the server inside the browser: `server.ts` answers the same
requests as the API, `seed.ts` holds the sample data. Changes are kept in
`localStorage`; "Reset sample data" is in the user menu.

On Vercel: import the repository and set `VITE_DEMO=true`. `vercel.json` already
sends every address to `index.html`. Any other static hosting works with the
`dist` folder after `VITE_DEMO=true VITE_HASH_ROUTER=true npm run build`.

## API

The server is not in this repository. The client sends
`Authorization: Bearer <token>` and expects errors as `{ "message": "..." }`.

| Requests                                                                    | Notes                                                        |
| --------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `POST /auth/login`, `POST /auth/signup`, `GET /auth/me`                     | the first two return `{ user, token }`                       |
| `GET /api/workspaces/user/:id`, `/api/projects/workspace/:id`, `/api/pages/project/:id` | lists                                            |
| `GET, PUT, DELETE /api/{workspaces,projects,pages}/:id`, `POST /api/...`    | `title` plus the parent id                                   |
| `GET /todos/page/:pageId`                                                   | tasks of one page                                            |
| `POST /todos`, `PUT /todos/:id`, `DELETE /todos/:id`                        | `page_id`, `title`, `status`, `deadline`, `description`, `completed` |
