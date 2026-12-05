import {
  LuChartNoAxesColumnIncreasing,
  LuCheck,
  LuClock,
  LuFileText,
  LuGamepad2,
  LuListChecks,
  LuShield,
  LuTarget,
} from "react-icons/lu";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../../constants/playerFilters";

import ProfilePanel from "../../profile/ProfilePanel";

function getLabel(options, value) {
  return options.find((item) => item.value === value)?.label || value;
}

function PostDetailsInformation({ post }) {
  const isLft = post.type === "lft";

  const information = [
    {
      icon: LuShield,
      label: isLft ? "رنک بازیکن" : "رنک مورد نیاز",
      value: getLabel(PLAYER_RANKS, post.rank),
      unverified: isLft,
    },
    {
      icon: LuChartNoAxesColumnIncreasing,
      label: isLft ? "MMR بازیکن" : "MMR مورد نیاز",
      value: post.mmr.toLocaleString("fa-IR"),
      unverified: isLft,
    },
    {
      icon: LuGamepad2,
      label: isLft ? "نقش بازیکن" : "نقش مورد نیاز",
      value: getLabel(PLAYER_ROLES, post.role),
    },
    {
      icon: LuClock,
      label: "زمان بازی",
      value: getLabel(PLAYER_PLAY_TIMES, post.playTime),
    },
  ];

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <ProfilePanel title="مشخصات آگهی" icon={LuGamepad2}>
        <div className="grid grid-cols-2 gap-3">
          {information.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface-elevated/50 p-3 sm:p-4"
              >
                <div className="flex items-center gap-2 text-xs text-muted sm:text-sm">
                  <Icon className="size-4 shrink-0 text-primary" />
                  {item.label}
                </div>

                <span className="wrap-break-word text-sm font-bold sm:text-base">
                  {item.value}
                </span>

                {item.unverified && (
                  <span className="text-[10px] text-warning">تأیید نشده</span>
                )}
              </div>
            );
          })}
        </div>
      </ProfilePanel>

      <ProfilePanel title="توضیحات آگهی" icon={LuFileText}>
        <p className="whitespace-pre-line text-sm leading-9 text-muted">
          {post.fullDescription || post.description}
        </p>
      </ProfilePanel>

      <ProfilePanel title="شرایط همکاری" icon={LuListChecks}>
        {post.requirements?.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {post.requirements.map((requirement) => (
              <li
                key={requirement}
                className="flex items-center gap-3 text-sm leading-7"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                  <LuCheck className="size-4" />
                </span>

                {requirement}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">شرایط خاصی ثبت نشده است.</p>
        )}
      </ProfilePanel>

      <ProfilePanel title="اهداف همکاری" icon={LuTarget}>
        <div className="flex flex-wrap gap-2">
          {post.goals?.length > 0 ? (
            post.goals.map((goal) => (
              <span
                key={goal}
                className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-primary"
              >
                {goal}
              </span>
            ))
          ) : (
            <p className="text-sm text-muted">هدفی ثبت نشده است.</p>
          )}
        </div>
      </ProfilePanel>
    </div>
  );
}

export default PostDetailsInformation;
