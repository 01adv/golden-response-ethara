import Link from "next/link";
import type { Conference } from "@/lib/types";
import { formatConferenceDate } from "@/lib/utils";

interface Props {
  conference: Conference;
}

const GRADIENTS = [
  "from-pink-50 via-pink-100 to-rose-50",
  "from-sky-50 via-blue-100 to-indigo-50",
  "from-green-50 via-emerald-100 to-teal-50",
  "from-yellow-50 via-orange-100 to-orange-50",
  "from-purple-50 via-violet-100 to-purple-50",
] as const;

const getGradientForId = (id: string): string => {
  let hash = 0;

  for (let i = 0; i < id.length; i += 1) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }

  const index = Math.abs(hash) % GRADIENTS.length;

  return GRADIENTS[index];
};

export default function ConferenceCard({ conference }: Props) {
  const minPrice = Math.min(...conference.ticketTiers.map((tier) => tier.price));
  const bgGradient = getGradientForId(conference.id);

  return (
    <article
      className={`flex flex-col justify-between rounded-xl bg-gradient-to-br ${bgGradient} p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
    >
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

