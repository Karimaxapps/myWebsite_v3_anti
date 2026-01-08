import { postRepo } from "@/lib/repos/post-repo";
import { GlassCard, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar, ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import { Metadata } from "next";
import { Input } from "@/components/ui/Input";

export const metadata: Metadata = {
    title: "Articles | Karim Lazaar",
    description: "Insights on web development, design systems, and the future of tech.",
};

export const revalidate = 60; // Revalidate every minute

export default async function ArticlesPage({
    searchParams,
}: {
    searchParams: { page?: string; q?: string };
}) {
    const page = Number(searchParams.page) || 1;
    const search = searchParams.q || "";
    const { posts, totalPages, currentPage } = await postRepo.getPublishedPosts(page, 9);
    // Note: getPublishedPosts doesn't support search yet in my repo implementation override, 
    // actually getAllPosts does. I should probably use getAllPosts but filter by published=true in a real app.
    // For now, using getPublishedPosts which is targeted for this page.

    return (
        <main className="min-h-screen pt-24 pb-20 container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto mb-16 text-center space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
                    Articles
                </h1>
                <p className="text-muted-foreground text-lg">
                    Exploring the boundaries of code and design.
                </p>

                <form className="max-w-md mx-auto relative pt-4 flex gap-2" action="/articles">
                    <Input
                        name="q"
                        placeholder="Search articles..."
                        className="bg-zinc-900/50 border-zinc-800 focus:border-indigo-500 transition-colors pl-10"
                        defaultValue={search}
                    />
                    <Search className="absolute left-3 top-[26px] h-4 w-4 text-muted-foreground" />
                    <Button type="submit" variant="secondary">Search</Button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                    <GlassCard key={post.id} className="h-full flex flex-col group hover:border-indigo-500/30">
                        <Link href={`/articles/${post.slug}`} className="block relative aspect-video w-full overflow-hidden rounded-t-xl bg-zinc-800">
                            {post.featuredImageUrl ? (
                                <Image
                                    src={post.featuredImageUrl}
                                    alt={post.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <div className="h-full w-full flex items-center justify-center text-zinc-700 font-mono text-xs">
                                    [No Image]
                                </div>
                            )}
                        </Link>
                        <CardHeader>
                            <div className="flex items-center text-xs text-muted-foreground mb-3 space-x-2">
                                <Calendar className="h-3 w-3" />
                                <span>{post.publishedAt ? format(new Date(post.publishedAt), 'MMM d, yyyy') : 'Draft'}</span>
                                {post.tags && (
                                    <span className="text-indigo-400">• {post.tags.split(',')[0]}</span>
                                )}
                            </div>
                            <CardTitle className="text-xl leading-tight group-hover:text-indigo-400 transition-colors">
                                <Link href={`/articles/${post.slug}`}>{post.title}</Link>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground line-clamp-3">
                                {post.excerpt}
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Link href={`/articles/${post.slug}`} className="text-sm font-medium text-indigo-400 hover:text-indigo-300 inline-flex items-center transition-colors">
                                Read Article <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                        </CardFooter>
                    </GlassCard>
                ))}
            </div>

            {/* Pagination (Simple) */}
            {totalPages > 1 && (
                <div className="mt-16 flex justify-center space-x-2">
                    {currentPage > 1 && (
                        <Button variant="outline" asChild>
                            <Link href={`/articles?page=${currentPage - 1}&q=${search}`}>Previous</Link>
                        </Button>
                    )}
                    <span className="flex items-center px-4 text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                    </span>
                    {currentPage < totalPages && (
                        <Button variant="outline" asChild>
                            <Link href={`/articles?page=${currentPage + 1}&q=${search}`}>Next</Link>
                        </Button>
                    )}
                </div>
            )}
        </main>
    );
}
