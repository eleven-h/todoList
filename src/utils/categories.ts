import type { CategoryInfo } from '../types/todo'

export const categories: CategoryInfo[] = [
  { key: 'work', label: '工作', color: '#3b82f6' },
  { key: 'study', label: '学习', color: '#10b981' },
  { key: 'life', label: '生活', color: '#f59e0b' },
  { key: 'other', label: '其他', color: '#8b5cf6' }
]

export const getCategoryInfo = (key: string) => {
  return categories.find(cat => cat.key === key) || categories[3]
}

