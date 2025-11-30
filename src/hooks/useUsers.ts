import { useEffect, useState } from 'react'
import rawUsers from '../data/users.json'

export type User = {
  id: number
  name: string
  email: string
  role?: string
  enrolledCourses?: number[]
  authoredCourses?: number[]
  progress?: Record<string, number>
}

export const useUsers = () => {
  const [users, setUsers] = useState<User[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    try {
      const raw: any = rawUsers
      const list: User[] = Array.isArray(raw) ? raw : raw.users ?? []
      setTimeout(() => {
        setUsers(list)
        setLoading(false)
      }, 120)
    } catch (e: any) {
      console.error('Failed to load users', e)
      setError('Failed to load users')
      setLoading(false)
    }
  }, [])

  return { users, loading, error }
}
