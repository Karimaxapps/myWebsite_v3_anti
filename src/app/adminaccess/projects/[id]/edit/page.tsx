import { projectRepo } from "@/lib/repos/portfolio-repo";
import { ProjectEditor } from "../../ProjectEditor";
import { notFound } from "next/navigation";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await (await projectRepo.getAllProjects()).find(p => p.id === id);

    // Note: I should probably add a getProjectById to projectRepo, 
    // but for now I'll find it in the list to avoid changing the repo if not necessary.
    // Actually, I'll check if I can add getProjectById later.

    if (!project) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <ProjectEditor project={project} />
        </div>
    );
}
