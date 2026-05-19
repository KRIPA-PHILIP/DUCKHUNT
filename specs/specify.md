# DuckStrike Technical Specification

## System Overview
A browser-based duck hunting game controlled using webcam hand gestures.

## Functional Requirements

### Hand Tracking
- Detect one hand using webcam
- Track index finger coordinates
- Detect pinch gesture for shooting

### Gameplay
- Duck moves continuously across screen
- Duck disappears when shot
- New duck respawns automatically
- Score increases by 10 per hit
- Game ends after timer expires

### User Interface
- Blue sky background
- Green ground
- Yellow animated duck
- HUD showing score and timer
- Start and Game Over screens

## Non Functional Requirements
- Real-time rendering
- Smooth animation
- Low latency response
- Responsive UI

## Dependencies
- React
- MediaPipe Hands
- Tailwind CSS