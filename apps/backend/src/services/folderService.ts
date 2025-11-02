import { PrismaClient } from '@prisma/client'
import type { Folder, FolderNode, File as FileType } from '@infokes/shared-types'

const prisma = new PrismaClient()

function buildTree(folders: Folder[]): FolderNode[] {
  const map = new Map<string, FolderNode>()
  const roots: FolderNode[] = []

  for (const f of folders) {
    map.set(f.id, { ...f, children: [] })
  }

  for (const f of folders) {
    const node = map.get(f.id)!
    if (f.parentId) {
      const parent = map.get(f.parentId)
      if (parent) parent.children!.push(node)
      else roots.push(node) // broken reference safeguard
    } else {
      roots.push(node)
    }
  }
  return roots
}

export function makeFolderService() {
  return {
    async getTree(): Promise<FolderNode[]> {
      const folders = await prisma.folder.findMany({
        select: { id: true, name: true, parentId: true },
        orderBy: { name: 'asc' }
      })
      return buildTree(folders as Folder[])
    },

    async getChildren(folderId: string): Promise<Folder[]> {
      const children = await prisma.folder.findMany({
        where: { parentId: folderId },
        select: { id: true, name: true, parentId: true },
        orderBy: { name: 'asc' }
      })
      return children as Folder[]
    },

    async getFiles(folderId: string): Promise<FileType[]> {
      if (!folderId) return []
      const files = await prisma.file.findMany({
        where: { folderId },
        select: { id: true, name: true, folderId: true, size: true }
      })
      return files as unknown as FileType[]
    }
  }
}

