import Link from "next/link";

const footerLinks = [
  {
    title: "صفحه اصلی",
    href: "/",
  },
  {
    title: "پیدا کردن بازیکن",
    href: "/players",
  },
  {
    title: "آگهی‌های تیمی",
    href: "/posts",
  },
  {
    title: "مسابقات",
    href: "/tournaments",
  },
  {
    title: "اخبار Dota 2",
    href: "/news",
  },
];

function FooterLinks() {
  return (
    <nav aria-label="دسترسی سریع فوتر" className="flex flex-col gap-4">
      <h2 className="text-base font-bold">دسترسی سریع</h2>

      <ul className="flex flex-col gap-3">
        {footerLinks.map(({ title, href }) => (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default FooterLinks;
