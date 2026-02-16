# Prompt Organizer

A modern desktop application built with Electron, React, and Material UI to help you organize, categorize, and manage your image generation prompts (e.g., Stable Diffusion, Midjourney, DALL-E).

## 🚀 Features
- **Prompt Management**: Organize prompts into "Subjects" for easy retrieval.
- **Visual Customization**: Assign distinct colors to subjects to find them faster.
- **Local-First Storage**: Your data never leaves your computer. Prompts are saved as simple JSON files.
- **Explorer Integration**: A dedicated button to open your local data folder directly.
- **Smart Organization**: Archive old subjects and sort your list by name or date.
- **Bulk Actions**: Support for multi-selection (`Ctrl + Click`) for quick cleanup.

## 🛠️ Prerequisites
To run this project from source, you need:
- [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
- npm (comes with Node.js)

## 🏃 How to Run
1. **Download or Clone** this folder to your computer.
2. Open a terminal (like PowerShell or Command Prompt) in this directory.
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Start the app**:
   ```bash
   npm run dev
   ```
   *Note: If you are on Windows, you can also simply double-click the `run.bat` file after running `npm install` once.*

## 📦 How to Build
To create a production-ready application:
```bash
npm run build
```

## 📂 Data Location
Your prompts are stored at:
`%APPDATA%\prompt-organizer\subjects`

You can easily access this by clicking the **"Open Folder"** button in the app's header.

## 💻 Tech Stack
- **UI Framework**: React 19
- **Design System**: Material UI (MUI) 7
- **Desktop Environment**: Electron
- **Development Tooling**: Vite & TypeScript
- **Testing**: Vitest

---
*Happy Prompting!*
