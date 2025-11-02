import { Elysia } from 'elysia'
import cors from '@elysiajs/cors'
import { registerFolderRoutes } from './routes/folders'

const app = new Elysia()
  .use(cors())
  .group('/api/v1', (app) => registerFolderRoutes(app))

app.listen(3000)
console.log('Backend running at http://localhost:3000')

