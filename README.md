# JavaMate

Your AI-powered Java mentor. Ask questions, get real code examples, and actually understand what's happening under the hood.

🔗 **Live Demo:** [javamate-fe.vercel.app](https://javamate-fe.vercel.app)

---

## Why This Exists

Java has depth — from basic OOP to gnarly concurrency patterns. I wanted an assistant that gets context, explains things clearly, and doesn't just spit out generic answers. Plus, building with streaming APIs and modern React was fun.

---

## Features

- **AI Chat** — Ask anything Java-related. Real-time streaming responses, not loading spinners.
- **Working Code Examples** — Syntax-highlighted, actually runnable snippets.
- **Knowledge Base** — Upload your PDFs, notes, or `.java` files. The AI references them.
- **Session History** — Pick up conversations where you left off.
- **Smart Autocomplete** — Java keywords and class names suggested as you type.

---

## Tech Stack

**Frontend:** React 19 · Vite · TailwindCSS 4  
**Libraries:** Axios · react-markdown · Lucide icons · react-hot-toast  
**Deployment:** Vercel

Backend handles auth, sessions, and AI chat via SSE streaming (separate repo).

---

## Run Locally

```bash
npm install
npm run dev
```

Optional `.env`:
```
VITE_API_BASE_URL=your-api-endpoint
```


