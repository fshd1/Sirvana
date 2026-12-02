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

  if (!session) {
    redirect("/login");
  }
  const email = session.user.email;
  return <ProfileContent initialProfile={mockProfile} />;
}

export default ProfilePage;
