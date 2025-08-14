'use client'

import { useEffect, useMemo, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { portfolioAPI } from '@/lib/api'
import {
  FiAward,
  FiCode,
  FiFolderPlus,
  FiBriefcase,
  FiAlertCircle,
} from 'react-icons/fi'

interface ErrItem { source: string; message: string }

type AnyItem = { _id?: string; createdAt?: string; updatedAt?: string; name?: string; title?: string; description?: string }

export default function Dashboard() {
  const [loading, setLoading] = useState(true)

  const [projects, setProjects] = useState<any[]>([])
  const [certifications, setCertifications] = useState<any[]>([])
  const [skills, setSkills] = useState<any[]>([])
  const [work, setWork] = useState<any[]>([])
  const [myWork, setMyWork] = useState<any[]>([])
  const [errors, setErrors] = useState<ErrItem[]>([])

  // Normalize various API response shapes into arrays
  const toArray = (res: any): any[] => {
    const val = res?.data?.data ?? res?.data ?? res
    if (Array.isArray(val)) return val
    if (val && typeof val === 'object') {
      if (Array.isArray(val.items)) return val.items
      if (Array.isArray(val.results)) return val.results
      if (Array.isArray(val.records)) return val.records
      if (Array.isArray(val.docs)) return val.docs
    }
    return []
  }

  const parseError = (err: any) => {
    try {
      if (err?.response) {
        const d = err.response.data
        if (typeof d === 'string') return d
        if (d?.message) return d.message
        return JSON.stringify(d)
      }
      return err?.message || 'Unknown error'
    } catch {
      return 'Unknown error'
    }
  }

  const fetchAll = async () => {
    const newErrors: ErrItem[] = []
    setLoading(true)

    try {
      const res = await portfolioAPI.getProjects()
      setProjects(toArray(res))
    } catch (e) {
      const msg = parseError(e)
      console.error('[Dashboard] Projects fetch error:', e)
      newErrors.push({ source: 'Projects', message: msg })
    }

    try {
      const res = await portfolioAPI.getCertifications()
      setCertifications(toArray(res))
    } catch (e) {
      const msg = parseError(e)
      console.error('[Dashboard] Certifications fetch error:', e)
      newErrors.push({ source: 'Certifications', message: msg })
    }

    try {
      const res = await portfolioAPI.getSkills()
      setSkills(toArray(res))
    } catch (e) {
      const msg = parseError(e)
      console.error('[Dashboard] Skills fetch error:', e)
      newErrors.push({ source: 'Skills', message: msg })
    }

    try {
      const res = await portfolioAPI.getWorkExperience()
      setWork(toArray(res))
    } catch (e) {
      const msg = parseError(e)
      console.error('[Dashboard] Work Experience fetch error:', e)
      newErrors.push({ source: 'Work Experience', message: msg })
    }

    try {
      const res = await portfolioAPI.getMyWork()
      setMyWork(toArray(res))
    } catch (e) {
      const msg = parseError(e)
      console.error('[Dashboard] My Work fetch error:', e)
      newErrors.push({ source: 'My Work', message: msg })
    }

    setErrors(newErrors)
    setLoading(false)
  }

  useEffect(() => {
    let mounted = true
    ;(async () => {
      if (!mounted) return
      await fetchAll()
    })()
    return () => { mounted = false }
  }, [])

  const stats = useMemo(() => (
    [
      {
        name: 'Total Projects',
        value: String(projects?.length ?? 0),
        icon: FiFolderPlus,
      },
      {
        name: 'Certifications',
        value: String(certifications?.length ?? 0),
        icon: FiAward,
      },
      {
        name: 'Skill Categories',
        value: String(skills?.length ?? 0),
        icon: FiCode,
      },
      {
        name: 'Work Experience',
        value: String(work?.length ?? 0),
        icon: FiBriefcase,
      },
    ]
  ), [projects, certifications, skills, work])

  const recentActivity = useMemo(() => {
    const take = 6
    const items: { id: string; action: string; item: string; time: string; icon: any }[] = []

    const pushItems = (arr: AnyItem[] | any, type: string, icon: any) => {

      console.log(typeof arr)
      const list: AnyItem[] = Array.isArray(arr) ? arr : []
      list.slice(0, 50).forEach((it) => {
        const dt = it.updatedAt || it.createdAt
        items.push({
          id: (it as any)._id || `${type}-${Math.random()}`,
          action: `Updated ${type}`,
          item: (it as any).name || (it as any).title || type,
          time: dt || '',
          icon,
        })
      })
    }

    pushItems(projects, 'project', FiFolderPlus)
    pushItems(certifications, 'certification', FiAward)
    pushItems(skills, 'skills', FiCode)
    pushItems(work, 'work experience', FiBriefcase)
    pushItems(myWork, 'my work', FiFolderPlus)

    const parsed = items
      .map((i) => ({ ...i, ts: i.time ? Date.parse(i.time) : 0 }))
      .sort((a, b) => (b.ts || 0) - (a.ts || 0))
      .slice(0, take)
      .map(({ ts, time, ...rest }) => ({ ...rest, time: ts ? new Date(ts).toLocaleString() : '—' }))

    return parsed
  }, [projects, certifications, skills, work, myWork])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-dark-400 mt-2">
              Overview of Certifications, Skills, Projects, Work Experience, and My Work.
            </p>
          </div>
          <button onClick={fetchAll} className="btn-secondary">Refresh</button>
        </div>

        {/* Error Panel */}
        {errors.length > 0 && (
          <div className="border border-red-500/40 bg-red-500/10 rounded-md p-4">
            <div className="flex items-center mb-2">
              <FiAlertCircle className="w-5 h-5 text-red-400 mr-2" />
              <p className="text-red-400 font-medium">Some data failed to load</p>
            </div>
            <ul className="list-disc list-inside text-sm text-red-300 space-y-1">
              {errors.map((e, idx) => (
                <li key={idx}><span className="font-semibold">{e.source}:</span> {e.message}</li>
              ))}
            </ul>
            <p className="text-xs text-red-300 mt-2">Details are also printed in the browser console and Next terminal during development.</p>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-4 w-24 bg-dark-700 rounded mb-3"></div>
                <div className="h-6 w-16 bg-dark-700 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.name} className="card">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <div className="ml-4 flex-1">
                        <p className="text-sm font-medium text-dark-400">{stat.name}</p>
                        <div className="flex items-baseline">
                          <p className="text-2xl font-semibold text-white">{stat.value}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <div className="card">
                <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
                <div className="space-y-4">
                  {recentActivity.length === 0 ? (
                    <p className="text-dark-400">No recent updates.</p>
                  ) : (
                    recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-dark-700 rounded-lg flex items-center justify-center">
                            <span className="w-4 h-4 block bg-dark-300 rounded-sm"></span>
                          </div>
                        </div>
                        <div className="ml-4 flex-1">
                          <p className="text-sm text-white">
                            {activity.action}{' '}<span className="font-medium text-blue-400">{activity.item}</span>
                          </p>
                          <p className="text-xs text-dark-400">{activity.time}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card">
                <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex flex-col items-center p-4 bg-dark-700 hover:bg-dark-600 rounded-lg transition-colors duration-200">
                    <FiFolderPlus className="w-6 h-6 text-blue-400 mb-2" />
                    <span className="text-sm text-white">Add Project</span>
                  </button>
                  <button className="flex flex-col items-center p-4 bg-dark-700 hover:bg-dark-600 rounded-lg transition-colors duration-200">
                    <FiAward className="w-6 h-6 text-green-400 mb-2" />
                    <span className="text-sm text-white">Add Certification</span>
                  </button>
                  <button className="flex flex-col items-center p-4 bg-dark-700 hover:bg-dark-600 rounded-lg transition-colors duration-200">
                    <FiBriefcase className="w-6 h-6 text-purple-400 mb-2" />
                    <span className="text-sm text-white">Add Experience</span>
                  </button>
                  <button className="flex flex-col items-center p-4 bg-dark-700 hover:bg-dark-600 rounded-lg transition-colors duration-200">
                    <FiCode className="w-6 h-6 text-yellow-400 mb-2" />
                    <span className="text-sm text-white">Add Skills</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}
