<script setup lang="ts">
import { ref, computed } from 'vue'
import type { FolderNode } from '@infokes/shared-types'

interface Props {
  nodes: FolderNode[]
  selectedId?: string | null
}

const props = defineProps<Props>()
const emit = defineEmits<{ (e: 'select', id: string): void }>()

const open = ref<Set<string>>(new Set())

function toggle(id: string) {
  if (open.value.has(id)) open.value.delete(id)
  else open.value.add(id)
}

function isOpen(id: string) {
  return open.value.has(id)
}

function onSelect(id: string) {
  emit('select', id)
}

const flat = computed(() => props.nodes)
</script>

<template>
  <div class="tree">
    <TreeNode
      v-for="n in flat"
      :key="n.id"
      :node="n"
      :open-set="open"
      :selected-id="selectedId ?? null"
      @toggle="toggle"
      @select="onSelect"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, h } from 'vue'
import type { FolderNode } from '@infokes/shared-types'

export default defineComponent({
  name: 'TreeNode',
  props: {
    node: { type: Object as () => FolderNode, required: true },
    openSet: { type: Object as () => Set<string>, required: true },
    selectedId: { type: String, default: null }
  },
  emits: ['toggle', 'select'],
  setup(props, { emit }) {
    const hasChildren = () => (props.node.children?.length ?? 0) > 0
    const isOpen = () => props.openSet.has(props.node.id)
    const indent = (depth: number) => ({ paddingLeft: `${depth * 12}px` })

    const renderNode = (node: FolderNode, depth = 0): any => {
      const open = props.openSet.has(node.id)
      const selected = props.selectedId === node.id
      return [
        h(
          'div',
          {
            class: ['tree-row', selected ? 'selected' : ''],
            style: indent(depth)
          },
          [
            h(
              'span',
              {
                class: ['disclosure', hasChildren() ? '' : 'empty'],
                onClick: () => emit('toggle', node.id)
              },
              open ? '▾' : hasChildren() ? '▸' : '•'
            ),
            h(
              'button',
              {
                class: 'label',
                onClick: () => emit('select', node.id)
              },
              node.name
            )
          ]
        ),
        ...(open && node.children
          ? node.children.flatMap((c) => renderNode(c, depth + 1))
          : [])
      ]
    }

    return () => h('div', {}, renderNode(props.node))
  }
})
</script>

<style scoped>
.tree {
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial;
  font-size: 14px;
}
.tree-row {
  display: flex;
  align-items: center;
  gap: 6px;
  line-height: 1.6;
}
.tree-row .disclosure {
  width: 1em;
  display: inline-block;
  cursor: pointer;
}
.tree-row .disclosure.empty {
  color: #999;
  cursor: default;
}
.tree-row .label {
  background: transparent;
  border: none;
  text-align: left;
  padding: 2px 4px;
  cursor: pointer;
}
.tree-row.selected .label {
  background: #eef3ff;
  border-radius: 4px;
}
</style>

