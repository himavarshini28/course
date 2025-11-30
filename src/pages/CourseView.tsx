import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCourses } from '../hooks/useCourses'
import { useProgress } from '../hooks/useProgress'
import LoadingState from '../components/LoadingState'
import EmptyState from '../components/EmptyState'
import SubtopicView from '../components/SubtopicView'
import Breadcrumbs from '../components/Breadcrumbs'
import type { Course, Topic, Subtopic } from '../hooks/useCourses'

export default function CourseView() {
  const { courseId, topicIndex, subtopicIndex } = useParams<{
    courseId?: string
    topicIndex?: string
    subtopicIndex?: string
  }>()
  const navigate = useNavigate()
  const { courses, loading } = useCourses()
  const { percentForCourse } = useProgress()

  const course = courses?.find((c: any) => c.id === courseId)

  const tIndexRaw = topicIndex != null ? Number.parseInt(topicIndex, 10) : undefined
  const sIndexRaw = subtopicIndex != null ? Number.parseInt(subtopicIndex, 10) : undefined

  const tIndex = typeof tIndexRaw === 'number' && !Number.isNaN(tIndexRaw) ? tIndexRaw : undefined
  const sIndex = typeof sIndexRaw === 'number' && !Number.isNaN(sIndexRaw) ? sIndexRaw : undefined

  const topic: Topic | undefined = course && typeof tIndex === 'number' ? course.topics?.[tIndex] : undefined
  const subtopic: Subtopic | undefined = topic && typeof sIndex === 'number' ? topic.subtopics?.[sIndex] : undefined

  const totalSubtopics = course?.topics?.reduce((acc: number, t: any) => acc + (t.subtopics?.length || 0), 0) || 0
  const percent = course ? percentForCourse(course.id, totalSubtopics) : 0

  const getPrevNext = () => {
    if (!course || !course.topics) return { prev: null, next: null }
    
    if (typeof tIndex !== 'number' || typeof sIndex !== 'number') {
      if (course.topics.length > 0 && course.topics[0].subtopics?.length) {
        return { 
          prev: null, 
          next: `/courses/${course.id}/topics/0/subtopics/0` 
        }
      }
      return { prev: null, next: null }
    }
    
    let prev = null
    let next = null

    if (sIndex > 0) {
      prev = `/courses/${course.id}/topics/${tIndex}/subtopics/${sIndex - 1}`
    } else if (tIndex > 0) {
      const prevTopic = course.topics[tIndex - 1]
      if (prevTopic && prevTopic.subtopics?.length) {
         prev = `/courses/${course.id}/topics/${tIndex - 1}/subtopics/${prevTopic.subtopics.length - 1}`
      }
    } else if (tIndex === 0 && sIndex === 0) {
       prev = `/courses/${course.id}`
    }

    const currentTopic = course.topics[tIndex]
    if (currentTopic && sIndex < (currentTopic.subtopics?.length || 0) - 1) {
      next = `/courses/${course.id}/topics/${tIndex}/subtopics/${sIndex + 1}`
    } else if (tIndex < (course.topics.length || 0) - 1) {
       const nextTopic = course.topics[tIndex + 1]
       if (nextTopic && nextTopic.subtopics?.length) {
          next = `/courses/${course.id}/topics/${tIndex + 1}/subtopics/0`
       }
    }
    
    return { prev, next }
  }

  const { prev, next } = getPrevNext()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return

      if (e.key === 'ArrowLeft' && prev) {
        navigate(prev)
      } else if (e.key === 'ArrowRight' && next) {
        navigate(next)
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [prev, next, navigate])

  if (loading) return <LoadingState />
  if (!courses) return <EmptyState title="No courses">No courses loaded</EmptyState>
  if (!course) return <EmptyState title="Not found">Course not found</EmptyState>

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] max-w-6xl mx-auto w-full">
      <div className="mb-6 bg-[#1e293b]/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-2xl text-white mb-1">{course.title}</h2>
            <p className="text-sm text-gray-400">{course.description}</p>
          </div>
          <div className="w-full md:w-64 shrink-0">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-400">Course Progress</span>
              <span className="text-indigo-400 font-medium">{percent}%</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full transition-all duration-500" style={{ width: `${percent}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <Breadcrumbs course={course} topic={topic} subtopic={subtopic} />
      </div>
      
      <div className="flex-1 bg-[#1e293b] border border-white/5 rounded-2xl overflow-hidden shadow-2xl shadow-black/20 flex flex-col">
        {subtopic ? (
          <div className="flex-1 overflow-y-auto p-8 md:p-12 no-scrollbar flex flex-col">
            <div className="flex-1">
              <SubtopicView courseId={course.id} topicIndex={tIndex} subtopicIndex={sIndex} subtopic={subtopic} />
            </div>
            
            <div className="mt-16 flex items-center justify-between pt-8 border-t border-white/10">
              {prev ? (
                <Link 
                  to={prev} 
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors group"
                >
                  <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span className="font-medium">Previous</span>
                </Link>
              ) : <div />}
              
              {next ? (
                <Link 
                  to={next} 
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-colors group"
                >
                  <span className="font-medium">Next</span>
                  <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ) : <div />}
            </div>
          </div>
        ) : topic ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{topic.title}</h3>
            <p className="text-gray-400 max-w-md">Select a subtopic from the sidebar to start learning.</p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 flex items-center justify-center mb-6 mx-auto text-indigo-500">
                <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{course.title}</h3>
              <p className="text-gray-400 max-w-lg mx-auto mb-8">{course.description}</p>
              
              {next && (
                <Link to={next} className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-500 transition-colors mb-8 shadow-lg shadow-indigo-500/20">
                  Start Learning
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              )}

              <div className="block">
                <Link to="/" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to All Courses
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
