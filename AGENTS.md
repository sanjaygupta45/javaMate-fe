# Agent Instructions

JavaMate is a React 19 frontend for a Java learning chatbot with streaming chat, document management, and email-based authentication.

## Commands

```bash
npm run dev      # Start Vite dev server (port 5173)
npm run build    # Production build
npm run lint     # ESLint check
```

**Required environment variable**: `VITE_API_BASE_URL` (backend API URL)

## Architecture

```
src/
├── components/     # UI components (functional, hooks-only)
├── context/        # AuthContext (global auth state via Context API)
├── services/       # api.js (axios instance + API methods)
```

- **State**: Context API for auth, useState for local UI state
- **Styling**: Tailwind CSS 4 with dark theme (slate-900 base)
- **API**: Centralized axios instance with auth interceptor; streaming uses Fetch + SSE

## Key Patterns

### API Layer (`src/services/api.js`)
- All endpoints via `authAPI`, `chatAPI`, `documentsAPI` objects
- Request interceptor auto-injects Bearer token from localStorage
- 401 responses trigger auto-logout and page reload
- **Streaming**: Use Fetch API with SSE parsing (not axios) for `/chat/stream`

### Components
- Functional components with hooks exclusively
- Use `useCallback` + debounce for expensive operations
- Use `useRef` for DOM manipulation (scroll, focus)
- Markdown rendering via `react-markdown` + `remark-gfm`

### Authentication (`src/context/AuthContext.jsx`)
- Email-based auth (no passwords)
- Token/user persisted in localStorage
- Access via `useAuth()` hook

## Conventions

- **Icons**: Import from `lucide-react`
- **Toasts**: Use `react-hot-toast` for notifications
- **Gradients**: Orange-to-amber for branding accents
- **Responsive**: Mobile-first with `sm:`, `md:` breakpoints

## Gotchas

- No error boundaries - crashes propagate to root
- Autocomplete uses local Java-focused dictionary (no external API)
- Session state tied to localStorage (no SSR support)
- 20-message limit per chat session (enforced by backend)
