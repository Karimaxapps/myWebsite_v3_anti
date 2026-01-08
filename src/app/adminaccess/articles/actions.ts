"use server";

import { postRepo } from "@/lib/repos/post-repo";
import { revalidatePath } from "next/cache";

export async function savePostAction(data: any) {
    // Validate? Basic validation.
    if (!data.title || !data.slug) {
        return { success: false, error: "Title and Slug are required" };
    }

    try {
        if (data.id) {
            // Update
            await postRepo.updatePost(data.id, {
                title: data.title,
                slug: data.slug,
                excerpt: data.excerpt,
                contentHtml: data.contentHtml,
                featuredImageUrl: data.featuredImageUrl,
                tags: data.tags,
                published: data.published
            });
        } else {
            // Create
            await postRepo.createPost({
                title: data.title,
                slug: data.slug,
                excerpt: data.excerpt || "",
                contentHtml: data.contentHtml || "",
                featuredImageUrl: data.featuredImageUrl || null,
                tags: data.tags || null,
                published: data.published || false
            });
        }

        revalidatePath("/articles");
        revalidatePath("/adminaccess");
        revalidatePath(`/articles/${data.slug}`);

        return { success: true };
    } catch (e: any) {
        console.error("Save Error:", e);
        // Check for unique constraint on slug
        if (e.code === 'P2002') {
            return { success: false, error: "Slug must be unique" };
        }
        return { success: false, error: e.message || "Failed to save" };
    }
}
