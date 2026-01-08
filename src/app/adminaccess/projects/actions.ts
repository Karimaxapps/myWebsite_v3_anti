"use server";

import { projectRepo } from "@/lib/repos/portfolio-repo";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const projectSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    imageUrl: z.string().optional(),
    linkUrl: z.string().optional(),
    order: z.number().int().default(0),
});

export async function createProjectAction(formData: FormData) {
    const data = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        imageUrl: formData.get("imageUrl") as string || undefined,
        linkUrl: formData.get("linkUrl") as string || undefined,
        order: parseInt(formData.get("order") as string || "0"),
    };

    const validated = projectSchema.safeParse(data);
    if (!validated.success) {
        return { error: validated.error.flatten().fieldErrors };
    }

    await projectRepo.createProject(validated.data);
    revalidatePath("/adminaccess/projects");
    revalidatePath("/");
    redirect("/adminaccess/projects");
}

export async function updateProjectAction(id: string, formData: FormData) {
    const data = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        imageUrl: formData.get("imageUrl") as string || undefined,
        linkUrl: formData.get("linkUrl") as string || undefined,
        order: parseInt(formData.get("order") as string || "0"),
    };

    const validated = projectSchema.safeParse(data);
    if (!validated.success) {
        return { error: validated.error.flatten().fieldErrors };
    }

    await projectRepo.updateProject(id, validated.data);
    revalidatePath("/adminaccess/projects");
    revalidatePath("/");
    redirect("/adminaccess/projects");
}

export async function deleteProjectAction(id: string) {
    await projectRepo.deleteProject(id);
    revalidatePath("/adminaccess/projects");
    revalidatePath("/");
}
