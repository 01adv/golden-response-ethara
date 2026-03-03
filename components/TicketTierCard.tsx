import type { TicketTier } from "@/lib/types";

interface Props {
  tier: TicketTier;
}

export default function TicketTierCard({ tier }: Props) {
  return (
    <div className="flex flex-col rounded-lg border bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-900">{tier.name}</h3>
      <p className="mt-1 text-lg font-semibold text-gray-900">
        ${tier.price.toLocaleString()}
      </p>
      <p className="mt-1 text-xs text-gray-600">{tier.description}</p>
    </div>
  );
}

