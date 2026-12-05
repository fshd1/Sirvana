import Image from "next/image";
import Link from "next/link";

import { LuArrowLeft, LuUserRound, LuUsers } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

function PostDetailsAuthor({ post }) {
  const isLft = post.type === "lft";

  return (
    <ProfilePanel title="منتشرکننده آگهی" icon={LuUserRound}>
      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex items-center gap-4">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-border">
            <Image
              src={post.avatar}
              alt={post.username}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <h3 className="truncate font-bold">{post.username}</h3>

            <span className="flex items-center gap-2 text-xs text-muted">
              {isLft ? (
                <LuUserRound className="size-4" />
              ) : (
                <LuUsers className="size-4" />
              )}

              {isLft ? "بازیکن سیروانا" : "منتشرکننده آگهی تیم"}
            </span>
          </div>
        </div>

        {post.playerId ? (
          <Link
            href={`/players/${post.playerId}`}
            prefetch={false}
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-border text-sm font-medium transition-colors hover:border-primary hover:text-primary"
          >
            مشاهده پروفایل بازیکن
            <LuArrowLeft className="size-4" />
          </Link>
        ) : (
          <p className="rounded-xl bg-surface-elevated p-3 text-xs leading-6 text-muted">
            اطلاعات تکمیلی تیم در حال حاضر در دسترس نیست.
          </p>
        )}
      </div>
    </ProfilePanel>
  );
}

export default PostDetailsAuthor;
