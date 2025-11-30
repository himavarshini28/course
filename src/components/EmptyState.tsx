import React from 'react'

export default function EmptyState({ title = 'Nothing here', children }: any) {
  return (
    <div className="p-6 text-center text-gray-400">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  )
}
