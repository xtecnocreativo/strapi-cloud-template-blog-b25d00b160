# Vision Optics Shop

A modern web application for an optics shop that allows customers to browse frames, measure lenses, and virtually try on glasses.

## Features

- **Frame Browsing**: Browse a collection of eyeglass frames with prices
- **Photo Capture**: Take photos using the device camera for accurate measurements
- **Lens Measurement**: Input prescription details for both eyes
- **Virtual Try-On**: Try frames virtually using captured photos
- **Responsive Design**: Works on mobile, tablet, and desktop devices

## Technical Features

- Built with React and TypeScript
- Camera access using WebRTC API
- Canvas-based photo capture
- Responsive UI with CSS Grid and Flexbox
- SVG-based placeholder images for sample frames
- Modern UI with gradient headers and card-based layouts

## How to Use

1. **Home Tab**: Start here to learn about the features
2. **Frames Tab**: Browse and select eyeglass frames
3. **Measure Lenses Tab**: Capture your face and input prescription details
4. **Virtual Try-On Tab**: See how selected frames look on your face

## Camera Permissions

The app requires camera access to capture photos. When prompted, please allow camera permissions for the best experience.

## Development

This project was bootstrapped with Vite + React + TypeScript. To run in development:

```bash
npm run dev
```

## Note

This is a frontend-only application. In a production environment, it would connect to a backend API for:
- Storing prescriptions and customer data
- Processing virtual try-on with advanced computer vision
- Managing inventory and orders

The current implementation uses placeholder SVG images for sample frames and simulates the virtual try-on experience.
