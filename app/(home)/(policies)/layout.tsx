import { BlogShell } from "../blog/_components/blog-shell";
import "../blog/blog.css";
import "../blog/blog-nav.css";
export default function PoliciesLayout({ children }: { children: React.ReactNode }) { return <BlogShell>{children}</BlogShell>; }
