import { BlogLanding } from "./_components/blog-landing";
import { blogMetadata } from "@/lib/blog/metadata";
export const metadata = blogMetadata("ar");
export default function Page() { return <BlogLanding language="ar" />; }
