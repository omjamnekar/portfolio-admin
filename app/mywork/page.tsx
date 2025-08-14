'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiFileText, FiPlus } from 'react-icons/fi'

export default function MyWorkPage() {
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
          <button className="btn-primary flex items-center">
            <FiPlus className="mr-2" />
            Add Work Entry
          </button>
        </div>

        {/* Coming Soon */}
        <div className="card text-center py-12">
          <FiFileText className="mx-auto h-16 w-16 text-dark-400 mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">My Work Management</h3>
          <p className="text-dark-400 mb-6">
            This section will allow you to manage detailed case studies and work entries.
            Features will include rich content, screenshots, metrics, and comprehensive project details.
          </p>
          <div className="space-y-2 text-sm text-dark-500">
            <p>• Create detailed case studies</p>
            <p>• Add screenshots and media</p>
            <p>• Track project impact and metrics</p>
            <p>• Document challenges and solutions</p>
            <p>• Manage project links and resources</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}