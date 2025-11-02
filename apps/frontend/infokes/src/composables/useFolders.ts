import { ref, onMounted } from 'vue'
import type { Folder, FolderNode, File } from '@infokes/shared-types'

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:3000/api/v1'

export function useFolders() {
  const tree = ref<FolderNode[]>([])
  const selectedId = ref<string | null>(null)
  const children = ref<Folder[]>([])
  const files = ref<File[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchTree() {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(`${API_BASE}/folders/tree`)
      const json = await res.json()
      tree.value = (json.tree ?? json.data) as FolderNode[]
    } catch (e: any) {
      error.value = e?.message ?? 'Failed to load tree'
    } finally {
      loading.value = false
    }
  }

  async function fetchChildren(id: string) {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(`${API_BASE}/folders/${id}/children`)
      const json = await res.json()
      children.value = (json.children ?? json.data) as Folder[]
    } catch (e: any) {
      error.value = e?.message ?? 'Failed to load children'
    } finally {
      loading.value = false
    }
  }

  async function fetchFiles(id: string) {
    try {
      const res = await fetch(`${API_BASE}/files?folderId=${encodeURIComponent(id)}`)
      const json = await res.json()
      files.value = (json.files ?? json.data) as File[]
    } catch {
      files.value = []
    }
  }

  async function selectFolder(id: string) {
    selectedId.value = id
    await Promise.all([fetchChildren(id), fetchFiles(id)])
  }

  onMounted(fetchTree)

  return { tree, selectedId, children, files, loading, error, selectFolder, fetchTree }
}
