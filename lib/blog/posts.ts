import { comparisonPosts } from "./comparisons";
import { taxPosts } from "./taxes";
import { operationPosts } from "./operations";
import { redlinePost } from "./redline";
import { lahzaPost } from "./lahza";
export const posts = [...operationPosts, redlinePost, lahzaPost, ...comparisonPosts, ...taxPosts];
export const categories = [...new Set(posts.map((post) => post.category))];
export const getPost = (slug: string) =>
  posts.find((post) => post.slug === slug);
