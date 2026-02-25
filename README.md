# LazyPhone

A terminal-themed GitHub mobile client built with React Native & Expo. Browse repos, review PRs, manage issues, and view diffs — all with a retro terminal aesthetic.

> **Status: Work in Progress** — This project is under active development. Features may be incomplete or subject to change.

## About

LazyPhone is a mobile GitHub client designed for developers who live in the terminal but need GitHub on the go. It features a dark, terminal-inspired UI with monospace fonts and a developer-first experience.

## Features

- [x] GitHub OAuth authentication
- [x] Browse, search, and filter repositories
- [x] View branches and switch between them
- [x] Commit history with detailed diff view
- [x] File tree navigation and file viewer
- [x] Pull requests — view, comment, and merge (merge / squash / rebase)
- [x] Issues — view, comment, close, and reopen
- [x] GitHub Actions workflow runs
- [x] User profile with stats
- [ ] Activity / Notifications feed
- [ ] Syntax highlighting in file viewer
- [ ] Settings screen
- [ ] Repository creation
- [ ] Search across GitHub

## Tech Stack

- **Framework:** React Native + Expo (SDK 54)
- **Routing:** Expo Router (file-based)
- **State Management:** Zustand
- **Styling:** NativeWind (Tailwind CSS for RN)
- **HTTP:** Axios
- **Storage:** MMKV
- **Icons:** Lucide React Native
- **Font:** JetBrains Mono
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js
- Expo CLI
- A GitHub OAuth App (for authentication)

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/LazyPhone.git
cd LazyPhone
npm install
npx expo start
```

## License

TBD
