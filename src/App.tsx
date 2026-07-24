import React, { useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Team from './components/Team';
import Properties from './components/Properties';

const TOTAL_FRAMES = 300;

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload all 300 frame images
  useEffect(() => {
    let active = true;
    const loadedImages: HTMLImageElement[] = [];
    let count = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(4, '0');
      img.src = `/frames/frame_${frameNum}.jpg`;

      const onImageLoad = () => {
        if (!active) return;
        count++;
        setLoadedCount(count);
        if (count === TOTAL_FRAMES) {
          imagesRef.current = loadedImages;
          setIsLoaded(true);
        }
      };

      img.onload = onImageLoad;
      img.onerror = onImageLoad; // Continue even if an image fails
      loadedImages.push(img);
    }

    return () => {
      active = false;
    };
  }, []);

  // Handle Canvas Resizing and Scroll Animation
  useEffect(() => {
    if (!isLoaded) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let currentFrame = 0;
    let targetFrame = 0;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      renderFrame(Math.round(currentFrame));
    };

    const renderFrame = (index: number) => {
      const img = imagesRef.current[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const width = window.innerWidth;
      const height = window.innerHeight;

      // Cover scaling logic
      const hRatio = width / img.naturalWidth;
      const vRatio = height / img.naturalHeight;
      const ratio = Math.max(hRatio, vRatio);

      const centerShiftX = (width - img.naturalWidth * ratio) / 2;
      const centerShiftY = (height - img.naturalHeight * ratio) / 2;

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(
        img,
        0,
        0,
        img.naturalWidth,
        img.naturalHeight,
        centerShiftX,
        centerShiftY,
        img.naturalWidth * ratio,
        img.naturalHeight * ratio
      );
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const totalScrollable = container.scrollHeight - window.innerHeight;
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      targetFrame = progress * (TOTAL_FRAMES - 1);
    };

    const animationLoop = () => {
      // Smooth interpolation (lerp)
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.001) {
        currentFrame += diff * 0.15;
        renderFrame(Math.round(currentFrame));
      }
      animationFrameId = requestAnimationFrame(animationLoop);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial setup
    handleResize();
    onScroll();
    animationLoop();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoaded]);

  return (
    <div className="bg-black min-h-screen relative text-white">
      {/* Loading Progress Screen */}
      {!isLoaded && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-white">
          <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-white transition-all duration-150 ease-out"
              style={{ width: `${(loadedCount / TOTAL_FRAMES) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Sticky Canvas Background */}
      <div className="fixed top-0 left-0 w-full h-screen overflow-hidden z-0 pointer-events-none">
        <canvas
          ref={canvasRef}
          className="w-full h-full block object-cover"
        />
      </div>

      {/* Foreground Content */}
      <div ref={containerRef} className="relative z-10 w-full flex flex-col gap-[100vh]">
        <div className="min-h-screen">
          <Hero />
        </div>
        <div className="min-h-screen bg-black/50 backdrop-blur-sm pt-20">
          <Experience />
        </div>
        <div className="min-h-screen bg-black/50 backdrop-blur-sm pt-20">
          <Team />
        </div>
        <div className="min-h-screen bg-black/50 backdrop-blur-sm pt-20 pb-32">
          <Properties />
        </div>
      </div>
    </div>
  );
}
