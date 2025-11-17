import AppLayout from '@/Layouts/AppLayout'
import React from 'react'

export default function Dashboard() {
  return (
    <div> this is dashboard page</div>
  )
}

Dashboard.layout = (page) => <AppLayout children={page} />