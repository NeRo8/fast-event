# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npx expo start          # Start dev server (all platforms)
npx expo start --ios    # iOS only
npx expo start --android # Android only
npx expo start --web    # Web only

# Code quality
npm run lint            # ESLint (expo + tanstack/query plugins)
npm run type-check      # TypeScript (tsc --noEmit)

# API types
npm run generate:api    # Regenerate OpenAPI types from http://127.0.0.1:8000/api/schema
```

No test suite is currently configured.

## Architecture

### Tech Stack

- **Expo ~54** with New Architecture, React Compiler, and Typed Routes enabled
- **React Query 5** for server state; **Zustand 5** for client state
- **Axios** with a Bearer token interceptor (token sourced from AuthStore)
- **OpenAPI TypeScript** — types in `src/services/api/schema.d.ts` are auto-generated; run `generate:api` after backend schema changes
- **expo-notifications** + **@react-native-firebase/messaging** for push notifications

### Navigation

Navigation is purely code-based (not file-based despite Expo Router being present):

```
RootNavigation (conditional on isAuthenticated)
├── AuthNavigation (Stack)              — SignIn screen
└── GlobalNavigation (Stack)            — authenticated app
    ├── ChooseOrganization              — shown first if no org selected
    ├── Main → MainNavigation (Bottom Tabs)
    │   ├── Events
    │   ├── Groups
    │   ├── Members
    │   └── Profile
    ├── Group → GroupNavigation (Material Top Tabs)
    │   ├── GroupEvents
    │   └── GroupMembers
    ├── Event                           — event detail
    └── Modals (screens/(modals)/)
        ├── CreateEventModal
        ├── CreateGroupModal
        ├── AddOrgMemberModal
        └── AddMemberToGroupModal
```

Navigation param types live in `src/navigations/types.ts`. All four param lists are typed: `AuthStackParamList`, `GlobalStackParamList`, `MainTabsParamList`, `GroupTabsParamList`.

### State Management

Two Zustand stores in `src/store/`:

- **AuthStore** — `isAuthenticated`, `accessToken`, `refreshToken`; call `setCredentials()` after login, `reset()` on logout. Persisted via `expo-secure-store`.
- **AppStore** — `selectedOrganizationId`, `rememberOrganizationId`, `selectedGroupId`; persisted via AsyncStorage (organization ID only saved when `rememberOrganizationId` is true).

Both export fine-grained selector hooks (e.g. `useSelectedOrganizationIdSelector`) to avoid unnecessary re-renders.

Logout is centralized in `src/utils/logout.ts` — call it from anywhere to clear both stores.

### API Layer

Each resource lives in `src/services/api/<resource>/` with up to four files:

- `api.ts` — async functions calling Axios
- `queries.ts` — React Query `useQuery` hooks
- `mutations.ts` — React Query `useMutation` hooks
- `types.ts` — types derived from the OpenAPI schema

Resources: `auth`, `events`, `event-templates`, `groups`, `organizations`, `profile`, `response-options`.

Org-scoped collections live under `/organizations/{id}/…` (events list, groups list/create, members, response options, event templates); individual resources are flat (`/events/{id}/`, `/groups/{id}/`, `/response-options/{id}/`, `/event-templates/{id}/`). Event responses use per-organization **response options** (dynamic id+label entities), not a hardcoded enum: respond via `POST /events/{id}/response/` with `{ response_option }`, list via `/events/{id}/responses/`. Events have a readonly `status` (`open` | `closed`, `StatusEnum`), an optional `expires_at` datetime set at creation, and can be closed early via `POST /events/{id}/close/` (`useCloseEvent`). Organization members are added directly by email (`POST /organizations/{id}/members/`); there is no invitation flow. Roles are `admin` | `member` (`RoleEnum`). Users are identified by `email` (no username).

Types use helper aliases over the raw schema:
```ts
type EventsListResponse = ResponseBody<"organizations_events_list">
type Event = ResponseItem<"organizations_events_list">
```

Org-scoped query keys include `organizationId` and are disabled (`enabled: false`) when `selectedOrganizationId` is absent; event/group-scoped queries are keyed by their own id (e.g. `["event", eventId]`, `["groupMembers", groupId]`). Mutations invalidate related query keys in `onSettled` — see `useRespondToEvent` in `src/services/api/events/mutations.ts` as the reference pattern.

The shared Axios instance and QueryClient are in `src/services/api/client.ts`. `ErrorHandler` in `src/services/api/error.ts` handles 401s by calling `logout()`.

### Push Notifications

`src/services/notifications/index.ts` configures `expo-notifications` (Android channel + foreground handler at module level) and exposes `requestNotificationPermissions()` / `getPushToken()`.

- Device registration (permission request + Expo push token + `useRegisterDevice` mutation posting `{ expo_push_token }` to `/auth/push-token/`) is encapsulated in `src/navigations/hooks/useDeviceRegistration.ts`, called from `GlobalNavigation`

### Styling Conventions

Styling uses **react-native-unistyles** — import `StyleSheet` from `"react-native-unistyles"`, not from `"react-native"`.

- `StyleSheet.create((theme) => ({ ... }))` — theme callback gives access to `theme.colors.*`
- Theme is configured in `src/themes/unistyles.ts`; it exposes a single `default` theme whose `colors` come from `src/constants/colors.ts`
- Use `useUnistyles()` when you need `theme` at runtime (e.g. for inline styles or imperative logic); static styles use the `(theme) => ...` callback form
- `StyleSheet.create(...)` call goes at the bottom of each file

### Domain Constants

`src/constants/` holds domain-level lookup tables referenced across screens and components:

- `role.ts` — `ROLE_CONFIG` record (maps `admin` / `member` roles to label/bg/color)

Event response options are dynamic (fetched per organization via `useResponseOptions`), so there is no static response-options table.

### Code Conventions

- Path aliases map resource names directly — use `@services/`, `@store/`, `@components/`, `@navigations/`, `@screens/`, `@constants/`, `@assets/`, `@utils/` (not `@/*`)
- Screen-local subcomponents go in a `widgets/` subdirectory alongside the screen `index.tsx`
- Route group folders use parentheses: `(auth)`, `(main)`, `(modals)` — purely organizational
- Environment variable for backend: `EXPO_PUBLIC_API_URL` (default `http://127.0.0.1:8000`)
