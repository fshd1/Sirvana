export const DEFAULT_TOURNAMENT_FORM = {
  title: "",
  description: "",
  fullDescription: "",
  image: null,
  format: "single_elimination",
  maxTeams: "16",
  isOnline: true,
  startDate: "",
  registrationDeadline: "",
  prizePool: "0",
  entryFee: 0,
  prizes: [],
  rules: [],
};

export const TOURNAMENT_LIMITS = {
  title: 100,
  description: 200,
  fullDescription: 3000,
  rule: 300,
  rulesCount: 20,
  imageSize: 5 * 1024 * 1024,
  prizePool: 100000000000,
};

export const TOURNAMENT_TEAM_CAPACITIES = [4, 8, 16, 32, 64];

export const TOURNAMENT_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
