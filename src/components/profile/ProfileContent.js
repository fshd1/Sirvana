"use client";

import Image from "next/image";
import { useState } from "react";

import { LuClock, LuMegaphone, LuUsers } from "react-icons/lu";

import Container from "../ui/Container";

import ProfileHeader from "./ProfileHeader";
import ProfileOverview from "./ProfileOverview";
import ProfileStats from "./ProfileStats";
import ProfileTabs from "./ProfileTabs";

const emptyStates = {
  posts: {
    icon: LuMegaphone,
    title: "آگهی‌های من",
    description: "هنوز آگهی‌ای ثبت نکرده‌اید.",
  },
  teams: {
    icon: LuUsers,
    title: "تیم‌های من",
    description: "هنوز عضو تیمی نیستید.",
  },
  activities: {
    icon: LuClock,
    title: "فعالیت‌های اخیر",
    description: "فعالیتی برای نمایش وجود ندارد.",
  },
};

function ProfileEmptyState({ tab }) {
  const item = emptyStates[tab];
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

        {activeTab === "overview" ? (
          <ProfileOverview profile={profile} />
        ) : (
          <ProfileEmptyState tab={activeTab} />
        )}
      </Container>
    </div>
  );
}

export default ProfileContent;
