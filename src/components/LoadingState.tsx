import React from 'react'

export default function LoadingState({ label = 'Loading' }: { label?: string }) {
  return (
    <div role="status" className="p-6 text-center text-sm text-gray-300">
      {label}…
    </div>
  )
}
