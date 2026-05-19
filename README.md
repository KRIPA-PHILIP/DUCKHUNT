# DuckStrike 

## Overview

DuckStrike is an interactive browser-based arcade game where players use hand gestures captured through a webcam to aim and shoot moving ducks in real time. The project combines computer vision, gesture interaction, real-time rendering, and modern frontend technologies to create an immersive gaming experience directly inside the browser.The application follows a **Spec-Driven Development (SDD)** approach with modular architecture, documented planning, technical specifications, and structured task tracking.

---

## How SDD is Used

Spec Driven Development (SDD) is used to define gameplay behavior, gesture interaction, UI flow, and system structure before implementation.

The following spec documents are part of the project:

- `specs/PLAN.md` — project goals, development workflow, and implementation roadmap
- `specs/SPEC.md` — gameplay logic, gesture interaction, and functional requirements
- `specs/TASKS.md` — development progress tracking and pending tasks
- `specs/ARCHITECTURE.md` — application structure, modules, and data flow
- `specs/UI_GUIDE.md` — UI theme, component styling, and layout behavior

The implementation is aligned with these documents to ensure consistent development, maintainable architecture, and traceability between requirements and code.

---

## Why This Tech Stack

| Technology | Reason |
|---|---|
| **React + Vite** | Fast development workflow, component-based architecture, and efficient state management for real-time UI updates |
| **MediaPipe Hands** | Accurate browser-based hand tracking and gesture detection with low latency |
| **Tailwind CSS** | Responsive and utility-first styling for rapid UI development |
| **Client-side architecture** | Runs entirely in the browser, enabling simple deployment and low-latency interaction |

---

## How The App Works

### Application Flow

1. The browser requests webcam permission.
2. `useMediaPipe.js` initializes MediaPipe Hands and starts processing webcam frames.
3. Each frame is analyzed to detect hand landmarks and finger positions.
4. The index finger coordinates are mapped to the crosshair position on the canvas.
5. The distance between the thumb tip and index finger tip is measured for pinch detection.
6. When the pinch threshold is reached, a shooting action is triggered.
7. `collision.js` checks whether the crosshair intersects with the duck hitbox.
8. If a hit is detected:
   - Score increases
   - Duck disappears
   - A new duck respawns after a short delay
9. `GameCanvas.jsx` continuously updates rendering, movement, and gameplay state.

### Key Components

| File | Responsibility |
|---|---|
| `App.jsx` | Manages the overall application structure |
| `GameCanvas.jsx` | Handles game rendering, animation loop, gameplay logic, and collision updates |
| `useMediaPipe.js` | Processes webcam input and hand tracking |
| `Crosshair.jsx` | Renders the gesture-controlled aiming cursor |
| `HUD.jsx` | Displays score and timer information |
| `StartScreen.jsx` | Handles game start UI and instructions |
| `GameOverScreen.jsx` | Displays final score and restart flow |
| `duck.js` | Manages duck creation and movement logic |
| `collision.js` | Handles hit detection between crosshair and duck |

---

## Gesture Detection Details

Gesture detection is implemented using **MediaPipe Hands** landmark tracking. The system continuously analyzes finger landmark positions from webcam frames.

### Aim Detection
The crosshair position is controlled using the **index finger tip** coordinates detected by MediaPipe.

### Shooting Detection
Shooting is triggered using a **pinch gesture**. The system measures the distance between:
- Thumb Tip
- Index Finger Tip

If the distance falls below a predefined threshold → **Pinch = Shoot**

This rule-based detection method is lightweight, responsive, and suitable for real-time browser gameplay interaction.

---

## Project Structure

```
duckstrike/
│
├── public/
│   └── logo-dark.webp
│
├── Screenshots/
│   ├── start Game.png
│   ├── Game page.png
│   └── Game Over.png
│
├── specs/
│   ├── PLAN.md
│   ├── SPEC.md
│   ├── TASKS.md
│   ├── ARCHITECTURE.md
│   └── UI_GUIDE.md
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Crosshair.jsx
│   │   ├── GameCanvas.jsx
│   │   ├── GameOverScreen.jsx
│   │   ├── HUD.jsx
│   │   ├── StartScreen.jsx
│   │   └── WebcamPreview.jsx
│   │
│   ├── game/
│   │   ├── collision.js
│   │   ├── constants.js
│   │   └── duck.js
│   │
│   ├── hooks/
│   │   ├── useGameLoop.js
│   │   └── useMediaPipe.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

---

## Screenshots

<div align="center">

**Gameplay Screen**
<br/>
<img src="./Screenshots/Game%20page.png" width="300" alt="Gameplay Screen"/>
<br/><em>Real-time gesture-controlled gameplay with duck tracking and shooting</em>

<br/><br/>

---

## Notes

- Webcam permission is required for gesture tracking.
- Best experience is achieved under good lighting conditions.
- Gesture tracking accuracy may vary depending on camera quality and hand visibility.
