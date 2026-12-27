# RIPPLE — See Beyond One Change

**Brand message:** Create Waves of Change.  
**Design System:** Ocean Intelligence  

An AI-powered Consequence Intelligence Platform frontend built with React, Vite, Tailwind CSS, and Lucide React.

## Features Included
- **Ocean Intelligence Design System** with Midnight Navy, Deep Ocean, Slate Blue, Intelligent Teal, Living Aqua, Current Blue, Soft Lavender, Warm Amber, and Coral Signal.
- **Exact Three-Chevron Ripple SVG Logo** & favicon.
- **3 Appearance Modes**: Dark, Light, and System (persisted in `localStorage`).
- **3 Languages**: English (`en`), Hindi (`hi`), and Telugu (`te`).
- **Public Landing Page** with interactive ripple visualization and configurable QR Code SVG generator.
- **Authentication & Guest Access -> Onboarding -> 16-View Workspace**:
  Dashboard, Analyze a Change, Consequence Universe, Interactive Ripple Graph, Blind Spots, Collision Detection, Scenario Explorer, Action Planner, Recovery Mode, Ripple DNA, History, Saved Drafts, Reports (Print/PDF & JSON Export), AI Assistant (with Web Speech voice input & text-to-speech), Trust Center, and Settings.

## Running Locally

```bash
npm install
npm run dev
```

## Building for Production

```bash
npm run build
npm run preview
```

## Backend Integration
Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` when connecting to your Java Spring Boot + Spring AI backend. Never place private API keys in Vite frontend environment variables.
