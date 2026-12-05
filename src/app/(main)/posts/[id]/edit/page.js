import { notFound, redirect } from "next/navigation";
import { auth } from "../../../../../../auth";

import PostForm from "../../../../../components/posts/form/PostForm";
import Container from "../../../../../components/ui/Container";

import { mockPostDetails } from "../../../../../data/mockPostDetails";
import { mockRecruitmentPosts } from "../../../../../data/mockRecruitmentPosts";

export const metadata = {
  title: "ویرایش آگهی | سیروانا",
  description: "ویرایش اطلاعات آگهی همکاری",
};

async function EditPostPage({ params }) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const { id } = await params;

  const post = mockRecruitmentPosts.find((item) => String(item.id) === id);

  if (!post) {
    notFound();
  }

  const details = mockPostDetails[id];

  const initialValues = {
    type: post.type,
    title: post.title,
    description: details?.fullDescription || post.description,
    rank: post.rank,
    mmr: String(post.mmr),
    role: post.role,
    playTime: post.playTime,
    requirements: details?.requirements || [],
    goals: details?.goals || [],
    teamId: "",
  };

  const author = {
    username: post.username,
    avatar: post.avatar,
  };

  return (
    <Container className="py-6 lg:py-10">
      <PostForm
        key={id}
        author={author}
        initialValues={initialValues}
        mode="edit"
        backHref={`/posts/${id}`}
      />
    </Container>
  );
}

export default EditPostPage;
