<template>
  <div class="todo-form">
    <h2>添加待办事项</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title">标题 *</label>
        <input 
          id="title"
          v-model="title"
          type="text" 
          placeholder="请输入待办事项标题"
          required
        />
      </div>

      <div class="form-group">
        <label for="description">描述</label>
        <textarea 
          id="description"
          v-model="description"
          placeholder="请输入详细描述（可选）"
          rows="3"
        ></textarea>
      </div>

      <div class="form-group">
        <label for="category">分类 *</label>
        <select id="category" v-model="category" required>
          <option 
            v-for="cat in categories" 
            :key="cat.key" 
            :value="cat.key"
          >
            {{ cat.label }}
          </option>
        </select>
      </div>

      <button type="submit" class="btn-primary">添加</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore'
import { categories } from '../utils/categories'
import type { TodoCategory } from '../types/todo'

const todoStore = useTodoStore()

const title = ref('')
const description = ref('')
const category = ref<TodoCategory>('work')

const handleSubmit = () => {
  if (!title.value.trim()) return

  todoStore.addTodo(title.value, description.value, category.value)
  
  // 重置表单
  title.value = ''
  description.value = ''
  category.value = 'work'
}
</script>

<style scoped>
.todo-form {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
}

.todo-form h2 {
  margin: 0 0 20px 0;
  color: #1f2937;
  font-size: 20px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #3b82f6;
}

.btn-primary {
  width: 100%;
  padding: 12px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover {
  background: #2563eb;
}
</style>

