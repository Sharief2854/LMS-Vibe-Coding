import React from 'react'
import { Outlet } from 'react-router-dom'

function TrainerDashboard() {
  return (
    <div>
      <h1>Trainer Dashboard</h1>
      <Outlet/>
    </div>
  )
}

export default TrainerDashboard