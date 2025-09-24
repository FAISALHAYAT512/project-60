"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-6">
      <h1 className="text-5xl font-extrabold mb-6 text-center drop-shadow-lg">
        🌍 Travel Explorer
      </h1>
      <p className="text-lg max-w-2xl text-center mb-8">
        Discover breathtaking destinations, plan your trips, and explore the
        beauty of the world with us.
      </p>
      <Link
        href="/explore"
        className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-2xl shadow-lg hover:bg-gray-200 transition"
      >
        Start Exploring ✈️
      </Link>
    </main>
  );
}
