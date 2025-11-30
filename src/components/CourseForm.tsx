import React, { useState } from 'react'
import { Course, Topic, Subtopic } from '../hooks/useCourses'

interface CourseFormProps {
  onSave: (course: Course) => void
  onCancel?: () => void
}

export default function CourseForm({ onSave, onCancel }: CourseFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [topics, setTopics] = useState<Topic[]>([])

  const addTopic = () => {
    setTopics([...topics, { title: '', subtopics: [] }])
  }

  const updateTopic = (index: number, field: keyof Topic, value: any) => {
    const newTopics = [...topics]
    newTopics[index] = { ...newTopics[index], [field]: value }
    setTopics(newTopics)
  }

  const removeTopic = (index: number) => {
    const newTopics = topics.filter((_, i) => i !== index)
    setTopics(newTopics)
  }

  const addSubtopic = (topicIndex: number) => {
    const newTopics = [...topics]
    const currentTopic = newTopics[topicIndex]
    const newSubtopics = [...(currentTopic.subtopics || []), { title: '', content: '' }]
    newTopics[topicIndex] = { ...currentTopic, subtopics: newSubtopics }
    setTopics(newTopics)
  }

  const updateSubtopic = (topicIndex: number, subtopicIndex: number, field: keyof Subtopic, value: string) => {
    const newTopics = [...topics]
    const currentTopic = newTopics[topicIndex]
    const newSubtopics = [...(currentTopic.subtopics || [])]
    newSubtopics[subtopicIndex] = { ...newSubtopics[subtopicIndex], [field]: value }
    newTopics[topicIndex] = { ...currentTopic, subtopics: newSubtopics }
    setTopics(newTopics)
  }

  const removeSubtopic = (topicIndex: number, subtopicIndex: number) => {
    const newTopics = [...topics]
    const currentTopic = newTopics[topicIndex]
    const newSubtopics = (currentTopic.subtopics || []).filter((_, i) => i !== subtopicIndex)
    newTopics[topicIndex] = { ...currentTopic, subtopics: newSubtopics }
    setTopics(newTopics)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      alert('Course title is required')
      return
    }

    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title,
      description,
      topics,
      orderIndex: 999
    }

    onSave(newCourse)
    setTitle('')
    setDescription('')
    setTopics([])
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-gray-900/50 p-6 rounded-xl border border-gray-800">
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Add New Course</h3>
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Course Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="e.g. Advanced React Patterns"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              rows={3}
              placeholder="Brief description of the course..."
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-semibold text-gray-200">Topics</h4>
          <button
            type="button"
            onClick={addTopic}
            className="text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Topic
          </button>
        </div>

        {topics.map((topic, tIndex) => (
          <div key={tIndex} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={topic.title}
                  onChange={(e) => updateTopic(tIndex, 'title', e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-indigo-500"
                  placeholder="Topic Title"
                />
              </div>
              <button
                type="button"
                onClick={() => removeTopic(tIndex)}
                className="text-gray-500 hover:text-red-400 p-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            <div className="pl-4 border-l-2 border-gray-700 space-y-3">
              {topic.subtopics?.map((subtopic, sIndex) => (
                <div key={sIndex} className="bg-gray-900 rounded p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={subtopic.title}
                      onChange={(e) => updateSubtopic(tIndex, sIndex, 'title', e.target.value)}
                      className="flex-1 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs text-white"
                      placeholder="Subtopic Title"
                    />
                    <button
                      type="button"
                      onClick={() => removeSubtopic(tIndex, sIndex)}
                      className="text-gray-500 hover:text-red-400"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <textarea
                    value={subtopic.content}
                    onChange={(e) => updateSubtopic(tIndex, sIndex, 'content', e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs text-gray-300 font-mono"
                    rows={2}
                    placeholder="Markdown Content..."
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => addSubtopic(tIndex)}
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Subtopic
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium shadow-lg shadow-indigo-500/20 transition-all"
        >
          Create Course
        </button>
      </div>
    </form>
  )
}
