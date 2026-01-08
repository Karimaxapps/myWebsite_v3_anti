import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Verifying data...')

    const projectCount = await prisma.project.count()
    const postCount = await prisma.post.count()

    console.log(`Total projects: ${projectCount}`)
    console.log(`Total articles (posts): ${postCount}`)

    const latestProjects = await prisma.project.findMany({
        take: 3,
        orderBy: { createdAt: 'desc' }
    })
    console.log('Latest projects titles:', latestProjects.map(p => p.title))

    const latestPosts = await prisma.post.findMany({
        take: 3,
        orderBy: { createdAt: 'desc' }
    })
    console.log('Latest posts titles:', latestPosts.map(p => p.title))
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
