import { LuCircleCheck, LuEye, LuMegaphone, LuUsers } from "react-icons/lu";

function MyPostsStats({ posts }) {
  const stats = [
    {
      label: "کل آگهی‌ها",
      value: posts.length,
      icon: LuMegaphone,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "آگهی‌های فعال",
      value: posts.filter((post) => post.status === "active").length,
      icon: LuCircleCheck,
      color: "bg-success/10 text-success",
    },
    {
      label: "مجموع بازدیدها",
      value: posts.reduce((total, post) => total + post.views, 0),
      icon: LuEye,
      color: "bg-info/10 text-info",
    },
    {
      label: "درخواست‌های همکاری",
      value: posts.reduce((total, post) => total + post.requestsCount, 0),
      icon: LuUsers,
      color: "bg-warning/10 text-warning",
    },
  ];

  return (
    <section
      className="grid grid-cols-2
    gap-3 lg:grid-cols-4 lg:gap-5"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="flex min-w-0 flex-col gap-4
            rounded-2xl border border-border
            bg-surface p-4 sm:p-5"
          >
            <div
              className={`flex size-11
            items-center justify-center
            rounded-xl ${stat.color}`}
            >
              <Icon className="size-5" />
            </div>

            <div className="flex flex-col gap-2">
              <span
                className="text-xs leading-6
              text-muted sm:text-sm"
              >
                {stat.label}
              </span>

              <span
                className="text-2xl font-black
              lg:text-3xl"
              >
                {stat.value.toLocaleString("fa-IR")}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default MyPostsStats;
