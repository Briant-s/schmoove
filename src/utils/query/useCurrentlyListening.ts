import { useQuery } from "@tanstack/react-query";
import { getValidAccessToken } from "../auth/profileFlow";

import type { CurrentlyPlaying } from "../types/queryObjects";

const BASE = import.meta.env.VITE_SPOTIFY_BASE;

async function fetchCurrentListen(
  access_token: string,
): Promise<CurrentlyPlaying | null> {
  const result = await fetch(`${BASE}/me/player/currently-playing`, {
    method: "GET",
    headers: { Authorization: `Bearer ${access_token}` },
  });

  if (result.status === 204) {
    return null;
  }

  if (!result.ok) {
    const errorBody = await result.json();
    throw new Error(
      `Failed to fetch currently playing: ${result.status} ${JSON.stringify(errorBody)}`,
    );
  }

  return await result.json();
}

export function useCurrentlyListen() {
  return useQuery({
    queryKey: ["currentListen"],
    queryFn: async () => {
      const validToken = await getValidAccessToken();
      return fetchCurrentListen(validToken);
    },
    refetchInterval: (query) => {
      const data = query.state.data;
      if (!data || !data.is_playing) return 30_000;
      return 15_000;
    },
    refetchOnWindowFocus: false,
  });
}
