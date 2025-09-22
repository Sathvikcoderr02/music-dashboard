"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

type Session = { username: string } | null;

export default function AuthNav() {
  const [session, setSession] = useState<Session>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const raw = localStorage.getItem("sessionUser");
      setSession(raw ? JSON.parse(raw) : null);
    } catch {}
  }, [pathname]);

  function handleLogout() {
    localStorage.removeItem("sessionUser");
    setLoggedIn(false);
    router.push("/login");
  }

  if (!session) {
    return (
      <Link className="btn-primary" href="/login">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
          <path d="M12 1a5 5 0 00-5 5v3H6a2 2 0 00-2 2v7a2 2 0 002 2h12a2 2 0 002-2v-7a2 2 0 00-2-2h-1V6a5 5 0 00-5-5zm-3 8V6a3 3 0 116 0v3H9z"/>
        </svg>
        <span>Login</span>
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="hidden sm:inline text-sm text-slate-400">{session.username}</span>
      <button className="btn-danger" onClick={handleLogout}>Logout</button>
    </div>
  );
}


