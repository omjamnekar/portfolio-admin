'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { FiFileText, FiPlus } from 'react-icons/fi'

export default function BlogPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Blog Management</h1>
            <p className="text-dark-400 mt-2">
              Create and manage your blog posts and articles
            </p>
          </div>
          <button className="btn-primary flex items-center">
            <FiPlus className="mr-2" />
            New Post
          </button>
        </div>

        {/* Coming Soon */}
        <div className="card text-center py-12">
          <FiFileText className="mx-auto h-16 w-16 text-dark-400 mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">Blog Post Management</h3>
          <p className="text-dark-400 mb-6">
            This section will allow you to create and manage blog posts.
            Features will include rich text editing, draft management, and SEO optimization.
          </p>
          <div className="space-y-2 text-sm text-dark-500">
            <p>• Create and edit blog posts</p>
            <p>• Draft and publish workflow</p>
            <p>• Tag and category management</p>
            <p>• SEO optimization tools</p>
            <p>• Analytics and engagement tracking</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}