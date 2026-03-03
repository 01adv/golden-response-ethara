"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="shadow-sm bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          <span className="rounded bg-black px-2 py-1 text-sm font-semibold text-white">
            Conf
          </span>{" "}
          <span className="text-gray-900">Market</span>
        </Link>

        <div className="flex gap-6 text-sm font-medium text-gray-700">
          <Link
            href="/"
            className="transition hover:text-black hover:underline"
          >
            Home
          </Link>
          <Link
            href="/organizer"
            className="transition hover:text-black hover:underline"
          >
            Organizer
          </Link>
        </div>
      </div>
    </nav>
  );
}

