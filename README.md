# AW | WAR ROOM ULTIMATE SERVER

A production-ready Node.js Express server configured to serve the War Room Ultimate frontend.

## Prerequisites

- Node.js (v14+ recommended)
- npm

## Installation

1. Create a project folder.
2. Create a folder named `public` inside it.
3. Move your `index.html` file into the `public` folder.
4. Create `server.js` and `package.json` with the provided code in the root folder.
5. Run the following command to install dependencies:

```bash
npm install
```

## Directory Structure

```text
/project-root
  |-- /public
  |     |-- index.html  <-- Your frontend file goes here
  |-- server.js
  |-- package.json
```

## Running the Server

**Development Mode (Auto-restart on save):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

Access the application at `http://localhost:3000`.

## API Endpoints

The server includes mock endpoints fitting the sci-fi/military theme:

- `GET /api/status`: Returns system status JSON.
- `POST /api/command`: Accepts JSON body for command inputs.

## Security Note

This server uses `helmet` for security headers. The Content Security Policy (CSP) has been customized to allow the CDNs used in your HTML (GSAP, Three.js, Google Fonts).