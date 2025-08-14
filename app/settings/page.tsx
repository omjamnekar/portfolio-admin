'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiSettings, FiUser, FiLock, FiDatabase } from 'react-icons/fi'

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">Settings</h1>
          <p className="text-dark-400 mt-2">
            Manage your account settings and application preferences
          </p>
        </div>

        {/* Settings Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile Settings */}
          <div className="card">
            <div className="flex items-center mb-4">
              <FiUser className="w-5 h-5 text-blue-400 mr-3" />
              <h2 className="text-lg font-semibold text-white">Profile Settings</h2>
            </div>
            <p className="text-dark-400 mb-4">
              Update your profile information and personal details.
            </p>
            <button className="btn-primary">Edit Profile</button>
          </div>

          {/* Security Settings */}
          <div className="card">
            <div className="flex items-center mb-4">
              <FiLock className="w-5 h-5 text-green-400 mr-3" />
              <h2 className="text-lg font-semibold text-white">Security</h2>
            </div>
            <p className="text-dark-400 mb-4">
              Manage your password and security preferences.
            </p>
            <button className="btn-primary">Change Password</button>
          </div>

          {/* API Settings */}
          <div className="card">
            <div className="flex items-center mb-4">
              <FiDatabase className="w-5 h-5 text-purple-400 mr-3" />
              <h2 className="text-lg font-semibold text-white">API Configuration</h2>
            </div>
            <p className="text-dark-400 mb-4">
              Configure API endpoints and connection settings.
            </p>
            <button className="btn-primary">Configure API</button>
          </div>

          {/* Application Settings */}
          <div className="card">
            <div className="flex items-center mb-4">
              <FiSettings className="w-5 h-5 text-yellow-400 mr-3" />
              <h2 className="text-lg font-semibold text-white">Application</h2>
            </div>
            <p className="text-dark-400 mb-4">
              Customize application behavior and preferences.
            </p>
            <button className="btn-primary">App Settings</button>
          </div>
        </div>

        {/* Current Configuration */}
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Current Configuration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-dark-700 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-dark-300 mb-2">API Endpoint</h3>
              <p className="text-white font-mono text-sm">{process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}</p>
            </div>
            <div className="bg-dark-700 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-dark-300 mb-2">Environment</h3>
              <p className="text-white">Development</p>
            </div>
            <div className="bg-dark-700 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-dark-300 mb-2">Version</h3>
              <p className="text-white">1.0.0</p>
            </div>
            <div className="bg-dark-700 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-dark-300 mb-2">Last Updated</h3>
              <p className="text-white">Just now</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}