# 🎙️ Transcription Dashboard

A real-time voice transcription web app built with React, Vite, and Nhost. Users can log in, start recording audio, and receive a live transcript — all in a clean, minimal dashboard UI.

---

## 🌐 Live Demo

> Deployed on Vercel: [subspace1-mhhc.vercel.app](https://subspace1-mhhc.vercel.app)

---

## ✨ Features

- 🔐 **Authentication** — Email-based login/logout powered by Nhost Auth
- 🎤 **Voice Recording** — One-click recording with IDLE/ACTIVE status indicator
- 📝 **Live Transcription** — Transcript appears in real time using the Web Speech API (or backend STT)
- 🧹 **Clear Transcript** — Reset the transcription area with a single button
- 📱 **Responsive UI** — Clean, minimal dashboard layout

---

## 🛠️ Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | React 19, Vite 8                  |
| Auth & BaaS | Nhost (`@nhost/nhost-js`, `@nhost/react`) |
| Styling     | Plain CSS / inline styles         |
| Linting     | ESLint 10 with React Hooks plugin |
| Deployment  | Vercel                            |

---

## 📁 Project Structure

```
app/
├── public/
├── src/
│   ├── components/        # UI components (Dashboard, Login, etc.)
│   ├── App.jsx            # Root component with auth routing
│   └── main.jsx           # Entry point
├── .env.local             # Nhost environment variables (not committed)
├── package.json
└── vite.config.js
```

---

## ⚙️ Prerequisites

- **Node.js** `>= 20.19.0`
- **npm** `>= 10`
- An **Nhost** project ([nhost.io](https://nhost.io)) — free tier works fine

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/transcription-dashboard.git
cd transcription-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_NHOST_SUBDOMAIN=your-nhost-subdomain
VITE_NHOST_REGION=your-nhost-region
```

> **Where to find these:**
> Go to your [Nhost Dashboard](https://app.nhost.io) → select your project → **Settings → General**.
> You'll find the subdomain and region listed there.

### 4. Start the development server

```bash
npm run dev
```

The app will be running at `http://localhost:5173`.

---

## 🔑 Nhost Auth Setup

1. Go to your Nhost project → **Auth → Settings**
2. Enable **Email + Password** sign-in
3. (Optional) Disable email verification for local dev under **Auth → Security**
4. Create a test user under **Auth → Users → Add User**

---

## 📦 Available Scripts

| Script          | Description                        |
|-----------------|------------------------------------|
| `npm run dev`   | Start local dev server (HMR)       |
| `npm run build` | Production build to `dist/`        |
| `npm run preview` | Preview the production build     |
| `npm run lint`  | Run ESLint across the codebase     |

---

## ☁️ Deploying to Vercel

1. Push the repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add the environment variables in Vercel → **Settings → Environment Variables**:
   - `VITE_NHOST_SUBDOMAIN`
   - `VITE_NHOST_REGION`
4. Deploy — Vercel auto-detects Vite and sets the correct build command

---

## 🧠 How Transcription Works

1. User clicks **Start Recording** → the browser's `MediaRecorder` / `SpeechRecognition` API activates
2. Status badge switches from `IDLE` to `RECORDING`
3. On stop, the transcript is rendered in the text area
4. **Clear** button resets the transcript

> The app uses the browser-native Web Speech API (`webkitSpeechRecognition`) for transcription — no external STT service required.

---

## 🔮 Possible Improvements

- [ ] Persist transcripts to Nhost's Hasura database per user
- [ ] Export transcript as `.txt` or `.pdf`
- [ ] Real-time multi-user transcription sessions
- [ ] Integration with Whisper API for higher accuracy
- [ ] Dark mode toggle

---

## 🙋 Author

**Abhishek Chaudhari**
[LinkedIn](#) · [GitHub](#) · Kalvium × MUJ — Software Product Engineering (CGPA: 9.1)
