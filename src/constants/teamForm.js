export const DEFAULT_TEAM_FORM = {
  name: "",
  tag: "",
  description: "",
  bio: "",
  location: "",
  playTime: "",
  founderRole: "",
  isRecruiting: true,
  logo: null,
  cover: null,
};

export const TEAM_LIMITS = {
  name: 40,
  tag: 6,
  description: 200,
  bio: 1500,
  location: 60,
  logoSize: 2 * 1024 * 1024,
  coverSize: 5 * 1024 * 1024,
};

export const TEAM_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
