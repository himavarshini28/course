import React, { useState } from 'react'
import SidebarCourses from './SidebarCourses'
import { Link } from 'react-router-dom'

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="min-h-screen flex bg-[#0b1221] text-[#E6EEF8] font-sans selection:bg-indigo-500/30">
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#0f172a]/95 backdrop-blur-xl border-r border-white/5 transition-all duration-300 ease-in-out ${
          open ? 'w-72' : 'w-20'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/5">
          <Link to="/" className={`flex items-center gap-3 overflow-hidden ${!open && 'justify-center w-full'}`}>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className={`font-bold text-lg tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent whitespace-nowrap transition-opacity duration-200 ${
              open ? 'opacity-100' : 'opacity-0 w-0'
            }`}>
              Coursify
            </span>
          </Link>
          
          {open && (
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 no-scrollbar">
          <SidebarCourses compact={!open} />
        </div>

        {!open && (
          <div className="p-4 border-t border-white/5 flex justify-center">
            <button
              onClick={() => setOpen(true)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
        
        <div className={`p-4 border-t border-white/5 ${!open && 'items-center flex flex-col'}`}>
          <Link to="/admin" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-[#0f172a] flex items-center justify-center">
                <span className="text-xs font-bold text-cyan-400">AD</span>
              </div>
            </div>
            {open && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-gray-200 truncate group-hover:text-white transition-colors">Admin User</p>
                <p className="text-xs text-gray-500 truncate">View Dashboard</p>
              </div>
            )}
          </Link>
        </div>
      </aside>

      <main 
        className={`flex-1 transition-all duration-300 ease-in-out ${
          open ? 'ml-72' : 'ml-20'
        }`}
      >
        <div className="max-w-7xl mx-auto p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
