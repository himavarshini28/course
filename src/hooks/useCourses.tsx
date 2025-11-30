import React, { createContext, useContext, useEffect, useState } from 'react'
import rawCourses from '../data/courses.json'
import { loadJSON, saveJSON } from '../utils/localStorageHelpers'

const COURSES_KEY = 'course_explorer_courses_v1'

export type Subtopic = { title: string; content: string; orderIndex?: number }
export type Topic = { title: string; orderIndex?: number; subtopics: Subtopic[] }
export type Course = {
  id: string
  title: string
  description?: string
  orderIndex?: number
  topics: Topic[]
  [key: string]: any
}

interface CoursesContextType {
  courses: Course[] | null
  loading: boolean
  error: string | null
  addCourse: (course: Course) => void
  resetCourses: () => void
}

const CoursesContext = createContext<CoursesContextType | undefined>(undefined)

export function CoursesProvider({ children }: { children: React.ReactNode }) {
  const [courses, setCourses] = useState<Course[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    try {
      const storedCourses = loadJSON(COURSES_KEY, null)
      
      if (storedCourses) {
        setCourses(storedCourses)
        setLoading(false)
      } else {
        const data = (rawCourses as unknown) as Course[]
        const sorted = data.slice().sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0))
        
        setTimeout(() => {
          setCourses(sorted)
          saveJSON(COURSES_KEY, sorted)
          setLoading(false)
        }, 150)
      }
    } catch (e: any) {
      console.error('Failed to load courses', e)
      setError('Failed to load courses')
      setLoading(false)
    }
  }, [])

  const addCourse = (newCourse: Course) => {
    if (!courses) return
    const updatedCourses = [...courses, newCourse]
    setCourses(updatedCourses)
    saveJSON(COURSES_KEY, updatedCourses)
  }

  const resetCourses = () => {
    const data = (rawCourses as unknown) as Course[]
    const sorted = data.slice().sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0))
    setCourses(sorted)
    saveJSON(COURSES_KEY, sorted)
  }

  return (
    <CoursesContext.Provider value={{ courses, loading, error, addCourse, resetCourses }}>
      {children}
    </CoursesContext.Provider>
  )
}

export const useCourses = () => {
  const context = useContext(CoursesContext)
  if (context === undefined) {
    throw new Error('useCourses must be used within a CoursesProvider')
  }
  return context
}
