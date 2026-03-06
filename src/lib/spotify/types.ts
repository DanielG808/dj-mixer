export type SpotifyImage = {
  url: string;
  height: number | null;
  width: number | null;
};

export type SpotifyExternalUrls = {
  spotify: string;
};

export type SpotifyArtist = {
  id: string;
  name: string;
  uri: string;
  href: string;
  type: "artist";
  external_urls: SpotifyExternalUrls;
};

export type SpotifyAlbum = {
  id: string;
  name: string;
  uri: string;
  href: string;
  type: "album";
  images: SpotifyImage[];
  artists: SpotifyArtist[];
  external_urls: SpotifyExternalUrls;
  release_date?: string;
  release_date_precision?: "year" | "month" | "day";
};

export type SpotifyTrack = {
  id: string | null;
  name: string;
  uri: string;
  href: string;
  type: "track";
  duration_ms: number;
  explicit: boolean;
  preview_url: string | null;
  track_number: number;
  disc_number: number;
  is_local: boolean;
  popularity?: number;
  album: SpotifyAlbum;
  artists: SpotifyArtist[];
  external_urls: SpotifyExternalUrls;
};

export type SpotifyUserRef = {
  id: string;
  display_name: string | null;
  href: string;
  uri: string;
  type: "user";
  external_urls: SpotifyExternalUrls;
};

export type SpotifyPlaylistItemsRef = {
  href: string;
  total: number;
};

export type SpotifyPlaylist = {
  id: string;
  name: string;
  description: string | null;
  href: string;
  uri: string;
  type: "playlist";
  public: boolean | null;
  collaborative: boolean;
  snapshot_id: string;
  images: SpotifyImage[];
  owner: SpotifyUserRef;
  external_urls: SpotifyExternalUrls;
  tracks: SpotifyPlaylistItemsRef;
};

export type SpotifyPlaylistItem = {
  added_at: string | null;
  added_by: SpotifyUserRef | null;
  is_local: boolean;
  track: SpotifyTrack | null;
};

export type SpotifyDevice = {
  id: string | null;
  is_active: boolean;
  is_private_session: boolean;
  is_restricted: boolean;
  name: string;
  type: string;
  volume_percent: number | null;
  supports_volume?: boolean;
};

export type SpotifyPlaybackContext = {
  type: string;
  href: string | null;
  uri: string;
  external_urls: SpotifyExternalUrls;
};

export type SpotifyPlaybackItem = SpotifyTrack | null;

export type SpotifyPlaybackState = {
  device: SpotifyDevice;
  repeat_state: "off" | "track" | "context";
  shuffle_state: boolean;
  context: SpotifyPlaybackContext | null;
  timestamp: number;
  progress_ms: number | null;
  is_playing: boolean;
  item: SpotifyPlaybackItem;
  currently_playing_type?: "track" | "episode" | "ad" | "unknown";
};
