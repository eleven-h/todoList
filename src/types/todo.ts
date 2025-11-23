export type TodoCategory = 'work' | 'study' | 'life' | 'other'

export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  category: TodoCategory
  createdAt: number
  updatedAt: number
}

export interface CategoryInfo {
  key: TodoCategory
  label: string
  color: string
}

