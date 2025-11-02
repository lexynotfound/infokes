<script setup lang="ts">
import FolderTree from './components/FolderTree.vue'
import SubfolderList from './components/SubfolderList.vue'
import { useFolders } from './composables/useFolders'

const { tree, selectedId, children, files, loading, error, selectFolder } = useFolders()
</script>

<template>
  <div class="layout">
    <aside class="left">
      <header class="bar">Folders</header>
      <div class="content">
        <div v-if="loading">Loading...</div>
        <div v-else-if="error">{{ error }}</div>
        <FolderTree v-else :nodes="tree" :selected-id="selectedId" @select="selectFolder" />
      </div>
    </aside>
    <main class="right">
      <header class="bar">Details</header>
      <div class="content">
        <p v-if="!selectedId" class="muted">Select a folder on the left</p>
        <SubfolderList v-else :folders="children" :files="files" @select="selectFolder" />
      </div>
    </main>
  </div>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: 320px 1fr; height: 100vh; }
.bar { background: #f5f7fb; border-bottom: 1px solid #e5e7eb; padding: 8px 12px; font-weight: 600; }
.left { border-right: 1px solid #e5e7eb; display: flex; flex-direction: column; }
.right { display: flex; flex-direction: column; }
.content { padding: 8px; overflow: auto; flex: 1; }
.muted { color: #666; }
</style>
