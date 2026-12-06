# JARVIS Markdown Desktop 🤖

An AI-powered desktop assistant inspired by Iron Man's JARVIS, designed to bring intelligent conversations, real-time voice interaction, memory management, and system awareness into one unified experience.

## 🚀 Overview

JARVIS is an intelligent personal assistant that combines modern AI capabilities with a futuristic interface. It is designed to support natural voice conversations, contextual memory, web research, system monitoring, and desktop interactions.

## ✨ Features

- **Real-Time AI Conversations:** Natural AI-powered interactions using Google's Gemini API.
- **Voice Interaction:** Real-time speech-to-speech communication with support for voice interruption.
- **Multiple AI Voices:** Choose from multiple voice options for a personalized experience.
- **Memory Vault:** Store, browse, search, edit, and manage contextual memories.
- **AI Briefings:** Get structured briefings and useful information.
- **Web Search:** Research topics and gather information from the web.
- **System Monitoring:** Monitor CPU, memory, GPU, network, uptime, and running processes.
- **Desktop Automation:** Perform supported desktop actions through the local application.
- **Futuristic UI:** Interactive interface with animations and a 3D-inspired visual experience.

## 🛠️ Tech Stack

- **Frontend:** Next.js, React.js, JavaScript
- **Styling:** Tailwind CSS
- **AI Integration:** Google Gemini API
- **Real-Time Communication:** WebSockets
- **3D Graphics:** Three.js, React Three Fiber
- **State Management:** Zustand
- **Desktop Integration:** Native operating-system APIs and Node.js

*Adjust this list to match the dependencies actually used in the project.*

## 📸 Screenshots

<p align="center">
  <img src="./public/screenshots/landing.jpg" width="48%" />
  <img src="./public/screenshots/dashboard.jpg" width="48%" />
</p>

<p align="center">
  <img src="./public/screenshots/memory-vault.jpg" width="48%" />
  <img src="./public/screenshots/settings.jpg" width="48%" />
</p>

<p align="center">
  <img src="./public/screenshots/mobile.jpg" width="48%" />
</p>

## ⚙️ Installation and Setup

### Prerequisites

- Node.js (LTS recommended)
- npm
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Garvs15/Jarvis-Markdown-Desktop.git
```

### 2. Navigate to the project

```bash
cd Jarvis-Markdown-Desktop
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Add any other environment variables required by your application.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 🔐 Security

- Keep API keys and credentials private.
- Never commit `.env.local` or other secret files.
- Use environment variables for sensitive configuration.

## 🗺️ Future Improvements

- Enhanced long-term conversational memory.
- More advanced desktop automation.
- Expanded AI tool integrations.
- Improved system diagnostics.
- Cross-platform desktop support.

## 👨‍💻 Author

**Garv Singla**

- GitHub: [@Garvs15](https://github.com/Garvs15)

---

⭐ If you find this project interesting, consider giving it a star!

**Built with curiosity, AI, and inspiration from Iron Man's JARVIS.**
