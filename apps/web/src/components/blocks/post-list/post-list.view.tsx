import { useContext } from "react";
import { PostList as Posts } from "@/routes/_site/-lib/post-article";
import { PageContext } from "../page-context";
import type { BlockViewProps } from "../view-kit";

// The posts come with the page (blockData)
export function PostList({ block }: BlockViewProps) {
  const posts = useContext(PageContext).blockData[block.id]?.posts ?? [];
  return posts.length ? <Posts posts={posts} /> : null;
}
