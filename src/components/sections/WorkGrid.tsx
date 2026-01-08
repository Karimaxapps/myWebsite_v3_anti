import { projectRepo } from "@/lib/repos/portfolio-repo";
import { GlassCard, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import Image from "next/image";

export async function WorkGrid() {
    const projects = await projectRepo.getAllProjects();

    return (
        <section id="work" className="py-24 container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-4">
                        Selected Work
                    </h2>
                    <p className="text-muted-foreground max-w-xl">
                        A collection of projects exploring the boundaries of design and technology.
                    </p>
                </div>
                <Button variant="default" className="group">
                    View All Projects <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <GlassCard
                        key={project.id}
                        className="group overflow-hidden hover:border-indigo-500/30 transition-colors duration-500"
                    >
                        <div className="relative h-48 w-full overflow-hidden bg-zinc-800/50">
                            {project.imageUrl ? (
                                <Image
                                    src={project.imageUrl}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-zinc-700 font-mono text-xs">
                                    [Project Image]
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        <CardHeader>
                            <CardTitle className="group-hover:text-indigo-400 transition-colors">
                                {project.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground line-clamp-3">
                                {project.description}
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Button size="sm" variant="default" className="w-full" asChild>
                                <Link href={project.linkUrl || "#"} target="_blank">
                                    View Project <ExternalLink className="ml-2 h-3 w-3" />
                                </Link>
                            </Button>
                        </CardFooter>
                    </GlassCard>
                ))}
                {projects.length === 0 && (
                    <div className="col-span-full py-20 text-center text-muted-foreground">
                        No projects found. Seed the database to see content here.
                    </div>
                )}
            </div>
        </section>
    );
}
