import Container from "../../../components/ui/Container";

import PostsContent from "../../../components/posts/PostsContent";
import PostsHero from "../../../components/posts/PostsHero";

import { mockRecruitmentPosts } from "../../../data/mockRecruitmentPosts";

export const metadata = {
  title: "آگهی‌های همکاری | سیروانا",
  description:
    "جستجوی آگهی‌های جذب بازیکن و پیدا کردن تیم در جامعه Dota 2 سیروانا",
};

function PostsPage() {
  return (
    <main className="flex min-w-0 flex-col">
      <PostsHero />

      <Container className="py-6 lg:py-10">
        <PostsContent posts={mockRecruitmentPosts} />
      </Container>
    </main>
  );
}

export default PostsPage;
