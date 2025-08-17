'use client'

import { useState, useEffect } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { cachedCertificationAPI } from '@/lib/api/certificationApi'
import { Certification } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { FiPlus, FiEdit2, FiTrash2, FiAward, FiExternalLink, FiSearch, FiRefreshCw } from 'react-icons/fi'
import toast from 'react-hot-toast'
import CertificationModal from './components/CertificationModal'

export default function CertificationsPage() {
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [filteredCertifications, setFilteredCertifications] = useState<Certification[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingCertification, setEditingCertification] = useState<Certification | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all')
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    fetchCertifications()
  }, [])

  useEffect(() => {
    filterAndSortCertifications()
  }, [certifications, searchTerm, filterStatus])

  const fetchCertifications = async (forceRefresh = false) => {
    try {
      if (forceRefresh) {
        setIsRefreshing(true)
      } else {
        setLoading(true)
      }
      
      const response = forceRefresh 
        ? await cachedCertificationAPI.refreshCertifications()
        : await cachedCertificationAPI.getCertifications()
      
      setCertifications(response.data.certifications || [])
    } catch (error) {
      toast.error('Failed to fetch certifications')
      console.error('Error fetching certifications:', error)
    } finally {
      setLoading(false)
      setIsRefreshing(false)
    }
  }

  const filterAndSortCertifications = () => {
    let filtered = [...certifications]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(cert => 
        cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(cert => 
        filterStatus === 'active' ? cert.isActive : !cert.isActive
      )
    }

    // Sort by issue date (newest first)
    filtered.sort((a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime())

    setFilteredCertifications(filtered)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this certification?')) return

    try {
      await cachedCertificationAPI.deleteCertification(id)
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

  const handleToggleStatus = async (certification: Certification) => {
    try {
      await cachedCertificationAPI.updateCertification(certification._id, {
        ...certification,
        isActive: !certification.isActive
      })
      toast.success(`Certification ${certification.isActive ? 'deactivated' : 'activated'}`)
      fetchCertifications()
    } catch (error) {
      toast.error('Failed to update certification status')
      console.error('Error updating certification status:', error)
    }
  }

  const getExpiryStatus = (expiryDate?: string) => {
    if (!expiryDate) return null
    const expiry = new Date(expiryDate)
    const now = new Date()
    const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    
    if (daysUntilExpiry < 0) return { text: 'Expired', color: 'text-green-400' }
    if (daysUntilExpiry < 30) return { text: `${daysUntilExpiry} days left`, color: 'text-yellow-400' }
    return null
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
          <div className="flex items-center space-x-3">
            <button
              onClick={() => fetchCertifications(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white font-semibold shadow-lg transition-all duration-150 border border-dark-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
         
              disabled={isRefreshing}
            >
              <FiRefreshCw className={`mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={handleAdd}
               className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white font-semibold shadow-lg transition-all duration-150 border border-dark-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
         
            >
              <FiPlus className="mr-2" />
              Add Certification
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <FiAward className="w-4 h-4 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-400">Total</p>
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
          <div className="card">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                <FiAward className="w-4 h-4 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-400">Expiring Soon</p>
                <p className="text-2xl font-semibold text-white">
                  {certifications.filter(cert => {
                    if (!cert.expired) return false
                    const expiry = new Date(cert.expired)
                    const now = new Date()
                    const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
                    return daysUntilExpiry > 0 && daysUntilExpiry < 30
                  }).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="card">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-400" />
              <input
                type="text"
                placeholder="Search certifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'inactive')}
              className="px-4 py-2 bg-dark-700 border border-dark-600 rounded-md text-white"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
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
                    Expiry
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
                {filteredCertifications.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <FiAward className="mx-auto h-12 w-12 text-dark-400" />
                      <h3 className="mt-2 text-sm font-medium text-white">
                        {searchTerm || filterStatus !== 'all' ? 'No certifications found' : 'No certifications'}
                      </h3>
                      <p className="mt-1 text-sm text-dark-400">
                       {searchTerm || filterStatus !== 'all' 
? 'Try adjusting your search or filters.' 
                          : 'Get started by adding your first certification.'}
                      </p>
                      {!searchTerm && filterStatus === 'all' && (
                        <div className="mt-6">
                          <button
                            onClick={handleAdd}
                            className="btn-primary"
                          >
                            <FiPlus className="mr-2" />
                            Add Certification
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ) : (
                  filteredCertifications.map((certification) => {
                    const expiryStatus = getExpiryStatus(certification.expired)
                    return (
                      <tr key={certification._id}>
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-white">
                              {certification.name}
                            </div>
                            {certification.description && (
                              <div className="text-sm text-dark-400 mt-1">
                                {certification.description}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-white">
                          {certification.issuer}
                        </td>
                        <td className="px-6 py-4 text-sm text-white">
                          {formatDate(certification.issueDate)}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          {certification.expired ? (
                            <div>
                              <div className="text-white">{formatDate(certification.expired)}</div>
                              {expiryStatus && (
                                <div className={`text-xs ${expiryStatus.color}`}>
                                  {expiryStatus.text}
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-dark-400">No expiry</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full cursor-pointer transition-colors ${
                              certification.isActive 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}
                            onClick={() => handleToggleStatus(certification)}
                         >
                            {certification.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            {certification.credentialUrl && (
                              <a
                                href={certification.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:text-blue-300"
                                title="View credential"
                              >
                                <FiExternalLink className="w-4 h-4" />
                              </a>
                            )}
                            <button
                              onClick={() => handleEdit(certification)}
                              className="text-blue-400 hover:text-blue-300"
                              title="Edit"
                            >
                              <FiEdit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(certification._id)}
                              className="text-red-400 hover:text-red-300"
                              title="Delete"
                            >
                              <FiTrash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
          </table>
            </div>
          </div>
        </div>
      
        <div>
              {/* Modal */}
              {showModal && (
                <CertificationModal
                  certification={editingCertification || undefined}
                  onClose={() => {
                    setShowModal(false)
                    setEditingCertification(null)
                  }}
                  onSuccess={fetchCertifications}
                />
              )}
            </div>
</DashboardLayout>

    );
}