"use client";

import dynamic from "next/dynamic";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea"; // Wait, I have Textarea component? Yes.
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save, ArrowLeft } from "lucide-react";
import Link from 'next/link';
import { savePostAction } from "./actions"; // Will create

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "react-quill-new/dist/quill.snow.css";

type ArticleEditorProps = {
    post?: any; // Type accurately if possible, but Post model is fine
};

export function ArticleEditor({ post }: ArticleEditorProps) {
    const [saving, setSaving] = useState(false);
    const router = useRouter();

    // Default values
    const defaultValues = post ? {
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt || "",
        contentHtml: post.contentHtml || "",
        featuredImageUrl: post.featuredImageUrl || "",
        tags: post.tags || "",
        published: post.published || false
    } : {
        title: "",
        slug: "",
        excerpt: "",
        contentHtml: "",
        featuredImageUrl: "",
        tags: "",
        published: false
    };

    const { register, control, handleSubmit, watch, setValue } = useForm({
        defaultValues
    });

    // Auto-slug generator (simple)
    const title = watch("title");
    /* 
    // Optional: auto-update slug when title changes if it's new
    useEffect(() => {
        if (!post && title) {
            setValue("slug", title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""));
        }
    }, [title]); 
    */

    const onSubmit = async (data: any) => {
        setSaving(true);
        try {
            const result = await savePostAction(data);
            if (result.success) {
                router.push("/adminaccess");
                router.refresh(); // Refresh server components
            } else {
                alert("Error saving: " + result.error);
            }
        } catch (e) {
            alert("Error saving post");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/adminaccess"><ArrowLeft className="h-4 w-4" /></Link>
                    </Button>
                    <h1 className="text-2xl font-bold">{post ? "Edit Article" : "New Article"}</h1>
                </div>
                <div className="flex items-center space-x-4">
                    <label className="flex items-center space-x-2 text-sm font-medium cursor-pointer">
                        <input type="checkbox" {...register("published")} className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                        <span>Published</span>
                    </label>
                    <Button type="submit" disabled={saving}>
                        {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        Save
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Title</label>
                        <Input {...register("title", { required: true })} placeholder="Article Title" className="text-lg font-semibold" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Content</label>
                        <div className="bg-white text-black rounded-md overflow-hidden min-h-[400px]">
                            <Controller
                                name="contentHtml"
                                control={control}
                                render={({ field }) => (
                                    <ReactQuill
                                        theme="snow"
                                        value={field.value}
                                        onChange={field.onChange}
                                        className="h-[350px]"
                                        modules={{
                                            toolbar: [
                                                [{ 'header': [1, 2, 3, false] }],
                                                ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                                                [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                                                ['link', 'image', 'code-block'],
                                                ['clean']
                                            ],
                                        }}
                                    />
                                )}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Excerpt</label>
                        <Textarea {...register("excerpt")} placeholder="Short summary for cards and SEO..." rows={3} />
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="p-6 bg-card border border-border rounded-xl space-y-4">
                        <h3 className="font-semibold mb-4">Settings</h3>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Slug</label>
                            <Input {...register("slug", { required: true })} placeholder="article-slug" />
                            <p className="text-xs text-muted-foreground">URL friendly identifier.</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Featured Image URL</label>
                            <Input {...register("featuredImageUrl")} placeholder="https://..." />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Tags</label>
                            <Input {...register("tags")} placeholder="Next.js, React, Tutorial" />
                            <p className="text-xs text-muted-foreground">Comma separated.</p>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
