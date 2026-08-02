import type { ArtistObject, TrackObject } from "./queryObjects";

export interface TopTracks {
  href: string;
  limit: number;
  next?: string;
  offset: number;
  previous?: string;
  total: number;
  items: TrackObject[];
}

export interface TopArtists {
  href: string;
  limit: number;
  next?: string;
  offset: number;
  previous?: string;
  total: number;
  items: ArtistObject[];
}
