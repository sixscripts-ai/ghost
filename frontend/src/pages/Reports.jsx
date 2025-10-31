import React, { useState, useEffect } from 'react'

function Reports() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSummary()
  }, [])

  const fetchSummary = async () => {
    try {
      const response = await fetch('/api/reports/summary')
      const data = await response.json()
      setSummary(data)
    } catch (error) {
      console.error('Error fetching summary:', error)
    } finally {
      setLoading(false)
    }
  }

  const downloadReport = async () => {
    try {
      const response = await fetch('/api/reports/download')
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `bookkeeping-report-${Date.now()}.json`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Error downloading report:', error)
      alert('Failed to download report')
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-accent/70">Loading reports...</div>
      </div>
    )
  }

  return (
    <div className="px-4 py-6">
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-accent">Reports & Analytics</h1>
          <p className="mt-1 text-sm text-accent/60">
            Overview of your customer data and metrics
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            onClick={downloadReport}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary bg-accent hover:bg-accent-dark transition-all hover:scale-105"
          >
            <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Report
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="bg-primary border border-dark-200 overflow-hidden rounded-lg hover:border-accent/30 transition-all hover:scale-105">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="rounded-md bg-secondary p-3">
                  <svg className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-accent/60 truncate">Total Customers</dt>
                  <dd className="text-3xl font-semibold text-accent">{summary?.totalCustomers || 0}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary border border-dark-200 overflow-hidden rounded-lg hover:border-accent/30 transition-all hover:scale-105">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="rounded-md bg-secondary p-3">
                  <svg className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-accent/60 truncate">Total Documents</dt>
                  <dd className="text-3xl font-semibold text-accent">{summary?.totalDocuments || 0}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary border border-dark-200 overflow-hidden rounded-lg hover:border-accent/30 transition-all hover:scale-105">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="rounded-md bg-secondary p-3">
                  <svg className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-accent/60 truncate">Business Types</dt>
                  <dd className="text-3xl font-semibold text-accent">
                    {Object.keys(summary?.customersByType || {}).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary border border-dark-200 overflow-hidden rounded-lg hover:border-accent/30 transition-all hover:scale-105">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="rounded-md bg-secondary p-3">
                  <svg className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-accent/60 truncate">Avg Docs/Customer</dt>
                  <dd className="text-3xl font-semibold text-accent">
                    {summary?.totalCustomers > 0
                      ? Math.round((summary.totalDocuments / summary.totalCustomers) * 10) / 10
                      : 0}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Business Type Breakdown */}
      <div className="bg-primary border border-dark-200 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-medium text-accent mb-4">Customers by Business Type</h3>
        {summary?.customersByType && Object.keys(summary.customersByType).length > 0 ? (
          <div className="space-y-3">
            {Object.entries(summary.customersByType).map(([type, count]) => (
              <div key={type}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-accent/70 capitalize">{type.replace('-', ' ')}</span>
                  <span className="text-accent/60">{count} customers</span>
                </div>
                <div className="w-full bg-dark-200 rounded-full h-2">
                  <div
                    className="bg-accent h-2 rounded-full transition-all"
                    style={{ width: `${(count / summary.totalCustomers) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-accent/60">No customer data available</p>
        )}
      </div>

      {/* Recent Customers */}
      <div className="bg-primary border border-dark-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-accent mb-4">Recent Customers</h3>
        {summary?.recentCustomers && summary.recentCustomers.length > 0 ? (
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-dark-200">
              <thead className="bg-secondary">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-accent/70 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-accent/70 uppercase tracking-wider">
                    Business
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-accent/70 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-accent/70 uppercase tracking-wider">
                    Documents
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-accent/70 uppercase tracking-wider">
                    Created
                  </th>
                </tr>
              </thead>
              <tbody className="bg-primary divide-y divide-dark-200">
                {summary.recentCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-dark-100 transition-all">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-accent">
                      {customer.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-accent/60">
                      {customer.businessName || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-accent/60">
                      {customer.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-accent/60">
                      {customer.documents?.length || 0} files
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-accent/60">
                      {formatDate(customer.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-accent/60">No recent customers</p>
        )}
      </div>

      {summary && (
        <div className="mt-4 text-sm text-accent/60 text-center">
          Report generated at: {formatDate(summary.generatedAt)}
        </div>
      )}
    </div>
  )
}

export default Reports
