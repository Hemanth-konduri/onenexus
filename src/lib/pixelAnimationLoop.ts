export interface PixelLoopConfig {
  period: number;
  reducedTime: number;
  draw: (ctx: CanvasRenderingContext2D, t: number) => void;
}

/**
 * Drives a 160x90 pixel canvas animation with exact period timing,
 * pausing the requestAnimationFrame loop when off-screen and rendering
 * a single static frame when prefers-reduced-motion is enabled.
 */
export function startPixelAnimationLoop(
  canvas: HTMLCanvasElement,
  { period, reducedTime, draw }: PixelLoopConfig
): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const renderFrame = (t: number) => {
    ctx.globalAlpha = Math.min(1, t / 0.4, (period - t) / 0.6);
    draw(ctx, t);
    ctx.globalAlpha = 1;
  };

  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let rafId = 0;
  let isVisible = false;
  let elapsed = 0;
  let lastTimestamp = 0;

  const stopLoop = () => {
    if (rafId !== 0) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTimestamp = 0;
  };

  const tick = (now: number) => {
    if (!isVisible || mq.matches) {
      rafId = 0;
      lastTimestamp = 0;
      return;
    }
    if (lastTimestamp > 0 && now > lastTimestamp) {
      elapsed += (now - lastTimestamp) / 1000;
    }
    lastTimestamp = Math.max(now, lastTimestamp);
    const safeTime = ((elapsed % period) + period) % period;
    renderFrame(safeTime);
    rafId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (mq.matches || !isVisible || rafId !== 0) return;
    lastTimestamp = performance.now();
    const safeTime = ((elapsed % period) + period) % period;
    renderFrame(safeTime);
    rafId = requestAnimationFrame(tick);
  };

  if (mq.matches) {
    renderFrame(reducedTime);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        isVisible = entry.isIntersecting;
        if (mq.matches) {
          stopLoop();
          renderFrame(reducedTime);
        } else if (entry.isIntersecting) {
          startLoop();
        } else {
          stopLoop();
        }
      }
    },
    { threshold: 0.05 }
  );

  observer.observe(canvas);

  const handleMotionChange = () => {
    if (mq.matches) {
      stopLoop();
      renderFrame(reducedTime);
    } else if (isVisible) {
      startLoop();
    }
  };

  mq.addEventListener("change", handleMotionChange);

  return () => {
    stopLoop();
    observer.disconnect();
    mq.removeEventListener("change", handleMotionChange);
  };
}
