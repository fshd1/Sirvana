import { mockTeams } from "./mockTeams";

export const mockMyTeams = [
  {
    ...mockTeams[0],
    membershipRole: "owner",
    pendingRequests: 3,
  },
  {
    ...mockTeams[2],
    membershipRole: "captain",
    pendingRequests: 2,
  },
  {
    ...mockTeams[4],
    membershipRole: "member",
    pendingRequests: 0,
  },
];
