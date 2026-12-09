import {
  TOURNAMENT_LIMITS,
  TOURNAMENT_TEAM_CAPACITIES,
  TOURNAMENT_IMAGE_TYPES,
} from "../constants/tournamentForm";

import { TOURNAMENT_FORMATS } from "../constants/tournaments";

export function validateTournamentForm(
  values,
  { mode = "create", now = Date.now() } = {},
) {
  const errors = {};

  const title = values.title.trim();
  const description = values.description.trim();
  const fullDescription = values.fullDescription.trim();

  if (title.length < 5 || title.length > TOURNAMENT_LIMITS.title) {
    errors.title = "نام تورنمنت باید بین ۵ تا ۱۰۰ کاراکتر باشد.";
  }

  if (
    description.length < 20 ||
    description.length > TOURNAMENT_LIMITS.description
  ) {
    errors.description = "توضیحات کوتاه باید بین ۲۰ تا ۲۰۰ کاراکتر باشد.";
  }

  if (
    fullDescription.length < 30 ||
    fullDescription.length > TOURNAMENT_LIMITS.fullDescription
  ) {
    errors.fullDescription = "معرفی مسابقات باید بین ۳۰ تا ۳۰۰۰ کاراکتر باشد.";
  }

  if (!TOURNAMENT_FORMATS.some((format) => format.value === values.format)) {
    errors.format = "فرمت مسابقات معتبر نیست.";
  }

  if (!TOURNAMENT_TEAM_CAPACITIES.includes(Number(values.maxTeams))) {
    errors.maxTeams = "ظرفیت تیم‌ها معتبر نیست.";
  }

  if (!values.image) {
    errors.image = "تصویر تورنمنت را انتخاب کنید.";
  } else if (typeof values.image !== "string") {
    if (
      !TOURNAMENT_IMAGE_TYPES.includes(values.image.type) ||
      values.image.size > TOURNAMENT_LIMITS.imageSize
    ) {
      errors.image = "تصویر انتخاب‌شده معتبر نیست.";
    }
  }

  const deadline = new Date(`${values.registrationDeadline}+03:30`).getTime();

  const startDate = new Date(`${values.startDate}+03:30`).getTime();

  if (!Number.isFinite(deadline)) {
    errors.registrationDeadline = "مهلت ثبت‌نام را مشخص کنید.";
  } else if (mode === "create" && deadline <= now) {
    errors.registrationDeadline = "مهلت ثبت‌نام باید در آینده باشد.";
  }

  if (!Number.isFinite(startDate)) {
    errors.startDate = "تاریخ شروع مسابقات را مشخص کنید.";
  } else if (mode === "create" && startDate <= now) {
    errors.startDate = "تاریخ شروع باید در آینده باشد.";
  } else if (Number.isFinite(deadline) && startDate <= deadline) {
    errors.startDate = "شروع مسابقات باید بعد از پایان ثبت‌نام باشد.";
  }

  const prizePool = Number(values.prizePool);

  if (
    values.prizePool === "" ||
    !Number.isSafeInteger(prizePool) ||
    prizePool < 0 ||
    prizePool > TOURNAMENT_LIMITS.prizePool
  ) {
    errors.prizePool = "مبلغ مجموع جوایز معتبر نیست.";
  }

  const invalidPrize = values.prizes.some((prize) => {
    const amount = Number(prize.amount);

    return prize.amount === "" || !Number.isSafeInteger(amount) || amount <= 0;
  });

  const allocatedPrize = values.prizes.reduce(
    (total, prize) => total + Number(prize.amount),
    0,
  );

  if (invalidPrize) {
    errors.prizes = "مبلغ هر جایزه باید یک عدد صحیح و مثبت باشد.";
  } else if (values.prizes.length > Math.min(8, Number(values.maxTeams))) {
    errors.prizes = "تعداد مقام‌های دارای جایزه معتبر نیست.";
  } else if (allocatedPrize !== prizePool) {
    errors.prizes =
      "مجموع جوایز اختصاص‌یافته باید برابر با مجموع جوایز مسابقات باشد.";
  }

  if (values.rules.length === 0) {
    errors.rules = "حداقل یک قانون برای مسابقات تعریف کنید.";
  } else if (
    values.rules.length > TOURNAMENT_LIMITS.rulesCount ||
    values.rules.some(
      (rule) => !rule.trim() || rule.length > TOURNAMENT_LIMITS.rule,
    )
  ) {
    errors.rules = "قوانین واردشده معتبر نیستند.";
  }

  return errors;
}
