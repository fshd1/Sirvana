import Image from "next/image";
import Link from "next/link";

import { LuInfo, LuCrown, LuArrowLeft } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

function TeamAbout({ team }) {
  const captain = team.members.find((member) => member.isCaptain);

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <ProfilePanel title="درباره تیم" icon={LuInfo}>
        <p className="wrap-break-word text-sm leading-8 text-muted">
          {team.bio || team.description}
        </p>
      </ProfilePanel>

      <ProfilePanel title="کاپیتان تیم" icon={LuCrown}>
        {captain ? (
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-warning/30">
                <Image
                  src={captain.avatar}
                  alt={captain.username}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <span className="truncate text-sm font-bold">
                  {captain.username}
                </span>

                <span className="flex items-center gap-2 text-xs text-warning">
                  <LuCrown className="size-4" />
                  کاپیتان تیم
                </span>
              </div>
            </div>

            <Link
              href={`/players/${captain.id}`}
              prefetch={false}
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-border text-sm transition-colors hover:border-primary hover:text-primary"
            >
              مشاهده پروفایل
              <LuArrowLeft className="size-4" />
            </Link>
          </div>
        ) : (
          <p className="text-sm text-muted">کاپیتان تیم مشخص نشده است.</p>
        )}
      </ProfilePanel>
    </div>
  );
}

export default TeamAbout;
