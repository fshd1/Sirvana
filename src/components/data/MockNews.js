export const mockNewsNow = Date.now();

export const mockNews = [
  {
    id: 1,
    slug: "dota-2-update",
    title: "بررسی جدیدترین تغییرات Dota 2",
    description:
      "نگاهی به تغییرات هیروها، آیتم‌ها و مکانیک‌های بازی در آپدیت جدید.",
    image: "/images/dota-update.png",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
];
