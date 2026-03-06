export type MixerTrack = {
  id: string;
  spotifyUri: string;
  externalUrl: string;
  title: string;
  artistNames: string[];
  artistLabel: string;
  albumTitle: string;
  albumArtUrl: string | null;
  durationMs: number;
  explicit: boolean;
  previewUrl: string | null;
};

export type MixerPlaylist = {
  id: string;
  spotifyUri: string;
  externalUrl: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  ownerName: string | null;
  itemTotal: number;
  snapshotId: string;
};

export type DeckId = "A" | "B";

export type DeckState = {
  deckId: DeckId;
  track: MixerTrack | null;
  progressMs: number;
  isPlaying: boolean;
  volumePercent: number;
  tempoPercent: number;
};

export type LibraryState = {
  playlists: MixerPlaylist[];
  selectedPlaylistId: string | null;
  tracksByPlaylistId: Record<string, MixerTrack[]>;
};
