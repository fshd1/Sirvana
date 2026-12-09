import Link from "next/link";

import {
  LuSettings,
  LuMegaphone,
  LuPencil,
  LuTriangleAlert,
  LuLogOut,
  LuTrash2,
  LuPlus,
} from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";
import Button from "../../../ui/Button";

import TeamRecruitmentSettings from "../../form/TeamRecruitmentSettings";

function TeamManageSettings({
  team,
  isOwner,
  onToggleRecruitment,
  onDelete,
  onLeave,
}) {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      {isOwner && (
        <>
          <TeamRecruitmentSettings
            value={team.isRecruiting}
            onChange={onToggleRecruitment}
          />

          <ProfilePanel title="اطلاعات و آگهی‌های تیم" icon={LuSettings}>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-bold">
                    <LuPencil className="size-5 text-primary" />
                    اطلاعات تیم
                  </h3>

                  <p className="text-xs leading-7 text-muted">
                    نام، تگ، لوگو، بنر و توضیحات تیم
                  </p>
                </div>

                <Link
                  href={`/teams/${team.id}/edit`}
                  className="flex h-11 shrink-0 items-center justify-center rounded-xl border border-border px-5 text-xs hover:text-primary"
                >
                  ویرایش اطلاعات
                </Link>
              </div>

              <div className="flex flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-bold">
                    <LuMegaphone className="size-5 text-primary" />
                    جذب بازیکن
                  </h3>

                  <p className="text-xs leading-7 text-muted">
                    ایجاد آگهی LFP برای تکمیل ترکیب تیم
                  </p>
                </div>

                <Link
                  href={`/posts/create?type=lfp&teamId=${team.id}`}
                  className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-xs font-medium text-primary-foreground hover:bg-primary-hover"
                >
                  <LuPlus className="size-4" />
                  ثبت آگهی
                </Link>
              </div>
            </div>
          </ProfilePanel>
        </>
      )}

      <ProfilePanel
        title="عملیات حساس"
        icon={LuTriangleAlert}
        className="border-danger/30"
      >
        <div className="flex flex-col gap-4 rounded-xl border border-danger/20 bg-danger/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col gap-2">
            <h3 className="text-sm font-bold text-danger">
              {isOwner ? "حذف تیم" : "خروج از تیم"}
            </h3>

            <p className="max-w-lg text-xs leading-7 text-muted">
              {isOwner
                ? "در نسخه نهایی با حذف تیم، اطلاعات و عضویت‌های مرتبط با آن نیز تحت تأثیر قرار خواهند گرفت."
                : "با خروج از تیم، عضویت شما در ترکیب تیم پایان خواهد یافت."}
            </p>
          </div>

          <Button
            type="button"
            variant="danger"
            onClick={isOwner ? onDelete : onLeave}
            className="shrink-0"
          >
            {isOwner ? (
              <LuTrash2 className="size-5" />
            ) : (
              <LuLogOut className="size-5" />
            )}

            {isOwner ? "حذف تیم" : "خروج از تیم"}
          </Button>
        </div>
      </ProfilePanel>
    </div>
  );
}

export default TeamManageSettings;
