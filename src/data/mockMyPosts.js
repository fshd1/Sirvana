import { mockRecruitmentPosts } from "./mockRecruitmentPosts";

export const mockMyPosts = [
  {
    ...mockRecruitmentPosts[0],
    status: "active",
    views: 248,
    requestsCount: 8,
  },
  {
    ...mockRecruitmentPosts[2],
    status: "inactive",
    views: 126,
    requestsCount: 3,
  },
  {
    ...mockRecruitmentPosts[4],
    status: "expired",
    views: 312,
    requestsCount: 12,
  },
];
