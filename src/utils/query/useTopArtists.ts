import { useQuery } from "@tanstack/react-query";
import { getValidAccessToken } from "../auth/profileFlow";
import { fetchTopArtists } from "./usersTop";

export function useTopArtists(
  timeRange: "short_term" | "medium_term" | "long_term",
) {
  return useQuery({
    queryKey: ["topArtists", timeRange],
    queryFn: async () => {
      const validToken = await getValidAccessToken();
      return fetchTopArtists(validToken, { time_range: timeRange });
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}
