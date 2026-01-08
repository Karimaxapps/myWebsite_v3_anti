import { postRepo } from "@/lib/repos/post-repo";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import { format } from "date-fns";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Contact } from "@/components/sections/Contact";
import { GlassCard } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Twitter, Linkedin, Facebook } from "lucide-react";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = await postRepo.getPostBySlug(slug);
    if (!post) return { title: "Article Not Found" };

    return {
        title: `${post.title} | Karim Lazaar`,
        description: post.excerpt,
        openGraph: {
            type: "article",
            title: post.title,
            description: post.excerpt || "",
            images: post.featuredImageUrl ? [post.featuredImageUrl] : [],
            publishedTime: post.publishedAt?.toISOString(),
            tags: post.tags ? post.tags.split(',') : [],
        },
    };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await postRepo.getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const relatedPosts = await postRepo.getRelatedPosts(post.slug, post.tags);

    return (
        <div className="min-h-screen pt-24 pb-12">
            {/* Featured Image Header */}
            {post.featuredImageUrl && (
                <div className="relative w-full h-[40vh] md:h-[50vh] mb-12">
                    <Image
                        src={post.featuredImageUrl}
                        alt={post.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 md:px-6 pb-12">
                        <div className="max-w-3xl">
                            <div className="flex items-center space-x-4 mb-4">
                                <span className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wide border border-indigo-500/20">
                                    {post.tags?.split(',')[0]}
                                </span>
                                <span className="text-zinc-400 text-sm">
                                    {post.publishedAt ? format(new Date(post.publishedAt), 'MMMM d, yyyy') : 'Draft'}
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
                                {post.title}
                            </h1>
                        </div>
                    </div>
                </div>
            )}

            {!post.featuredImageUrl && (
                <div className="container mx-auto px-4 md:px-6 pt-12 pb-12">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">{post.title}</h1>
                    <div className="h-px w-full bg-white/10 mb-8" />
                </div>
            )}

            <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-[1fr_300px] gap-12">
                {/* Main Content */}
                <article className="prose prose-invert prose-lg max-w-none">
                    <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

                    <div className="mt-12 pt-8 border-t border-white/10">
                        <h3 className="text-lg font-semibold text-white mb-4">Share this article</h3>
                        <div className="flex space-x-2">
                            <Button size="sm" variant="outline" className="rounded-full">
                                <Twitter className="h-4 w-4 mr-2" /> Twitter
                            </Button>
                            <Button size="sm" variant="outline" className="rounded-full">
                                <Linkedin className="h-4 w-4 mr-2" /> LinkedIn
                            </Button>
                            <Button size="sm" variant="outline" className="rounded-full">
                                <Facebook className="h-4 w-4 mr-2" /> Facebook
                            </Button>
                        </div>
                    </div>
                </article>

                {/* Sidebar */}
                <aside className="space-y-8">
                    {/* AdSense Slot */}
                    <div className="w-full bg-zinc-900 border dashed border-zinc-800 h-[250px] flex items-center justify-center text-zinc-600 rounded-lg">
                        <span className="text-xs uppercase tracking-widest">AdSense Slot</span>
                        {/* <ins ... /> code would go here */}
                    </div>

                    {/* Related Posts */}
                    {relatedPosts.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Related Articles</h3>
                            <div className="space-y-4">
                                {relatedPosts.map(rp => (
                                    <Link key={rp.id} href={`/articles/${rp.slug}`} className="block group">
                                        <div className="flex space-x-4">
                                            <div className="relative w-20 h-20 rounded-md overflow-hidden bg-zinc-800 flex-shrink-0">
                                                {rp.featuredImageUrl && (
                                                    <Image src={rp.featuredImageUrl} alt={rp.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="font-medium group-hover:text-indigo-400 transition-colors line-clamp-2 text-sm">{rp.title}</h4>
                                                <span className="text-xs text-muted-foreground mt-1 block">
                                                    {rp.publishedAt && format(new Date(rp.publishedAt), 'MMM d, yyyy')}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Newsletter / CTA */}
                    <GlassCard className="p-6 bg-gradient-to-br from-indigo-900/20 to-purple-900/20">
                        <h3 className="font-bold mb-2">Build Better Software</h3>
                        <p className="text-sm text-muted-foreground mb-4">Subscribe for weekly tips and tricks.</p>
                        <Input placeholder="Email address" className="bg-background/50 mb-2" />
                        <Button className="w-full">Subscribe</Button>
                    </GlassCard>
                </aside>
            </div>

            <div className="mt-20">
                <Contact />
            </div>
        </div>
    );
}
