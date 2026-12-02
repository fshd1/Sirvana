export const PLAYER_ROLES = [
  { value: "all", label: "همه" },
  { value: "carry", label: "Carry" },
  { value: "mid", label: "Mid" },
  { value: "offlane", label: "Offlane" },
  { value: "soft_support", label: "Soft Support" },
  { value: "hard_support", label: "Hard Support" },
];

export const PLAYER_RANKS = [
  { value: "all", label: "همه رتبه‌ها" },
  { value: "herald", label: "Herald" },
  { value: "guardian", label: "Guardian" },
  { value: "crusader", label: "Crusader" },
  { value: "archon", label: "Archon" },
  { value: "legend", label: "Legend" },
  { value: "ancient", label: "Ancient" },
  { value: "divine", label: "Divine" },
  { value: "immortal", label: "Immortal" },
];

export const PLAYER_PLAY_TIMES = [
  { value: "all", label: "همه" },
  { value: "morning", label: "صبح" },
  { value: "afternoon", label: "ظهر" },
  { value: "evening", label: "عصر" },
  { value: "night", label: "شب" },
  { value: "flexible", label: "شناور" },
];

export const PLAYER_SORT_OPTIONS = [
  { value: "newest", label: "جدیدترین" },
  { value: "oldest", label: "قدیمی‌ترین" },
  { value: "highest_mmr", label: "بیشترین MMR" },
  { value: "lowest_mmr", label: "کمترین MMR" },
];

export const DEFAULT_PLAYER_FILTERS = {
  role: "all",
  rank: "all",
  playTime: "all",
  isLookingForTeam: false,
};
