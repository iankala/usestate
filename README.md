# ⚛️ useState with Objects — React Demo

A React learning project demonstrating how to correctly manage object state using the `useState` hook.

## About

This project explores a common source of confusion for React beginners: updating state when the state value is an **object**. It demonstrates the correct pattern of spreading existing state before applying updates, to avoid accidentally losing other properties.

## What You'll Learn

- How to initialize `useState` with an object
- Why you must spread (`...`) existing state when updating object properties
- How React re-renders work with object state
- The difference between mutating state directly (wrong) vs. returning a new object (correct)

## Tech Stack

- **React** — UI and state management
- **Vite** — Development server and build tool
- **JavaScript**
- **CSS**

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/iankala/usestate.git
   cd usestate
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`

## Project Structure

```
usestate/
├── src/            # React components and logic
├── public/         # Static assets
├── index.html      # App entry point
└── vite.config.js  # Vite configuration
```

## Key Concept

```javascript
// ❌ Wrong — this loses other properties
setState({ name: "Ian" })

// ✅ Correct — spread existing state first
setState(prev => ({ ...prev, name: "Ian" }))
```

## Author

**Ian Kala** — [GitHub](https://github.com/iankala)
