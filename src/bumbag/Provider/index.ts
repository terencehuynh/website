import type { ReactNode } from 'react'

interface ProviderProps {
  children: ReactNode
  theme?: unknown
}

export const Provider = ({ children }: ProviderProps) => children
