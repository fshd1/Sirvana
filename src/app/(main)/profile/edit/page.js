import { redirect } from "next/navigation";
import { auth } from "../../../../../auth";

import EditProfileForm from "../../../../components/profile/edit/EditProfileForm";
import Container from "../../../../components/ui/Container";
import { mockProfile } from "../../../../data/mockProfile";

export const metadata = {
  title: "ویرایش پروفایل | سیروانا",
  description: "مدیریت اطلاعات پروفایل بازیکن در سیروانا",
};

async function EditProfilePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const profile = {
    ...mockProfile,
    id: session.user.id,
    username: session.user.name || session.user.email?.split("@")[0] || "",
    secondaryRole: "",
    contactDetails: {
      steam: "",
      discord: "",
      telegram: "",
    },
  };

  return (
    <Container className="py-6 lg:py-10">
      <EditProfileForm initialProfile={profile} />
    </Container>
  );
}

export default EditProfilePage;
