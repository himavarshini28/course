import React from 'react'

export default function SearchBar({ value, onChange, compact }: any) {
  return (
    <label className={`block ${compact ? 'sr-only' : ''}`}> 
      <span className="sr-only">Search courses</span>
      <input
        aria-label="Search courses"
        className="w-full px-2 py-1 rounded bg-gray-900 text-sm placeholder-gray-400 focus-ring"
        placeholder="Search courses or topics"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}
