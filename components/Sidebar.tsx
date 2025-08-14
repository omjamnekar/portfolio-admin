'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  FiHome, 
  FiUser, 
  FiAward, 
  FiCode, 
  FiFolderPlus, 
  FiBriefcase, 
  FiFileText, 
  FiGithub,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX
} from 'react-icons/fi'
import { useState } from 'react'
import clsx from 'clsx'

const menuItems = [
  {
    name: 'Dashboard',
    href: '/',
    icon: FiHome,
  },
  {
    name: 'Profile',
    href: '/profile',
    icon: FiUser,
  },
  {
    name: 'Certifications',
    href: '/certifications',
    icon: FiAward,
  },
  {
    name: 'Skills',
    href: '/skills',
    icon: FiCode,
  },
  {
    name: 'Projects',
    href: '/projects',
    icon: FiFolderPlus,
  },
  {
    name: 'Work Experience',
    href: '/work-experience',
    icon: FiBriefcase,
  },
  {
    name: 'My Work',
    href: '/mywork',
    icon: FiFileText,
  },
  {
    name: 'GitHub',
    href: '/github',
    icon: FiGithub,
  },
  {
    name: 'Blog',
    href: '/blog',
    icon: FiFileText,
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: FiSettings,
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleMobileMenu}
          className="p-2 rounded-md bg-dark-800 text-white hover:bg-dark-700 transition-colors"
        >
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar */}
      <div
        className={clsx(
          'fixed inset-y-0 left-0 z-50 w-64 bg-dark-800 border-r border-dark-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 px-4 border-b border-dark-700">
            <h1 className="text-xl font-bold text-white">Portfolio Admin</h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={clsx(
                    'flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-dark-300 hover:bg-dark-700 hover:text-white'
                  )}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-dark-700">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <FiUser className="w-4 h-4 text-white" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-white">Admin User</p>
                <p className="text-xs text-dark-400">admin@example.com</p>
              </div>
            </div>
            <button className="flex items-center w-full px-3 py-2 text-sm text-dark-300 hover:bg-dark-700 hover:text-white rounded-md transition-colors duration-200">
              <FiLogOut className="mr-3 h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  )
}