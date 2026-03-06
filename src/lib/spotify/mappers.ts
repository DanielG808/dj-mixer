import { MixerPlaylist, MixerTrack } from "../features/mixer/types";
import { SpotifyPlaylist, SpotifyTrack } from "./types";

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

export function toMixerPlaylist(playlist: SpotifyPlaylist): MixerPlaylist {
  return {
    id: playlist.id,
    spotifyUri: playlist.uri,
    externalUrl: playlist.external_urls.spotify,
    name: playlist.name,
    description: playlist.description,
    imageUrl: playlist.images[0]?.url ?? null,
    ownerName: playlist.owner.display_name ?? null,
    itemTotal: playlist.tracks.total,
    snapshotId: playlist.snapshot_id,
  };
}
