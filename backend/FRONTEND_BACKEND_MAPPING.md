# RIPPLE — Frontend-to-Backend API Mapping

Inspected from `ripple-frontend.zip` (`src/App.jsx` — 16 workspace views + Landing, Auth, Onboarding).

| Frontend View / Feature | localStorage Key (Current) | Backend Endpoint |
|---|---|---|
| Auth & Guest Access | In-memory `user` | `POST /api/v1/auth/register`, `/login`, `/guest`, `/forgot-password`, `/logout` |
| Dashboard & History | `ripple_analyses` | `GET /api/v1/analyses`, `GET /api/v1/analyses/{id}` |
| Analyze a Change | `ripple_analyses` | `POST /api/v1/analyses` |
| Action Planner & Recovery Mode | `ripple_actions` | `GET/POST /api/v1/actions`, `PATCH /api/v1/actions/{id}/toggle`, `DELETE /api/v1/actions/{id}` |
| AI Assistant (Demo Companion) | In-memory `aiMessages` | `POST /api/v1/ai/chat`, `GET /api/v1/ai/status` |
| Settings (Theme/Lang/Motion/Voice) | `ripple_theme`, `ripple_lang`, `ripple_reduced_motion` | Planned `GET/PUT /api/v1/users/preferences` |
| Ripple DNA | `ripple_dna` | Schema ready (`ripple_dna` table in `V1__init_schema.sql`) |
| Saved Drafts | `ripple_drafts` | Schema ready (`saved_drafts` table in `V1__init_schema.sql`) |
| Consequence Universe & Graph | Nested in `analyses` | Schema ready (`consequences`, `consequence_relationships`) |
| Blind Spots & Collisions | Nested in `analyses` | Schema ready (`blind_spots`, `collisions`) |
| Scenarios & Reports | Nested in `analyses` | Schema ready (`scenarios`, `scenario_assumptions`, `reports`) |
| Trust Center | Client export/clear | Schema ready (`consent_records`, `audit_events`) |
