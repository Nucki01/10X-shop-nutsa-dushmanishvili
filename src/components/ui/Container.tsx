import type { ReactNode } from 'react'

export interface ContainerProps {
  children: ReactNode
  className?: string
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`max-w-6xl w-full mx-auto px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  )
}
