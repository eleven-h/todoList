<template>
  <div class="todo-item" :class="{ completed: todo.completed }">
    <div class="todo-checkbox">
      <input 
        type="checkbox"
        :checked="todo.completed"
        @change="todoStore.toggleTodo(todo.id)"
      />
    </div>

    <div class="todo-content">
      <div class="todo-header">
        <h3 class="todo-title">{{ todo.title }}</h3>
        <span 
          class="todo-category"
          :style="{ background: categoryInfo.color }"
        >
          {{ categoryInfo.label }}
        </span>
      </div>
      
      <p v-if="todo.description" class="todo-description">
        {{ todo.description }}
      </p>
      
      <div class="todo-meta">
        <span>创建于: {{ formatDate(todo.createdAt) }}</span>
      </div>
    </div>

    <button 
      class="btn-delete"
      @click="handleDelete"
      title="删除"
    >
      ✕
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTodoStore } from '../stores/todoStore'
import { getCategoryInfo } from '../utils/categories'
import type { Todo } from '../types/todo'

const props = defineProps<{
  todo: Todo
}>()

const todoStore = useTodoStore()

const categoryInfo = computed(() => getCategoryInfo(props.todo.category))

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const handleDelete = () => {
  if (confirm('确定要删除这个待办事项吗？')) {
    todoStore.deleteTodo(props.todo.id)
  }
}
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 12px;
  transition: all 0.2s;
}

.todo-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.todo-item.completed {
  opacity: 0.6;
}

.todo-checkbox input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
  margin-top: 2px;
}

.todo-content {
  flex: 1;
  min-width: 0;
}

.todo-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.todo-title {
  margin: 0;
  font-size: 16px;
  color: #1f2937;
  word-break: break-word;
}

.todo-item.completed .todo-title {
  text-decoration: line-through;
}

.todo-category {
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  color: white;
  white-space: nowrap;
}

.todo-description {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  word-break: break-word;
}

.todo-meta {
  font-size: 12px;
  color: #9ca3af;
}

.btn-delete {
  padding: 4px 8px;
  background: transparent;
  border: none;
  color: #ef4444;
  font-size: 18px;
  cursor: pointer;
  border-radius: 4px;
  transition: background 0.2s;
}

.btn-delete:hover {
  background: #fee2e2;
}
</style>

