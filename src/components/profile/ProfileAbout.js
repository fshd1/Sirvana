import { LuPencil } from "react-icons/lu";
import ProfilePanel from "./ProfilePanel";

function ProfileAbout({ bio }) {
  return (
    <ProfilePanel title="درباره من" icon={LuPencil}>
      <p className="whitespace-pre-wrap wrap-break-word text-sm leading-8 text-muted">
        {bio || "هنوز توضیحاتی درباره خود ثبت نکرده‌اید."}
      </p>
    </ProfilePanel>
  );
}

export default ProfileAbout;
