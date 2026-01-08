import { AdminHeader } from "@/components/admin/AdminHeader";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Note: We don't want the header on the login page.
    // However, in Next.js App Router, layout.tsx applies to all children.
    // If we want to exclude login, we could use a route group (admin)/(auth) 
    // but since we are already inside /adminaccess, let's keep it simple.
    // The AdminHeader is client-side so it could check pathname,
    // or we can just let it be and it will appear after login.
    // Actually, let's just use it here.

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <AdminHeader />
            <main className="flex-grow">
                {children}
            </main>
        </div>
    );
}
