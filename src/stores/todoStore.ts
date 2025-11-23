import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Todo, TodoCategory } from '../types/todo'

const STORAGE_KEY = 'silver_todo_list'

export const useTodoStore = defineStore('todo', () => {
  // State
  const todos = ref<Todo[]>([])
  const searchQuery = ref('')
  const filterCategory = ref<TodoCategory | 'all'>('all')

  // 从 localStorage 加载数据
  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        todos.value = JSON.parse(stored)
      }
    } catch (error) {
      console.error('加载数据失败:', error)
    }
  }

  // 保存到 localStorage
  const saveToStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos.value))
    } catch (error) {
      console.error('保存数据失败:', error)
    }
  }

  // Getters
  const filteredTodos = computed(() => {
    let result = todos.value

    // 按分类筛选
    if (filterCategory.value !== 'all') {
      result = result.filter(todo => todo.category === filterCategory.value)
    }

    // 按搜索关键词筛选
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(todo => 
        todo.title.toLowerCase().includes(query) ||
        (todo.description?.toLowerCase().includes(query) ?? false)
      )
    }

    return result
  })

  const completedCount = computed(() => 
    todos.value.filter(todo => todo.completed).length
  )

  const activeCount = computed(() => 
    todos.value.filter(todo => !todo.completed).length
  )

  const totalCount = computed(() => todos.value.length)

  // Actions
  const addTodo = (title: string, description: string, category: TodoCategory) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim() || undefined,
      completed: false,
      category,
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
    todos.value.unshift(newTodo)
    saveToStorage()
  }

  const deleteTodo = (id: string) => {
    const index = todos.value.findIndex(todo => todo.id === id)
    if (index !== -1) {
      todos.value.splice(index, 1)
      saveToStorage()
    }
  }

  const toggleTodo = (id: string) => {
    const todo = todos.value.find(todo => todo.id === id)
    if (todo) {
      todo.completed = !todo.completed
      todo.updatedAt = Date.now()
      saveToStorage()
    }
  }

  const updateTodo = (id: string, updates: Partial<Todo>) => {
    const todo = todos.value.find(todo => todo.id === id)
    if (todo) {
      Object.assign(todo, updates, { updatedAt: Date.now() })
      saveToStorage()
    }
  }

  const clearCompleted = () => {
    todos.value = todos.value.filter(todo => !todo.completed)
    saveToStorage()
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }

  const setFilterCategory = (category: TodoCategory | 'all') => {
    filterCategory.value = category
  }

  // 初始化时加载数据
  loadFromStorage()

  return {
    todos,
    searchQuery,
    filterCategory,
    filteredTodos,
    completedCount,
    activeCount,
    totalCount,
    addTodo,
    deleteTodo,
    toggleTodo,
    updateTodo,
    clearCompleted,
    setSearchQuery,
    setFilterCategory,
    loadFromStorage
  }
})

