import type { ReactNode } from 'react'

export interface ContainerProps {
  children: ReactNode
  className?: string
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`w-full px-4 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  )
}
