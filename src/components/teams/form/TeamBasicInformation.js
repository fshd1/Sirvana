import { LuInfo } from "react-icons/lu";

import Input from "../../ui/Input";
import ProfilePanel from "../../profile/ProfilePanel";

import { TEAM_LIMITS } from "../../../constants/teamForm";

function TeamBasicInformation({ form, onChange }) {
  function handleTagChange(event) {
    const value = event.target.value
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, TEAM_LIMITS.tag);

    onChange("tag", value);
  }

  return (
    <ProfilePanel title="اطلاعات اصلی تیم" icon={LuInfo}>
      <div className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Input
            id="team-name"
            label="نام تیم"
            dir="ltr"
            value={form.name}
            maxLength={TEAM_LIMITS.name}
            placeholder="Phoenix Esports"
            onChange={(event) => onChange("name", event.target.value)}
            required
          />

          <Input
            id="team-tag"
            label="تگ تیم"
            dir="ltr"
            value={form.tag}
            maxLength={TEAM_LIMITS.tag}
            placeholder="PHX"
            onChange={handleTagChange}
            required
          />
        </div>

        <p className="text-xs leading-7 text-muted">
          تگ تیم یک شناسه کوتاه شامل حروف انگلیسی و اعداد است.
        </p>

        {/* Short Description */}

        <div className="flex flex-col gap-3">
          <label htmlFor="team-description" className="text-sm font-medium">
            توضیحات کوتاه تیم
          </label>

          <textarea
            id="team-description"
            rows={3}
            value={form.description}
            maxLength={TEAM_LIMITS.description}
            onChange={(event) => onChange("description", event.target.value)}
            placeholder="تیم خود را در چند جمله معرفی کنید..."
            className="w-full resize-y rounded-xl border border-border bg-surface-elevated/50 p-4 text-sm leading-8 outline-none focus:border-primary"
            required
          />

          <span className="text-end text-xs text-muted">
            {form.description.length.toLocaleString("fa-IR")}
            {" / "}
            {TEAM_LIMITS.description.toLocaleString("fa-IR")}
          </span>
        </div>

        {/* Team Bio */}

        <div className="flex flex-col gap-3">
          <label htmlFor="team-bio" className="text-sm font-medium">
            درباره تیم
          </label>

          <textarea
            id="team-bio"
            rows={6}
            value={form.bio}
            maxLength={TEAM_LIMITS.bio}
            onChange={(event) => onChange("bio", event.target.value)}
            placeholder="اهداف تیم، سبک بازی، برنامه تمرینی و انتظارات خود از بازیکنان را توضیح دهید..."
            className="w-full resize-y rounded-xl border border-border bg-surface-elevated/50 p-4 text-sm leading-8 outline-none focus:border-primary"
          />

          <span className="text-end text-xs text-muted">
            {form.bio.length.toLocaleString("fa-IR")}
            {" / "}
            {TEAM_LIMITS.bio.toLocaleString("fa-IR")}
          </span>
        </div>

        <Input
          id="team-location"
          label="موقعیت جغرافیایی"
          value={form.location}
          maxLength={TEAM_LIMITS.location}
          placeholder="مثلاً ایران، تهران"
          onChange={(event) => onChange("location", event.target.value)}
        />
      </div>
    </ProfilePanel>
  );
}

export default TeamBasicInformation;
