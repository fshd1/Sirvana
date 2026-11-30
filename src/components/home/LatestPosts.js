import Link from "next/link";
import { LuMegaphone } from "react-icons/lu";

import { LuChevronLeft } from "react-icons/lu";
import { mockPosts, mockPostsNow } from "../data/MockPosts";
import Card from "../ui/Card";
import LatestPostCard from "./LatestPostCard";

function LatestPosts() {
  return (
    <Card className="flex h-full flex-col gap-4">
      {/* Section Header */}
      <div className="flex items-center gap-2 border-b border-border pb-4">
        <LuMegaphone
          className="size-6 md:size-7 text-primary"
          aria-hidden="true"
        />

        <h2 className="text-base md:text-lg font-bold">
          آخرین آگهی‌های هم‌تیمی
        </h2>
      </div>

      {/* Posts List */}
      <div className="flex flex-1 flex-col gap-3">
        {mockPosts.map((post) => (
          <LatestPostCard key={post.id} post={post} now={mockPostsNow} />
        ))}
      </div>

      {/* View All Posts */}
      <Link
        href="/posts"
        prefetch={false}
        className="flex items-center justify-center gap-2 rounded-xl border border-muted px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary"
      >
        مشاهده همه آگهی‌ها
        <LuChevronLeft className="size-5" aria-hidden="true" />
      </Link>
    </Card>
  );
}

export default LatestPosts;
