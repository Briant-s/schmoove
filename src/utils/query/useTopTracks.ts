import { useQuery } from "@tanstack/react-query";
import { getValidAccessToken } from "../auth/profileFlow";
import { fetchTopTracks } from "./usersTop";

export type TimeRange = "short_term" | "medium_term" | "long_term";

export function useTopTracks(
  timeRange: "short_term" | "medium_term" | "long_term",
) {
  return useQuery({
    queryKey: ["topTracks", timeRange],
    queryFn: async () => {
      const validToken = await getValidAccessToken();
      return fetchTopTracks(validToken, { time_range: timeRange });
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}
