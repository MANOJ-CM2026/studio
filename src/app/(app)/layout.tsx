"use client"

import * as React from "react"
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar"
import { AppHeader } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { useIsMobile } from "@/hooks/use-mobile"

export default function AppLayout({ children }) {
  // We can use this to conditionally render parts of the UI based on screen size.
  const isMobile = useIsMobile()

  // We can use this to control the open state of the sidebar.
  const [open, setOpen] = React.useState(true)

  React.useEffect(() => {
    if (isMobile) {
      setOpen(false)
    } else {
      setOpen(true)
    }
  }, [isMobile])

  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset className="flex flex-col min-h-screen">
        <AppHeader />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
