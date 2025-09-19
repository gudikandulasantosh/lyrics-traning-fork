# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

The Lyrics Trainer is a vanilla JavaScript web application that displays song lyrics one line at a time with navigation and auto-play functionality. This project is part of the Claude Code training exercises and demonstrates frontend development patterns without frameworks.

## Architecture

The application uses a simple class-based architecture:

- **LyricsTrainer class**: Main application controller that manages state and UI interactions
- **State management**: Internal state tracking for lyrics array, current position, and play status
- **UI components**: DOM manipulation through direct element references
- **File handling**: Browser FileReader API for loading lyrics files

## Key Components

- `index.html`: Static HTML structure with semantic markup
- `style.css`: Responsive CSS with gradient styling and mobile-first design
- `script.js`: ES6 class-based JavaScript with event-driven architecture
- `sample-lyrics.txt`: Default lyrics file (auto-loaded on startup)

## Development Commands

```bash
# Start local development server
python3 -m http.server 8000

# Access application
open http://localhost:8000
```

## Application Flow

1. App initializes and attempts to load `sample-lyrics.txt`
2. User can upload custom lyrics files via file input
3. Navigation controls (Previous/Next) allow manual progression
4. Play button auto-advances through lyrics with 2-second intervals
5. Progress indicator shows current position in lyrics

## File Structure

- Static files served directly (no build process required)
- Lyrics files expected as plain text with one line per line
- CSS uses custom properties and flexbox for responsive layout
- JavaScript uses modern features (async/await, arrow functions, template literals)

## Testing

Manual testing via browser - no automated test framework currently implemented.