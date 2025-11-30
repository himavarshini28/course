import React from 'react'
import { Link } from 'react-router-dom'

export default function Breadcrumbs({ course, topic, subtopic }: any) {
  if (!course) return null
  
  const topicIndex = topic ? course.topics?.indexOf(topic) : -1

  return (
    <nav className="text-sm text-gray-400" aria-label="Breadcrumbs">
      <ol className="flex items-center gap-2 flex-wrap">
        <li>
          <Link to="/" className="hover:underline text-gray-300 hover:text-white transition-colors">
            Courses
          </Link>
        </li>
        <li>/</li>
        <li>
          <Link 
            to={`/courses/${course.id}`} 
            className="hover:underline text-gray-300 hover:text-white transition-colors"
          >
            {course.title}
          </Link>
        </li>
        {topic && topicIndex !== -1 && (
          <>
            <li>/</li>
            <li>
              {subtopic ? (
                <Link 
                  to={`/courses/${course.id}/topics/${topicIndex}`}
                  className="hover:underline text-gray-300 hover:text-white transition-colors"
                >
                  {topic.title}
                </Link>
              ) : (
                <span className="text-white font-medium">{topic.title}</span>
              )}
            </li>
          </>
        )}
        {subtopic && (
          <>
            <li>/</li>
            <li>
              <span className="text-white font-medium">{subtopic.title}</span>
            </li>
          </>
        )}
      </ol>
    </nav>
  )
}
