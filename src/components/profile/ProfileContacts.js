import { LuInfo, LuLock } from "react-icons/lu";

import { FaDiscord, FaSteam, FaTelegramPlane } from "react-icons/fa";

import ProfilePanel from "./ProfilePanel";

const contactItems = [
  {
    id: "steam",
    title: "Steam",
    icon: FaSteam,
    color: "text-sky-500",
  },
  {
    id: "discord",
    title: "Discord",
    icon: FaDiscord,
    color: "text-indigo-400",
  },
  {
    id: "telegram",
    title: "Telegram",
    icon: FaTelegramPlane,
    color: "text-sky-400",
  },
];

function ProfileContacts({ contacts }) {
  return (
    <ProfilePanel title="راه‌های ارتباطی" icon={LuInfo}>
      <div className="flex flex-col gap-4">
        {contactItems.map((item) => {
          const Icon = item.icon;
          const isAdded = contacts[item.id];

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <Icon className={`size-5 ${item.color}`} />

                <span className="text-sm font-medium">{item.title}</span>
              </div>

              <span
                className={`text-xs ${isAdded ? "text-success" : "text-muted"}`}
              >
                {isAdded ? "ثبت شده" : "ثبت نشده"}
              </span>
            </div>
          );
        })}

        <div className="flex items-start gap-2 border-t border-border pt-4">
          <LuLock className="mt-1 size-4 shrink-0 text-muted" />

          <p className="text-xs leading-6 text-muted">
            اطلاعات تماس فقط پس از پذیرش درخواست همکاری و با رضایت شما نمایش
            داده می‌شود.
          </p>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default ProfileContacts;
