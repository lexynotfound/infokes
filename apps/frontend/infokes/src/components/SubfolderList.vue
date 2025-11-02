<script setup lang="ts">
import type { Folder, File } from '@infokes/shared-types'

defineProps<{
  folders: Folder[]
  files?: File[]
}>()

const emit = defineEmits<{ (e: 'select', id: string): void }>()
</script>

<template>
  <div class="panel">
    <h3>Subfolders</h3>
    <ul class="list">
      <li v-if="folders.length === 0" class="muted">No subfolders</li>
      <li v-for="f in folders" :key="f.id">
        <button class="link" @click="emit('select', f.id)">📁 {{ f.name }}</button>
      </li>
    </ul>
    <h3 style="margin-top: 12px">Files</h3>
    <ul class="list">
      <li v-if="!files || files.length === 0" class="muted">No files</li>
      <li v-for="fi in files" :key="fi.id">📄 {{ fi.name }}</li>
    </ul>
  </div>
  
</template>

<style scoped>
.panel { font-size: 14px; }
.list { list-style: none; padding: 0; margin: 0; }
.list li { padding: 2px 0; }
.link { background: transparent; border: none; padding: 2px 4px; cursor: pointer; }
.muted { color: #666; }
</style>

