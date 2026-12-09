export const TOURNAMENT_STATUSES = [
  {
    value: "all",
    label: "همه",
  },
  {
    value: "registration",
    label: "در حال ثبت‌نام",
  },
  {
    value: "ongoing",
    label: "در حال برگزاری",
  },
  {
    value: "upcoming",
    label: "به‌زودی",
  },
  {
    value: "completed",
    label: "برگزارشده",
  },
];

export const TOURNAMENT_STATUS_CONFIG = {
  registration: {
    label: "در حال ثبت‌نام",
    color: "bg-primary/10 text-primary",
  },
  ongoing: {
    label: "در حال برگزاری",
    color: "bg-success/10 text-success",
  },
  upcoming: {
    label: "به‌زودی",
    color: "bg-info/10 text-info",
  },
  completed: {
    label: "برگزارشده",
    color: "bg-surface-elevated text-muted",
  },
};

export const TOURNAMENT_SORT_OPTIONS = [
  {
    value: "newest",
    label: "جدیدترین",
  },
  {
    value: "oldest",
    label: "قدیمی‌ترین",
  },
  {
    value: "highest_prize",
    label: "بیشترین جایزه",
  },
  {
    value: "lowest_prize",
    label: "کمترین جایزه",
  },
];

export const TOURNAMENT_FORMATS = [
  {
    value: "single_elimination",
    label: "Single Elimination",
  },
  {
    value: "double_elimination",
    label: "Double Elimination",
  },
  {
    value: "round_robin",
    label: "Round Robin",
  },
];
