import { prisma } from "@/lib/db/prisma";
import { Prisma } from "@prisma/client";

export class ProjectRepository {
    async getAllProjects() {
        return prisma.project.findMany({
            orderBy: { order: "asc" },
        });
    }

    async createProject(data: Prisma.ProjectCreateInput) {
        return prisma.project.create({ data });
    }

    async updateProject(id: string, data: Prisma.ProjectUpdateInput) {
        return prisma.project.update({ where: { id }, data });
    }

    async deleteProject(id: string) {
        return prisma.project.delete({ where: { id } });
    }
}

export const projectRepo = new ProjectRepository();

export class EbookRepository {
    async getAllEbooks() {
        return prisma.ebook.findMany({
            orderBy: { order: "asc" }
        });
    }

    async createEbook(data: Prisma.EbookCreateInput) {
        return prisma.ebook.create({ data })
    }

    // Add more as needed
}

export const ebookRepo = new EbookRepository();
