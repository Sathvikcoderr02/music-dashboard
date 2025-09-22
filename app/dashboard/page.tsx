"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Track = {
  id: string;
  title: string;
  artist: string;
  genre: string;
  releaseDate: string;
  status: "Draft" | "Submitted" | "Published" | "Rejected";
};

export default function DashboardPage() {
  const router = useRouter();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem("sessionUser");
    if (!session) {
      router.replace("/login");
      return;
    }
    fetch("/api/tracks")
      .then((r) => r.json())
      .then((data) => setTracks(data.tracks))
      .finally(() => setLoading(false));
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return tracks.filter((t) => {
      const matchesQuery = !q ||
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.genre.toLowerCase().includes(q);
      const matchesStatus = status === "All" || t.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [tracks, query, status]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Your Tracks</h1>
          <p className="text-sm text-slate-500">Manage uploads and releases</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/upload" className="btn-primary">Upload Track</Link>
        </div>
      </div>

      <div className="card p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <input className="input" placeholder="Search by title, artist, genre" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
            {['All','Draft','Submitted','Published','Rejected'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Mobile: cards */}
      <div className="grid gap-3 sm:hidden">
        {loading ? (
          <div className="card p-4 text-sm text-slate-500">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="card p-4 text-sm text-slate-500">No tracks found</div>
        ) : (
          filtered.map((t) => (
            <div key={t.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-semibold">{t.title}</div>
                  <div className="text-xs text-slate-400">{t.artist} • {t.genre}</div>
                </div>
                <span className="inline-flex items-center rounded-full px-2 py-1 text-[10px] font-medium ring-1 ring-inset ring-slate-700 bg-slate-800 text-slate-200">
                  {t.status}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm">
                <div className="text-slate-400">{new Date(t.releaseDate).toLocaleDateString()}</div>
                <Link className="btn-ghost" href={`/track/${t.id}`}>Details</Link>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop: table */}
      <div className="overflow-x-auto card hidden sm:block">
        <table className="min-w-full divide-y divide-slate-800">
          <thead className="bg-slate-900">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Title</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Artist</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Genre</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Release Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading ? (
              <tr><td className="px-4 py-6 text-center text-sm text-slate-400" colSpan={6}>Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td className="px-4 py-6 text-center text-sm text-slate-400" colSpan={6}>No tracks found</td></tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-900/60">
                  <td className="px-4 py-3 font-medium">{t.title}</td>
                  <td className="px-4 py-3">{t.artist}</td>
                  <td className="px-4 py-3">{t.genre}</td>
                  <td className="px-4 py-3">{new Date(t.releaseDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ring-slate-700 bg-slate-800 text-slate-200">
                      {t.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link className="btn-ghost" href={`/track/${t.id}`}>Details</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


