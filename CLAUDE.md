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
        └── AddMemberToGroupModal
```

Navigation param types live in `src/navigations/types.ts`. All four param lists are typed: `AuthStackParamList`, `GlobalStackParamList`, `MainTabsParamList`, `GroupTabsParamList`.

### State Management

Two Zustand stores in `src/store/`:

- **AuthStore** — `isAuthenticated`, `accessToken`, `refreshToken`; call `setCredentials()` after login, `reset()` on logout. Persisted via `expo-secure-store`.
- **AppStore** — `selectedOrganizationId`, `rememberOrganizationId`, `selectedGroupId`, `organizationPermissions`, `groupPermissions`; persisted via AsyncStorage (organization ID only saved when `rememberOrganizationId` is true).

Both export fine-grained selector hooks (e.g. `useSelectedOrganizationIdSelector`) to avoid unnecessary re-renders.

Logout is centralized in `src/utils/logout.ts` — call it from anywhere to clear both stores.

### API Layer

Each resource lives in `src/services/api/<resource>/` with up to four files:

- `api.ts` — async functions calling Axios
- `queries.ts` — React Query `useQuery` hooks
- `mutations.ts` — React Query `useMutation` hooks
- `types.ts` — types derived from the OpenAPI schema

Resources: `auth`, `events`, `groups`, `organizations`, `permissions`, `profile`.

Types use helper aliases over the raw schema:
```ts
type EventsListResponse = ResponseBody<"organizations_events_list">
type Event = ResponseItem<"organizations_events_list">
```

Query keys always include `organizationId` when org-scoped; queries are disabled (`enabled: false`) when `selectedOrganizationId` is absent. Mutations invalidate related query keys in `onSettled` — see `useRespondToEvent` in `src/services/api/events/mutations.ts` as the reference pattern.

The shared Axios instance and QueryClient are in `src/services/api/client.ts`. `ErrorHandler` in `src/services/api/error.ts` handles 401s by calling `logout()`.

### Push Notifications

`src/services/firebase/messaging.ts` wires Firebase Messaging to `expo-notifications`:

- `registerBackgroundHandler()` — must be called at module level (outside React tree) in `src/index.tsx`
- `setupForegroundHandler()` — returns an unsubscribe function; call inside `useEffect` in the root component
- `requestUserPermission()` / `getFCMToken()` — called from `GlobalNavigation` after auth

### Styling Conventions

- `StyleSheet.create()` at the bottom of each file
- Colors centralized in `src/constants/colors.ts` — semantic names (`tint`, `label`, `systemBackground`, etc.) with hex values; use `PlatformColor` for iOS-native light/dark adaptations where needed
- Safe area insets via `useSafeAreaInsets()` — do not hardcode padding for notch/home-indicator areas

### Code Conventions

- Path aliases map resource names directly — use `@services/`, `@store/`, `@components/`, `@navigations/`, `@screens/`, `@constants/`, `@assets/`, `@utils/` (not `@/*`)
- Screen-local subcomponents go in a `widgets/` subdirectory alongside the screen `index.tsx`
- Route group folders use parentheses: `(auth)`, `(main)`, `(modals)` — purely organizational
- Environment variable for backend: `EXPO_PUBLIC_API_URL` (default `http://127.0.0.1:8000`)
