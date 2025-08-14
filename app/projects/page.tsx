'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiFolderPlus, FiPlus } from 'react-icons/fi'

export default function ProjectsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Projects</h1>
            <p className="text-dark-400 mt-2">
              Manage your development projects and showcase your work
            </p>
          </div>
          <button className="btn-primary flex items-center">
            <FiPlus className="mr-2" />
            Add Project
          </button>
        </div>

        {/* Coming Soon */}
        <div className="card text-center py-12">
          <FiFolderPlus className="mx-auto h-16 w-16 text-dark-400 mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">Projects Management</h3>
          <p className="text-dark-400 mb-6">
            This section will allow you to manage your development projects.
            Features will include project details, technologies used, links, and featured project selection.
          </p>
          <div className="space-y-2 text-sm text-dark-500">
            <p>• Create and manage projects</p>
            <p>• Add technologies and descriptions</p>
            <p>• Set project status and type</p>
            <p>• Add GitHub and live demo links</p>
            <p>• Mark projects as featured</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}