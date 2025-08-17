'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiGlobe, FiGithub } from 'react-icons/fi'
import { useState, useEffect } from 'react'
import { cachedMyWorkAPI } from '@/lib/api/myWorkApi'
import { MyWork } from '@/lib/types'
import { format } from 'date-fns'
import MyWorkModal from './components/MyWorkModal'

import { toast } from 'react-hot-toast'

export default function MyWorkPage() {
  const [myWork, setMyWork] = useState<MyWork[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [detailModalOpen, setDetailModalOpen] = useState(false)
  const [selectedWork, setSelectedWork] = useState<MyWork | undefined>(undefined)
  const [isEdit, setIsEdit] = useState(false)

  useEffect(() => {
    loadMyWork()
  }, [])

  const loadMyWork = async () => {
    try {
      setLoading(true)
      const response = await cachedMyWorkAPI.getMyWork()
      setMyWork(response.data.myworks || [])
    } catch (error) {
      console.error('Error loading my work:', error)
      toast.error('Failed to load work entries')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setSelectedWork(undefined)
    setIsEdit(false)
    setModalOpen(true)
  }

  const handleEdit = (work: MyWork) => {
    setSelectedWork(work)
    setIsEdit(true)
    setModalOpen(true)
  }

  const handleView = (work: MyWork) => {
    setSelectedWork(work)
    setDetailModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this work entry?')) {
      try {
        await cachedMyWorkAPI.deleteMyWork(id)
        toast.success('Work entry deleted successfully')
        await loadMyWork()
      } catch (error) {
        console.error('Error deleting work:', error)
        toast.error('Failed to delete work entry')
      }
    }
  }

  const handleSave = async () => {
    await loadMyWork()
    setModalOpen(false)
  }

  const getTypeColor = (type: string) => {
    const colors = {
      app: 'bg-blue-100 text-blue-800',
      website: 'bg-green-100 text-green-800',
      tool: 'bg-purple-100 text-purple-800',
      system: 'bg-orange-100 text-orange-800',
      other: 'bg-gray-100 text-gray-800'
    }
    return colors[type as keyof typeof colors] || colors.other
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'app':
        return '📱'
      case 'website':
        return '🌐'
      case 'tool':
        return '🔧'
      case 'system':
        return '⚙️'
      default:
        return '📁'
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">My Work</h1>
            <p className="text-dark-400 mt-2">
              Manage detailed case studies and portfolio work entries
            </p>
          </div>
          <button 
            onClick={handleCreate}
            className="btn-primary flex items-center"
          >
            <FiPlus className="mr-2" />
            Add Work Entry
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card">
            <div className="text-2xl font-bold text-white">{myWork.length}</div>
            <div className="text-sm text-dark-400">Total Entries</div>
          </div>
          <div className="card">
            <div className="text-2xl font-bold text-white">
              {myWork.filter(w => w.type === 'app').length}
            </div>
            <div className="text-sm text-dark-400">Apps</div>
          </div>
          <div className="card">
            <div className="text-2xl font-bold text-white">
              {myWork.filter(w => w.type === 'website').length}
            </div>
            <div className="text-sm text-dark-400">Websites</div>
          </div>
          <div className="card">
            <div className="text-2xl font-bold text-white">
              {myWork.filter(w => w.isActive).length}
            </div>
            <div className="text-sm text-dark-400">Active</div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="card text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
            <p className="text-dark-400 mt-4">Loading work entries...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && myWork.length === 0 && (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">📁</div>
            <h3 className="text-xl font-medium text-white mb-2">No Work Entries</h3>
            <p className="text-dark-400 mb-6">
              Get started by adding your first work entry
            </p>
            <button 
              onClick={handleCreate}
              className="btn-primary"
            >
              <FiPlus className="mr-2 inline" />
              Add First Entry
            </button>
          </div>
        )}

        {/* Work Entries Grid */}
        {!loading && myWork.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myWork.map((work) => (
              <div key={work._id} className="card hover:card-hover transition-all">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getTypeIcon(work.type)}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {work.title}
                        </h3>
                        <p className="text-sm text-dark-400">
                          {work.company || 'Personal Project'}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(work.type)}`}>
                      {work.type}
                    </span>
                  </div>

                  <p className="text-dark-400 text-sm mb-4 line-clamp-3">
                    {work.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {work.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-dark-700 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {work.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-dark-700 text-xs rounded">
                        +{work.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="text-dark-400">
                      {work.startDate && format(new Date(work.startDate), 'MMM yyyy')}
                      {work.endDate && ` - ${format(new Date(work.endDate), 'MMM yyyy')}`}
                    </div>
                    <div className="flex items-center space-x-2">
                      {work.links?.liveDemo && (
                        <a
                          href={work.links.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FiGlobe className="h-4 w-4" />
                        </a>
                      )}
                      {work.links?.githubRepo && (
                        <a
                          href={work.links.githubRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-gray-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FiGithub className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t border-dark-700">
                    <button
                      onClick={() => handleView(work)}
                      className="btn-secondary text-sm"
                    >
                      <FiEye className="mr-1" />
                      View
                    </button>
                    <button
                      onClick={() => handleEdit(work)}
                      className="btn-secondary text-sm"
                    >
                      <FiEdit2 className="mr-1" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(work._id)}
                      className="btn-danger text-sm"
                    >
                      <FiTrash2 className="mr-1" />
                      Delete
                    </button>
                  </div>
                </div>  
              </div>
            ))}
          </div>
        )}

        {/* Modals */}
        <MyWorkModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          work={selectedWork}
          isEdit={isEdit}
        />

        {/* <MyWorkDetailModal
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          work={selectedWork}
        /> */}
      </div>
    </DashboardLayout>
  )
}
