# Pose and Meme It

Pose and Meme It is a fun web application that uses pose detection to match your body language or gestures to popular internet memes. Using your webcam, the app analyzes your pose in real-time and displays a meme that matches your detected gesture.

## Features

- Real-time pose detection using MediaPipe
- Meme matching based on detected poses (e.g., Roll Safe, Shocked, Ashamed)
- Custom meme creation and display
- Interactive camera view and pose instructions
- Modern React UI with Vite for fast development

## Project Structure

- `src/components/`: React components for camera, meme display, forms, and pose instructions
- `src/hooks/`: Custom hooks for camera access
- `src/utils/`: Utility functions for pose detection and MediaPipe configuration
- `public/`: Static assets and images
- `index.html`, `vite.config.js`, `eslint.config.js`: Project configuration files

## Getting Started

1. Install dependencies:  
   `npm install`
2. Start the development server:  
   `npm run dev`
3. Open your browser and allow camera access to start matching poses to memes!
