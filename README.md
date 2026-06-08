# VectorShift Pipeline Editor

A premium, interactive, and client-side web application for visually building node-based pipelines. Drag and drop components onto the canvas, connect nodes, and perform topological graph validation directly in the browser.

This project is a frontend-only React application designed for seamless local development and deployment.

## 🚀 Key Features

- **Drag-and-Drop Pipeline Editor**: Built on top of `reactflow`, offering a smooth and responsive interface to drag, drop, and link diverse pipeline components.
- **Rich Aesthetic Design**: Implemented with a custom warm color palette (warm cream backgrounds, indigo accent styles, and clean border accents) with responsive components, glassmorphism overlays, and smooth entrance micro-animations.
- **9 Node Types**: Support for Input, Output, LLM, Text, Filter, Transform, API Call, Merge, and Note nodes.
- **Client-Side Graph Validation (DAG)**: Detects cycles and reports node and edge counts locally using a Depth First Search (DFS) topological sort algorithm. No backend server is required!

---

## 🛠️ Getting Started & Run Locally

To run the pipeline builder locally:

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the local server**:
   ```bash
   npm start
   ```
   The application will launch automatically at `http://localhost:3000`.

---

## ☁️ Deploying to Netlify

This project is fully ready for zero-config deployments on **Netlify**:

1. **Create a Netlify site** connected to your GitHub repository.
2. If your repository root is the `frontend` folder, Netlify will auto-detect the configuration from the included `netlify.toml` file:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `build`
   - **Redirects**: Configured to handle Single Page App (SPA) routing seamlessly.
3. If your repository root is this folder (parent of `frontend`), set the **Base Directory** to `frontend` in your Netlify Build Settings.
