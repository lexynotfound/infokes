This project uses Prisma as the ORM. The concrete repository implementation is handled directly in the service using PrismaClient for brevity. If you want stricter layering, extract Prisma calls into classes in this directory that implement repository interfaces.

