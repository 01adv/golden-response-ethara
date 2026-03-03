"use client";

import { useEffect, useState } from "react";
import type { TicketTier } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  tier: TicketTier | null;
  conferenceTitle: string;
}

export default function BookingModal({
  open,
  onClose,
  tier,
  conferenceTitle,
}: Props) {
  const [confirmed, setConfirmed] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    const timeoutId = window.setTimeout(() => {
      setConfirmed(false);
      setName("");
      setEmail("");
      setCompany("");
      setError(null);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [open, tier]);

  if (!open || !tier) return null;

  const handleConfirm = () => {
    if (!name.trim() || !email.trim()) {
      setError("Please add at least your name and email to continue.");
      return;
    }

    setConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        {!confirmed ? (
          <>
            <h2 className="text-lg font-semibold text-gray-900">
              Book your ticket
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              You&apos;re about to reserve a{" "}
              <span className="font-semibold text-gray-900">{tier.name}</span>{" "}
              ticket for{" "}
              <span className="font-semibold text-gray-900">
                {conferenceTitle}
              </span>
              .
            </p>

            <div className="mt-4 rounded-lg bg-gray-50 p-3 text-xs text-gray-700">
              <div className="flex items-baseline justify-between">
                <span className="font-medium">{tier.name}</span>
                <span className="font-semibold">
                  ${tier.price.toLocaleString()}
                </span>
              </div>
              {tier.description && (
                <p className="mt-1 text-[11px] text-gray-600">
                  {tier.description}
                </p>
              )}
            </div>

            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                handleConfirm();
              }}
            >
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-gray-700"
                >
                  Full name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-lg border px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                  placeholder="Alex Johnson"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="booking-company"
                  className="block text-xs font-medium text-gray-700"
                >
                  Company (optional)
                </label>
                <input
                  id="booking-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1 w-full rounded-lg border px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                  placeholder="Your company name"
                />
              </div>

              {error && (
                <p className="text-xs text-red-600" role="alert">
                  {error}
                </p>
              )}

              <div className="mt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-900"
                >
                  Confirm booking
                </button>
              </div>

              <p className="mt-3 text-[11px] text-gray-500">
                This is a demo booking flow. No real payment will be processed.
              </p>
            </form>
          </>
        ) : (
          <>
            <h2 className="text-lg font-semibold text-gray-900">
              Booking confirmed
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              {name ? (
                <>
                  Thanks,{" "}
                  <span className="font-semibold text-gray-900">{name}</span>.
                </>
              ) : (
                "Thanks for your booking."
              )}{" "}
              Your{" "}
              <span className="font-semibold text-gray-900">{tier.name}</span>{" "}
              ticket for{" "}
              <span className="font-semibold text-gray-900">
                {conferenceTitle}
              </span>{" "}
              is confirmed.
            </p>
            <p className="mt-2 text-xs text-gray-600">
              In a real product, we&apos;d now email{" "}
              <span className="font-medium">{email || "your email"}</span> with
              your ticket and check-in details.
              {company &&
                ` We’ll also reference your company (“${company}”) on any attendee materials if applicable.`}
            </p>

            <div className="mt-4 rounded-lg bg-gray-50 p-3 text-xs text-gray-700">
              <div className="flex items-baseline justify-between">
                <span className="font-medium">{tier.name}</span>
                <span className="font-semibold">
                  ${tier.price.toLocaleString()}
                </span>
              </div>
              {tier.description && (
                <p className="mt-1 text-[11px] text-gray-600">
                  {tier.description}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-900"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

