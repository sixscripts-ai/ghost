import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function IntakeForm() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: 'sole-proprietor',
    taxId: '',
    address: '',
    notes: ''
  })
  const [files, setFiles] = useState([])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('customerData', JSON.stringify(formData))

      files.forEach(file => {
        formDataToSend.append('documents', file)
      })

      const response = await fetch('/api/customers', {
        method: 'POST',
        body: formDataToSend
      })

      if (!response.ok) {
        throw new Error('Failed to create customer')
      }

      const customer = await response.json()
      alert('Customer created successfully!')
      navigate(`/customer/${customer.id}`)
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to create customer. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="px-4 py-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-accent mb-6">New Customer Intake</h2>

        <form onSubmit={handleSubmit} className="bg-primary border border-dark-200 rounded-lg p-6 space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-medium text-accent mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-accent/70">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md bg-dark-100 border-dark-200 text-accent placeholder-accent/40 focus:border-accent focus:ring-accent px-3 py-2 border transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-accent/70">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md bg-dark-100 border-dark-200 text-accent placeholder-accent/40 focus:border-accent focus:ring-accent px-3 py-2 border transition-all"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-accent/70">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md bg-dark-100 border-dark-200 text-accent placeholder-accent/40 focus:border-accent focus:ring-accent px-3 py-2 border transition-all"
                />
              </div>
            </div>
          </div>

          {/* Business Information */}
          <div>
            <h3 className="text-lg font-medium text-accent mb-4">Business Information</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="businessName" className="block text-sm font-medium text-accent/70">
                  Business Name
                </label>
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md bg-dark-100 border-dark-200 text-accent placeholder-accent/40 focus:border-accent focus:ring-accent px-3 py-2 border transition-all"
                />
              </div>

              <div>
                <label htmlFor="businessType" className="block text-sm font-medium text-accent/70">
                  Business Type *
                </label>
                <select
                  id="businessType"
                  name="businessType"
                  required
                  value={formData.businessType}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md bg-dark-100 border-dark-200 text-accent placeholder-accent/40 focus:border-accent focus:ring-accent px-3 py-2 border transition-all"
                >
                  <option value="sole-proprietor">Sole Proprietor</option>
                  <option value="llc">LLC</option>
                  <option value="corporation">Corporation</option>
                  <option value="partnership">Partnership</option>
                  <option value="non-profit">Non-Profit</option>
                </select>
              </div>

              <div>
                <label htmlFor="taxId" className="block text-sm font-medium text-accent/70">
                  Tax ID / EIN
                </label>
                <input
                  type="text"
                  id="taxId"
                  name="taxId"
                  value={formData.taxId}
                  onChange={handleChange}
                  placeholder="XX-XXXXXXX"
                  className="mt-1 block w-full rounded-md bg-dark-100 border-dark-200 text-accent placeholder-accent/40 focus:border-accent focus:ring-accent px-3 py-2 border transition-all"
                />
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-medium text-accent/70">
                  Business Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md bg-dark-100 border-dark-200 text-accent placeholder-accent/40 focus:border-accent focus:ring-accent px-3 py-2 border transition-all"
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-accent/70">
              Additional Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              value={formData.notes}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md bg-dark-100 border-dark-200 text-accent placeholder-accent/40 focus:border-accent focus:ring-accent px-3 py-2 border transition-all"
              placeholder="Any additional information or special requirements..."
            />
          </div>

          {/* File Upload */}
          <div>
            <label htmlFor="documents" className="block text-sm font-medium text-accent/70">
              Upload Documents
            </label>
            <div className="mt-1">
              <input
                type="file"
                id="documents"
                name="documents"
                multiple
                onChange={handleFileChange}
                className="block w-full text-sm text-accent/70 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-secondary file:text-accent hover:file:bg-dark-200 transition-all"
              />
              <p className="mt-2 text-sm text-accent/60">
                Upload financial documents, tax forms, receipts, etc. (Max 10 files, 10MB each)
              </p>
              {files.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm font-medium text-accent/70">Selected files:</p>
                  <ul className="mt-1 text-sm text-accent/60">
                    {files.map((file, index) => (
                      <li key={index}>• {file.name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-4 py-2 border border-dark-200 rounded-md text-sm font-medium text-accent bg-primary hover:bg-dark-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 border border-transparent rounded-md text-sm font-medium text-primary bg-accent hover:bg-accent-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:opacity-50 transition-all hover:scale-105"
            >
              {loading ? 'Creating...' : 'Create Customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default IntakeForm
