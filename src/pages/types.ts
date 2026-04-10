import type { ComponentType } from 'react'

export type ModuleKey = 'stock' | 'customers' | 'sales' | 'invoices' | 'workers' | 'vendors'

export type AppPage = {
  key: string
  module: ModuleKey
  title: string
  Component: ComponentType
}

export type FormField = {
  name: string
  label: string
  placeholder: string
  type?: 'text' | 'number' | 'date'
}
