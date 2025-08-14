'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiUser, FiMail, FiCalendar, FiEdit2 } from 'react-icons/fi'

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Profile</h1>
            <p className="text-dark-400 mt-2">
              Manage your admin profile and account information
            </p>
          </div>
          <button className="btn-primary flex items-center">
            <FiEdit2 className="mr-2" />
            Edit Profile
          </button>
        </div>

        {/* Profile Card */}
        <div className="card">
          <div className="flex items-start space-x-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center">
                <FiUser className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-2">Admin User</h2>
              <div className="space-y-2">
                <div className="flex items-center text-dark-300">
                  <FiMail className="w-4 h-4 mr-2" />
                  <span>admin@example.com</span>
                </div>
                <div className="flex items-center text-dark-300">
                  <FiCalendar className="w-4 h-4 mr-2" />
                  <span>Member since January 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1">
                  Full Name
                </label>
                <p className="text-white">Admin User</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1">
                  Email Address
                </label>
                <p className="text-white">admin@example.com</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1">
                  Role
                </label>
                <p className="text-white">Administrator</p>
              </div>
            </div>
          </div>

          {/* Account Statistics */}
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Account Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-dark-300">Total Logins</span>
                <span className="text-white font-medium">127</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-300">Last Login</span>
                <span className="text-white font-medium">2 hours ago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-300">Account Created</span>
                <span className="text-white font-medium">Jan 15, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-300">Profile Updated</span>
                <span className="text-white font-medium">1 week ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-dark-700">
              <div>
                <p className="text-white text-sm">Updated certification</p>
                <p className="text-dark-400 text-xs">AWS Solutions Architect</p>
              </div>
              <span className="text-dark-400 text-xs">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-dark-700">
              <div>
                <p className="text-white text-sm">Added new project</p>
                <p className="text-dark-400 text-xs">Portfolio Backend API</p>
              </div>
              <span className="text-dark-400 text-xs">1 day ago</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-dark-700">
              <div>
                <p className="text-white text-sm">Updated work experience</p>
                <p className="text-dark-400 text-xs">WhatBytes - Flutter Developer</p>
              </div>
              <span className="text-dark-400 text-xs">3 days ago</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}