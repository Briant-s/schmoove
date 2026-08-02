import type { TopArtists, TopTracks } from "../types/topObjects";
import type { TimeRange } from "./useTopTracks";

interface fetchParams {
  time_range?: TimeRange;
  limit?: number;
  offset?: number;
}

const BASE = import.meta.env.VITE_SPOTIFY_BASE;

export async function fetchTopTracks(
  access_token: string,
  { time_range = "short_term", limit = 25, offset = 0 }: fetchParams = {},
): Promise<TopTracks> {
  const params = new URLSearchParams({
    time_range,
    limit: limit.toString(),
    offset: offset.toString(),
  });

  const result = await fetch(`${BASE}/me/top/tracks?${params}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${access_token}` },
  });

  if (!result.ok) {
    const errorBody = await result.json();
    throw new Error(
      `Failed to fetch top tracks: ${result.status} ${JSON.stringify(errorBody)}`,
    );
  }

  return await result.json();
}

export async function fetchTopArtists(
  access_token: string,
  { time_range = "short_term", limit = 15, offset = 0 }: fetchParams = {},
): Promise<TopArtists> {
  const params = new URLSearchParams({
    time_range,
    limit: limit.toString(),
    offset: offset.toString(),
  });

  const result = await fetch(`${BASE}/me/top/artists?${params}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${access_token}` },
  });

  if (!result.ok) {
    const errorBody = await result.json();
    throw new Error(
      `Failed to fetch top tracks: ${result.status} ${JSON.stringify(errorBody)}`,
    );
  }

  return await result.json();
}
