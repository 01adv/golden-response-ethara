1. CONTEXT AND ROLE

You are a senior frontend engineer building a demo SaaS-style web application.

We are building a Conference Marketplace platform where:
- Organizations can create and publish conferences.
- Users can browse conferences and book tickets.

This is a frontend-focused demo meant to simulate a real product.
It is NOT a production-grade system.

Avoid overengineering.


2. OBJECTIVE

Build a minimal but polished Conference Marketplace with:

- Conference listing page
- Conference detail page
- Organizer page to create conferences
- Mock ticket booking flow

The system must:
- Start with predefined mock conference data
- Allow new conferences to be added via local state or localStorage
- Keep everything client-side
- Focus on clarity, clean architecture, and reusable components


3. LAYOUT REQUIREMENTS

Home Page ("/")
- Responsive grid of conference cards
- Each card shows: title, tagline, date, location, starting price, tags
- “View Details” button

Conference Detail Page ("/conference/[id]")
- Hero section (title + tagline)
- Description section
- Agenda section (simple vertical list)
- Ticket tiers section (pricing cards)
- “Book Ticket” button
- Booking modal with confirmation state

Organizer Page ("/organizer")
- Form to create conference
- Fields: title, tagline, description, location, date, base price, tags
- On submit: add new conference to localStorage or in-memory state
- Redirect to homepage after creation

Navigation:
- Simple navbar with links to Home and Organizer


4. DATA PROCESSING REQUIREMENTS

- Define a TypeScript interface for Conference.
- Use a mock data file for initial conferences.
- Organizer-created conferences must be stored in localStorage.
- Merge mock data + localStorage data on app load.
- Do NOT use a database.
- Do NOT use API routes.
- Do NOT use server actions.
- No authentication required.
- Booking flow should NOT persist data.

Keep state management simple using React hooks only.


5. ERROR HANDLING

- Handle invalid or missing conference ID on the detail page.
- Handle empty form submissions with basic validation.
- Handle localStorage parsing errors safely.
- Prevent app crashes due to undefined fields.
- Show user-friendly error messages when needed


6. PERFORMANCE AND SCALABILITY CONSIDERATIONS

This is a demo, but follow react best practices

- Avoid unnecessary re-renders.
- Keep components modular and reusable.
- Keep logic separated from UI where reasonable.
- Ensure the app works smoothly with 20–50 conferences.
- Use a clean folder structure.


7. TOOLS AND TECH STACK

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Functional components only
- No external UI libraries
- No global state libraries
- No backend infrastructure


Do not add features outside this scope.
Keep implementation clear, readable, and maintainable.

