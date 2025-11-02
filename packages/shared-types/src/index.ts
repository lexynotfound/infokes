export interface Folder {
  id: string
  name: string
  parentId?: string | null
}

export interface File {
  id: string
  name: string
  folderId: string
  size?: number | null
}

export interface FolderNode extends Folder {
  children?: FolderNode[]
}

export type FolderTreeResponse = FolderNode[]

export interface ChildrenResponse {
  folderId: string
  children: Folder[]
}

export interface FilesResponse {
  folderId: string
  files: File[]
}

