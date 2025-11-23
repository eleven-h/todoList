<template>
  <div id="app">
    <header class="app-header">
      <div class="container">
        <h1>📝 Silver Todo</h1>
        <p>简洁高效的待办事项管理工具</p>
      </div>
    </header>

    <main class="app-main">
      <div class="container">
        <div class="layout">
          <div class="sidebar">
            <TodoForm />
          </div>
          
          <div class="main-content">
            <TodoFilter />
            <TodoList />
          </div>
        </div>
      </div>
    </main>

    <footer class="app-footer">
      <div class="container">
        <p>© 2025 Silver Todo - 基于 Vue 3 + TypeScript 构建</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import TodoForm from './components/TodoForm.vue'
import TodoFilter from './components/TodoFilter.vue'
import TodoList from './components/TodoList.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.app-header {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 30px 0;
  color: white;
  text-align: center;
}

.app-header h1 {
  font-size: 36px;
  margin-bottom: 8px;
}

.app-header p {
  font-size: 16px;
  opacity: 0.9;
}

.app-main {
  flex: 1;
  padding: 40px 0;
}

.layout {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 24px;
  align-items: start;
}

@media (max-width: 968px) {
  .layout {
    grid-template-columns: 1fr;
  }
}

.app-footer {
  background: rgba(0, 0, 0, 0.1);
  padding: 20px 0;
  text-align: center;
  color: white;
}

.app-footer p {
  font-size: 14px;
  opacity: 0.8;
}
</style>

