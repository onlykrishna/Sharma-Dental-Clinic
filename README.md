# Sharma Dental Clinic — Clinical Web & Appointment Platform

A responsive **Next.js + TypeScript + Firebase** dental clinic platform featuring online appointment booking, doctor profiles, FAQ and blog hubs, and a clinical admin portal.

🌐 **Live Demo:** [sharma-dental-clinic-official.vercel.app](https://sharma-dental-clinic-official.vercel.app)

## Key Features

- **Online Appointment Booking (`/book`):** Patient scheduling workflow backed by Firebase.
- **Clinical Information Hubs:** Dedicated routes for Doctor Profiles (`/doctors`, `/doctors/sharma`), About (`/about`), FAQ (`/faq`), and Blog (`/blog`, `/blog/[id]`).
- **Clinical Admin Portal (`/admin`):** Role-gated administration interface for managing clinic records and inquiries.
- **Responsive UI:** Built with Next.js App Router, Tailwind CSS, shadcn/ui, Framer Motion, and Lucide icons.

## Tech Stack

- **Framework:** Next.js, React, TypeScript
- **Styling & UI:** Tailwind CSS, shadcn/ui, Framer Motion, Lucide React
- **Backend & Hosting:** Firebase, Vercel

## Setup & Installation

```bash
npm install
npm run dev
```

## Recommended Improvements

- Add `.env.example` for Firebase configuration keys.
- Add end-to-end Playwright smoke tests for the booking flow and admin gate.
