import React from 'react'
import TripExpenseTracker from '../pages/TripExpenseTracker'
import { Routes, Route } from 'react-router-dom'

function Routers() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<TripExpenseTracker />} />
      </Routes>
    </div>
  )
}

export default Routers
