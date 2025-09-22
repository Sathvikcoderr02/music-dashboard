export type Track = {
  id: string;
  title: string;
  artist: string;
  genre: string;
  releaseDate: string; // ISO date string
  status: "Draft" | "Submitted" | "Published" | "Rejected";
};

// In-memory mock store. In a real app this would be a database.
let tracks: Track[] = [
  {
    id: "1",
    title: "Midnight Echoes",
    artist: "Ava Collins",
    genre: "Electronic",
    releaseDate: "2024-02-15",
    status: "Published",
  },
  {
    id: "2",
    title: "Golden Skies",
    artist: "Noah Rivera",
    genre: "Pop",
    releaseDate: "2024-06-10",
    status: "Submitted",
  },
  {
    id: "3",
    title: "Waves & Wires",
    artist: "Kai Nakamura",
    genre: "Indie",
    releaseDate: "2023-11-03",
    status: "Draft",
  },
];

export function listTracks(): Track[] {
  return tracks;
}

export function getTrackById(id: string): Track | undefined {
  return tracks.find((t) => t.id === id);
}

export function createTrack(input: Omit<Track, "id" | "status"> & { status?: Track["status"] }): Track {
  const newTrack: Track = {
    id: String(Date.now()),
    title: input.title,
    artist: input.artist,
    genre: input.genre,
    releaseDate: input.releaseDate,
    status: input.status ?? "Submitted",
  };
  tracks = [newTrack, ...tracks];
  return newTrack;
}


