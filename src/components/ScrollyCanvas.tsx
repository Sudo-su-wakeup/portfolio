"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameCount = 75; // Pre-calculated from sequence dir logic
  const currentFrame = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  useEffect(() => {
    // Preload images
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        const frameIndex = i.toString().padStart(2, '0');
        img.src = `/sequence/frame_${frameIndex}_delay-0.066s.png`;
        
        img.onload = () => {
          loadedCount++;
          if(loadedCount === frameCount) {
             // draw first frame on complete load
             if (canvasRef.current) {
                const ctx = canvasRef.current.getContext("2d");
                if (ctx && loadedImages[0]) {
                   // Calculate object-fit: cover for first frame
                   const canvas = canvasRef.current;
                   const dpr = window.devicePixelRatio || 1;
                   canvas.width = window.innerWidth * dpr;
                   canvas.height = window.innerHeight * dpr;

                   ctx.imageSmoothingEnabled = true;
                   (ctx as any).imageSmoothingQuality = "high";

                   const canvasRatio = canvas.width / canvas.height;
                   const imgRatio = loadedImages[0].width / loadedImages[0].height;
                   let drawWidth = canvas.width;
                   let drawHeight = canvas.height;
                   let x = 0;
                   let y = 0;

                   if (canvasRatio > imgRatio) {
                       drawHeight = drawWidth / imgRatio;
                       y = (canvas.height - drawHeight) / 2;
                   } else {
                       drawWidth = drawHeight * imgRatio;
                       x = (canvas.width - drawWidth) / 2;
                   }
                   ctx.drawImage(loadedImages[0], x, y, drawWidth, drawHeight);
                }
             }
          }
        };
        loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    // Type assertion to bypass TS complaining about experimental features
    (ctx as any).imageSmoothingQuality = "high";

    const render = (frameIndex: number) => {
      if (images[frameIndex]) {
        const img = images[frameIndex];
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let x = 0;
        let y = 0;

        if (canvasRatio > imgRatio) {
            drawHeight = drawWidth / imgRatio;
            y = (canvas.height - drawHeight) / 2;
        } else {
            drawWidth = drawHeight * imgRatio;
            x = (canvas.width - drawWidth) / 2;
        }

        ctx.fillStyle = "#121212";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, drawWidth, drawHeight);
      }
    };

    const unsubscribe = currentFrame.on("change", (v) => {
      render(Math.round(v));
    });

    const handleResize = () => {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        
        // Ensure the drawing context is aware of the scaling if any context state changes were needed, 
        // but since we recalculate width/height each frame based on canvas.width/height, 
        // simply setting the higher resolution is enough.
        render(Math.round(currentFrame.get()));
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
        unsubscribe();
        window.removeEventListener("resize", handleResize);
    }
  }, [images, currentFrame]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />
        {/* Subtle vignette for mood */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#121212_100%)] pointer-events-none opacity-80" />
      </div>
    </div>
  );
}
