"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save, ArrowLeft } from "lucide-react";
import Link from 'next/link';
import { createProjectAction, updateProjectAction } from "./actions";

type ProjectEditorProps = {
    project?: any;
};

export function ProjectEditor({ project }: ProjectEditorProps) {
    const [saving, setSaving] = useState(false);
    const router = useRouter();

    const defaultValues = project ? {
        title: project.title,
        description: project.description,
        imageUrl: project.imageUrl || "",
        linkUrl: project.linkUrl || "",
        order: project.order || 0,
    } : {
        title: "",
        description: "",
        imageUrl: "",
        linkUrl: "",
        order: 0,
    };

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues
    });

    const onSubmit = async (data: any) => {
        setSaving(true);
        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => formData.append(key, data[key]));

            if (project) {
                await updateProjectAction(project.id, formData);
            } else {
                await createProjectAction(formData);
            }
        } catch (e) {
            console.error(e);
            alert("Error saving project");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/adminaccess/projects"><ArrowLeft className="h-4 w-4" /></Link>
                    </Button>
                    <h1 className="text-2xl font-bold">{project ? "Edit Project" : "New Project"}</h1>
                </div>
                <Button type="submit" disabled={saving}>
                    {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    Save Project
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Title</label>
                        <Input {...register("title", { required: true })} placeholder="Project Title" className="text-lg font-semibold" />
                        {errors.title && <span className="text-xs text-destructive">Title is required</span>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Textarea {...register("description", { required: true })} placeholder="Describe the project..." rows={8} />
                        {errors.description && <span className="text-xs text-destructive">Description is required</span>}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="p-6 bg-card border border-border rounded-xl space-y-4">
                        <h3 className="font-semibold mb-4">Project Details</h3>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Image URL</label>
                            <Input {...register("imageUrl")} placeholder="https://..." />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Project Link (External)</label>
                            <Input {...register("linkUrl")} placeholder="https://..." />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Display Order</label>
                            <Input {...register("order", { valueAsNumber: true })} type="number" />
                            <p className="text-xs text-muted-foreground">Lower numbers appear first.</p>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
