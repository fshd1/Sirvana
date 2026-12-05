import { FaDiscord, FaSteam, FaTelegramPlane } from "react-icons/fa";

import { LuLink, LuShieldCheck } from "react-icons/lu";

import Input from "../../ui/Input";
import ProfilePanel from "../ProfilePanel";

function EditProfileContacts({ form, updateField }) {
  function updateContact(name, value) {
    updateField("contactDetails", {
      ...form.contactDetails,
      [name]: value,
    });
  }

  return (
    <ProfilePanel title="راه‌های ارتباطی" icon={LuLink}>
      <div className="flex flex-col gap-5">
        <Input
          id="steam"
          name="steam"
          label="Steam"
          icon={FaSteam}
          dir="ltr"
          value={form.contactDetails.steam}
          onChange={(event) => updateContact("steam", event.target.value)}
          placeholder="Steam Profile URL"
          maxLength={250}
        />

        <Input
          id="discord"
          name="discord"
          label="Discord"
          icon={FaDiscord}
          dir="ltr"
          value={form.contactDetails.discord}
          onChange={(event) => updateContact("discord", event.target.value)}
          placeholder="Discord Username"
          maxLength={100}
        />

        <Input
          id="telegram"
          name="telegram"
          label="Telegram"
          icon={FaTelegramPlane}
          dir="ltr"
          value={form.contactDetails.telegram}
          onChange={(event) => updateContact("telegram", event.target.value)}
          placeholder="@username"
          maxLength={100}
        />

        <div
          className="flex items-start gap-3
        rounded-xl border border-success/20
        bg-success/5 p-4"
        >
          <LuShieldCheck className="size-5 shrink-0 text-success" />

          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-bold text-success">حریم خصوصی شما</h3>

            <p className="text-xs leading-7 text-muted">
              اطلاعات ارتباطی شما به‌صورت عمومی نمایش داده نخواهند شد. در نسخه
              نهایی سیروانا، اشتراک‌گذاری این اطلاعات تنها پس از پذیرش درخواست
              همکاری و با رضایت شما انجام می‌شود.
            </p>
          </div>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default EditProfileContacts;
