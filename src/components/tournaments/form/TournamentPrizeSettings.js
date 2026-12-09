import { LuTrophy, LuMedal, LuPlus, LuTrash2 } from "react-icons/lu";

import Input from "../../ui/Input";
import ProfilePanel from "../../profile/ProfilePanel";

function TournamentPrizeSettings({ values, errors, onChange }) {
  const prizePool = Number(values.prizePool) || 0;

  const allocatedPrize = values.prizes.reduce(
    (total, prize) => total + (Number(prize.amount) || 0),
    0,
  );

  const remainingPrize = prizePool - allocatedPrize;

  function handleAddPrize() {
    if (values.prizes.length >= Math.min(8, Number(values.maxTeams))) {
      return;
    }

    onChange("prizes", [
      ...values.prizes,
      {
        id: crypto.randomUUID(),
        position: values.prizes.length + 1,
        amount: "",
      },
    ]);
  }

  function handleUpdatePrize(id, amount) {
    onChange(
      "prizes",
      values.prizes.map((prize) =>
        prize.id === id ? { ...prize, amount } : prize,
      ),
    );
  }

  function handleRemovePrize(id) {
    onChange(
      "prizes",
      values.prizes
        .filter((prize) => prize.id !== id)
        .map((prize, index) => ({
          ...prize,
          position: index + 1,
        })),
    );
  }

  return (
    <ProfilePanel title="جوایز مسابقات" icon={LuTrophy}>
      <div className="flex flex-col gap-5">
        <Input
          id="prize-pool"
          label="مجموع جوایز (تومان)"
          type="number"
          min={0}
          step={1}
          value={values.prizePool}
          error={errors.prizePool}
          onChange={(event) => onChange("prizePool", event.target.value)}
        />

        <div className="rounded-xl border border-warning/20 bg-warning/5 p-5 text-center">
          <span className="text-lg font-black text-warning sm:text-2xl">
            {prizePool.toLocaleString("fa-IR")}
            {" تومان"}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold">تقسیم جوایز</h3>

          {values.prizes.map((prize) => (
            <div
              key={prize.id}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-border p-3"
            >
              <LuMedal className="size-6 shrink-0 text-warning" />

              <span className="shrink-0 text-xs font-bold">
                مقام {prize.position.toLocaleString("fa-IR")}
              </span>

              <div className="min-w-0 flex-1">
                <Input
                  id={`prize-${prize.id}`}
                  aria-label={`جایزه مقام ${prize.position}`}
                  type="number"
                  min={0}
                  step={1}
                  placeholder="مبلغ جایزه"
                  value={prize.amount}
                  onChange={(event) =>
                    handleUpdatePrize(prize.id, event.target.value)
                  }
                />
              </div>

              <button
                type="button"
                aria-label="حذف جایزه"
                onClick={() => handleRemovePrize(prize.id)}
                className="rounded-lg p-2 text-danger hover:bg-danger/10"
              >
                <LuTrash2 className="size-5" />
              </button>
            </div>
          ))}

          <button
            type="button"
            disabled={
              values.prizes.length >= Math.min(8, Number(values.maxTeams))
            }
            onClick={handleAddPrize}
            className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-primary/30 p-3 text-sm text-primary hover:bg-primary/5 disabled:opacity-40"
          >
            <LuPlus className="size-5" />
            افزودن جایزه
          </button>
        </div>

        <div className="flex flex-col gap-4 rounded-xl bg-surface-elevated p-4 text-xs">
          <div className="flex justify-between gap-3">
            <span className="text-muted">جوایز اختصاص‌یافته</span>

            <span className="font-bold">
              {allocatedPrize.toLocaleString("fa-IR")}
              {" تومان"}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-muted">مبلغ باقی‌مانده</span>

            <span
              className={`font-bold ${
                remainingPrize < 0 ? "text-danger" : "text-success"
              }`}
            >
              {remainingPrize.toLocaleString("fa-IR")}
              {" تومان"}
            </span>
          </div>
        </div>

        {errors.prizes && (
          <p role="alert" className="text-xs text-danger">
            {errors.prizes}
          </p>
        )}

        <div className="rounded-xl border border-success/20 bg-success/5 p-4">
          <span className="text-sm font-bold text-success">
            هزینه ورود: رایگان
          </span>

          <p className="mt-2 text-xs leading-7 text-muted">
            در نسخه فعلی فقط مسابقات بدون هزینه ورود پشتیبانی می‌شوند.
          </p>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default TournamentPrizeSettings;
