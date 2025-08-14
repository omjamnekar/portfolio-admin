'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authAPI } from '@/lib/api'
import toast from 'react-hot-toast'

function setAuthToken(token: string, ttlMs: number) {
  try {
    const expiry = Date.now() + ttlMs
    localStorage.setItem('authToken', token)
    localStorage.setItem('authTokenExpiry', String(expiry))
  } catch {}
}

function getValidAuthToken(): string | null {
  try {
    const token = localStorage.getItem('authToken')
    const expiryRaw = localStorage.getItem('authTokenExpiry')
    if (!token || !expiryRaw) return null
    const expiry = Number(expiryRaw)
    if (Number.isNaN(expiry) || Date.now() > expiry) {
      localStorage.removeItem('authToken')
      localStorage.removeItem('authTokenExpiry')
      return null
    }
    return token
  } catch {
    return null
  }
}

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    const token = getValidAuthToken()
    if (token) {
      router.replace('/')
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error('Email and password are required')
      return
    }

    setLoading(true)
    try {
      const res = await authAPI.login({identifier: email, password })
      // Be flexible about token shape
      const token = res?.data?.token || res?.data?.data?.token || res?.data?.accessToken
      if (!token) {
        throw new Error('No token returned from server')
      }
      // Store for 2 hours
      setAuthToken(token, 2 * 60 * 60 * 1000)
      toast.success('Logged in successfully')
      router.replace('/')
    } catch (err: any) {
      const message = err?.response?.data?.message || 'Login failed. Check your credentials.'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[var(--background)] text-[var(--foreground)]">
      <div className="w-full max-w-md bg-dark-800 border border-dark-700 rounded-lg p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-1">Welcome back</h1>
        <p className="text-sm text-dark-400 mb-6">Sign in to your admin dashboard</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-xs text-dark-400">
          <p>
            API: {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}
          </p>
        </div>
      </div>
    </div>
  )
}
