import React from 'react'
import { useCourses } from '../hooks/useCourses'
import { useProgress } from '../hooks/useProgress'
import { Link } from 'react-router-dom'
import { courseRoute } from '../utils/routing'
import EmptyState from '../components/EmptyState'
import LoadingState from '../components/LoadingState'

export default function Home() {
  const { courses, loading } = useCourses()
  const { progress } = useProgress()

  const totalCompleted = Object.values(progress).reduce((acc, courseProgress) => {
    return acc + Object.values(courseProgress).filter(Boolean).length
  }, 0)

  if (loading) return <LoadingState />
  if (!courses || courses.length === 0)
    return <EmptyState title="No courses">No courses found.</EmptyState>

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 p-8 md:p-12 text-white shadow-2xl shadow-indigo-500/20">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Welcome back, <br/>
            <span className="text-indigo-200">Ready to learn?</span>
          </h1>
          <p className="text-indigo-100 text-lg mb-8 max-w-lg">
            Continue where you left off or explore new topics to expand your knowledge.
          </p>
          <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors shadow-lg shadow-black/10">
            Resume Learning
          </button>
        </div>
        
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-2xl"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1e293b]/50 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-500/10 rounded-xl text-green-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-400">Completed</p>
              <p className="text-2xl font-bold text-white">{totalCompleted} Lessons</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1e293b]/50 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-400">Time Spent</p>
              <p className="text-2xl font-bold text-white">4.5 Hours</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1e293b]/50 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-400">Current Streak</p>
              <p className="text-2xl font-bold text-white">3 Days</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Available Courses</h2>
          <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">View All</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c: any) => (
            <Link
              to={courseRoute(c.id)}
              key={c.id}
              className="group relative bg-[#1e293b] border border-gray-800 rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <div className="h-32 bg-gradient-to-br from-gray-800 to-gray-900 relative">
                <div className="absolute inset-0 bg-grid-white/[0.05]"></div>
              </div>
              <div className="p-6 pt-8">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors line-clamp-1">
                  {c.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-2 mb-4 h-10">
                  {c.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                  <span className="text-xs font-medium text-gray-500 bg-gray-800 px-2 py-1 rounded-md">
                    {c.topics?.length || 0} Modules
                  </span>
                  <span className="text-sm font-semibold text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Start
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
