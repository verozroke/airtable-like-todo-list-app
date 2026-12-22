import { useParams } from "react-router-dom"

const toId = (value: string | undefined) => (value && /^\d+$/.test(value) ? Number(value) : undefined)

/** Ids from the address bar; undefined when missing or not a number. */
export function useIds() {
  const { workspaceId, groupId, pageId } = useParams()
  return { workspaceId: toId(workspaceId), projectId: toId(groupId), pageId: toId(pageId) }
}
