import type { TicketTier } from "@/lib/types";

interface Props {
  tier: TicketTier;
  onSelect?: (tier: TicketTier) => void;
}

export default function TicketTierCard({ tier, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect ? () => onSelect(tier) : undefined}
      className="flex flex-col rounded-lg border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-black hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
    >
      <h3 className="text-sm font-semibold text-gray-900">{tier.name}</h3>
      <p className="mt-1 text-lg font-semibold text-gray-900">
        ${tier.price.toLocaleString()}
      </p>
      <p className="mt-1 text-xs text-gray-600">{tier.description}</p>
    </button>
  );
}

