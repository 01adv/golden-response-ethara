"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { Conference, TicketTier } from "@/lib/types";
import { getAllConferences, formatConferenceDate } from "@/lib/utils";
import TicketTierCard from "@/components/TicketTierCard";
import BookingModal from "@/components/BookingModal";

export default function ConferenceDetailPage() {
  const params = useParams<{ id: string }>();
  const [conference, setConference] = useState<Conference | null>(null);
  const [open, setOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<TicketTier | null>(null);

  useEffect(() => {
    const all = getAllConferences();
    const found = all.find((c) => c.id === params.id);

    const timeoutId = window.setTimeout(() => {
      setConference(found ?? null);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [params.id]);

  if (!conference) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">
          Conference not found
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          The conference you&apos;re looking for doesn&apos;t exist or was
          removed.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <header className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
          {conference.location} • {formatConferenceDate(conference.date)}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">
          {conference.title}
        </h1>
        <p className="mt-2 text-sm text-gray-600">{conference.tagline}</p>
      </header>

      <section className="mt-8 grid gap-8 md:grid-cols-[2fr,1.3fr]">
        <div className="space-y-8">
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Description
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              {conference.description}
            </p>
          </section>

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Agenda
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-gray-700">
              {conference.agenda.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Tickets
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-4">
              {conference.ticketTiers.map((tier) => (
                <TicketTierCard
                  key={tier.id}
                  tier={tier}
                  onSelect={(chosenTier) => {
                    setSelectedTier(chosenTier);
                    setOpen(true);
                  }}
                />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Tags
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {conference.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </aside>
      </section>

      <BookingModal
        open={open}
        onClose={() => setOpen(false)}
        tier={selectedTier}
        conferenceTitle={conference.title}
      />
    </main>
  );
}

