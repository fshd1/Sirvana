import { notFound } from "next/navigation";

import Container from "../../../../components/ui/Container";

import PostDetailsActions from "../../../../components/posts/details/PostDetailsActions";
import PostDetailsAuthor from "../../../../components/posts/details/PostDetailsAuthor";
import PostDetailsHeader from "../../../../components/posts/details/PostDetailsHeader";
import PostDetailsInformation from "../../../../components/posts/details/PostDetailsInformation";
import RelatedPosts from "../../../../components/posts/details/RelatedPosts";

import { mockPostDetails } from "../../../../data/mockPostDetails";
import { mockRecruitmentPosts } from "../../../../data/mockRecruitmentPosts";

export function generateStaticParams() {
  return mockRecruitmentPosts.map((post) => ({
    id: String(post.id),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  const post = mockRecruitmentPosts.find((item) => String(item.id) === id);

  if (!post) {
    return {
      title: "آگهی پیدا نشد | سیروانا",
    };
  }

  return {
    title: `${post.title} | سیروانا`,
    description: post.description,
  };
}

async function PostDetailsPage({ params }) {
  const { id } = await params;

  const selectedPost = mockRecruitmentPosts.find(
    (item) => String(item.id) === id,
  );

  if (!selectedPost) {
    notFound();
  }

  const post = {
    ...selectedPost,
    ...mockPostDetails[id],
  };

  const relatedPosts = mockRecruitmentPosts
    .filter((item) => item.id !== post.id && item.type === post.type)
    .slice(0, 3);

  return (
    <Container className="flex min-w-0 flex-col gap-6 py-6 lg:gap-8 lg:py-10">
      <PostDetailsHeader post={post} />

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <PostDetailsInformation post={post} />

        <aside className="flex min-w-0 flex-col gap-5">
          <PostDetailsAuthor post={post} />

          <PostDetailsActions post={post} />
        </aside>
      </div>

      <RelatedPosts posts={relatedPosts} />
    </Container>
  );
}

export default PostDetailsPage;
