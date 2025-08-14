'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiGithub, FiRefreshCw } from 'react-icons/fi'

export default function GitHubPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">GitHub Integration</h1>
            <p className="text-dark-400 mt-2">
              Sync and manage your GitHub repositories for portfolio display
            </p>
          </div>
          <button className="btn-primary flex items-center">
            <FiRefreshCw className="mr-2" />
            Sync Repositories
          </button>
        </div>

        {/* Coming Soon */}
        <div className="card text-center py-12">
          <FiGithub className="mx-auto h-16 w-16 text-dark-400 mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">GitHub Repository Management</h3>
          <p className="text-dark-400 mb-6">
            This section will allow you to sync and manage your GitHub repositories.
            Features will include repository syncing, featured selection, and portfolio integration.
          </p>
          <div className="space-y-2 text-sm text-dark-500">
            <p>• Sync repositories from GitHub</p>
            <p>• Select repositories for portfolio display</p>
            <p>• Mark repositories as featured</p>
            <p>• View repository statistics</p>
            <p>• Manage repository visibility</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}