import React, { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center text-red-400">
          <h1 className="text-xl font-bold mb-4">Something went wrong</h1>
          <pre className="bg-black/20 p-4 rounded text-left overflow-auto max-w-2xl mx-auto text-sm">
            {this.state.error?.toString()}
          </pre>
          <div className="flex gap-4 justify-center mt-6">
            <button 
              onClick={() => window.location.href = '/'}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Go Home
            </button>
            <button 
              onClick={() => {
                localStorage.clear()
                window.location.href = '/'
              }}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
            >
              Reset App Data
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
