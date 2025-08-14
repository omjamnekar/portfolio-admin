'use client'

import { useState, useEffect } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { portfolioAPI } from '@/lib/api'
import { Certification } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { FiPlus, FiEdit2, FiTrash2, FiAward, FiExternalLink } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function CertificationsPage() {
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingCertification, setEditingCertification] = useState<Certification | null>(null)

  useEffect(() => {
    fetchCertifications()
  }, [])

  const fetchCertifications = async () => {
    try {
      setLoading(true)
      const response = await portfolioAPI.getCertifications()
      setCertifications(response.data.data || [])
    } catch (error) {
      toast.error('Failed to fetch certifications')
      console.error('Error fetching certifications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this certification?')) return

    try {
      await portfolioAPI.deleteCertification(id)
      toast.success('Certification deleted successfully')
      fetchCertifications()
    } catch (error) {
      toast.error('Failed to delete certification')
      console.error('Error deleting certification:', error)
    }
  }

  const handleEdit = (certification: Certification) => {
    setEditingCertification(certification)
    setShowModal(true)
  }

  const handleAdd = () => {
    setEditingCertification(null)
    setShowModal(true)
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Certifications</h1>
            <p className="text-dark-400 mt-2">
              Manage your professional certifications and credentials
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="btn-primary flex items-center"
          >
            <FiPlus className="mr-2" />
            Add Certification
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <FiAward className="w-4 h-4 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-400">Total Certifications</p>
                <p className="text-2xl font-semibold text-white">{certifications.length}</p>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <FiAward className="w-4 h-4 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-400">Active</p>
                <p className="text-2xl font-semibold text-white">
                  {certifications.filter(cert => cert.isActive).length}
                </p>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-yellow-600 rounded-lg flex items-center justify-center">
                <FiAward className="w-4 h-4 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-400">With Credentials</p>
                <p className="text-2xl font-semibold text-white">
                  {certifications.filter(cert => cert.credentialId).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications List */}
        <div className="card">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-dark-700">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">
                    Certification
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">
                    Issuer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">
                    Issue Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700">
                {certifications.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <FiAward className="mx-auto h-12 w-12 text-dark-400" />
                      <h3 className="mt-2 text-sm font-medium text-white">No certifications</h3>
                      <p className="mt-1 text-sm text-dark-400">
                        Get started by adding your first certification.
                      </p>
                      <div className="mt-6">
                        <button
                          onClick={handleAdd}
                          className="btn-primary"
                        >
                          <FiPlus className="mr-2" />
                          Add Certification
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  certifications.map((certification) => (
                    <tr key={certification._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-white">
                            {certification.name}
                          </div>
                          {certification.description && (
                            <div className="text-sm text-dark-400">
                              {certification.description}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                        {certification.issuer}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                        {formatDate(certification.issueDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            certification.isActive
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {certification.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          {certification.credentialUrl && (
                            <a
                              href={certification.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-400 hover:text-blue-300"
                            >
                              <FiExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            onClick={() => handleEdit(certification)}
                            className="text-blue-400 hover:text-blue-300"
                          >
                            <FiEdit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(certification._id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal would go here - simplified for now */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-dark-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium text-white mb-4">
              {editingCertification ? 'Edit Certification' : 'Add Certification'}
            </h3>
            <p className="text-dark-400 mb-4">
              Modal form would be implemented here with react-hook-form
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button className="btn-primary">
                {editingCertification ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}