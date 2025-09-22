"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Track = {
  id: string;
  title: string;
  artist: string;
  genre: string;
  releaseDate: string;
  status: "Draft" | "Submitted" | "Published" | "Rejected";
};

export default function TrackDetailsPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [track, setTrack] = useState<Track | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem("sessionUser");
    if (!session) {
      router.replace("/login");
      return;
    }
  }, [router]);

  useEffect(() => {
    if (!params?.id) return;
    fetch(`/api/tracks/${params.id}`)
      .then((r) => r.json())
      .then((data) => setTrack(data.track))
      .finally(() => setLoading(false));
  }, [params?.id]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Track Details</h1>
          <p className="text-sm text-slate-500">ID: {params?.id}</p>
        </div>
        <Link href="/dashboard" className="btn-ghost">Back</Link>
      </div>

      <div className="card p-6">
        {loading ? (
          <p className="text-sm text-slate-500">Loading...</p>
        ) : !track ? (
          <p className="text-sm text-red-600">Track not found</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="label">Title</p>
              <p className="text-lg font-medium">{track.title}</p>
            </div>
            <div>
              <p className="label">Artist</p>
              <p className="text-lg">{track.artist}</p>
            </div>
            <div>
              <p className="label">Genre</p>
              <p className="text-lg">{track.genre}</p>
            </div>
            <div>
              <p className="label">Release Date</p>
              <p className="text-lg">{new Date(track.releaseDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="label">Status</p>
              <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ring-slate-200 dark:ring-slate-700 w-fit">
                {track.status}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


