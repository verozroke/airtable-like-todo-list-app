import type * as React from "react"
import { PageHeader } from "./page-header"

type Props = {
  current?: string
  action?: React.ReactNode
  children?: React.ReactNode
}

/** Header plus padded content; min-w-0 lets a wide table scroll inside itself, not the whole page. */
export function PageLayout({ current, action, children }: Props) {
  return (
    <main className="flex min-w-0 flex-1 flex-col">
      <PageHeader current={current} action={action} />
      <div className="flex flex-col gap-4 px-4 py-6 md:px-6">{children}</div>
    </main>
  )
}
