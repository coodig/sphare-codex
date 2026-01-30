# 🌌 Sphare Codex

![Project Status](https://img.shields.io/badge/Status-Live-00d2ff?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-v1.0.0-blue?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Tech-HTML5%20%7C%20Tailwind%20%7C%20JS-blueviolet?style=for-the-badge)

> **"Engineering the bridge between human intent and digital execution."**

## 📖 About The Project

**Sphare Codex** is the central nervous system and documentation hub for the **Sphare Ecosystem**. It serves as a unified interface to access technical documentation, research papers, roadmaps, and architectural blueprints for all Sphare projects (Orbit, Sphare Air, Smail, etc.).

Unlike static HTML templates, Sphare Codex features a **Custom Markdown Rendering Engine**, a **Dynamic File System**, and a **Theme-Aware UI** that mimics a professional IDE experience.

---

## 🚀 Live Demo

🌐 **Access the Lab:** [https://your-domain-here.com](https://your-domain-here.com)  
*(Replace this link with your actual Hostinger URL)*

---

## ⚡ Key Features

### 🖥️ Core Architecture
- **Dynamic Content Loading:** Fetches raw `.md` (Markdown) files from the server and renders them into styled HTML on-the-fly using `marked.js`.
- **Smart Routing:** URL-based navigation (`?project=Orbit&file=...`) allows direct linking to specific documentation pages.
- **Recursive Sidebar:** Custom JS logic to handle deeply nested folders and files, featuring an accordion-style collapse/expand mechanism.

### 🎨 UI & UX
- **Theme Engine:** Built-in **Dark/Light mode** with persistent state (saved in LocalStorage) and smooth CSS transitions.
- **Glassmorphism Design:** Modern UI using Tailwind CSS with backdrop blurs, glow effects, and futuristic typography.
- **Breadcrumb Navigation:** Automatic path generation (e.g., `Directory > Orbit > Docs`) for better user orientation.
- **Responsive Layout:** Fully optimized for Mobile, Tablet, and Desktop devices with a custom collapsible sidebar.

### 📊 Dashboard Metrics (Simulated)
- **Activity Tracking:** Visualizes "Research Hours," "Active Projects," and "Visitor Counts" with animated counters.
- **GitHub Integration:** Fetches skills and repository data (Phase 2).

---

## 🪐 The Sphare Ecosystem

This repository documents the following 8 core projects:

| Project | Type | Description |
| :--- | :--- | :--- |
| **🚀 Orbit** | `Language` | A Hinglish-first programming language compiler built in C++. |
| **✋ Sphare Air** | `Computer Vision` | Touchless mouse and gesture control system using OpenCV. |
| **📨 Smail** | `Server` | Custom SMTP/IMAP backend for secure internal communication. |
| **🖥️ Sphare Connect** | `RDP Tool` | Remote Desktop Protocol application for screen sharing. |
| **⚙️ Compiler** | `Core` | The backbone system translator for Orbit code. |
| **☁️ Sphare Drive** | `Storage` | Decentralized cloud storage architecture. |
| **💬 Sphare Forum** | `Community` | Knowledge sharing platform for developers. |
| **🎨 Sphare Icons** | `UI Assets` | Custom icon pack used across the ecosystem. |

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3
* **Styling:** Tailwind CSS (via CDN & Config)
* **Logic:** Vanilla JavaScript (ES6+)
* **Libraries:**
    * `marked.js` (Markdown Parsing)
    * `AOS` (Animate On Scroll)
    * `FontAwesome` (Icons)
* **Deployment:** Hostinger (Static Hosting)

---

## 📂 Project Structure

```sh
sphare-codex/
├── assets/
│   ├── css/
│   │   ├── style.css        # Custom Theme Variables
│   │   ├── sidebar.css      # Sidebar Logic
│   │   └── sphare-markdown.css # Markdown Styling
│   └── js/
│       └── script.js        # Core Logic (Routing, Sidebar, Theme)
├── images/                  # Logos and Assets
├── sphare-research-lab/     # 📦 Documentation Database
│   ├── orbit/
│   │   └── Readme.md
│   ├── sphare-air/
│   └── ... (other projects)
├── index.html               # Dashboard / Landing Page
├── explore.html             # Evolution Log & Tech Stack
├── projects.html            # Project Directory Grid
└── docs.html                # Documentation Viewer (The Engine)

```
## ⚙️ Installation & Setup
**To run this project locally on your machine:**

### Clone the repository

```sh
git clone [https://github.com/your-username/sphare-codex.git](https://github.com/your-username/sphare-codex.git)

```
### Navigate to the directory

```sh
cd sphare-codex
Run Live Server
```

Since this project uses `fetch() API` to load Markdown files, it will not work by simply double-clicking `index.html (due to CORS policy)`.

#### VS Code Users: 
```sh
Install "Live Server" extension -> Right Click index.html -> "Open with Live Server".
```
#### Python Users: 
```sh
python -m http.server 8000
```
### 🔮 Future Roadmap (Phase 2)

- [ ] Smart Search: Implement full-text search across all markdown files.

- [ ] Real-time Analytics: Replace dummy counters with real API metrics.

- [ ] Clean URLs: Use .htaccess to remove .html extensions.

- [ ] Sphare ID: Integrate centralized login system.

🤝 Contact & Author
- Developed by Team Sphare 
- Lead Developer: [`Spahre CO.`]

**Email**: `adarshsharma1350@gmail.com`

**GitHub**: https://github.com/coodig

---
<p align="center"> Built with ❤️ for the Sphare Ecosystem. </p>