import {
  LuChartNoAxesColumnIncreasing,
  LuGamepad2,
  LuInfo,
  LuUsers,
} from "react-icons/lu";

import Input from "../../ui/Input";
import ProfilePanel from "../ProfilePanel";
import ProfileSelect from "./ProfileSelect";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../../constants/playerFilters";

const ranks = PLAYER_RANKS.filter((item) => item.value !== "all");

const roles = PLAYER_ROLES.filter((item) => item.value !== "all");

const playTimes = PLAYER_PLAY_TIMES.filter((item) => item.value !== "all");

function EditProfileGaming({ form, updateField }) {
  function handleRoleChange(event) {
    const role = event.target.value;

    updateField("role", role);

    if (form.secondaryRole === role) {
      updateField("secondaryRole", "");
    }
  }

  return (
    <ProfilePanel title="اطلاعات بازی Dota 2" icon={LuGamepad2}>
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <ProfileSelect
            id="rank"
            label="رنک فعلی"
            value={form.rank}
            options={ranks}
            onChange={(event) => updateField("rank", event.target.value)}
          />

          <Input
            id="mmr"
            name="mmr"
            label="MMR فعلی"
            icon={LuChartNoAxesColumnIncreasing}
            type="number"
            dir="ltr"
            min={0}
            max={2147483647}
            step={1}
            value={form.mmr}
            onChange={(event) => updateField("mmr", event.target.value)}
            placeholder="4500"
          />

          <ProfileSelect
            id="role"
            label="نقش اصلی"
            value={form.role}
            options={roles}
            onChange={handleRoleChange}
          />

          <ProfileSelect
            id="secondaryRole"
            label="نقش فرعی"
            value={form.secondaryRole}
            options={roles.filter((item) => item.value !== form.role)}
            onChange={(event) =>
              updateField("secondaryRole", event.target.value)
            }
          />

          <ProfileSelect
            id="playTime"
            label="زمان معمول بازی"
            value={form.playTime}
            options={playTimes}
            onChange={(event) => updateField("playTime", event.target.value)}
          />
        </div>

        <div
          className="flex items-center justify-between
        gap-4 rounded-xl border border-border
        bg-surface-elevated/40 p-4"
        >
          <div className="flex items-center gap-3">
            <div
              className="hidden size-11 shrink-0
            items-center justify-center rounded-xl
            bg-success/10 text-success sm:flex"
            >
              <LuUsers className="size-5" />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-bold">دنبال تیم هستم (LFT)</h3>

              <p className="text-xs leading-6 text-muted">
                نمایش وضعیت آمادگی شما برای عضویت در تیم
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-label="دنبال تیم هستم"
            aria-checked={form.isLookingForTeam}
            onClick={() =>
              updateField("isLookingForTeam", !form.isLookingForTeam)
            }
            className={`relative h-7 w-13 shrink-0
            rounded-full transition-colors ${
              form.isLookingForTeam ? "bg-success" : "bg-muted/40"
            }`}
          >
            <span
              className={`absolute right-1 top-1 size-5
              rounded-full bg-white transition-transform ${
                form.isLookingForTeam ? "-translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div
          className="flex items-start gap-3
        rounded-xl border border-warning/20
        bg-warning/5 p-3 text-warning"
        >
          <LuInfo className="mt-0.5 size-4 shrink-0" />

          <p className="text-xs leading-6">
            اطلاعات Rank و MMR توسط خود بازیکن وارد می‌شوند و تا زمان تأیید،
            به‌عنوان اطلاعات تأییدنشده نمایش داده خواهند شد.
          </p>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default EditProfileGaming;
