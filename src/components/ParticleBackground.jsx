import { useEffect, useRef } from "react";

const PARTICLE_COLORS = [
  "248, 250, 252", // soft white
  "226, 232, 240", // light grey
  "186, 196, 208", // muted silver grey
];

const createParticles = (width, height) => {
  const count = Math.min(80, Math.max(28, Math.round((width * height) / 14000)));
  const particles = [];

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.16 + Math.random() * 0.28;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.3 + Math.random() * 1.5,
      alpha: 0.38 + Math.random() * 0.37,
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
    });
  }

  return particles;
};

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const finePointerQuery = window.matchMedia("(pointer: fine)");

    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrameId = null;
    let lastTimestamp = 0;
    let isVisible = true;
    let isReducedMotion = reducedMotionQuery.matches;

    const mouse = {
      x: 0,
      y: 0,
      active: false,
    };

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.round(rect.width);
      const nextHeight = Math.round(rect.height);
      if (nextWidth === 0 || nextHeight === 0) return;
      if (nextWidth === width && nextHeight === height) return;

      width = nextWidth;
      height = nextHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = createParticles(width, height);
    };

    const drawFrame = (dtScale) => {
      ctx.clearRect(0, 0, width, height);

      const maxConnectDist = width < 640 ? 105 : 135;
      const maxConnectDistSq = maxConnectDist * maxConnectDist;
      const mouseDist = 145;
      const mouseDistSq = mouseDist * mouseDist;

      // Update positions
      if (!isReducedMotion && dtScale > 0) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];

          if (mouse.active) {
            const mdx = p.x - mouse.x;
            const mdy = p.y - mouse.y;
            const mDistSq = mdx * mdx + mdy * mdy;
            if (mDistSq > 0 && mDistSq < mouseDistSq) {
              const mDist = Math.sqrt(mDistSq);
              const force = ((mouseDist - mDist) / mouseDist) * 0.035 * dtScale;
              p.x += (mdx / mDist) * force * 8;
              p.y += (mdy / mDist) * force * 8;
            }
          }

          p.x += p.vx * dtScale;
          p.y += p.vy * dtScale;

          if (p.x <= 0) {
            p.x = 0;
            p.vx = Math.abs(p.vx);
          } else if (p.x >= width) {
            p.x = width;
            p.vx = -Math.abs(p.vx);
          }

          if (p.y <= 0) {
            p.y = 0;
            p.vy = Math.abs(p.vy);
          } else if (p.y >= height) {
            p.y = height;
            p.vy = -Math.abs(p.vy);
          }
        }
      }

      // Draw connecting lines between nearby particles
      ctx.lineWidth = 0.85;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];

        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxConnectDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxConnectDist) * 0.22;
            ctx.strokeStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle mouse link on desktop
        if (mouse.active && !isReducedMotion) {
          const mdx = a.x - mouse.x;
          const mdy = a.y - mouse.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < mouseDistSq) {
            const mDist = Math.sqrt(mDistSq);
            const alpha = (1 - mDist / mouseDist) * 0.28;
            ctx.strokeStyle = `rgba(248, 250, 252, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles with lightweight soft glow halo
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * 0.14).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopAnimation = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const animate = (timestamp) => {
      if (!isVisible || document.hidden || isReducedMotion) {
        animationFrameId = null;
        return;
      }

      const elapsed = lastTimestamp ? Math.min(timestamp - lastTimestamp, 32) : 16.67;
      lastTimestamp = timestamp;
      drawFrame(elapsed / 16.67);

      animationFrameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (isReducedMotion) {
        stopAnimation();
        drawFrame(0);
        return;
      }
      if (animationFrameId === null && isVisible && !document.hidden) {
        lastTimestamp = 0;
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (event) => {
      if (!finePointerQuery.matches || isReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    const handleReducedMotionChange = (event) => {
      isReducedMotion = event.matches;
      mouse.active = false;
      startAnimation();
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      if (isReducedMotion) {
        drawFrame(0);
      }
    });

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startAnimation();
        } else {
          stopAnimation();
        }
      },
      { threshold: 0 }
    );

    resizeCanvas();
    startAnimation();

    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    container.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      stopAnimation();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 w-full h-full pointer-events-none"
    />
  );
}
