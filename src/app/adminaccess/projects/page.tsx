import { projectRepo } from "@/lib/repos/portfolio-repo";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Plus, Edit, Trash2, FolderOpen, ArrowLeft } from "lucide-react";
import { deleteProjectAction } from "./actions";
import Image from "next/image";

export const revalidate = 0;

export default async function AdminProjectsPage() {
    const projects = await projectRepo.getAllProjects();

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Projects</h1>
                    <p className="text-muted-foreground">Manage your portfolio items. Total: {projects.length}</p>
                </div>
                <Button asChild>
                    <Link href="/adminaccess/projects/new">
                        <Plus className="mr-2 h-4 w-4" /> New Project
                    </Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div key={project.id} className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/50">
                        <div className="relative h-40 w-full overflow-hidden bg-muted">
                            {project.imageUrl ? (
                                <Image
                                    src={project.imageUrl}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">No Image</div>
                            )}
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold mb-2 truncate">{project.title}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{project.description}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">Order: {project.order}</span>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="icon" asChild>
                                        <Link href={`/adminaccess/projects/${project.id}/edit`}>
                                            <Edit className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <form action={async () => {
                                        "use server";
                                        await deleteProjectAction(project.id);
                                    }}>
                                        <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {projects.length === 0 && (
                    <div className="col-span-full py-20 text-center text-muted-foreground border-2 border-dashed border-border rounded-xl">
                        No projects found.
                    </div>
                )}
            </div>
        </div>
    );
}
