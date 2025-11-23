<template>
  <div class="todo-list">
    <div class="list-header">
      <h2>待办事项列表</h2>
      <button 
        v-if="todoStore.completedCount > 0"
        class="btn-clear"
        @click="handleClearCompleted"
      >
        清除已完成
      </button>
    </div>

    <div v-if="todoStore.filteredTodos.length === 0" class="empty-state">
      <p v-if="todoStore.searchQuery">
        🔍 没有找到匹配的待办事项
      </p>
      <p v-else-if="todoStore.filterCategory !== 'all'">
        📭 该分类下暂无待办事项
      </p>
      <p v-else>
        ✨ 暂无待办事项，开始添加吧！
      </p>
    </div>

    <div v-else class="todo-items">
      <TodoItem 
        v-for="todo in todoStore.filteredTodos"
        :key="todo.id"
        :todo="todo"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '../stores/todoStore'
import TodoItem from './TodoItem.vue'

const todoStore = useTodoStore()

const handleClearCompleted = () => {
  if (confirm('确定要清除所有已完成的待办事项吗？')) {
    todoStore.clearCompleted()
  }
}
</script>

<style scoped>
.todo-list {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.list-header h2 {
  margin: 0;
  color: #1f2937;
  font-size: 20px;
}

.btn-clear {
  padding: 8px 16px;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-clear:hover {
  background: #dc2626;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #9ca3af;
}

.empty-state p {
  margin: 0;
  font-size: 16px;
}

.todo-items {
  max-height: 600px;
  overflow-y: auto;
}

.todo-items::-webkit-scrollbar {
  width: 8px;
}

.todo-items::-webkit-scrollbar-track {
  background: #f3f4f6;
  border-radius: 4px;
}

.todo-items::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 4px;
}

.todo-items::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}
</style>

