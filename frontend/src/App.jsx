import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import IntakeForm from './pages/IntakeForm'
import CustomerDetails from './pages/CustomerDetails'
import Reports from './pages/Reports'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-primary-dark">
        {/* Navigation */}
        <nav className="bg-primary border-b border-dark-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <div className="flex-shrink-0 flex items-center">
                  <h1 className="text-xl font-bold text-accent tracking-tight">Bookkeeping Intake</h1>
                </div>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  <Link
                    to="/"
                    className="border-transparent text-accent/70 hover:text-accent hover:border-accent/50 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/intake"
                    className="border-transparent text-accent/70 hover:text-accent hover:border-accent/50 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all"
                  >
                    New Customer
                  </Link>
                  <Link
                    to="/reports"
                    className="border-transparent text-accent/70 hover:text-accent hover:border-accent/50 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all"
                  >
                    Reports
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/intake" element={<IntakeForm />} />
            <Route path="/customer/:id" element={<CustomerDetails />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
