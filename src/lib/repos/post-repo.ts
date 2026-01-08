import { prisma } from "@/lib/db/prisma";
import { Prisma, Post } from "@prisma/client";

export class PostRepository {
    async getPublishedPosts(page: number = 1, limit: number = 9) {
        const skip = (page - 1) * limit;

        const [posts, total] = await Promise.all([
            prisma.post.findMany({
                where: { published: true },
                orderBy: { publishedAt: "desc" },
                skip,
                take: limit,
                select: {
                    id: true,
                    slug: true,
                    title: true,
                    excerpt: true,
                    featuredImageUrl: true,
                    publishedAt: true,
                    tags: true,
                },
            }),
            prisma.post.count({ where: { published: true } }),
        ]);

        return {
            posts,
            total,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
        };
    }

    async getPostBySlug(slug: string) {
        return prisma.post.findUnique({
            where: { slug },
        });
    }

    async getPostById(id: string) {
        return prisma.post.findUnique({
            where: { id },
        });
    }

    async getRecentPosts(limit: number = 6) {
        return prisma.post.findMany({
            where: { published: true },
            orderBy: { publishedAt: "desc" },
            take: limit,
            select: {
                id: true,
                slug: true,
                title: true,
                excerpt: true,
                featuredImageUrl: true,
                publishedAt: true,
                tags: true,
            },
        });
    }

    async getAllPosts(page: number = 1, limit: number = 10, search?: string) {
        const skip = (page - 1) * limit;
        const where: Prisma.PostWhereInput = search
            ? {
                OR: [
                    { title: { contains: search } }, // Implicit mode: insensitive if db collation supports it, strict otherwise. Prisma generic recommendation.
                    { slug: { contains: search } },
                ],
            }
            : {};

        const [posts, total] = await Promise.all([
            prisma.post.findMany({
                where,
                orderBy: { updatedAt: "desc" },
                skip,
                take: limit,
            }),
            prisma.post.count({ where }),
        ]);

        return { posts, total, totalPages: Math.ceil(total / limit) };
    }

    async createPost(data: Prisma.PostCreateInput) {
        return prisma.post.create({ data });
    }

    async updatePost(id: string, data: Prisma.PostUpdateInput) {
        return prisma.post.update({
            where: { id },
            data,
        });
    }

    async deletePost(id: string) {
        return prisma.post.delete({ where: { id } });
    }

    async getRelatedPosts(slug: string, tagString?: string | null, limit: number = 3) {
        if (!tagString) return [];
        const tags = tagString.split(',').map(t => t.trim()).filter(Boolean);
        if (tags.length === 0) return [];

        return prisma.post.findMany({
            where: {
                published: true,
                slug: { not: slug },
                OR: tags.map(tag => ({
                    tags: { contains: tag }
                }))
            },
            take: limit,
            select: {
                id: true,
                slug: true,
                title: true,
                featuredImageUrl: true,
                publishedAt: true
            }
        })
    }
}

export const postRepo = new PostRepository();
