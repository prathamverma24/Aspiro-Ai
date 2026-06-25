# 🌌 Aspiro AI Study Optimizer

Aspiro AI is a highly immersive, high-precision study optimization companion tailored for aspirants of elite competitive exams (such as UPSC, SSC, JEE, NEET, GATE, and civil services). It leverages cutting-edge server-side AI integrations, granular progress analytics, gamified deep-work engines, and customizable ambient UI environments to turn preparation into a structured, highly productive, and stress-free journey.

---

## 🚀 Core Modules

### 1. 📊 Overview Hub
* **Dynamic Analytics**: A unified control dashboard tracking daily preparation hours, syllabus milestones, and streak performance.
* **AI-Generated Motivation**: High-impact, contextual daily quotes curated in real-time or served gracefully through offline fallbacks when rate limits are active.
* **Prioritized Tasks**: Actionable daily task manager to organize subjects, focus durations, and revision cycles.

### 2. 🗓️ Study Planner
* **Dynamic Time Blocking**: Build highly structured daily revision tables and spaced retrieval plans.
* **Spaced Repetition Schedule**: Optimize preparation dates and automatically trigger reminder alerts for high-yield topics.

### 3. 🗺️ Syllabus Tracker
* **Granular Milestones**: Track exam-specific micro-topics (e.g., Physics, Indian Polity, Quantitative Aptitude) with color-coded completeness indicators.
* **Structured Progress**: Track syllabus percentages at a glance using highly responsive progress indicators.

### 4. 📝 Test Analyzer
* **Cognitive Diagnostics**: Submit mock test mock reports to obtain an instant vector breakdown of strengths, weaknesses, and revision strategies.
* **Exam Strategies**: Actionable suggestions including dual-pass time management formulas and error elimination tactics.

### 5. 👁️ Focus Forest
* **Gamified Deep Work**: A customized study timer with dynamic visual feedback that simulates planting trees and cultivating visual gardens during deep-work intervals.
* **Ambient Soundscapes**: Built-in sound toggles to trigger soothing focus loops designed for high cognitive engagement.

### 6. ⚡ Adaptive Practice Hub & Spaced Flashcards
* **Gemini Question Generator**: Creates adaptive multiple-choice questions tailored to specific subjects, difficulty levels, and syllabus chapters.
* **Active Recall Cards**: Generate smart revision flashcards in real-time or access a diverse deck of predefined mastercards.

### 7. 🤖 AI Doubt Solver & Mentor
* **Instant Concept Breakdowns**: An interactive companion trained to demystify complex formulas, historical timelines, and logical matrices.
* **Contextual Suggestions**: Proactive study hooks that suggest active recall questions and micro-summaries.

---

## 🎨 Immersive Customization & Layouts

Aspiro AI provides complete control over visual and structural layouts to align with your sensory preferences:

* **Ambient Moods (Themes)**:
  * **🌌 Cosmic Theme**: Deep space blues and vibrant nebula accents for comfortable late-night sessions.
  * **📖 Crème Theme**: High-contrast, publication-grade editorial palette inspired by high-quality paper and classic stationery.
  * **🌲 Forest Theme**: Earthy greens and warm tree-bark tones to foster tranquility and sustained mental focus.
  * **⚡ Hacker Theme**: Cyberpunk amber typography and jet-black backgrounds for a high-intensity brutalist interface.

* **Fluid Layouts**:
  * **📁 Classic Nav Sidebar**: Full-featured navigation layout with static labels, ideal for large monitors and dual-screen configurations.
  * **👁️ Zen Icon**: A clean, distraction-free miniature icon bar designed to put the focus purely on active work.
  * **🛸 Top Capsule**: An elegant island capsule floating at the top of the interface, inspired by modern operating system layouts.

---

## ⚙️ Under-The-Hood Engineering & Robustness

### ⚡ Self-Healing Circuit Breaker (Quota Guard)
Aspiro AI features an integrated server-side **self-healing circuit breaker**. 
* **The Problem**: Public free-tier API quotas (like Gemini's 20-requests-per-minute ceiling) can easily trigger `RESOURCE_EXHAUSTED` (HTTP 429) errors during intense team use.
* **The Solution**: If an API quota error or rate limit is encountered, the backend automatically activates a temporary circuit block. For the duration of the block, client-side requests are seamlessly served with elegant, highly realistic offline fallback mockups. This guarantees a continuous, zero-crash user experience without interrupting active mock tests or deep focus cycles.

### 🏗️ Production Bundling (Esbuild + CJS)
The backend compiles from server-side TypeScript into a singular, self-contained CommonJS bundle inside `dist/server.cjs` via `esbuild`. This approach completely bypasses strict relative ESM imports and reduces storage cold-starts on containerised runtimes like Google Cloud Run.

---

## 🛠️ Technical Stack

* **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide Icons, Framer Motion
* **Backend**: Express (Node.js), TypeScript (`tsx` runner), `esbuild` compiler
* **AI Core**: `@google/genai` TypeScript SDK (utilizing Gemini models)
* **Visualization**: `recharts` for highly customized interactive progress metrics

---

## 💻 Setup & Installation

### Prerequisites
* **Node.js**: v18.x or above (v20+ recommended)
* **NPM**: v9.x or above

### 1. Install Dependencies
Clone the repository and install all node packages:
```bash
npm install
```

### 2. Configure Secrets
Create a local `.env` file in the root directory (using `.env.example` as a template):
```env
GEMINI_API_KEY="your-google-gemini-api-key"
APP_URL="http://localhost:3000"
```

### 3. Run Development Server
Spin up the hot-reloading Express server on port `3000`:
```bash
npm run dev
```

### 4. Build for Production
Pre-render static frontend assets and bundle the backend into a standalone build:
```bash
npm run build
```

### 5. Launch Production Server
Initialize the self-contained production environment:
```bash
npm start
```

---

## 📁 Key File Structure

```text
├── server.ts                 # Full-stack Express server with Vite dev middleware
├── package.json              # NPM manifest with CJS esbuild compilation commands
├── metadata.json             # Applet descriptor config
├── index.html                # Entry HTML mount point
├── src/
│   ├── main.tsx              # React mounting root
│   ├── App.tsx               # Primary layout manager and routing
│   ├── index.css             # Tailwind CSS v4 directives & font imports
│   └── components/           # Modularized UI Views
│       ├── DashboardView.tsx # Overview Hub & Analytics
│       ├── PlannerView.tsx   # Study Scheduler & Spaced Repetition
│       ├── SyllabusView.tsx  # Granular Syllabus checklist
│       ├── TestView.tsx      # Diagnostic Analyzer
│       ├── FocusView.tsx     # Focus Forest Timer
│       ├── PracticeView.tsx  # Dynamic AI Question generator
│       ├── FlashcardsView.tsx# Spaced recall cards
│       └── AIView.tsx        # Doubt-solving chat assistant
```

---
*Created with care to help aspirants optimize cognitive bandwidth and master their examinations.*
