import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing
  await prisma.file.deleteMany()
  await prisma.folder.deleteMany()

  // Sample tree:
  // Root
  //  - Documents
  //     - Work
  //     - Personal
  //  - Pictures
  //     - Trips
  //  - Music

  const rootDocs = await prisma.folder.create({ data: { name: 'Documents' } })
  const rootPics = await prisma.folder.create({ data: { name: 'Pictures' } })
  const rootMusic = await prisma.folder.create({ data: { name: 'Music' } })

  const work = await prisma.folder.create({ data: { name: 'Work', parentId: rootDocs.id } })
  const personal = await prisma.folder.create({ data: { name: 'Personal', parentId: rootDocs.id } })
  const trips = await prisma.folder.create({ data: { name: 'Trips', parentId: rootPics.id } })

  await prisma.file.createMany({
    data: [
      { name: 'resume.pdf', folderId: personal.id, size: 240_000 },
      { name: 'project-plan.docx', folderId: work.id, size: 120_000 },
      { name: 'bali.jpg', folderId: trips.id, size: 2_400_000 },
      { name: 'song.mp3', folderId: rootMusic.id, size: 5_120_000 },
    ],
  })
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

