import React, { useState } from 'react'
import { useUsers } from '../hooks/useUsers'
import { useCourses } from '../hooks/useCourses'
import type { User } from '../hooks/useUsers'
import LoadingState from '../components/LoadingState'
import EmptyState from '../components/EmptyState'
import ErrorFallback from '../components/ErrorFallback'
import CourseForm from '../components/CourseForm'

export default function Admin() {
  const { users, loading, error } = useUsers()
  const { resetCourses, addCourse } = useCourses()
  const [filter, setFilter] = useState<'all' | 'student' | 'teacher'>('all')
  const [activeTab, setActiveTab] = useState<'users' | 'settings'>('users')
  const [showCourseForm, setShowCourseForm] = useState(false)

  if (loading) return <LoadingState label="Loading users" />
  if (error) return <ErrorFallback error={error} />
  if (!users || users.length === 0) return <EmptyState title="No users">No users found</EmptyState>

  const filtered = users.filter((u: User) => {
    if (filter === 'all') return true
    return u.role === filter
  })

  const students = users.filter((u: User) => u.role === 'student')
  const teachers = users.filter((u: User) => u.role === 'teacher')

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all course data to defaults? This cannot be undone.')) {
      resetCourses()
      alert('Course data has been reset to defaults.')
      window.location.reload()
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Admin Panel
          </h1>
          <p className="text-gray-400">Manage users and system settings</p>
        </div>
        <div className="flex gap-2 bg-gray-800/50 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'users'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Users
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'settings'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Settings
          </button>
        </div>
      </div>

      {activeTab === 'users' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-indigo-500/10 to-indigo-600/5 border border-indigo-500/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-indigo-400">{users.length}</p>
                </div>
                <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 border border-cyan-500/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Students</p>
                  <p className="text-3xl font-bold text-cyan-400">{students.length}</p>
                </div>
                <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Teachers</p>
                  <p className="text-3xl font-bold text-purple-400">{teachers.length}</p>
                </div>
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex gap-2 bg-gray-900/50 p-1 rounded-lg w-fit">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  filter === 'all'
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/50'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                All Users ({users.length})
              </button>
              <button
                onClick={() => setFilter('student')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  filter === 'student'
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                Students ({students.length})
              </button>
              <button
                onClick={() => setFilter('teacher')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  filter === 'teacher'
                    ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/50'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                Teachers ({teachers.length})
              </button>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800/50 border-b border-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Enrolled Courses
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Progress
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {filtered.map((user: User) => (
                    <tr key={user.id} className="hover:bg-gray-800/30 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                            {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-100">{user.name}</div>
                            <div className="text-xs text-gray-500">ID: {user.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-300">{user.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          user.role === 'teacher'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        }`}>
                          {user.role || 'student'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-300">
                          {user.role === 'student' && user.enrolledCourses
                            ? user.enrolledCourses.length
                            : user.role === 'teacher' && user.authoredCourses
                            ? `${user.authoredCourses.length} authored`
                            : '—'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {user.role === 'student' && user.progress ? (
                          <div className="flex gap-2">
                            {Object.entries(user.progress).map(([courseId, percent]) => (
                              <div key={courseId} className="flex items-center gap-2">
                                <div className="w-20 bg-gray-700 rounded-full h-2">
                                  <div
                                    className="bg-gradient-to-r from-indigo-500 to-cyan-500 h-2 rounded-full transition-all"
                                    style={{ width: `${(percent as number) * 100}%` }}
                                  />
                                </div>
                                <span className="text-xs text-gray-400">{Math.round((percent as number) * 100)}%</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No {filter !== 'all' ? `${filter}s` : 'users'} found
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Course Management</h2>
                <p className="text-gray-400 text-sm">Create and manage courses</p>
              </div>
              {!showCourseForm && (
                <button
                  onClick={() => setShowCourseForm(true)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Course
                </button>
              )}
            </div>

            {showCourseForm && (
              <div className="mb-8">
                <CourseForm
                  onSave={(course) => {
                    addCourse(course)
                    setShowCourseForm(false)
                    alert('Course created successfully!')
                  }}
                  onCancel={() => setShowCourseForm(false)}
                />
              </div>
            )}
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8">
            <h2 className="text-xl font-bold text-white mb-4">Data Management</h2>
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6">
              <h3 className="text-red-400 font-bold mb-2">Danger Zone</h3>
              <p className="text-gray-400 text-sm mb-4">
                Resetting data will revert all courses to their default state. Any changes made to courses will be lost.
                User progress is stored separately and will not be affected.
              </p>
              <button
                onClick={handleResetData}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Reset Course Data to Defaults
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
