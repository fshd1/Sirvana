import { LuAtSign, LuMapPin, LuUserRound } from "react-icons/lu";

import Input from "../../ui/Input";
import ProfilePanel from "../ProfilePanel";

function EditProfilePersonal({ form, updateField }) {
  return (
    <ProfilePanel title="اطلاعات شخصی" icon={LuUserRound}>
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            id="username"
            name="username"
            label="نام کاربری"
            icon={LuAtSign}
            dir="ltr"
            value={form.username}
            onChange={(event) => updateField("username", event.target.value)}
            placeholder="Username"
            maxLength={30}
            required
          />

          <Input
            id="location"
            name="location"
            label="شهر محل سکونت"
            icon={LuMapPin}
            value={form.location}
            onChange={(event) => updateField("location", event.target.value)}
            placeholder="مثلاً تهران"
            maxLength={60}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="bio" className="text-sm font-medium">
            درباره من
          </label>

          <textarea
            id="bio"
            name="bio"
            rows={5}
            maxLength={500}
            value={form.bio}
            onChange={(event) => updateField("bio", event.target.value)}
            placeholder="کمی درباره خودتان و سبک بازی‌تان بنویسید..."
            className="w-full resize-y rounded-xl
            border border-border bg-surface-elevated/60
            p-3 text-sm leading-7 outline-none
            transition-colors focus:border-primary
            focus-visible:outline-none"
          />

          <div
            className="flex items-center justify-between
          gap-2 text-xs text-muted"
          >
            <span>معرفی کوتاه برای سایر بازیکنان</span>

            <span dir="ltr">{form.bio.length} / 500</span>
          </div>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default EditProfilePersonal;
