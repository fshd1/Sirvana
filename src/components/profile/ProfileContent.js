"use client";

import Image from "next/image";
import { useState } from "react";

import {
  LuArrowLeft,
  LuClock,
  LuMegaphone,
  LuTrophy,
  LuUsers,
} from "react-icons/lu";

import Container from "../ui/Container";

import ProfileHeader from "./ProfileHeader";
import ProfileStats from "./ProfileStats";
import ProfileTabs from "./ProfileTabs";

import Link from "next/link";

import ProfileOverview from "./ProfileOverview";

const emptyStates = {
  activities: {
    icon: LuClock,
    title: "فعالیت‌های اخیر",
    description: "فعالیتی برای نمایش وجود ندارد.",
  },
};

function ProfileEmptyState({ tab }) {
  const item = emptyStates[tab];

  if (!item) return null;

  const Icon = item.icon;

  return (
    <div className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface p-6 text-center">
      <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10">
        <Icon className="size-9 text-primary" />
      </div>

      <h2 className="text-lg font-bold">{item.title}</h2>

      <p className="text-sm text-muted">{item.description}</p>
    </div>
  );
}

function ProfileContent({ initialProfile }) {
  const [profile, setProfile] = useState(initialProfile);
  const [activeTab, setActiveTab] = useState("overview");

  function handleToggleLFT() {
    setProfile((prev) => ({
      ...prev,
      isLookingForTeam: !prev.isLookingForTeam,
    }));
  }

  return (
    <div className="relative isolate min-h-dvh">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-110 overflow-hidden lg:h-120">
        <Image
          src={profile.cover}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />

        <div className="absolute inset-0 bg-linear-to-l from-black/70 via-black/20 to-black/40" />

        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
      </div>

      <Container className="flex min-w-0 flex-col gap-5 pb-10 lg:gap-7">
        <ProfileHeader profile={profile} />

        <ProfileStats profile={profile} onToggleLFT={handleToggleLFT} />

        <ProfileTabs activeTab={activeTab} onChange={setActiveTab} />

        {activeTab === "overview" && <ProfileOverview profile={profile} />}

        {activeTab === "activities" && <ProfileEmptyState tab={activeTab} />}

        {activeTab === "teams" && (
          <section className="flex min-h-72 flex-col items-center justify-center gap-5 rounded-2xl border border-border bg-surface p-6 text-center">
            <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <LuUsers className="size-10" />
            </div>

            <h2 className="text-lg font-bold">مدیریت تیم‌های من</h2>

            <p className="max-w-md text-sm leading-8 text-muted">
              تیم‌هایی که مالک یا عضو آن‌ها هستید را مشاهده کنید و فعالیت‌های
              تیمی خود را مدیریت کنید.
            </p>

            <Link
              href="/profile/teams"
              prefetch={false}
              className="flex h-12 items-center justify-center gap-3 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              مشاهده تیم‌های من
              <LuArrowLeft className="size-5" />
            </Link>
          </section>
        )}

        {activeTab === "posts" && (
          <section
            className="flex min-h-72 flex-col
  items-center justify-center gap-5
  rounded-2xl border border-border
  bg-surface p-6 text-center"
          >
            <div
              className="flex size-20 items-center
    justify-center rounded-2xl
    bg-primary/10 text-primary"
            >
              <LuMegaphone className="size-9" />
            </div>

            <h2 className="text-lg font-bold">مدیریت آگهی‌های من</h2>

            <p
              className="max-w-md text-sm
    leading-8 text-muted"
            >
              آگهی‌های ثبت‌شده خود را مشاهده، ویرایش و مدیریت کنید و وضعیت
              درخواست‌های همکاری را بررسی کنید.
            </p>

            <Link
              href="/profile/posts"
              prefetch={false}
              className="flex h-12 items-center
      justify-center gap-2 rounded-xl
      bg-primary px-6 text-sm font-bold
      text-primary-foreground
      hover:bg-primary-hover"
            >
              مدیریت آگهی‌ها
              <LuArrowLeft className="size-5" />
            </Link>
          </section>
        )}

        {activeTab === "tournaments" && (
          <section className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <LuTrophy className="size-7" />
              </div>

              <div className="flex flex-col gap-2">
                <h2 className="text-base font-bold">تورنمنت‌های من</h2>

                <p className="text-xs leading-7 text-muted">
                  مدیریت مسابقات و مشاهده وضعیت ثبت‌نام تیم‌ها
                </p>
              </div>
            </div>

            <Link
              href="/profile/tournaments"
              className="flex min-h-12 w-fit items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary-hover"
            >
              مدیریت تورنمنت‌های من
              <LuArrowLeft className="size-5" />
            </Link>
          </section>
        )}
      </Container>
    </div>
  );
}

export default ProfileContent;
