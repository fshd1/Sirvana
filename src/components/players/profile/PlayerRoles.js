import {
  LuCrosshair,
  LuFlame,
  LuHeartHandshake,
  LuShield,
  LuSwords,
} from "react-icons/lu";

import { PLAYER_ROLES } from "../../../constants/playerFilters";
import PlayerProfileCard from "./PlayerProfileCard";

const roleIcons = {
  carry: LuSwords,
  mid: LuFlame,
  offlane: LuShield,
  soft_support: LuCrosshair,
  hard_support: LuHeartHandshake,
};

function RoleBadge({ role, isPrimary = false }) {
  const Icon = roleIcons[role] || LuSwords;

  const label = PLAYER_ROLES.find((item) => item.value === role)?.label;

  return (
    <div
      className={`flex flex-col items-center gap-3 rounded-xl border p-4 ${
        isPrimary
          ? "border-primary/50 bg-primary/10 text-primary"
          : "border-border bg-surface-elevated text-muted"
      }`}
    >
      <Icon className="size-6" aria-hidden="true" />

      <span className="text-sm font-bold">{label || role}</span>

      <span className="text-xs">{isPrimary ? "نقش اصلی" : "نقش فرعی"}</span>
    </div>
  );
}

function PlayerRoles({ role, secondaryRoles = [] }) {
  const uniqueSecondaryRoles = [...new Set(secondaryRoles)].filter(
    (item) => item !== role,
  );

  return (
    <PlayerProfileCard title="نقش‌های بازیکن" icon={LuSwords}>
      {role || uniqueSecondaryRoles.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {role && <RoleBadge role={role} isPrimary />}

          {uniqueSecondaryRoles.map((item) => (
            <RoleBadge key={item} role={item} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">نقشی ثبت نشده است.</p>
      )}
    </PlayerProfileCard>
  );
}

export default PlayerRoles;
