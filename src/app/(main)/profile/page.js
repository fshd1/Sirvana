import { redirect } from "next/navigation";
import { auth } from "../../../../auth";

import ProfileContent from "../../../components/profile/ProfileContent";
import { mockProfile } from "../../../data/mockProfile";

export const metadata = {
  title: "پروفایل من | سیروانا",
  description: "مشاهده و مدیریت پروفایل بازیکن در سیروانا",
};

async function ProfilePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const profile = {
    ...mockProfile,
    id: session.user.id,
    username:
      session.user.name ||
      session.user.email?.split("@")[0] ||
      "بازیکن سیروانا",
  };

  return <ProfileContent initialProfile={profile} />;
}

export default ProfilePage;
