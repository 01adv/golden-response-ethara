import Link from "next/link";
import type { Conference } from "@/lib/types";
import { formatConferenceDate } from "@/lib/utils";

interface Props {
  conference: Conference;
}

export default function ConferenceCard({ conference }: Props) {
  const minPrice = Math.min(...conference.ticketTiers.map((t) => t.price));

  return (
    <article className="flex flex-col justify-between rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          {conference.title}
        </h2>
        <p className="mt-1 text-sm text-gray-600">{conference.tagline}</p>

        <div className="mt-3 text-xs text-gray-500">
          <p>{conference.location}</p>
          <p>{formatConferenceDate(conference.date)}</p>
        </div>

        <div className="mt-3 text-sm font-medium text-gray-900">
          Starting at ${minPrice}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {conference.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <Link
        href={`/conference/${conference.id}`}
        className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        View details
        <span aria-hidden="true" className="ml-1">
          →
        </span>
      </Link>
    </article>
  );
}

