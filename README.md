# CA Monk Blog Application

A modern, responsive blog application built with React, TypeScript, and Vite. This project features a clean UI with dark mode support, efficient state management using TanStack Query, and a mock backend server.

## Features

- **Blog Listing**: Browse a list of latest articles with categories and publication dates.
- **Blog Details**: Read full articles with metadata, author info, and rich content.
- **Dark Mode**: Fully integrated dark/light theme switching with persistence.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Interactive UI**: Hover effects, smooth transitions, and polished components.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Backend**: JSON Server (Mock API)

## Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <project-folder>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

You need to run both the backend (JSON server) and the frontend (Vite dev server).

1. **Start the Backend Server**:
   Open a terminal and run:
   ```bash
   npm run server
   ```
   This runs `json-server` on port 3000.

2. **Start the Frontend Development Server**:
   Open a **new** terminal window and run:
   ```bash
   npm run dev
   ```
   This will start the Vite server (usually at http://localhost:5173).

3. Open your browser and navigate to the URL shown in the terminal.

## Project Structure

- `src/api`: API integration services (Axios).
- `src/components`: Reusable UI components (buttons, cards, theme toggles).
- `src/features`: Feature-specific components (BlogList, BlogDetail, CreateBlog).
- `src/types`: TypeScript interface definitions.
- `src/lib`: Utility functions.
- `db.json`: Database file for the mock backend.

## Design Decisions

- **Relative Imports**: Used relative imports in some features to avoid alias resolution issues during build.
- **Type Safety**: Strictly typed interfaces for Blog and Author data models.
- **Theme Provider**: Custom Context Provider to manage global theme state without external heavy libraries.

## License

This project is for educational purposes.
