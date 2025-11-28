import UserSidebar from "@/features/sidebar/sidebar"
import type { Todo } from "@/shared/types/todo"
import { columns } from "@/features/todos/components/data-table/columns"
import { DataTable } from "@/features/todos/components/data-table/data-table"
import { Button } from "@/shared/ui/button"
import { ChevronDownIcon, Plus, PlusCircle, SlashIcon, X } from "lucide-react"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/ui/dialog"
import { Label } from "@/shared/ui/label"
import { Input } from "@/shared/ui/input"
import * as React from "react"
import { PopoverContent, PopoverTrigger, Popover } from "@/shared/ui/popover"
import { Calendar } from "@/shared/ui/calendar"
import { Textarea } from "@/shared/ui/textarea"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/shared/ui/breadcrumb"
import { Link } from "react-router-dom"
function getData(): Todo[] {
  // Fetch data from your 0API here.
  return [
    {
      id: 1,
      user_id: 101,
      title: "Prepare project brief",
      status: "not started",
      deadline: "2025-12-05",
      description: "Draft initial brief for the new platform redesign",
      completed: false,
      created_at: new Date("2025-11-20T10:15:00")
    },
    {
      id: 2,
      user_id: 101,
      title: "Review UI mockups",
      status: "pending",
      deadline: "2025-12-10",
      description: "Check the latest Figma prototype and leave comments",
      completed: false,
      created_at: new Date("2025-11-21T09:30:00")
    },
    {
      id: 3,
      user_id: 102,
      title: "Fix login API bug",
      status: "in-progress",
      deadline: "2025-11-30",
      description: "Error 500 on POST /auth/login when credentials invalid",
      completed: false,
      created_at: new Date("2025-11-22T14:00:00")
    },
    {
      id: 4,
      user_id: 103,
      title: "Write unit tests",
      status: "not started",
      deadline: "2025-12-01",
      description: "Increase test coverage to at least 70%",
      completed: false,
      created_at: new Date("2025-11-23T16:45:00")
    },
    {
      id: 5,
      user_id: 101,
      title: "Prepare HR presentation",
      status: "in-progress",
      deadline: "2025-12-02",
      description: "Slides for performance review cycle",
      completed: false,
      created_at: new Date("2025-11-24T11:20:00")
    },
    {
      id: 6,
      user_id: 104,
      title: "Deploy staging server",
      status: "pending",
      deadline: "2025-11-29",
      description: "Update docker compose and environment variables",
      completed: false,
      created_at: new Date("2025-11-25T09:10:00")
    },
    {
      id: 7,
      user_id: 102,
      title: "Refactor auth module",
      status: "in-progress",
      deadline: "2025-12-07",
      description: "Split file into smaller services and improve DX",
      completed: false,
      created_at: new Date("2025-11-25T18:00:00")
    },
    {
      id: 8,
      user_id: 105,
      title: "Create onboarding flow",
      status: "completed",
      deadline: "2025-11-15",
      description: "New flow for first-time users",
      completed: true,
      created_at: new Date("2025-11-10T08:00:00")
    },
    {
      id: 9,
      user_id: 103,
      title: "Update documentation",
      status: "not started",
      deadline: "2025-12-12",
      description: "Add API examples and architecture diagrams",
      completed: false,
      created_at: new Date("2025-11-26T12:50:00")
    },
    {
      id: 10,
      user_id: 104,
      title: "Optimize database queries",
      status: "pending",
      deadline: "2025-12-03",
      description: "Investigate slow queries on main dashboard",
      completed: false,
      created_at: new Date("2025-11-27T07:30:00")
    }
  ]

}

const TodoPage = () => {



  const data = getData()

  const [name, setName] = React.useState('')

  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)


  return (
    <>
      <UserSidebar />
      <div className="flex flex-col w-full gap-4">
        <header className="bg-background/90 py-4 sticky top-0 z-10 flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
          <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
            <h1 className="text-base font-medium">Tasks</h1>

            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>
                  <SlashIcon />
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/components">Components</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>
                  <SlashIcon />
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="ml-auto flex items-center gap-2">
              <Dialog>
                <DialogTrigger>
                  <Button size="sm" className="hidden h-7 sm:flex">
                    <PlusCircle />
                    <span>Add Task</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add Task</DialogTitle>
                    <DialogDescription>
                      Name your task and assign it to a workspace.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="name">
                          Name
                        </Label>
                        <Input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          id="name"
                          placeholder="What do you need to do?"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="date" className="px-1">
                          Deadline
                        </Label>
                        <Popover open={open} onOpenChange={setOpen}>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              id="date"
                              className="w-48 justify-between font-normal"
                            >
                              {date ? date.toLocaleDateString() : "Select deadline"}
                              <ChevronDownIcon />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={date}
                              captionLayout="dropdown"
                              onSelect={(date) => {
                                setDate(date)
                                setOpen(false)
                              }}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="name">
                        Description
                      </Label>
                      <Textarea placeholder="Type your description of the task here." />
                    </div>
                  </div>
                  <DialogFooter className="sm:justify-start">
                    <Button className="ml-auto" type="button" variant="default">
                      <Plus />
                      Add Task
                    </Button>
                    <DialogClose asChild>
                      <Button type="button" variant="secondary">
                        <X />
                        Close
                      </Button>
                    </DialogClose>

                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>
        <div className="flex flex-col w-full py-10 px-8">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">AirTable</h1>
          <p className="leading-7 [&:not(:first-child)]:mt-6 mb-6">
            The king, seeing how much happier his subjects were, realized the error of
            his ways and repealed the joke tax.
          </p>
          <DataTable columns={columns} data={data} />
        </div>
      </div>
    </>
  )
}

export default TodoPage