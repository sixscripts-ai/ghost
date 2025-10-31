import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'

function CustomerDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [customer, setCustomer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    fetchCustomer()
  }, [id])

  const fetchCustomer = async () => {
    try {
      const response = await fetch(`/api/customers/${id}`)
      if (!response.ok) {
        throw new Error('Customer not found')
      }
      const data = await response.json()
      setCustomer(data)
    } catch (error) {
      console.error('Error fetching customer:', error)
      alert('Customer not found')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (files.length === 0) return

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('customerData', JSON.stringify({}))
      files.forEach(file => {
        formData.append('documents', file)
      })

      const response = await fetch(`/api/customers/${id}`, {
        method: 'PUT',
        body: formData
      })

      if (!response.ok) {
        throw new Error('Failed to upload files')
      }

      const updatedCustomer = await response.json()
      setCustomer(updatedCustomer)
      alert('Files uploaded successfully!')
    } catch (error) {
      console.error('Error uploading files:', error)
      alert('Failed to upload files. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this customer? This action cannot be undone.')) {
      return
    }

    try {
      const response = await fetch(`/api/customers/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete customer')
      }

      alert('Customer deleted successfully!')
      navigate('/')
    } catch (error) {
      console.error('Error deleting customer:', error)
      alert('Failed to delete customer. Please try again.')
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-accent/70">Loading customer details...</div>
      </div>
    )
  }

  if (!customer) {
    return null
  }

  return (
    <div className="px-4 py-6">
      <div className="mb-4">
        <Link to="/" className="text-accent hover:text-accent-dark text-sm transition-all">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="bg-primary border border-dark-200 rounded-lg">
        {/* Header */}
        <div className="px-6 py-4 border-b border-dark-200 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-accent">{customer.name}</h2>
            <p className="text-sm text-accent/60 mt-1">Customer ID: {customer.id}</p>
          </div>
          <button
            onClick={handleDelete}
            className="px-4 py-2 border border-red-600/50 rounded-md text-sm font-medium text-red-400 bg-primary hover:bg-red-950/30 transition-all"
          >
            Delete Customer
          </button>
        </div>

        {/* Customer Information */}
        <div className="px-6 py-4 border-b border-dark-200">
          <h3 className="text-lg font-medium text-accent mb-4">Customer Information</h3>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-accent/60">Email</dt>
              <dd className="mt-1 text-sm text-accent">{customer.email}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-accent/60">Phone</dt>
              <dd className="mt-1 text-sm text-accent">{customer.phone || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-accent/60">Business Name</dt>
              <dd className="mt-1 text-sm text-accent">{customer.businessName || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-accent/60">Business Type</dt>
              <dd className="mt-1 text-sm text-accent capitalize">{customer.businessType.replace('-', ' ')}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-accent/60">Tax ID / EIN</dt>
              <dd className="mt-1 text-sm text-accent">{customer.taxId || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-accent/60">Address</dt>
              <dd className="mt-1 text-sm text-accent">{customer.address || 'Not provided'}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-accent/60">Notes</dt>
              <dd className="mt-1 text-sm text-accent">{customer.notes || 'No additional notes'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-accent/60">Created At</dt>
              <dd className="mt-1 text-sm text-accent">{formatDate(customer.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-accent/60">Last Updated</dt>
              <dd className="mt-1 text-sm text-accent">{formatDate(customer.updatedAt)}</dd>
            </div>
          </dl>
        </div>

        {/* Documents */}
        <div className="px-6 py-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-accent">Documents</h3>
            <div>
              <input
                type="file"
                id="file-upload"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
              <label
                htmlFor="file-upload"
                className={`cursor-pointer inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary bg-accent hover:bg-accent-dark transition-all hover:scale-105 ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {uploading ? 'Uploading...' : '+ Upload Documents'}
              </label>
            </div>
          </div>

          {customer.documents && customer.documents.length > 0 ? (
            <div className="overflow-hidden border border-dark-200 rounded-lg">
              <table className="min-w-full divide-y divide-dark-200">
                <thead className="bg-secondary">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-accent/70 uppercase tracking-wider">
                      File Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-accent/70 uppercase tracking-wider">
                      Size
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-accent/70 uppercase tracking-wider">
                      Uploaded
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-accent/70 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-primary divide-y divide-dark-200">
                  {customer.documents.map((doc) => (
                    <tr key={doc.id} className="hover:bg-dark-100 transition-all">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <svg className="h-5 w-5 text-accent/60 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-sm text-accent">{doc.originalName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-accent/60">
                        {formatFileSize(doc.size)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-accent/60">
                        {formatDate(doc.uploadedAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <a
                          href={`/api/uploads/${doc.filename}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:text-accent-dark transition-all"
                        >
                          Download
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 border-2 border-dashed border-dark-200 rounded-lg">
              <svg className="mx-auto h-12 w-12 text-accent/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-2 text-sm text-accent/60">No documents uploaded yet</p>
              <label
                htmlFor="file-upload"
                className="mt-2 cursor-pointer text-sm text-accent hover:text-accent-dark transition-all"
              >
                Upload your first document
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CustomerDetails
