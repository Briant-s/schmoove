import type { Image, Album, SimplifiedArtistObject } from "./common";

export interface ArtistObject {
  external_urls: { spotify: string };
  images: Image[];
  name: string;
  type: "artist";
  id: string;
  uri: string;
}

export interface TrackObject {
  album: Album;
  artists: SimplifiedArtistObject[];
  duration_ms: number;
  explicit: boolean;
  external_urls: { spotify: string };
  href: string;
  id: string;
  name: string;
  type: "track";
  uri: string;
}

export interface CurrentlyPlaying {
  timestamp: number;
  progress_ms: number;
  is_playing: boolean;
  item: TrackObject;
}
