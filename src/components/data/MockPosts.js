export const mockPostsNow = Date.now();

export const mockPosts = [
  {
    id: 1,
    type: "LFT",
    title: "به دنبال تیم",
    description: "بازیکن Ancient، نقش Mid، آماده همکاری در تیم جدی",
    username: "Shadow",
    rank: "ancient",
    role: "mid",
    avatar: "/images/phantom-assassin.png",
    createdAt: new Date(mockPostsNow - 3 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    type: "LFP",
    title: "به دنبال بازیکن",
    description: "تیم ۳ نفره به دنبال Carry برای مسابقات آنلاین",
    username: "Nightmare",
    rank: "legend",
    role: "carry",
    avatar: "/images/axe.png",
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: 3,
    type: "LFT",
    title: "به دنبال تیم",
    description: "Support با تجربه، آماده همکاری شب‌ها",
    username: "Phoenix",
    rank: "divine",
    role: "hard_support",
    avatar: "/images/templar-assassin.png",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
];
