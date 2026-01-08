import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Start custom seeding...')

    // Seed Projects
    const projects = [
        {
            title: 'AI Image Generator',
            description: 'A cutting-edge AI platform that generates high-quality images from text prompts using DALL-E and Midjourney APIs.',
            imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1632&auto=format&fit=crop',
            linkUrl: 'https://github.com/example/ai-gen',
            order: 1,
        },
        {
            title: 'Portfolio Website v3',
            description: 'A modern, premium portfolio website built with Next.js 15, Framer Motion, and Tailwind CSS v4.',
            imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1510&auto=format&fit=crop',
            linkUrl: 'https://github.com/example/portfolio',
            order: 2,
        },
        {
            title: 'E-commerce Dashboard',
            description: 'A comprehensive admin dashboard for managing products, orders, and customers with real-time analytics.',
            imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1426&auto=format&fit=crop',
            linkUrl: 'https://github.com/example/ecommerce-admin',
            order: 3,
        }
    ]

    for (const project of projects) {
        await prisma.project.create({
            data: project,
        })
    }
    console.log(`Created ${projects.length} projects.`)

    // Seed Articles (Posts)
    const posts = [
        {
            slug: 'exploring-nextjs-15-features',
            title: 'Exploring Next.js 15 Features',
            excerpt: 'Dive deep into the new features of Next.js 15, including improved caching, React 19 support, and more.',
            contentHtml: '<p>Next.js 15 brings a host of new features that make web development even faster and more efficient.</p><h2>React 19 Support</h2><p>Full support for React 19 means better performance and new hooks.</p>',
            published: true,
            publishedAt: new Date(),
            tags: 'nextjs,react,webdev',
            featuredImageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1470&auto=format&fit=crop',
        },
        {
            slug: 'mastering-css-in-2026',
            title: 'Mastering CSS in 2026',
            excerpt: 'The CSS landscape is changing. Learn how to master modern CSS techniques like container queries and subgrid.',
            contentHtml: '<p>CSS has come a long way. In 2026, we have tools that were once thought impossible.</p><h2>Container Queries</h2><p>Designing components that adapt to their container, not just the viewport.</p>',
            published: true,
            publishedAt: new Date(),
            tags: 'css,design,frontend',
            featuredImageUrl: 'https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?q=80&w=1471&auto=format&fit=crop',
        },
        {
            slug: 'the-rise-of-agentic-ai',
            title: 'The Rise of Agentic AI',
            excerpt: 'How AI agents are transforming the way we work and build software in 2026.',
            contentHtml: '<p>AI is no longer just a chatbot. It\'s becoming an agent that can execute tasks autonomously.</p><h2>Autonomy and Action</h2><p>Agents can now use tools, browse the web, and write code.</p>',
            published: true,
            publishedAt: new Date(),
            tags: 'ai,agents,future',
            featuredImageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1632&auto=format&fit=crop',
        }
    ]

    for (const post of posts) {
        await prisma.post.upsert({
            where: { slug: post.slug },
            update: {},
            create: post,
        })
    }
    console.log(`Created/Updated ${posts.length} articles.`)

    console.log('Custom seeding finished.')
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
