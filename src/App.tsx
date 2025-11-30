import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/AppShell'
import Home from './pages/Home'
import CourseView from './pages/CourseView'
import Admin from './pages/Admin'

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses/:courseId" element={<CourseView />} />
        <Route path="/courses/:courseId/topics/:topicIndex" element={<CourseView />} />
        <Route
          path="/courses/:courseId/topics/:topicIndex/subtopics/:subtopicIndex"
          element={<CourseView />}
        />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}
