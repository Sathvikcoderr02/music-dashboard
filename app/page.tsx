import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="card p-8 text-center">
        <h1 className="text-3xl font-semibold">LabelLift Music Distribution</h1>
        <p className="mt-2 text-slate-500">Mini dashboard built with Next.js</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/login" className="btn-primary">Login</Link>
          <Link href="/dashboard" className="btn-ghost">View Dashboard</Link>
        </div>
      </div>
    </div>
  );
}
