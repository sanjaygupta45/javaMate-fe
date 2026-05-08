# JavaMate

> An AI-powered Java mentor with real-time streaming answers, retrieval-augmented generation over your own notes, and persistent multi-session chat.

<p align="left">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white" />
  <img alt="Deployed on Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-green" />
</p>

🔗 **Live Demo:** [javamate-fe.vercel.app](https://javamate-fe.vercel.app)
☁️ **Backend Host:** Google Cloud Run (Spring Boot, separate repo)

---

## Overview

JavaMate is a full-stack AI assistant focused on Java — from beginner OOP to concurrency and JVM internals. Unlike a generic chatbot, it grounds responses in documents you upload (PDFs, lecture notes, `.java` files) using a Retrieval-Augmented Generation (RAG) pipeline, and streams tokens live over Server-Sent Events for a sub-second time-to-first-token experience.

Built as a personal project to explore **streaming LLM UX, RAG, and modern React 19 patterns** end-to-end.

---

## Architecture

```mermaid
flowchart LR
    U[User Browser] -->|JWT + JSON| FE[React 19 + Vite SPA]
    FE -->|POST /chat/stream<br/>SSE| BE[Spring Boot API<br/>Cloud Run]
    FE -->|Multipart upload| BE
    BE -->|Embed + Index| VDB[(Vector Store)]
    BE -->|Retrieve context| VDB
    BE -->|Prompt + context| LLM[LLM Provider]
    LLM -->|Token stream| BE
    BE -->|SSE chunks| FE
    FE -->|Incremental render| U
```

**Request flow:**
1. User sends a query → frontend POSTs to `/chat/stream` with the active `sessionId`.
2. Backend retrieves relevant chunks from the user's uploaded docs (RAG) and forwards a grounded prompt to the LLM.
3. LLM tokens stream back as SSE `ChatChunk` JSON events; the frontend parses them across buffer boundaries and renders incrementally.

---

## Features

- **Real-time token streaming** — Custom SSE parser built on `fetch` + `ReadableStream` for sub-second time-to-first-token, instead of waiting for full responses.
- **RAG over personal docs** — Upload PDFs, notes, or `.java` files; the AI cites them when answering.
- **Persistent multi-session chat** — Sessions, message history, and titles survive reloads and devices.
- **Smart Java autocomplete** — Downshift-powered suggestions for Java keywords and standard-library classes as you type.
- **Markdown + syntax-highlighted code** — Rendered with `react-markdown` + `remark-gfm`, including tables, lists, and fenced code blocks.
- **Auth-aware UX** — JWT issued by backend, attached via Axios interceptors, with automatic logout on `401`.
- **Responsive layout** — Collapsible sidebar, mobile-aware session selection, and animated background gradients.

---

## Engineering Highlights

These are the parts I'm proud of and happy to deep-dive on in an interview:

- **Streaming SSE parser** ([src/services/api.js](src/services/api.js)) — Reads from `response.body.getReader()`, decodes with `TextDecoder({ stream: true })`, and splits on `\n\n` event boundaries while preserving the trailing partial event in a buffer. Handles `data:` prefix variants, `[DONE]` sentinels, and falls back gracefully on malformed JSON chunks.
- **Auth pipeline with Axios interceptors** — Centralized JWT injection on every request and a response interceptor that clears local storage on `401`, so expired tokens never leak through to UI components.
- **Session bootstrap with fallback** — On login, the app fetches existing sessions and resumes the most recent one; if the list call fails, it falls back to creating a fresh session, so the user is never stuck on a blank screen.
- **Optimistic message-count sync** — `App.jsx` lifts the live message count out of the chat component via a memoized `useCallback`, keeping the sidebar badge accurate without prop-drilling.
- **Upload progress** — Multipart uploads use Axios `onUploadProgress` to drive a real progress bar instead of a fake spinner.
- **Composable component layout** — Header, Sidebar, ChatInterface, KnowledgeBase, and AuthModal are decoupled and communicate through `AuthContext` + lifted state, making it easy to swap or test pieces in isolation.

---

## Tech Stack

| Layer | Tools |
| --- | --- |
| **Frontend** | React 19, Vite 8, TailwindCSS 4 |
| **State / Data** | React Context, Axios (with interceptors), Fetch + `ReadableStream` |
| **UX** | react-markdown, remark-gfm, Downshift, Lucide icons, react-hot-toast |
| **Backend** _(separate repo)_ | Java, Spring Boot, SSE streaming, JWT auth |
| **AI** | RAG pipeline over user-uploaded documents with vector embeddings |
| **Infra** | Vercel (frontend) · Google Cloud Run (backend) |
| **Tooling** | ESLint 9, PostCSS, Autoprefixer |

---

## Run Locally

```bash
# 1. Clone
git clone https://github.com/<your-username>/javaMate-fe.git
cd javaMate-fe

# 2. Install
npm install


# 4. Dev server
npm run dev
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint over the project |

### Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Hosted Cloud Run URL | Backend base URL (e.g. `http://localhost:8080/mate`) |

---

## Project Structure

```
src/
├── App.jsx                  # Root: auth gate, session bootstrap, layout
├── main.jsx                 # Vite entry
├── components/
│   ├── LandingPage.jsx      # Pre-auth marketing page
│   ├── Header.jsx           # Top bar (auth + KB toggle)
│   ├── ChatSidebar.jsx      # Session list, new chat, delete
│   ├── ChatInterface.jsx    # Streaming chat, autocomplete, markdown render
│   ├── MessageBubble.jsx    # Individual message + code blocks
│   ├── KnowledgeBase.jsx    # Document upload + management
│   └── AuthModal.jsx        # Login / register
├── context/
│   └── AuthContext.jsx      # JWT + user state
└── services/
    └── api.js               # Axios client + SSE streaming parser
```

---

## What I Learned

- **Streaming UX is a parsing problem, not a UI problem.** Most of the work was in correctly handling chunk boundaries from `ReadableStream` so events never split mid-JSON.
- **Interceptors > scattered token handling.** Putting auth into Axios interceptors removed an entire class of "did we attach the token?" bugs.
- **RAG quality depends on ingestion, not the model.** Most "wrong answer" cases traced back to how documents were chunked before embedding — not the LLM itself.
- **React 19 + Tailwind 4** ship a noticeably cleaner DX — no `tailwind.config.js` boilerplate thanks to the CSS-first `@tailwindcss/vite` plugin.

---
