"use client";

import { useEffect, useState } from "react";
import type { Conference } from "@/lib/types";
import { getAllConferences } from "@/lib/utils";
import ConferenceCard from "@/components/ConferenceCard";

export default function HomePage() {
  const [conferences, setConferences] = useState<Conference[]>([]);

  useEffect(() => {
    setConferences(getAllConferences());
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
            Upcoming conferences
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Browse curated events or add your own via the organizer dashboard.
          </p>
        </div>
      </section>

      {conferences.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed bg-white p-8 text-center text-sm text-gray-600">
          No conferences yet. Use the Organizer page to create your first event.
        </div>
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {conferences.map((conf) => (
            <ConferenceCard key={conf.id} conference={conf} />
          ))}
        </section>
      )}
    </main>
  );
}

