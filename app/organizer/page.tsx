"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";
import type { Conference } from "@/lib/types";
import { saveConference } from "@/lib/storage";

const initialForm = {
  title: "",
  tagline: "",
  description: "",
  location: "",
  date: "",
  basePrice: "",
  tags: "",
  agenda: "",
};

type FormState = typeof initialForm;

export default function OrganizerPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState<string | null>(null);

  function handleChange(
    field: keyof FormState,
    value: string
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.title || !form.date || !form.basePrice) {
      setError("Please fill in title, date, and base price.");
      return;
    }

    const priceNumber = Number(form.basePrice);
    if (Number.isNaN(priceNumber) || priceNumber <= 0) {
      setError("Base price must be a positive number.");
      return;
    }

    const conference: Conference = {
      id: uuid(),
      title: form.title,
      tagline: form.tagline,
      description: form.description,
      location: form.location,
      date: form.date,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      agenda: form.agenda
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      ticketTiers: [
        {
          id: "standard",
          name: "Standard",
          price: priceNumber,
          description: "General admission",
        },
      ],
    };

    saveConference(conference);
    router.push("/");
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
        Create conference
      </h1>
      <p className="mt-2 text-sm text-gray-600">
        Fill in the basic details, agenda, and pricing. This is a demo, so only
        a few core fields are required.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-xl bg-white p-6 shadow-sm"
      >
        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Title *
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            placeholder="e.g. React Summit 2026"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Tagline
          </label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => handleChange("tagline", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            placeholder="Short one-line pitch"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="min-h-[96px] w-full rounded-lg border px-3 py-2 text-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            placeholder="What is this conference about?"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700">
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => handleChange("location", e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="City, Country"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700">
              Date *
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => handleChange("date", e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700">
              Base price (USD) *
            </label>
            <input
              type="number"
              min={0}
              value={form.basePrice}
              onChange={(e) => handleChange("basePrice", e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="199"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={form.tags}
              onChange={(e) => handleChange("tags", e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="React, Frontend, SaaS"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Agenda (one item per line)
          </label>
          <textarea
            value={form.agenda}
            onChange={(e) => handleChange("agenda", e.target.value)}
            className="min-h-[96px] w-full rounded-lg border px-3 py-2 text-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            placeholder={"Opening session\nKeynote\nPanel discussion"}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-black px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-900"
          >
            Create conference
          </button>
        </div>
      </form>
    </main>
  );
}

