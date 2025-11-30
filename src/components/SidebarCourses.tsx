import React, { useMemo, useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useCourses } from '../hooks/useCourses'
import { useProgress } from '../hooks/useProgress'
import type { Course, Topic, Subtopic } from '../hooks/useCourses'

export default function SidebarCourses({ compact }: { compact?: boolean }) {
  const { courses, loading } = useCourses()
  const { isCompleted } = useProgress()
  const [query, setQuery] = useState('')
  const location = useLocation()

  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>({})
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({})

  // Auto-expand based on current URL
  useEffect(() => {
    if (!courses) return
    const pathParts = location.pathname.split('/')
    if (pathParts[1] === 'courses' && pathParts[2]) {
      const courseId = pathParts[2]
      setExpandedCourses(prev => ({ ...prev, [courseId]: true }))
      
      if (pathParts[3] === 'topics' && pathParts[4]) {
        const topicIndex = pathParts[4]
        const topicKey = `${courseId}-${topicIndex}`
        setExpandedTopics(prev => ({ ...prev, [topicKey]: true }))
      }
    }
  }, [location.pathname, courses])

  const filtered = useMemo<Course[]>(() => {
    if (!courses) return []
    const q = query.trim().toLowerCase()
    if (!q) return courses
    return courses.filter((c: Course) => {
      if (c.title.toLowerCase().includes(q)) return true
      return c.topics?.some((t: Topic) => t.title.toLowerCase().includes(q))
    })
  }, [courses, query])

  const toggleCourse = (e: React.MouseEvent, courseId: string) => {
    e.preventDefault()
    e.stopPropagation()
    setExpandedCourses(prev => ({ ...prev, [courseId]: !prev[courseId] }))
  }

  const toggleTopic = (e: React.MouseEvent, topicKey: string) => {
    e.preventDefault()
    e.stopPropagation()
    setExpandedTopics(prev => ({ ...prev, [topicKey]: !prev[topicKey] }))
  }

  if (loading) return (
    <div className="space-y-3 mt-4 px-3">
      {[1, 2, 3].map(i => (
        <div key={i} className="h-10 bg-white/5 rounded-lg animate-pulse" />
      ))}
    </div>
  )

  if (!courses || courses.length === 0)
    return <div className="text-sm text-gray-500 mt-4 text-center">No courses available</div>

  return (
    <div className="flex flex-col h-full">
      <div className={`relative mb-4 transition-all duration-300 ${compact ? 'px-0' : 'px-3'}`}>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className={`w-4 h-4 text-gray-500 group-focus-within:text-indigo-400 transition-colors ${compact ? 'mx-auto' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            className={`block w-full bg-[#1e293b] border border-gray-700 rounded-xl py-2 pl-10 pr-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all ${
              compact ? 'opacity-0 w-0 p-0 border-0' : 'opacity-100'
            }`}
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <nav aria-label="Courses list" className="space-y-1 overflow-y-auto no-scrollbar flex-1 px-2">
        {filtered.map((course: Course) => {
          const isCourseExpanded = expandedCourses[course.id]
          
          return (
            <div key={course.id} className="mb-1">
              <div className="relative">
                <NavLink
                  to={`/courses/${course.id}`}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 ${
                      isActive && compact
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                        : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                    }`
                  }
                >
                  <div className={`w-6 h-6 flex items-center justify-center shrink-0 transition-colors`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  
                  {!compact && (
                    <>
                      <span className="flex-1 text-sm font-medium truncate">{course.title}</span>
                      <button
                        onClick={(e) => toggleCourse(e, course.id)}
                        className="p-1 hover:bg-white/10 rounded-full transition-colors"
                      >
                        <svg 
                          className={`w-4 h-4 transition-transform duration-200 ${isCourseExpanded ? 'rotate-180' : ''}`} 
                          fill="none" viewBox="0 0 24 24" stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </>
                  )}
                </NavLink>
              </div>

              {!compact && isCourseExpanded && (
                <div className="ml-3 mt-1 pl-3 border-l border-white/10 space-y-1">
                  {course.topics?.map((topic: Topic, tIndex: number) => {
                    const topicKey = `${course.id}-${tIndex}`
                    const isTopicExpanded = expandedTopics[topicKey]
                    
                    const totalSubtopics = topic.subtopics?.length || 0
                    const completedSubtopics = topic.subtopics?.filter((_, sIndex) => isCompleted(course.id, tIndex, sIndex)).length || 0

                    return (
                      <div key={tIndex}>
                        <div 
                          className="flex items-center justify-between px-2 py-1.5 text-sm text-gray-400 hover:text-gray-200 hover:bg-white/5 rounded-lg cursor-pointer group"
                          onClick={(e) => toggleTopic(e, topicKey)}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="truncate text-xs font-medium">{topic.title}</span>
                            {totalSubtopics > 0 && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                                completedSubtopics === totalSubtopics 
                                  ? 'bg-green-500/20 text-green-400' 
                                  : 'bg-gray-700 text-gray-400'
                              }`}>
                                {completedSubtopics}/{totalSubtopics}
                              </span>
                            )}
                          </div>
                          <svg 
                            className={`w-3 h-3 opacity-50 group-hover:opacity-100 transition-transform duration-200 ${isTopicExpanded ? 'rotate-180' : ''}`} 
                            fill="none" viewBox="0 0 24 24" stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>

                        {isTopicExpanded && (
                          <div className="ml-2 mt-1 space-y-0.5">
                            {topic.subtopics?.map((subtopic: Subtopic, sIndex: number) => {
                              const completed = isCompleted(course.id, tIndex, sIndex)
                              return (
                                <NavLink
                                  key={sIndex}
                                  to={`/courses/${course.id}/topics/${tIndex}/subtopics/${sIndex}`}
                                  className={({ isActive }) =>
                                    `flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                                      isActive 
                                        ? 'bg-indigo-500/10 text-indigo-400' 
                                        : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                                    }`
                                  }
                                >
                                  <div className={`w-3 h-3 rounded-full border flex items-center justify-center shrink-0 ${
                                    completed 
                                      ? 'bg-green-500 border-green-500' 
                                      : 'border-gray-600'
                                  }`}>
                                    {completed && (
                                      <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                      </svg>
                                    )}
                                  </div>
                                  <span className="truncate">{subtopic.title}</span>
                                </NavLink>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}
