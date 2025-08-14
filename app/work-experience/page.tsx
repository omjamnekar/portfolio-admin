'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiBriefcase, FiPlus } from 'react-icons/fi'

export default function WorkExperiencePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Work Experience</h1>
            <p className="text-dark-400 mt-2">
              Manage your professional work history and achievements
            </p>
          </div>
          <button className="btn-primary flex items-center">
            <FiPlus className="mr-2" />
            Add Experience
          </button>
        </div>

        {/* Coming Soon */}
        <div className="card text-center py-12">
          <FiBriefcase className="mx-auto h-16 w-16 text-dark-400 mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">Work Experience Management</h3>
          <p className="text-dark-400 mb-6">
            This section will allow you to manage your professional work experience.
            Features will include company details, roles, achievements, and technologies used.
          </p>
          <div className="space-y-2 text-sm text-dark-500">
            <p>• Add work experience entries</p>
            <p>• Set current and past roles</p>
            <p>• List achievements and responsibilities</p>
            <p>• Add technologies used</p>
            <p>• Manage employment periods</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}