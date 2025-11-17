import AppSidebar from '@/Components/AppSidebar'
import { SidebarProvider, SidebarTrigger } from '@/Components/ui/sidebar'
import React from 'react'

export default function AppLayout({ children }) {
  return (
      <SidebarProvider defaultOpen={true}>
        <AppSidebar />
        <main>
            <SidebarTrigger />
            {children}
        </main>
      </SidebarProvider>
  )
}