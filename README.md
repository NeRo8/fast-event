# FastEvent

A cross-platform mobile app for event management and attendance tracking within organizations. Built with React Native / Expo.

## Features

- **Event Management** — Create and manage events organized by groups
- **Attendance Tracking** — Members respond with statuses: Arriving now, On my way, In an hour, Later, or Reject
- **Group & Member Management** — Organize members into groups under an organization
- **Role-Based Permissions** — Manager / Worker / Org Admin roles with granular access control
- **Multi-Organization Support** — Switch between organizations; app remembers the selection
- **Push Notifications** — Firebase Cloud Messaging for real-time event updates

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Expo ~54, React Native 0.81.5, React 19 |
| Navigation | React Navigation (native-stack, bottom-tabs, material-top-tabs) |
| Server state | TanStack Query 5 |
| Client state | Zustand 5 |
| HTTP | Axios with Bearer token interceptor |
| Styling | react-native-unistyles 3 |
| Forms | React Hook Form + Yup |
| Notifications | Firebase Messaging + expo-notifications |
| Storage | expo-secure-store (tokens), AsyncStorage (app state) |

## Prerequisites

- **Node.js** 18+
- **Expo CLI** — `npm install -g expo-cli` (or use `npx expo` without global install)
- **iOS** — Xcode + CocoaPods
- **Android** — Android Studio + SDK
- **Backend API** — running on `http://127.0.0.1:8000` (default)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (optional — defaults shown below)
echo "EXPO_PUBLIC_API_URL=http://127.0.0.1:8000" > .env
```

### Firebase (push notifications)

Place your Firebase config files inside `src/services/firebase/`:

- `GoogleService-Info.plist` — iOS
- `google-services.json` — Android

Without these files the app runs but push notifications will not work.

## Running

```bash
npx expo start           # Start dev server (choose platform interactively)
npx expo start --ios     # iOS simulator
npx expo start --android # Android emulator
npx expo start --web     # Web browser
```

> Native modules (Firebase, secure-store) require a **development build**, not Expo Go.
> Run `npx expo run:ios` or `npx expo run:android` to build locally.

## Code Quality

```bash
npm run lint         # ESLint
npm run lint:fix     # ESLint with auto-fix
npm run type-check   # TypeScript (no emit)
```

## Regenerating API Types

The types in `src/services/api/schema.d.ts` are auto-generated from the backend OpenAPI schema.
Run this after any backend schema changes:

```bash
npm run generate:api   # requires the backend to be running at EXPO_PUBLIC_API_URL
```

## Project Structure

```
src/
├── App.tsx                         # Root component
├── navigations/                    # All navigators + navigation types
│   └── hooks/                     # useDeviceRegistration
├── screens/
│   ├── (auth)/                    # SignIn
│   ├── (main)/                    # Events, Groups, Members, Profile, ...
│   └── (modals)/                  # CreateEvent, CreateGroup, CreateInvitation, AddMember
├── components/                    # Shared UI (buttons, fields, items, pickers)
├── services/
│   ├── api/                       # Per-resource: api.ts / queries.ts / mutations.ts / types.ts
│   │   └── client.ts              # Axios instance + QueryClient
│   └── firebase/
│       └── messaging.ts           # FCM foreground/background handlers
├── store/
│   ├── AuthStore.ts               # isAuthenticated, tokens (secure-store)
│   └── AppStore.ts                # selectedOrganizationId, permissions (AsyncStorage)
├── constants/                     # Domain lookup tables (events, invitations, roles)
├── themes/                        # react-native-unistyles config
└── utils/
    └── logout.ts                  # Centralized logout (clears both stores)
```

## Navigation

```
┌─────────────────────────────────────────────────────────────────────┐
│                         RootNavigation                              │
│                                                                     │
│   ┌─────────────────┐         ┌─────────────────────────────────┐  │
│   │  AuthNavigation │         │       GlobalNavigation          │  │
│   │  (Stack)        │         │       (Stack)                   │  │
│   │                 │         │                                 │  │
│   │  ┌───────────┐  │         │  ┌──────────────────────────┐  │  │
│   │  │  Sign In  │  │         │  │   ChooseOrganization     │  │  │
│   │  └───────────┘  │         │  │   (shown on first login) │  │  │
│   └─────────────────┘         │  └──────────────────────────┘  │  │
│    shown when                 │                                 │  │
│    unauthenticated            │  ┌──────────────────────────┐  │  │
│                               │  │   MainNavigation         │  │  │
│                               │  │   (Bottom Tabs)          │  │  │
│                               │  │  ┌──────┬───────┬──────┬─┴─┐│  │
│                               │  │  │Events│Groups │Member│Prof││  │
│                               │  │  └──────┴───────┴──────┴───┘│  │
│                               │  └──────────────────────────────┘  │
│                               │                                 │  │
│                               │  ┌──────────────────────────┐  │  │
│                               │  │   GroupNavigation        │  │  │
│                               │  │   (Material Top Tabs)    │  │  │
│                               │  │  ┌─────────────┬─────────┤  │  │
│                               │  │  │ GroupEvents │GroupMem.│  │  │
│                               │  │  └─────────────┴─────────┘  │  │
│                               │  └──────────────────────────────┘  │
│                               │                                 │  │
│                               │  ┌──────────────────────────┐  │  │
│                               │  │   Event (detail)         │  │  │
│                               │  └──────────────────────────┘  │  │
│                               │                                 │  │
│                               │  Modals ──────────────────────┐│  │
│                               │    CreateEvent                 ││  │
│                               │    CreateGroup                 ││  │
│                               │    CreateInvitation            ││  │
│                               │    AddMemberToGroup            ││  │
│                               │    OrganizationInvitations  ───┘│  │
│                               └─────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

## Screenshots

### Authentication & Organization

| Sign In | Choose Organization |
|:---:|:---:|
| <img src="demo/SignIn.png" width="220"> | <img src="demo/Organizations.png" width="220"> |

### Main Tabs

| Events | Groups | Members | Profile |
|:---:|:---:|:---:|:---:|
| <img src="demo/Events.png" width="160"> | <img src="demo/Groups.png" width="160"> | <img src="demo/Members.png" width="160"> | <img src="demo/Profile.png" width="160"> |

### Group Detail

| Group Events | Group Members |
|:---:|:---:|
| <img src="demo/GroupEvents.png" width="220"> | <img src="demo/GroupMembers.png" width="220"> |

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | `http://127.0.0.1:8000` | Backend base URL |
