# Shandon's Den 🔞

> A premium, cinematic adult content platform frontend built with Next.js 15, React 19, and Tailwind CSS.

![Shandon's Den](https://via.placeholder.com/1200x600?text=Shandon's+Den+Preview)

## 🌟 Overview

Shandon's Den is a high-end, luxury-focused adult content platform designed for "entrepreneurs." It features a dark, cinematic UI with obsidian black, deep crimson, and gold accents. This project is a **Frontend-Only MVP** simulation, featuring no real backend, auth, or payments.

### 🎨 Design System
- **Theme:** Obsidian Black (`#050505`), Deep Crimson (`#990000`), Gold (`#ffd700`)
- **Effects:** Glassmorphism, Neon Glows, Framer Motion animations
- **Typography:** Geist Sans & Mono
- **Icons:** Lucide React

## 🛠️ Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, clsx, tailwind-merge
- **UI Components:** Shadcn/UI (Radix Primitives)
- **Animations:** Framer Motion
- **3D Visuals:** React Three Fiber / Drei
- **Charts:** Recharts
- **State Management:** Zustand (with persistence)
- **Icons:** Lucide React

## 🚀 Features (Mocked)

### 🔒 Compliance & Auth
- **Age Gate:** 18+ verification modal with persistent state.
- **Login/Register:** Cinematic auth screens with video backgrounds (simulated delay).
- **Settings:** Profile management and notification toggles.

### 📱 Core Experience
- **Cinematic Landing Page:** 3D particle background, scroll animations.
- **Feed:** Instagram-style feed with blurred locked content.
- **Stories:** Animated story rail with "Live" indicators.
- **Explore:** Grid view with masonry layout and category filters.

### 💎 Creator Tools
- **Dashboard:** Revenue charts, engagement stats, and AI insight stubs.
- **Profile:** Customizable creator profiles with banner, avatar, and tiered content tabs (Posts, Media, Locked).

### 💳 Monetization UI
- **Locked Content:** Blur-to-reveal overlays for premium posts.
- **Tipping:** Animated tip interactions.
- **Subscription:** Tiered access buttons.

## 📦 Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/shandons-den.git
    cd shandons_den
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open locally:**
    Visit `http://localhost:3000`

## 📂 Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── (auth)/          # Login/Register layouts
│   ├── (authenticated)/ # App shell (Sidebar/Header)
│   └── page.tsx         # Landing page
├── components/
│   ├── features/        # Business logic components (Feed, Charts, etc.)
│   ├── layout/          # Sidebar, Header
│   └── ui/              # Reusable UI atoms (Button, Card, etc.)
├── data/                # Mock data generators
├── lib/                 # Utilities (cn, etc.)
├── store/               # Zustand state stores
└── types/               # TypeScript definitions
```

## ⚠️ Disclaimer

This is a **demo project**. All data is mocked. No real financial transactions or authentication occur. This project is for portfolio and educational purposes only.

---

*Built by Cascade*
