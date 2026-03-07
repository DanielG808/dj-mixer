"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "../ui/Button";

export default function SpotifyLoginButton() {
  const [loading, setLoading] = useState(false);

  return (
    <Button
      disabled={loading}
      onClick={() => {
        setLoading(true);
        window.location.href = "/api/auth/spotify/login";
      }}
      className="h-12 px-8 bg-[#1DB954] text-black hover:brightness-110"
    >
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Sign in with Spotify
    </Button>
  );
}
