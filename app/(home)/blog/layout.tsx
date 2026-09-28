import { BlogShell } from "./_components/blog-shell";
import "./blog.css";
export default function BlogLayout({ children }: { children: React.ReactNode }) { return <BlogShell>{children}</BlogShell>; }
