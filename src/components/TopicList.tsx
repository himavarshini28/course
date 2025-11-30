import React from 'react'
import { Link } from 'react-router-dom'
import { subtopicRoute } from '../utils/routing'
import { useProgress } from '../hooks/useProgress'

export default function TopicList({ courseId, topics }: any) {
  const { isCompleted, toggle } = useProgress()

  return (
    <div className="space-y-4">
      {topics && topics.length ? (
        topics
          .slice()
          .sort((a: any, b: any) => (a.orderIndex || 0) - (b.orderIndex || 0))
          .map((topic: any, ti: number) => (
            <section key={ti} aria-labelledby={`topic-${ti}`}>
              <h3 id={`topic-${ti}`} className="text-sm font-semibold">
                {topic.title}
              </h3>
              <ul className="mt-2 space-y-1">
                {topic.subtopics && topic.subtopics.length ? (
                  topic.subtopics
                    .slice()
                    .sort((a: any, b: any) => (a.orderIndex || 0) - (b.orderIndex || 0))
                    .map((sub: any, si: number) => (
                      <li key={si} className="flex items-center justify-between">
                        <Link
                          to={subtopicRoute(courseId, ti, si)}
                          className="text-sm hover:underline"
                        >
                          {sub.title}
                        </Link>
                        <label className="ml-3 flex items-center gap-2 text-sm">
                          <input
                            aria-label={`Mark ${sub.title} completed`}
                            type="checkbox"
                            checked={isCompleted(courseId, ti, si)}
                            onChange={() => toggle(courseId, ti, si)}
                          />
                        </label>
                      </li>
                    ))
                ) : (
                  <li className="text-sm text-gray-400">No subtopics</li>
                )}
              </ul>
            </section>
          ))
      ) : (
        <div className="text-sm text-gray-400">No topics yet</div>
      )}
    </div>
  )
}
