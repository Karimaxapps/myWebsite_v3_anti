import { postRepo } from "@/lib/repos/post-repo";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Plus, Edit, Trash2, LogOut, FileText, FolderOpen } from "lucide-react";
import { logoutAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import { Post } from "@prisma/client";

export const revalidate = 0; // Dynamic

export default async function AdminDashboard({ searchParams }: { searchParams: { q?: string; page?: string } }) {
    const page = Number(searchParams.page) || 1;
    const search = searchParams.q || "";
    const { posts, total } = await postRepo.getAllPosts(page, 20, search);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Posts</h1>
                    <p className="text-muted-foreground">Manage your blog content. Total: {total}</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/adminaccess/projects">
                            <FolderOpen className="mr-2 h-4 w-4" /> Manage Projects
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href="/adminaccess/articles/new">
                            <Plus className="mr-2 h-4 w-4" /> New Article
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="rounded-md border border-border bg-card">
                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm text-left">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Title</th>
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Status</th>
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Date</th>
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {posts.map((post: Post) => (
                                <tr key={post.id} className="border-b transition-colors hover:bg-muted/50">
                                    <td className="p-4 align-middle font-medium">
                                        <Link href={`/adminaccess/articles/${post.id}/edit`} className="hover:underline">
                                            {post.title}
                                        </Link>
                                        <div className="text-xs text-muted-foreground/60 font-mono mt-1">/{post.slug}</div>
                                    </td>
                                    <td className="p-4 align-middle">
                                        {post.published ? (
                                            <span className="inline-flex items-center rounded-full border border-green-500/30 bg-green-500/10 px-2.5 py-0.5 text-xs font-semibold text-green-500 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                                Published
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-full border border-yellow-500/30 bg-yellow-500/10 px-2.5 py-0.5 text-xs font-semibold text-yellow-500 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                                Draft
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-4 align-middle">
                                        {format(new Date(post.updatedAt), "MMM d, yyyy")}
                                    </td>
                                    <td className="p-4 align-middle text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link href={`/adminaccess/articles/${post.id}/edit`}>
                                                    <Edit className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            {/* Delete Form - could be component */}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
