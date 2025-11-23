<template>
  <div class="todo-filter">
    <!-- 搜索框 -->
    <div class="search-box">
      <input 
        type="text"
        :value="todoStore.searchQuery"
        @input="handleSearch"
        placeholder="🔍 搜索待办事项..."
      />
    </div>

    <!-- 分类筛选 -->
    <div class="category-filters">
      <button 
        class="filter-btn"
        :class="{ active: todoStore.filterCategory === 'all' }"
        @click="todoStore.setFilterCategory('all')"
      >
        全部
      </button>
      <button 
        v-for="cat in categories"
        :key="cat.key"
        class="filter-btn"
        :class="{ active: todoStore.filterCategory === cat.key }"
        :style="{ '--category-color': cat.color }"
        @click="todoStore.setFilterCategory(cat.key)"
      >
        {{ cat.label }}
      </button>
    </div>

    <!-- 统计信息 -->
    <div class="stats">
      <span>总计: {{ todoStore.totalCount }}</span>
      <span>未完成: {{ todoStore.activeCount }}</span>
      <span>已完成: {{ todoStore.completedCount }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '../stores/todoStore'
import { categories } from '../utils/categories'

const todoStore = useTodoStore()

const handleSearch = (e: Event) => {
  const target = e.target as HTMLInputElement
  todoStore.setSearchQuery(target.value)
}
</script>

<style scoped>
.todo-filter {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
}

.search-box {
  margin-bottom: 16px;
}

.search-box input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.search-box input:focus {
  outline: none;
  border-color: #3b82f6;
}

.category-filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.filter-btn {
  padding: 6px 16px;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.filter-btn.active {
  background: var(--category-color, #3b82f6);
  color: white;
  border-color: var(--category-color, #3b82f6);
}

.stats {
  display: flex;
  gap: 20px;
  padding-top: 12px;
  border-top: 1px solid #e5e7eb;
  font-size: 14px;
  color: #6b7280;
}

.stats span {
  display: flex;
  align-items: center;
  gap: 4px;
}
</style>

