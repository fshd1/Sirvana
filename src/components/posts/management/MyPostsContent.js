"use client";

import { useState } from "react";

import { LuCircleCheck, LuInfo, LuX } from "react-icons/lu";

import DeletePostModal from "./DeletePostModal";
import MyPostCard from "./MyPostCard";
import MyPostsEmptyState from "./MyPostsEmptyState";
import MyPostsFilters from "./MyPostsFilters";
import MyPostsHeader from "./MyPostsHeader";
import MyPostsStats from "./MyPostsStats";

function MyPostsContent({ initialPosts }) {
  const [posts, setPosts] = useState(initialPosts);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);
  const [message, setMessage] = useState("");

  function resetFilters() {
    setActiveTab("all");
    setSearch("");
  }

  function handleToggleStatus(id) {
    const post = posts.find((item) => item.id === id);

    if (!post || post.status === "expired") {
      return;
    }

    const nextStatus = post.status === "active" ? "inactive" : "active";

    setPosts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: nextStatus,
            }
          : item,
      ),
    );

    setMessage(
      nextStatus === "active"
        ? "آگهی به‌صورت آزمایشی فعال شد."
        : "آگهی به‌صورت آزمایشی غیرفعال شد.",
    );
  }

  function handleDelete(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));

    setSelectedPost(null);

    setMessage("آگهی از لیست آزمایشی حذف شد.");
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesStatus = activeTab === "all" || post.status === activeTab;

    const matchesSearch = [post.title, post.description].some((value) =>
      value.toLowerCase().includes(searchTerm),
    );

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
      <MyPostsHeader />

      <MyPostsStats posts={posts} />

      <div
        className="flex items-start gap-3
      rounded-xl border border-info/20
      bg-info/5 p-4"
      >
        <LuInfo
          className="mt-1 size-5
        shrink-0 text-info"
        />

        <p className="text-xs leading-7 text-muted">
          در حال حاضر اطلاعات این بخش آزمایشی است. تغییرات پس از بارگذاری مجدد
          صفحه به حالت اولیه بازمی‌گردند.
        </p>
      </div>

      <MyPostsFilters
        posts={posts}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        search={search}
        onSearchChange={setSearch}
      />

      {message && (
        <div
          role="status"
          className="flex items-center gap-3
          rounded-xl border border-success/20
          bg-success/5 p-4 text-sm text-success"
        >
          <LuCircleCheck className="size-5 shrink-0" />

          <span className="flex-1">{message}</span>

          <button
            type="button"
            aria-label="بستن پیام"
            onClick={() => setMessage("")}
            className="flex size-8 shrink-0
            items-center justify-center
            rounded-lg hover:bg-success/10"
          >
            <LuX className="size-4" />
          </button>
        </div>
      )}

      <div className="flex min-w-0 flex-col gap-4">
        <p aria-live="polite" className="text-sm text-muted">
          {filteredPosts.length.toLocaleString("fa-IR")}
          {" آگهی"}
        </p>

        {filteredPosts.length > 0 ? (
          <div
            className="grid min-w-0 gap-4
          md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredPosts.map((post) => (
              <MyPostCard
                key={post.id}
                post={post}
                onToggleStatus={handleToggleStatus}
                onDelete={setSelectedPost}
              />
            ))}
          </div>
        ) : (
          <MyPostsEmptyState
            hasPosts={posts.length > 0}
            onReset={resetFilters}
          />
        )}
      </div>

      {selectedPost && (
        <DeletePostModal
          key={selectedPost.id}
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}

export default MyPostsContent;
