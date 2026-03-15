import * as React from 'react'

export function ThemeProvider({ children, ...props }) {
  // Simplified theme provider for pure React
  return (
    <div {...props}>
      {children}
    </div>
  )
}
