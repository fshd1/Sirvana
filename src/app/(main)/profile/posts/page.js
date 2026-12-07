import { redirect } from "next/navigation";
import { auth } from "../../../../../auth";

import MyPostsContent from "../../../../components/posts/management/MyPostsContent";
import Container from "../../../../components/ui/Container";

import { mockMyPosts } from "../../../../data/mockMyPosts";

export const metadata = {
  title: "آگهی‌های من | سیروانا",
  description: "مدیریت آگهی‌های همکاری در سیروانا",
};

async function MyPostsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <Container className="py-6 lg:py-10">
      <MyPostsContent initialPosts={mockMyPosts} />
    </Container>
  );
}

export default MyPostsPage;
