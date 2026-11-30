import { FaDiscord, FaInstagram, FaTelegramPlane } from "react-icons/fa";

const socials = [
  {
    id: "discord",
    title: "Discord",
    icon: FaDiscord,
    href: null,
    color: "hover:text-indigo-500",
  },
  {
    id: "telegram",
    title: "Telegram",
    icon: FaTelegramPlane,
    href: null,
    color: "hover:text-sky-500",
  },
  {
    id: "instagram",
    title: "Instagram",
    icon: FaInstagram,
    href: null,
    color: "hover:text-pink-500",
  },
];

function FooterSocials() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-base font-bold">ارتباط با ما</h2>

      <p className="text-sm leading-7 text-muted">
        با جامعه سیروانا همراه باشید.
      </p>

      <div className="flex items-center gap-3">
        {socials.map(({ id, title, icon: Icon, href, color }) => {
          const className = `flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors ${color}`;

          return href ? (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={title}
              className={className}
            >
              <Icon size={21} aria-hidden="true" />
            </a>
          ) : (
            <span
              key={id}
              title={`${title} - به‌زودی`}
              className="flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-muted opacity-50"
            >
              <Icon size={21} aria-hidden="true" />
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default FooterSocials;
