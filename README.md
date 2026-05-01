# Easy Notes Frontend 📝


Easy Notes is a modern, social-first note-taking application built for speed, elegance, and community engagement. Inspired by the clean aesthetics of platforms like Threads and X, it allows users to share thoughts, follow interesting creators, and interact through likes and comments.

This repository contains the **Frontend** implementation.

---

## 🔗 Project Ecosystem

This frontend is designed to work seamlessly with the **Easy Notes API**.
- **Backend Repository**: [abderazak-py/easy-notes-api](https://github.com/abderazak-py/easy-notes-api)
- **API Documentation**: [ai_frontend_guide.md](ai_frontend_guide.md)

---

## ✨ Features

- **🚀 Performance First**: Built with Vite and React 19 for a blazing-fast user experience.
- **📱 Responsive & Premium UI**: Minimalist three-column layout with glassmorphism, dark mode support, and smooth micro-animations.
- **🔐 Secure Authentication**: Full integration with Laravel Sanctum for secure login, registration, and password recovery.
- **👤 Profile Onboarding**: Mandatory professional setup (username, bio, gender) to ensure a high-quality community.
- **📝 Social Note Taking**: Create public or private notes with support for tags and rich content.
- **💬 Community Interaction**: Like notes, post comments, and follow other users to build your personal feed.
- **🔍 Discovery**: Search notes by content or explore trending topics via the popular tags system.
- **⚡ Real-time Feel**: Optimized data fetching and caching using TanStack Query.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest)
- **Styling**: Vanilla CSS with modern Design Tokens & Tailwind-inspired utilities.
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router 7](https://reactrouter.com/)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A running instance of the [Easy Notes API](https://github.com/abderazak-py/easy-notes-api)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/abderazak-py/easy-notes-frontend.git
   cd easy-notes-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and set your API URL:
   ```env
   VITE_API_URL=https://your-api-domain.com/api
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

---

## 📂 Project Structure

```text
src/
├── app/          # Global providers, routing, and main App component
├── features/     # Feature-based modules (auth, notes, profile, social)
├── shared/       # Reusable components, hooks, and services
│   ├── components/
│   ├── hooks/
│   └── services/ # API integration layer (Axios instances)
└── main.tsx      # Application entry point
```

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request or open an issue for any bugs or feature requests.

---

Developed with ❤️ by [abderazak-py](https://github.com/abderazak-py)
