import React from 'react'

export default function ErrorFallback({ error }: { error?: string }) {
  return (
    <div role="alert" className="p-4 bg-red-900 text-red-100 rounded">
      <strong>Error:</strong>
      <div>{error || 'Something went wrong'}</div>
    </div>
  )
}
