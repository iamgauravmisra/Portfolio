import React, { useEffect, useRef } from 'react';

const DEFAULT_OPTIONS = {
  // Crisp black particles and connecting lines over light editorial theme (#f8f9fa)
  particleColors: ['0, 0, 0'],
  lineColor: '0, 0, 0',
  speed: 0.38,
  connectionDistance: 145,
  mouseRadius: 160,
  interactionMode: 'repel', // 'attract' | 'repel'
  mousePullStrength: 0.018,
  desktopMaxParticles: 72,
  tabletMaxParticles: 44,
  mobileMaxParticles: 24,
  maxLineOpacity: 0.42,
  mouseLineOpacity: 0.5,
};

function getResponsiveConfig(width, height, config) {
  if (width < 640) {
    return {
      count: config.mobileMaxParticles,
      linkDist: Math.min(config.connectionDistance, 95),
      mouseRadius: Math.min(config.mouseRadius, 105),
    };
  }
  if (width < 1024) {
    return {
      count: config.tabletMaxParticles,
      linkDist: Math.min(config.connectionDistance, 120),
      mouseRadius: Math.min(config.mouseRadius, 130),
    };
  }
  const areaCount = Math.floor((width * height) / 22000);
  return {
    count: Math.max(42, Math.min(config.desktopMaxParticles, areaCount)),
    linkDist: config.connectionDistance,
    mouseRadius: config.mouseRadius,
  };
}

function createParticle(width, height, config) {
  const angle = Math.random() * Math.PI * 2;
  const velocityMag = (0.35 + Math.random() * 0.65) * config.speed;
  const vx = Math.cos(angle) * velocityMag;
  const vy = Math.sin(angle) * velocityMag;
  const colorRgb = config.particleColors[0];
  const radius = 1.3 + Math.random() * 1.2;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx,
    vy,
    baseVx: vx,
    baseVy: vy,
    radius,
    baseAlpha: 0.42 + Math.random() * 0.28,
    pulsePhase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.012 + Math.random() * 0.016,
    colorRgb,
    hasHalo: radius > 2.0,
  };
}

export default function ParticleBackground({ options = {} }) {
  const canvasRef = useRef(null);
  const configRef = useRef({ ...DEFAULT_OPTIONS, ...options });
  configRef.current = { ...DEFAULT_OPTIONS, ...options };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const config = configRef.current;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let responsive = getResponsiveConfig(width, height, config);
    let particles = [];
    let rafId = null;
    let isHidden = document.hidden;
    let lastTime = performance.now();

    const mouse = {
      x: 0,
      y: 0,
      active: false,
    };

    const initParticles = () => {
      responsive = getResponsiveConfig(width, height, config);
      particles = Array.from({ length: responsive.count }, () =>
        createParticle(width, height, config)
      );
    };

    const resizeCanvas = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const prevWidth = width || nextWidth;
      const prevHeight = height || nextHeight;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextResponsive = getResponsiveConfig(width, height, config);
      if (particles.length === 0) {
        initParticles();
      } else {
        const scaleX = width / prevWidth;
        const scaleY = height / prevHeight;
        particles.forEach((p) => {
          p.x *= scaleX;
          p.y *= scaleY;
        });

        responsive = nextResponsive;
        if (particles.length < responsive.count) {
          while (particles.length < responsive.count) {
            particles.push(createParticle(width, height, config));
          }
        } else if (particles.length > responsive.count) {
          particles.length = responsive.count;
        }
      }

      if (prefersReducedMotion) {
        drawFrame(0);
      }
    };

    const drawFrame = (dtFactor) => {
      ctx.clearRect(0, 0, width, height);

      const linkDist = responsive.linkDist;
      const linkDistSq = linkDist * linkDist;
      const mouseRadius = responsive.mouseRadius;
      const mouseRadiusSq = mouseRadius * mouseRadius;
      const len = particles.length;

      // Update particle positions & mouse response
      if (!prefersReducedMotion) {
        for (let i = 0; i < len; i++) {
          const p = particles[i];

          // Gently ease velocity back toward natural drift
          p.vx += (p.baseVx - p.vx) * 0.025 * dtFactor;
          p.vy += (p.baseVy - p.vy) * 0.025 * dtFactor;

          if (mouse.active && mouseRadius > 0) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distSq = dx * dx + dy * dy;

            if (distSq > 4 && distSq < mouseRadiusSq) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / mouseRadius) * config.mousePullStrength * dtFactor;
              const dir = config.interactionMode === 'repel' ? -1 : 1;
              p.vx += (dx / dist) * force * dir;
              p.vy += (dy / dist) * force * dir;
            }
          }

          // Clamp max velocity to prevent bursts
          const maxSpeed = config.speed * 2.2;
          const speedSq = p.vx * p.vx + p.vy * p.vy;
          if (speedSq > maxSpeed * maxSpeed) {
            const scale = maxSpeed / Math.sqrt(speedSq);
            p.vx *= scale;
            p.vy *= scale;
          }

          p.x += p.vx * dtFactor;
          p.y += p.vy * dtFactor;

          // Seamless edge wrap
          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;

          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;

          p.pulsePhase += p.pulseSpeed * dtFactor;
        }
      }

      // Draw connecting lines between nearby particles
      ctx.lineWidth = 1.15;
      for (let i = 0; i < len; i++) {
        const a = particles[i];
        for (let j = i + 1; j < len; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDistSq) {
            const dist = Math.sqrt(distSq);
            const fade = 1 - dist / linkDist;
            const alpha = Math.pow(fade, 0.8) * config.maxLineOpacity;

            ctx.strokeStyle = `rgba(${config.lineColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw cursor connection lines
      if (!prefersReducedMotion && mouse.active && mouseRadius > 0) {
        ctx.lineWidth = 1.25;
        for (let i = 0; i < len; i++) {
          const p = particles[i];
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouseRadiusSq) {
            const dist = Math.sqrt(distSq);
            const fade = 1 - dist / mouseRadius;
            const alpha = Math.pow(fade, 0.8) * config.mouseLineOpacity;
            ctx.strokeStyle = `rgba(${config.lineColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw crisp black particles with subtle halo on larger dots
      for (let i = 0; i < len; i++) {
        const p = particles[i];
        const pulseOffset = prefersReducedMotion ? 0 : Math.sin(p.pulsePhase) * 0.08;
        const alpha = Math.max(0.2, Math.min(0.85, p.baseAlpha + pulseOffset));

        if (p.hasHalo) {
          ctx.fillStyle = `rgba(${p.colorRgb}, ${(alpha * 0.12).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${p.colorRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      if (isHidden || prefersReducedMotion) {
        rafId = null;
        return;
      }
      const elapsedMs = Math.min(now - lastTime, 48);
      lastTime = now;
      const dtFactor = elapsedMs / 16.6667;

      drawFrame(dtFactor);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (rafId === null && !isHidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      stopLoop();
      startLoop();
    };

    resizeCanvas();
    startLoop();

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none block"
    />
  );
}
