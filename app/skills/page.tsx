'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiCode, FiPlus } from 'react-icons/fi'

export default function SkillsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Skills</h1>
            <p className="text-dark-400 mt-2">
              Manage your technical skills organized by categories
            </p>
          </div>
          <button className="btn-primary flex items-center">
            <FiPlus className="mr-2" />
            Add Skill Category
          </button>
        </div>

        {/* Coming Soon */}
        <div className="card text-center py-12">
          <FiCode className="mx-auto h-16 w-16 text-dark-400 mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">Skills Management</h3>
          <p className="text-dark-400 mb-6">
            This section will allow you to manage your technical skills organized by categories.
            Features will include creating skill categories, adding individual skills, and organizing them for display.
          </p>
          <div className="space-y-2 text-sm text-dark-500">
            <p>• Create and manage skill categories</p>
            <p>• Add individual skills to categories</p>
            <p>• Reorder skills and categories</p>
            <p>• Set proficiency levels</p>
            <p>• Toggle visibility</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}