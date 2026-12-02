import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import AuthLayout from './components/AuthLayout'
import MainLayout from './components/MainLayout'
import WorkspaceLayout from './components/WorkspaceLayout'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthLayout />} />
        <Route path="/projects" element={<MainLayout />} />
        <Route path="/workspace" element={<WorkspaceLayout />} />
      </Routes>
    </Router>
  )
}

export default App