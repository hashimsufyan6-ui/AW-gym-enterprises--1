const express = require('express');
const path = require('path');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Security Configuration
// Custom CSP to allow CDNs used in your HTML (GSAP, Three.js, Google Fonts)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "cdnjs.cloudflare.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "fonts.googleapis.com"],
      fontSrc: ["'self'", "fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
    },
  },
}));

// Middleware
app.use(cors());
app.use(morgan('common')); // Logger
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Static Files (Expects index.html in a 'public' folder)
app.use(express.static(path.join(__dirname, 'public')));

// --- Mock API Endpoints (Inferred from Context) ---

// 1. System Status Endpoint (Likely needed for a 'War Room' dashboard)
app.get('/api/status', (req, res) => {
    res.json({
        status: 'OPERATIONAL',
        defcon: 4,
        timestamp: new Date().toISOString(),
        layers: ['tap', 'boot', 'hud']
    });
});

// 2. Command/Login Input Endpoint (Generic handler for potential forms)
app.post('/api/command', (req, res) => {
    const { command, user } = req.body;
    console.log(`[COMMAND RECEIVED] User: ${user || 'Unknown'} | Cmd: ${command}`);
    
    // Mock processing delay
    setTimeout(() => {
        res.json({
            success: true,
            message: 'Command Authorized',
            executionId: Math.random().toString(36).substr(2, 9).toUpperCase()
        });
    }, 500);
});

// --- End Mock API ---

// Fallback Route for SPA (Single Page Application) behavior
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n> AW | WAR ROOM SERVER ONLINE`);
    console.log(`> Listening on http://localhost:${PORT}`);
});