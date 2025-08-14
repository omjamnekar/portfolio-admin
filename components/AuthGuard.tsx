'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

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

const PUBLIC_PATHS = new Set(['/login'])

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    const isPublic = PUBLIC_PATHS.has(pathname || '')
    const token = getValidAuthToken()

    if (!isPublic && !token) {
      router.replace('/login')
      return
    }

    if (isPublic && token) {
      router.replace('/')
      return
    }

    setChecked(true)
  }, [pathname, router])

  if (!checked) return null
  return <>{children}</>
}
