"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function UploadPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("Pop");
  const [releaseDate, setReleaseDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const session = localStorage.getItem("sessionUser");
    if (!session) router.replace("/login");
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/tracks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, artist, genre, releaseDate, status: "Submitted" }),
      });
      if (!res.ok) throw new Error("Failed to create");
      router.push("/dashboard");
    } catch (err) {
      setError("Could not upload track. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="card p-6">
        <h1 className="mb-1 text-2xl font-semibold">Upload New Track</h1>
        <p className="mb-6 text-sm text-slate-500">Provide metadata for your release</p>
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="title">Track Title</label>
            <input id="title" className="input mt-1" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Midnight Echoes" />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="artist">Artist Name</label>
            <input id="artist" className="input mt-1" value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Ava Collins" />
          </div>
          <div>
            <label className="label" htmlFor="genre">Genre</label>
            <select id="genre" className="input mt-1" value={genre} onChange={(e) => setGenre(e.target.value)}>
              {['Pop','Electronic','Indie','Hip-Hop','Rock','Jazz','Classical'].map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="releaseDate">Release Date</label>
            <input id="releaseDate" type="date" className="input mt-1" value={releaseDate} onChange={(e) => setReleaseDate(e.target.value)} />
          </div>
          {error && <p className="sm:col-span-2 text-sm text-red-600">{error}</p>}
          <div className="sm:col-span-2 flex items-center gap-3">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Uploading..." : "Submit"}
            </button>
            <button type="button" className="btn-ghost" onClick={() => router.push("/dashboard")}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}


