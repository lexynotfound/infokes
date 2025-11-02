import type { Elysia } from 'elysia'
import { makeFolderService } from '../services/folderService'

export const registerFolderRoutes = <T extends Elysia>(app: T) => {
  const service = makeFolderService()

  const router = app
    .get('/health', () => ({ status: 'ok' }))
    .get('/folders/tree', async () => {
      const tree = await service.getTree()
      return { tree }
    })
    .get('/folders/:id/children', async ({ params }) => {
      const children = await service.getChildren(params.id)
      return { folderId: params.id, children }
    })
    .get('/files', async ({ query }) => {
      const folderId = (query?.folderId as string) || ''
      const files = await service.getFiles(folderId)
      return { folderId, files }
    })

  return router as T
}
