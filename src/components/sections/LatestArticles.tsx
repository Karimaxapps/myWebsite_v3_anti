import { postRepo } from "@/lib/repos/post-repo";
import { GlassCard, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar, ArrowRight } from "lucide-react";
import Image from "next/image";

export async function LatestArticles() {
    const posts = await postRepo.getRecentPosts(6);

    return (
        <section id="articles" className="py-24 bg-zinc-900/20 border-y border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="text-indigo-400 font-mono text-xs mb-2 tracking-widest uppercase">Writing</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest Insights</h2>
                    <p className="text-muted-foreground max-w-2xl">
                        Thoughts on development, design, and the future of the web.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <Link key={post.id} href={`/articles/${post.slug}`} className="group block h-full">
                            <GlassCard className="h-full hover:bg-zinc-800/80 transition-all hover:border-indigo-500/20">
                                <div className="relative h-48 w-full overflow-hidden rounded-t-xl bg-zinc-800">
                                    {post.featuredImageUrl ? (
                                        <Image
                                            src={post.featuredImageUrl}
                                            alt={post.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-zinc-700 text-xs">
                                            NO IMAGE
                                        </div>
                                    )}
                                </div>
                                <CardHeader>
                                    <div className="flex items-center text-xs text-muted-foreground mb-2 space-x-2">
                                        <Calendar className="h-3 w-3" />
                                        <span>{post.publishedAt ? format(new Date(post.publishedAt), 'MMM d, yyyy') : 'Draft'}</span>
                                    </div>
                                    <CardTitle className="text-xl leading-tight group-hover:text-indigo-400 transition-colors">
                                        {post.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                </CardContent>
                                <CardFooter className="mt-auto pt-0">
                                    <span className="text-sm text-indigo-400 flex items-center opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                                        Read Article <ArrowRight className="ml-1 h-3 w-3" />
                                    </span>
                                </CardFooter>
                            </GlassCard>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Button variant="default" size="lg" asChild>
                        <Link href="/articles">View All Articles</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
