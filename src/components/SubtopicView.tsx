import React from 'react'
import MarkdownRenderer from './MarkdownRenderer'
import { useProgress } from '../hooks/useProgress'

export default function SubtopicView({ courseId, topicIndex, subtopicIndex, subtopic }: any) {
  const { isCompleted, toggle } = useProgress()
  if (!subtopic) return null

  return (
    <article className="prose prose-invert max-w-none">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{subtopic.title}</h2>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isCompleted(courseId, topicIndex, subtopicIndex)}
            onChange={() => toggle(courseId, topicIndex, subtopicIndex)}
            aria-label={`Toggle completed ${subtopic.title}`}
          />
          <span className="text-sm text-gray-300">Completed</span>
        </label>
      </div>
      <MarkdownRenderer content={subtopic.content || '*No content*'} />
    </article>
  )
}
