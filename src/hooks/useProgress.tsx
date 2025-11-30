import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { loadJSON, saveJSON } from '../utils/localStorageHelpers'

const KEY = 'course_explorer_progress_v1'

export type ProgressMap = Record<string, Record<string, boolean>>

interface ProgressContextType {
  progress: ProgressMap
  toggle: (courseId: string, topicIndex: number, subtopicIndex: number) => void
  isCompleted: (courseId: string, topicIndex: number, subtopicIndex: number) => boolean
  percentForCourse: (courseId: string, totalSubtopics: number) => number
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressMap>(() => loadJSON(KEY, {}))

  useEffect(() => {
    saveJSON(KEY, progress)
  }, [progress])

  const toggle = (courseId: string, topicIndex: number, subtopicIndex: number) => {
    setProgress((prev) => {
      const course = prev[courseId] ? { ...prev[courseId] } : {}
      const key = `${topicIndex}:${subtopicIndex}`
      course[key] = !course[key]
      return { ...prev, [courseId]: course }
    })
  }

  const isCompleted = (courseId: string, topicIndex: number, subtopicIndex: number) => {
    return !!(progress[courseId] && progress[courseId][`${topicIndex}:${subtopicIndex}`])
  }

  const percentForCourse = (courseId: string, totalSubtopics: number) => {
    if (!progress[courseId]) return 0
    const done = Object.values(progress[courseId]).filter(Boolean).length
    return totalSubtopics === 0 ? 0 : Math.round((done / totalSubtopics) * 100)
  }

  return (
    <ProgressContext.Provider value={{ progress, toggle, isCompleted, percentForCourse }}>
      {children}
    </ProgressContext.Provider>
  )
}

export const useProgress = () => {
  const context = useContext(ProgressContext)
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider')
  }
  return context
}
