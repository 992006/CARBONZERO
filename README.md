# 🌱 CARBONZERO

> **Measure. Understand. Reduce.**

CarbonZero is an **AI-Powered Carbon Footprint Tracker PWA** built for modern climate-tech enthusiasts. Track your everyday activities across transportation, electricity, food, and shopping, understand your emissions through detailed analytics, and use AI-powered recommendations to make meaningful reductions.

## 🚀 Features

- **Activity Tracking**: Log daily habits across 5 main categories with dynamic emission calculations.
- **Carbon Dashboard**: Visualize your footprint, carbon score, and category breakdowns with interactive Recharts.
- **AI Carbon Coach**: Chat with an AI assistant that analyzes your personal footprint and suggests improvements.
- **What-If Simulator**: Experiment with alternative lifestyle choices (e.g., swapping a car ride for public transport) and instantly see the potential CO₂e savings.
- **Gamification & Goals**: Set reduction targets, join community challenges, earn badges, and climb the leaderboard.
- **PWA Ready**: Installable on mobile and desktop for offline tracking capabilities.

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Recharts
- **Backend**: Next.js API Routes, Server Actions
- **Database**: PostgreSQL (via Prisma ORM) - *Configured for SQLite out-of-the-box for easy local development*
- **Authentication**: NextAuth.js (Credentials Provider)
- **PWA**: `@ducanh2912/next-pwa`

## ⚙️ Local Setup

1. **Clone & Install**
   ```bash
   npm install
   ```

2. **Database & Environment**
   CarbonZero uses SQLite by default for rapid setup. Ensure you have the `.env` file generated or create one:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET="super-secret-key-for-local-dev"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Initialize Database**
   This command creates the schema and seeds the database with the Demo User and realistic sample data (30 days of activities).
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## 🎮 Hackathon Demo Mode

CarbonZero is designed to be demonstrated easily!

**Demo Credentials:**
- Email: `demo@carbonzero.app`
- Password: `Demo@123`
*(Or simply click the "Try Demo" button on the landing page!)*

**Demo Flow:**
1. Login to the Demo Account.
2. View the populated dashboard showing **8.42 kg CO₂e** (varies based on current date relative to seeded data).
3. Open the **Activity Tracker** and log a new journey.
4. Check the **What-If Simulator** to see the impact of choosing public transit.
5. Ask the **AI Carbon Coach** for personalized reduction tips.

## 🔒 Privacy & Data
All estimated emissions use standard baseline factors. CarbonZero focuses on "Estimated CO₂e" using generalized data and does not claim scientific exactitude. Your activity data is private to your account.

---
Built with ❤️ for a sustainable future.
