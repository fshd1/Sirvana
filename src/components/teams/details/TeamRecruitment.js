import Link from "next/link";

import { LuMegaphone, LuSearch, LuArrowLeft } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";
import PostCard from "../../posts/PostCard";

function TeamRecruitment({ posts }) {
  return (
    <ProfilePanel title="آگهی‌های جذب بازیکن" icon={LuMegaphone}>
      {posts.length > 0 ? (
        <div className="grid min-w-0 gap-4 xl:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-52 flex-col items-center justify-center gap-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-surface-elevated text-muted">
            <LuMegaphone className="size-7" />
          </div>

          <h3 className="text-sm font-bold">آگهی جذبی وجود ندارد</h3>

          <p className="text-xs leading-7 text-muted">
            این تیم در حال حاضر آگهی جذب بازیکن ثبت نکرده است.
          </p>

          <Link
            href="/posts"
            className="flex items-center gap-2 text-sm text-primary hover:text-primary-hover"
          >
            <LuSearch className="size-4" />
            مشاهده سایر آگهی‌ها
            <LuArrowLeft className="size-4" />
          </Link>
        </div>
      )}
    </ProfilePanel>
  );
}

export default TeamRecruitment;
