import { ArticleEditor } from "../../ArticleEditor";
import { postRepo } from "@/lib/repos/post-repo";
import { notFound } from "next/navigation";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = await postRepo.getPostById(id);

    if (!post) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <ArticleEditor post={post} />
        </div>
    );
}
