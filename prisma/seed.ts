import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding...')

    // Seed Posts
    const posts = Array.from({ length: 10 }).map((_, i) => ({
        slug: `post-${i + 1}-future-of-web-design`,
        title: `The Future of Web Design: Trends for 202${6 + i}`,
        excerpt: 'Exploring the intersection of AI, aesthetics, and performance in modern web development.',
        contentHtml: `<p>Web design is evolving rapidly. In this article, we explore how <strong>AI-driven interfaces</strong> and glassmorphism are resizing the digital landscape.</p><h2>The Rise of Dark Mode</h2><p>Dark mode is no longer just a preference; it's a standard.</p><blockquote>"Design is not just what it looks like and feels like. Design is how it works."</blockquote>`,
        published: true,
        publishedAt: new Date(),
        tags: 'design,nextjs,ai',
        featuredImageUrl: `https://picsum.photos/seed/post${i}/800/400`,
    }))

    for (const post of posts) {
        await prisma.post.upsert({
            where: { slug: post.slug },
            update: {},
            create: post,
        })
    }

    // Seed Projects
    const projects = Array.from({ length: 6 }).map((_, i) => ({
        title: `Project ${i + 1}: AI Dashboard`,
        description: 'A comprehensive analytics dashboard for AI model performance monitoring.',
        imageUrl: `https://picsum.photos/seed/project${i}/600/400`,
        linkUrl: 'https://github.com',
        order: i,
    }))

    for (const project of projects) {
        await prisma.project.create({
            data: project,
        })
    }

    // Seed Ebooks
    const ebooks = Array.from({ length: 8 }).map((_, i) => ({
        title: `Mastering Next.js 15 - Vol ${i + 1}`,
        description: 'The ultimate guide to building high-performance web applications with the App Router.',
        coverImageUrl: `https://picsum.photos/seed/ebook${i}/300/450`,
        buyUrl: 'https://gumroad.com',
        order: i,
    }))

    for (const ebook of ebooks) {
        await prisma.ebook.create({
            data: ebook,
        })
    }

    console.log('Seeding finished.')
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
