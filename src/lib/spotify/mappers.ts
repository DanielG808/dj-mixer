import { MixerTrack } from "../features/mixer/types";
import { SpotifyTrack } from "./types";

export function toMixerTrack(track: SpotifyTrack): MixerTrack {
  const artistNames = track.artists.map((a) => a.name);

  return {
    id: track.id ?? track.uri,
    spotifyUri: track.uri,
    externalUrl: track.external_urls.spotify,
    title: track.name,
    artistNames,
    artistLabel: artistNames.join(", "),
    albumTitle: track.album.name,
    albumArtUrl: track.album.images[0]?.url ?? null,
    durationMs: track.duration_ms,
    explicit: track.explicit,
    previewUrl: track.preview_url,
  };
}
