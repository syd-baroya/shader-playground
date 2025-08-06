# Shader Playground

A cross-platform playground for writing, visualizing, and testing shaders in both C++ and Web environments. This project contains two components:

- `cpp-viewer`: A desktop OpenGL shader viewer written in C++.
- `web-viewer`: A browser-based WebGL shader viewer built using modern web tools.

---

## Folder Structure

```
shader-playground/
│
├── cpp-viewer/           # C++ desktop viewer
│   ├── shaders/          # Symlink or copy of shared shader files
│   └── assets/           # Symlink or copy of shared assets
│
├── web-viewer/           # WebGL viewer for the browser
│   ├── public/
│   │   ├── shaders/      # Copied shaders (automatically synced)
│   │   └── assets/       # Copied assets (automatically synced)
│
├── shaders/              # Canonical source for GLSL shader files
├── assets/               # Canonical source for models, textures, etc.
│
├── scripts/              # Sync and utility scripts (e.g. copy-assets.js)
└── README.md             # This file
```

---

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/shader-playground.git
cd shader-playground
```

### 2. Install dependencies for `web-viewer`

```bash
cd web-viewer
npm install
```
---

## Development

### C++ Viewer

1. Navigate to `cpp-viewer/`
2. Build using your preferred method (e.g. CMake + Visual Studio or `make`)
    * I built mine based on the template repo I made: [opengl-project-template](https://github.com/syd-baroya/opengl-project-template). You can follow the README in this repo to follow how I built it.
3. Run the executable or run it through an IDE to load and visualize shaders

### Web Viewer

```bash
cd web-viewer
npm run dev
```

This will launch a local development server (usually at `http://localhost:5173`) where you can interactively view and edit shaders in the browser. It also will copy the `shaders/` and `assets/` folders in the main folder into `web-viewer/public/`.

---

## Version Control

Only the canonical `shaders/` and `assets/` folders are committed to Git. Any copies in `cpp-viewer/` and `web-viewer/public/` are ignored using `.gitignore`.

---

## License

MIT License — see [`LICENSE`](./LICENSE) for details.
