import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis - Refined for Ultra-Premium Feel
const lenis = new Lenis({
  duration: 2.2, // Slightly slower for more "weight"
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom inertia
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
  lerp: 0.05, // Lower lerp for more smoothness
})

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

// Optimization for GSAP
gsap.ticker.lagSmoothing(0);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
