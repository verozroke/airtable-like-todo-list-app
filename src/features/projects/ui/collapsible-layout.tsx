import { paths } from "@/routes/paths"
import { useIds } from "@/routes/use-ids"
import { EntityMenu } from "@/shared/components/entity-menu"
import type { Project } from "@/shared/types/project"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/shared/ui/collapsible"
import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel } from "@/shared/ui/sidebar"
import { ChevronDown } from "lucide-react"
import type React from "react"
import { useNavigate } from "react-router-dom"
import { useProjects } from "../hooks/use-projects"

const CollapsibleLayout = ({ project, children }: { project: Project, children: React.ReactNode }) => {
  const { projectId } = useIds()
  const { updateProject, deleteProject } = useProjects()
  const navigate = useNavigate()
  return (
    <Collapsible defaultOpen className="group/collapsible">
      <SidebarGroup className="py-1">
        <div className="group/label relative">
          <SidebarGroupLabel asChild>
            <CollapsibleTrigger className="w-full gap-1 pr-9 max-md:h-11 max-md:pr-12">
              <span className="truncate">{project.title}</span>
              <ChevronDown className="transition-transform group-data-[state=closed]/collapsible:-rotate-90" />
            </CollapsibleTrigger>
          </SidebarGroupLabel>
          <EntityMenu
            className="absolute top-0 right-0 pointer-fine:opacity-0 pointer-fine:group-hover/label:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100"
            kind="project"
            title={project.title}
            consequence="All its pages and tasks go with it."
            onRename={(title) => updateProject({ id: project.id, title }).unwrap()}
            onDelete={async () => {
              await deleteProject(project.id).unwrap()
              if (project.id === projectId) navigate(paths.workspace(project.workspace_id), { replace: true })
            }}
          />
        </div>
        <CollapsibleContent>
          <SidebarGroupContent>
            {children}
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  )
}

export default CollapsibleLayout
