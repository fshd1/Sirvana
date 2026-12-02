import Image from "next/image";
import Link from "next/link";

import { LuCalendarDays, LuCamera, LuMapPin, LuPencil } from "react-icons/lu";

import { FaDiscord, FaSteam } from "react-icons/fa";

function ProfileHeader({ profile }) {
  return (
    <section className="relative flex min-w-0 flex-col gap-6 py-8 lg:min-h-72 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex min-w-0 flex-col items-center gap-5 sm:flex-row sm:items-end">
        <div className="relative size-32 shrink-0 rounded-3xl border-2 border-primary/50 bg-surface shadow-xl sm:size-40 lg:size-44">
          <Image
            src={profile.avatar}
            alt={`آواتار ${profile.username}`}
            fill
            sizes="(min-width: 1024px) 176px, 128px"
            className="rounded-[22px] object-cover"
          />

          <button
            type="button"
            disabled
            aria-label="تغییر تصویر پروفایل"
            className="absolute bottom-2 right-2 flex size-9 items-center justify-center rounded-lg bg-black/70 text-white backdrop-blur-md"
          >
            <LuCamera className="size-5" />
          </button>
        </div>

        <div className="flex min-w-0 flex-col gap-3 text-center sm:text-start">
          <h1
            dir="ltr"
            className="break-all text-2xl font-black text-white sm:text-right md:text-4xl"
          >
            {profile.username}
          </h1>

          <p className="flex items-center justify-center gap-2 text-sm text-white/70 sm:justify-start">
            <LuCalendarDays className="size-4" />
            عضو از {profile.joinedAt}
          </p>

          <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
            {profile.location && (
              <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs text-white backdrop-blur-md">
                <LuMapPin className="size-4 text-rose-400" />
                {profile.location}
              </span>
            )}

            {profile.contacts.steam && (
              <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs text-white backdrop-blur-md">
                <FaSteam className="size-4" />
                Steam
              </span>
            )}

            {profile.contacts.discord && (
              <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs text-indigo-400 backdrop-blur-md">
                <FaDiscord className="size-4" />
                Discord
              </span>
            )}
          </div>
        </div>
      </div>

      <Link
        href="/profile/edit"
        prefetch={false}
        className="flex h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl border border-primary bg-black/30 px-5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-primary/20 lg:w-auto"
      >
        <LuPencil className="size-5" />
        ویرایش پروفایل
      </Link>
    </section>
  );
}

export default ProfileHeader;
