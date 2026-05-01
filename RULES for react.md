# React Project Rules — Enterprise Standards

> These rules govern all AI-assisted and human-written code in this project.
> They are non-negotiable for contributions merged into `main`.
> Treat every rule as a hard constraint unless explicitly overridden in a PR description with a senior review sign-off.

---

## 1. Architecture

This project follows **Clean Architecture** principles adapted for React. Every feature must respect a strict layer separation:

```
src/
├── app/                    # App-wide setup: providers, router, global styles
├── features/               # Vertical feature slices (primary unit of work)
│   └── [feature]/
│       ├── api/            # API calls, React Query hooks (data fetching only)
│       ├── components/     # Feature-scoped UI components (presentational)
│       ├── hooks/          # Business logic, state orchestration (controller layer)
│       ├── stores/         # Zustand slice for this feature (global state only)
│       ├── types/          # Feature-scoped TypeScript interfaces/enums
│       ├── utils/          # Pure functions, helpers (no side effects)
│       └── index.ts        # Public API — only export what other features need
├── shared/
│   ├── components/         # Truly reusable UI (Button, Modal, Input, etc.)
│   ├── hooks/              # Cross-feature hooks (useDebounce, useMediaQuery)
│   ├── services/           # External service wrappers (axios instance, storage)
│   ├── types/              # Global types (ApiResponse<T>, PaginatedList<T>)
│   └── utils/              # Pure global utilities (formatDate, slugify)
└── pages/                  # Route-level components — thin, delegates to features
```

### Layer Rules

- **`pages/`** must contain zero business logic. They compose feature components only.
- **`features/[feature]/hooks/`** is the equivalent of a Bloc/Cubit — logic lives here, not in components.
- **`features/[feature]/api/`** contains only data-fetching. No UI logic whatsoever.
- **Cross-feature imports are forbidden.** Features communicate only through `shared/` or via state stores.
- **No circular dependencies.** Enforce with `eslint-plugin-import` cycles rule set to `error`.

---

## 2. TypeScript

TypeScript is mandatory. JavaScript files (`.js`, `.jsx`) are rejected in code review.

```ts
// ✅ CORRECT — explicit, typed, named
interface UserProfile {
  id: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: Date;
}

// ❌ WRONG — never use `any`
const getUser = (id: any): any => { ... };

// ❌ WRONG — avoid type assertions unless unavoidable, document why if used
const user = response as UserProfile;
```

### TypeScript Rules

- `strict: true` in `tsconfig.json` — no exceptions.
- Never use `any`. Use `unknown` + type guards, or `never` where appropriate.
- All functions must have explicit return types if they return non-trivial values.
- Prefer `interface` over `type` for object shapes; use `type` for unions, intersections, and aliases.
- Generic constraints must be explicit: `<T extends object>` not `<T>` where structure is known.
- Enums are only used for stable domain values (e.g., `UserRole`, `OrderStatus`). Avoid const enums.

---

## 3. State Management

State is categorized into three tiers. **Never mix tiers.**

| Tier | Tool | Scope | Examples |
|------|------|-------|---------|
| Local UI state | `useState` / `useReducer` | Component | modal open, form input, toggle |
| Server/async state | **TanStack Query** | Feature/Global | API data, pagination, mutations |
| Global client state | **Zustand** | Global | auth session, theme, cart |

### Rules

- `useContext` is used **only** for static/rarely-changing values (e.g., theme, locale). Never for domain state.
- Each Zustand store is a **single-responsibility slice** — one concern per store file.
- TanStack Query is the single source of truth for all remote data. No manual `useEffect` + `useState` for API calls.
- Zustand stores must expose **actions** as part of the store, never mutate state from outside.
- Do not cache business logic in component state. Use custom hooks.

```ts
// ✅ CORRECT — Zustand slice pattern
interface AuthStore {
  user: UserProfile | null;
  isAuthenticated: boolean;
  setUser: (user: UserProfile) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: true }),
  clearSession: () => set({ user: null, isAuthenticated: false }),
}));
```

---

## 4. Component Design

Components follow a strict **presentational vs. smart** separation (analogous to Widget vs. Bloc in Flutter).

### Presentational Components

- Accept data and callbacks via props — no direct store or API access.
- Have no knowledge of where data comes from.
- Are the only components that render JSX.
- File naming: `PascalCase.tsx` (e.g., `UserCard.tsx`).

```tsx
// ✅ CORRECT — dumb, testable, reusable
interface UserCardProps {
  name: string;
  email: string;
  onEdit: (id: string) => void;
}

export const UserCard = ({ name, email, onEdit }: UserCardProps) => (
  <div className="user-card">
    <p>{name}</p>
    <p>{email}</p>
    <button onClick={() => onEdit(email)}>Edit</button>
  </div>
);
```

### Smart Components / Hooks

- Logic, state access, and side effects live in custom hooks.
- A hook that manages a feature's state is the **controller** — analogous to Cubit.
- Named with `use` prefix and describe behavior: `useUserManagement`, `useCheckoutFlow`.

```ts
// ✅ CORRECT — controller hook pattern
export const useUserManagement = () => {
  const { data: users, isLoading } = useGetUsersQuery();
  const { mutate: deleteUser } = useDeleteUserMutation();
  const setSelected = useUserStore((s) => s.setSelectedUser);

  const handleDelete = useCallback((id: string) => {
    deleteUser(id, { onSuccess: () => setSelected(null) });
  }, [deleteUser, setSelected]);

  return { users, isLoading, handleDelete };
};
```

### Component Rules

- Maximum **200 lines** per component file. Extract sub-components or hooks if exceeded.
- Props interfaces are always defined as `interface [ComponentName]Props` in the same file.
- No inline anonymous functions in JSX for event handlers — extract with `useCallback`.
- `React.memo` is applied explicitly, not by default. Document why it's used.
- Never use array index as a `key` prop. Use stable, unique identifiers.

---

## 5. API Layer

All HTTP communication is encapsulated in the `api/` layer. Components and hooks never call `fetch` or `axios` directly.

```ts
// features/users/api/usersApi.ts
import { apiClient } from '@/shared/services/apiClient';
import type { UserProfile, CreateUserDto } from '../types';

export const usersApi = {
  getAll: () =>
    apiClient.get<UserProfile[]>('/users'),

  getById: (id: string) =>
    apiClient.get<UserProfile>(`/users/${id}`),

  create: (dto: CreateUserDto) =>
    apiClient.post<UserProfile>('/users', dto),

  delete: (id: string) =>
    apiClient.delete(`/users/${id}`),
};
```

### API Rules

- All API functions return typed promises. `Promise<T>` is always explicit.
- DTOs (Data Transfer Objects) are separate types from domain entities. Map at the API boundary.
- Errors are handled at the `apiClient` interceptor level — bubble up typed `ApiError` objects.
- No hardcoded base URLs. All environment variables use `VITE_` prefix and are validated at startup.
- Retry logic and timeout config live in `shared/services/apiClient.ts`, not in individual queries.

---

## 6. Naming Conventions

Consistency is non-negotiable. Follow these rules without deviation.

| Entity | Convention | Example |
|--------|-----------|---------|
| Components | `PascalCase` | `UserProfileCard.tsx` |
| Hooks | `camelCase` with `use` prefix | `useAuthSession.ts` |
| Stores | `camelCase` with `use` prefix | `useCartStore.ts` |
| Types / Interfaces | `PascalCase` | `OrderSummary`, `CreateProductDto` |
| Enums | `PascalCase` members in `SCREAMING_SNAKE` | `UserRole.SUPER_ADMIN` |
| API files | `camelCase` with `Api` suffix | `productsApi.ts` |
| Utility files | `camelCase` | `formatCurrency.ts` |
| Constants | `SCREAMING_SNAKE_CASE` | `MAX_RETRY_COUNT` |
| CSS modules | `camelCase` | `styles.cardWrapper` |
| Feature folders | `kebab-case` | `user-management/` |

---

## 7. Performance

Performance is a first-class concern from day one, not a retrofit.

- **Code splitting** is mandatory at the route level using `React.lazy` + `Suspense`.
- **List virtualization** is required for any list exceeding 100 items — use `react-window`.
- `useMemo` and `useCallback` are used only when profiling confirms a bottleneck. Premature memoization adds noise.
- Images use lazy loading (`loading="lazy"`) and are served in modern formats (WebP/AVIF) via proper `<picture>` elements or an image CDN.
- Bundle size is monitored with `bundlesize` or `size-limit` in CI. PRs that increase the bundle by >5 KB must be justified.
- Avoid re-renders caused by object/array literals in JSX props — extract to constants or memoize.

---

## 8. Error Handling

Every async operation must have explicit error handling. Silent failures are bugs.

```ts
// ✅ CORRECT — typed, handled, informative
export const useCreateOrder = () => {
  return useMutation({
    mutationFn: ordersApi.create,
    onSuccess: (order) => {
      toast.success(`Order #${order.id} confirmed`);
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: (error: ApiError) => {
      toast.error(error.userMessage ?? 'Failed to create order. Please try again.');
      logger.error('createOrder failed', { error });
    },
  });
};
```

### Error Rules

- All API errors are typed as `ApiError` with `status`, `code`, and `userMessage` fields.
- `try/catch` blocks never have an empty `catch`. Log and rethrow or handle explicitly.
- React Error Boundaries wrap all route-level components.
- User-facing error messages never expose internal details (stack traces, server errors, IDs).
- 4xx vs. 5xx errors are handled differently — 401 triggers a session refresh, 403 shows an access-denied state.

---

## 9. Testing

Code is not complete without tests. Untested logic is a liability.

| Test Type | Tool | Coverage Target | What to Test |
|-----------|------|----------------|--------------|
| Unit | Vitest | 80%+ on utils/hooks | Pure functions, custom hooks, store actions |
| Component | React Testing Library | Key UI flows | Renders, user interactions, edge states |
| Integration | React Testing Library + MSW | Critical paths | Feature-level flows with mocked API |
| E2E | Playwright | Happy paths + critical errors | Auth, checkout, core user journeys |

### Testing Rules

- Test behavior, not implementation. Never test internal state directly.
- Use **MSW (Mock Service Worker)** for API mocking — no `jest.mock()` on modules.
- Avoid `getByTestId` — prefer semantic queries (`getByRole`, `getByLabelText`).
- Every `useQuery`/`useMutation` hook has a corresponding unit test validating loading, success, and error states.
- Snapshots are banned. They break on trivial style changes and provide false confidence.

---

## 10. Code Style & Linting

The linter is the enforcer. If ESLint rejects it, it does not merge.

- **ESLint** with: `eslint-config-airbnb-typescript`, `eslint-plugin-react-hooks`, `eslint-plugin-import`.
- **Prettier** for formatting — config lives in `.prettierrc`, no overrides in files.
- **No `// eslint-disable`** comments without a `// Reason:` comment and a linked issue.
- Imports are organized in three groups (enforced by `eslint-plugin-import`):
  1. Node built-ins and third-party packages
  2. Internal aliases (`@/features/`, `@/shared/`)
  3. Relative imports (`./`, `../`)
- `console.log` is banned in production code. Use the project logger (`@/shared/services/logger`).
- Max function complexity: **10** (cyclomatic). Refactor if exceeded.
- Functions over **30 lines** require justification or refactoring.

---

## 11. Git & PR Standards

- Branch naming: `feat/`, `fix/`, `chore/`, `refactor/` + kebab description. e.g., `feat/user-profile-edit`.
- Commit messages follow **Conventional Commits**: `feat(auth): add OAuth2 refresh token flow`.
- Every PR must reference a ticket/issue number.
- PRs are small and focused — one concern per PR. No "kitchen sink" PRs.
- No force-pushes to `main` or `develop`.
- CI must pass (lint, type-check, tests, build) before review is requested.
- Squash merges only — keep `main` history linear and readable.

---

## 12. Security

- All user input is validated on the client (UX) **and** server (security). Never trust the client.
- Environment variables are never logged, committed, or exposed to the frontend unless prefixed `VITE_PUBLIC_`.
- `dangerouslySetInnerHTML` is forbidden unless explicitly reviewed and sanitized with `DOMPurify`.
- Authentication tokens are stored in **httpOnly cookies**, never in `localStorage`.
- Dependencies are audited weekly with `pnpm audit`. Critical vulnerabilities block merges.
- CORS, CSP headers, and rate limiting are configured at the infrastructure level — document their values in `docs/security.md`.

---

## 13. Documentation

- All exported functions, hooks, and components have JSDoc comments describing purpose, params, and return type.
- Complex business logic includes an inline comment explaining **why**, not what.
- `README.md` is kept up to date. Architecture decisions are recorded in `docs/adr/` (Architecture Decision Records).
- Breaking changes are documented in `CHANGELOG.md` following Keep a Changelog format.

---

> **Principle:** Write code for the developer who maintains it at 2 AM during an incident — not for the compiler.
> Clarity, predictability, and explicit behavior always win over cleverness.

