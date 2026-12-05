import { redirect } from "next/navigation";
import { auth } from "../../../../../auth";

import PostForm from "../../../../components/posts/form/PostForm";
import Container from "../../../../components/ui/Container";

export const metadata = {
  title: "ثبت آگهی جدید | سیروانا",
  description: "انتشار آگهی جذب بازیکن یا پیدا کردن تیم",
};

async function CreatePostPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const author = {
    username:
      session.user.name ||
      session.user.email?.split("@")[0] ||
      "بازیکن سیروانا",
    avatar: "/images/profile/avatar.webp",
  };

  return (
    <Container className="py-6 lg:py-10">
      <PostForm author={author} />
    </Container>
  );
}

export default CreatePostPage;
