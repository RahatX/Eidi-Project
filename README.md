# 🌙 Project Eid - 2026

![Project Eid Banner](https://img.shields.io/badge/Next.js-15+-black?style=for-the-badge&logo=next.js)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-47A248?style=for-the-badge&logo=mongodb)
![GSAP](https://img.shields.io/badge/GSAP-Interactive-88CE02?style=for-the-badge&logo=greensock)

A premium, interactive web experience designed for Eid celebrations. This project combines state-of-the-art animations with a sleek glassmorphic UI to create a memorable "Eidi" request and "Thank You" flow.

---

## ✨ Key Features

- **🎭 Cinematic Pre-Loading**: A high-end opening sequence featuring `GSAP` animations, dynamic `TextType` effects (Bengali support), and curated `Lottie` animations.
- **🔐 Smart User Onboarding**: Beautifully animated `UserModal` that captures names and logs entry times in real-time.
- **💸 Interactive Eidi Section**:
  - **Digital QR Card**: A stylized payment card supporting bKash & Nagad (with hover & float effects).
  - **Persistence**: Tracks "Eidi Sent" status directly to MongoDB.
  - **The "No" Trap**: A playful modal that triggers random Bengali messages when a user tries to skip giving Eidi.
- **💖 Premium Thank You Flow**: A dedicated page for gratitude, featuring floating hearts, sparkles, and a final "Okay" finish action.
- **🛠 Admin Dashboard**: A secure area to manage user entries, delete records, and update payment statuses.
- **📱 Fully Responsive**: Optimized for every device, from desktop widescreens to mobile viewports.

---

## 🚀 Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Cutting-edge utility-first CSS)
- **Animations**:
  - [GSAP](https://greensock.com/gsap/) (Advanced timeline & scroll orchestrations)
  - [Lottie-React](https://github.com/gamertree/lottie-react) (High-performance vector animations)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas) (Serverless connection with smart caching)
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [Shadcn UI](https://ui.shadcn.com/)

---

## 🛠 Installation & Setup

1. **Clone the repository**:

   ```bash
   git clone https://github.com/your-username/project-eid.git
   cd project-eid
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:

   ```env
   DB_USER=your_mongodb_user
   DB_PASSWORD=your_mongodb_password
   # OR use full URI
   MONGODB_URI=your_full_mongodb_connection_string
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:4200](http://localhost:4200) in your browser.

---

## 📂 Project Structure

```bash
src/
├── app/              # Next.js App Router & API routes
├── components/       # Core UI Components (PreLoading, Eidi, ThankYou)
├── database/         # MongoDB Connection logic (Serverless optimized)
├── lib/              # Utility functions (cn, animations)
└── public/           # Lottie JSONs, Images, and static assets
```

---

## 🎨 Design Philosophy

Project Eid focuses on **Micro-Interactions**. Every click, hover, and page change is handled by GSAP timelines to ensure the web app feels like a native mobile experience.

- **Glassmorphism**: Heavy use of `backdrop-blur` and subtle white borders.
- **Fluidity**: Using `100dvh` ensures the UI never breaks on mobile browsers with dynamic toolbars.
- **Color Palette**: Dark mode base with `Emerald` and `Purple` accent glows.

---

## 📝 License

This project is licensed under the MIT License. Feel free to use it for your own Eid celebrations!

> **Created with ❤️ for the Eid Festival 2026**
