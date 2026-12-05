import {
  LuChartNoAxesColumnIncreasing,
  LuGamepad2,
  LuInfo,
} from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";
import ProfileSelect from "../../profile/edit/ProfileSelect";
import Input from "../../ui/Input";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../../constants/playerFilters";

const ranks = PLAYER_RANKS.filter((item) => item.value !== "all");

const roles = PLAYER_ROLES.filter((item) => item.value !== "all");

const playTimes = PLAYER_PLAY_TIMES.filter((item) => item.value !== "all");

function PostGamingInformation({ form, updateField }) {
  const isLft = form.type === "lft";

  return (
    <ProfilePanel
      title={isLft ? "مشخصات بازیکن" : "مشخصات بازیکن مورد نیاز"}
      icon={LuGamepad2}
    >
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <ProfileSelect
            id="rank"
            label={isLft ? "رنک فعلی" : "حداقل رنک مورد نیاز"}
            value={form.rank}
            options={ranks}
            required
            onChange={(event) => updateField("rank", event.target.value)}
          />

          <Input
            id="mmr"
            name="mmr"
            label={isLft ? "MMR فعلی" : "حداقل MMR مورد نیاز"}
            icon={LuChartNoAxesColumnIncreasing}
            type="number"
            dir="ltr"
            min={0}
            max={2147483647}
            step={1}
            required
            value={form.mmr}
            placeholder="4500"
            onChange={(event) => updateField("mmr", event.target.value)}
          />

          <ProfileSelect
            id="role"
            label={isLft ? "نقش بازیکن" : "نقش مورد نیاز"}
            value={form.role}
            options={roles}
            required
            onChange={(event) => updateField("role", event.target.value)}
          />

          <ProfileSelect
            id="playTime"
            label={isLft ? "زمان معمول بازی" : "زمان تمرین تیم"}
            value={form.playTime}
            options={playTimes}
            required
            onChange={(event) => updateField("playTime", event.target.value)}
          />
        </div>

        {isLft && (
          <div
            className="flex items-start gap-3
          rounded-xl border border-warning/20
          bg-warning/5 p-3 text-warning"
          >
            <LuInfo className="mt-1 size-4 shrink-0" />

            <p className="text-xs leading-7">
              اطلاعات رنک و MMR تا زمان تأیید به‌صورت تأییدنشده نمایش داده
              می‌شوند.
            </p>
          </div>
        )}
      </div>
    </ProfilePanel>
  );
}

export default PostGamingInformation;
