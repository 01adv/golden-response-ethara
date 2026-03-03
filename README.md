## Conference Marketplace Demo

This is a frontend-only Conference Marketplace demo built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.  
It showcases a small SaaS-style product where:

- **Organizers** can create and publish conferences.
- **Attendees** can browse conferences and book tickets through a mock booking flow.

Everything runs **client-side** with **mock data + localStorage**, with no backend or API routes.

### Screenshots

#### Dashboard / Home (Conference listing)

```text
public/demo-img/Dashboard.png
```

#### Conference detail + ticket booking

```text
public/demo-img/conference-detail.png
public/demo-img/book-ticket.png
```

#### Create conference (Organizer flow)

```text
public/demo-img/create-conf.png
```

You can embed these in markdown as images if your viewer renders local assets, for example:

```md
![Dashboard](public/demo-img/Dashboard.png)
![Conference detail](public/demo-img/conference-detail.png)
![Book ticket](public/demo-img/book-ticket.png)
![Create conference](public/demo-img/create-conf.png)
```

## Features

- **Conference listing page** (`/`)
  - Responsive grid of conference cards.
  - Each card shows title, tagline, date, location, starting price, and tags.
  - “View details” link to the conference detail page.

- **Conference detail page** (`/conference/[id]`)
  - Hero section with location, date, title, and tagline.
  - Description and agenda sections.
  - Ticket tiers with gradient pricing cards.
  - “Book Ticket” interaction with a booking modal and confirmation state.

- **Organizer page** (`/organizer`)
  - Form to create a new conference.
  - Fields: title, tagline, description, location, date, base price, tags, and ticket tiers.
  - New conferences stored in `localStorage` and merged with mock data.

- **Navigation**
  - Simple navbar with links to Home and Organizer.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State management**: React hooks (`useState`, `useEffect`)
- **Data**:
  - Mock conference data in the codebase.
  - Organizer-created conferences in `localStorage`.
  - No backend, no API routes, no server actions.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Data & Behavior

- On load, the app:
  - Reads predefined conferences from a mock data file.
  - Reads any conferences from `localStorage`.
  - Merges them into a single list for rendering.
- The booking flow is **purely mock**:
  - Selecting a ticket tier opens a modal for confirmation.
  - No payment, no persistence beyond the modal state.

## Project Conventions

- **Components**
  - Functional React components only.
  - Prefer small, reusable pieces (e.g. `ConferenceCard`, `TicketTierCard`, `BookingModal`, `Navbar`).
  - Keep business logic minimal inside presentational components; utilities live under `lib/`.

- **Styling**
  - Tailwind utility classes for layout and visual design.
  - Light gradients are used for key cards (conferences, ticket tiers) to keep the UI polished but not overdesigned.

- **Error handling**
  - Friendly “Conference not found” state for invalid IDs.
  - Basic validation for organizer forms.
  - Defensive handling around `localStorage` parsing to avoid runtime crashes.

## Limitations

This is a **demo** project and intentionally does **not** include:

- Authentication or user accounts.
- Real payments or bookings.
- API routes, databases, or server-side persistence.

The goal is to demonstrate clean, maintainable frontend architecture and a smooth UI/UX for a conference marketplace. 
