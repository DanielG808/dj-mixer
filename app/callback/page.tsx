import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { toast } from "sonner";

export default function CallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const error = searchParams.get("error");

    if (error) {
      toast.error("Spotify authentication failed. Try again.");
      router.replace("/");
      return;
    }
  }, [router, searchParams]);

  return null;
}
