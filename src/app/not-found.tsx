import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b0b12] px-6">
      {/* Background blobs */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-pink-500/30 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />

      {/* Card */}
      <div className="relative z-10 max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl">
        {/* Emoji / vibe */}
        <div className="text-6xl">🛸</div>

        {/* Funky heading */}
        <h1 className="mt-4 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-6xl font-extrabold text-transparent">
          404
        </h1>

        <h2 className="mt-2 text-xl font-semibold text-gray-100">
          Lost in Space
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Oops! The page you’re looking for drifted into another dimension.
        </p>

        {/* CTA */}
        <Link
          href="/"
          className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-indigo-500 px-6 py-3 text-sm font-medium text-white transition hover:scale-105"
        >
          Take me home
          <span className="transition group-hover:translate-x-1">🚀</span>
        </Link>
      </div>
    </div>
  );
}
