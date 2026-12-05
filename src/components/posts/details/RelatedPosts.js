import Link from "next/link";

import { LuArrowLeft, LuMegaphone } from "react-icons/lu";

import PostCard from "../PostCard";

function RelatedPosts({ posts }) {
  if (!posts.length) return null;

  return (
    <section className="flex min-w-0 flex-col gap-5 border-t border-border pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <LuMegaphone className="size-5" />
          </div>

          <h2 className="text-lg font-bold">آگهی‌های مشابه</h2>
        </div>

        <Link
          href="/posts"
          className="flex items-center gap-2 text-xs font-medium text-primary sm:text-sm"
        >
          مشاهده همه
          <LuArrowLeft className="size-4" />
        </Link>
      </div>

      <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

export default RelatedPosts;
