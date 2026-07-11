import { useEffect, useRef, useState } from "react";
import { audio } from "../utils/audio";

interface ParticleSystemProps {
  isOpened: boolean;
  isDark: boolean;
  cursorPos: { x: number; y: number };
}

// Particle types
interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  decay: number;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  angle: number;
  speedY: number;
  speedX: number;
  rotationSpeed: number;
  color: string;
  opacity: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
}

interface FireworkExplosion {
  x: number;
  y: number;
  sparks: Spark[];
}

export default function ParticleSystem({ isOpened, isDark, cursorPos }: ParticleSystemProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Background particles
  const starsRef = useRef<{ x: number; y: number; size: number; alpha: number; speed: number }[]>([]);
  const firefliesRef = useRef<{ x: number; y: number; size: number; vx: number; vy: number; alpha: number; targetAlpha: number }[]>([]);
  
  // Floating petals
  const petalsRef = useRef<Petal[]>([]);
  
  // Interaction elements
  const cursorSparksRef = useRef<Spark[]>([]);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const fireworksRef = useRef<FireworkExplosion[]>([]);
  
  // Trigger explosions only once when transition occurs
  const wasOpened = useRef(false);

  // Initialize background stars and fireflies
  useEffect(() => {
    const stars = [];
    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005,
      });
    }
    starsRef.current = stars;

    const fireflies = [];
    for (let i = 0; i < 40; i++) {
      fireflies.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        alpha: Math.random(),
        targetAlpha: Math.random(),
      });
    }
    firefliesRef.current = fireflies;

    // Initialize initial petals (falling)
    const petals: Petal[] = [];
    const petalColors = ["#FFB7C5", "#FFD1DC", "#CFE8FF", "#FFFDF8", "#E6C88A"];
    for (let i = 0; i < 35; i++) {
      petals.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * -window.innerHeight,
        size: Math.random() * 6 + 5,
        angle: Math.random() * Math.PI * 2,
        speedY: Math.random() * 1.2 + 0.6,
        speedX: Math.random() * 0.5 - 0.25,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        opacity: Math.random() * 0.5 + 0.4,
      });
    }
    petalsRef.current = petals;

    // Resize handler
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Add mouse spark trigger
  useEffect(() => {
    if (cursorPos.x === 0 && cursorPos.y === 0) return;
    
    // Add 1-2 glowing trail spark occasionally on move
    if (Math.random() < 0.4) {
      const colors = isDark ? ["#E6C88A", "#D4AF37", "#B0E0E6"] : ["#CFE8FF", "#87CEFA", "#FFFDF8"];
      cursorSparksRef.current.push({
        x: cursorPos.x,
        y: cursorPos.y,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 3 + 1.5,
        alpha: 1.0,
        decay: Math.random() * 0.015 + 0.01,
      });
    }
  }, [cursorPos, isDark]);

  // Handle invitation opened: launch heavy celebration confetti & initial fireworks!
  useEffect(() => {
    if (isOpened && !wasOpened.current) {
      wasOpened.current = true;
      triggerCelebration();
    }
  }, [isOpened]);

  // Infinite slow periodic fireworks when opened in dark mode
  useEffect(() => {
    if (!isOpened) return;
    
    const interval = setInterval(() => {
      // Periodic automatic firework in the background
      if (Math.random() < 0.6) {
        const x = Math.random() * (window.innerWidth - 300) + 150;
        const y = Math.random() * (window.innerHeight - 300) + 100;
        launchFirework(x, y);
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [isOpened, isDark]);

  const launchFirework = (x: number, y: number) => {
    audio.playFirework();
    
    const colors = ["#E6C88A", "#D4AF37", "#87CEFA", "#CFE8FF", "#FFFFFF", "#FFB7C5"];
    const baseColor = colors[Math.floor(Math.random() * colors.length)];
    const sparks: Spark[] = [];
    
    // Create 60 explosive radial sparks
    for (let i = 0; i < 70; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 1.5;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: baseColor,
        size: Math.random() * 2.5 + 1,
        alpha: 1.0,
        decay: Math.random() * 0.012 + 0.008,
      });
    }

    fireworksRef.current.push({ x, y, sparks });
  };

  const triggerCelebration = () => {
    // 1. Play sounds
    audio.playConfetti();
    setTimeout(() => audio.playSuccess(), 400);

    // 2. Launch Confetti pieces from multiple positions
    const colors = ["#E6C88A", "#D4AF37", "#87CEFA", "#CFE8FF", "#FFFFFF", "#FFB7C5", "#B0E0E6"];
    const pieces: ConfettiPiece[] = [];

    // Left explosion, Right explosion, Center explosion
    const launchPoints = [
      { x: window.innerWidth * 0.15, y: window.innerHeight * 0.8, vx: 12, vy: -15 },
      { x: window.innerWidth * 0.85, y: window.innerHeight * 0.8, vx: -12, vy: -15 },
      { x: window.innerWidth * 0.5, y: window.innerHeight * 0.3, vx: 0, vy: -8 },
    ];

    launchPoints.forEach((pt) => {
      for (let i = 0; i < 45; i++) {
        pieces.push({
          x: pt.x,
          y: pt.y,
          size: Math.random() * 8 + 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: pt.vx * (Math.random() * 0.8 + 0.4) + (Math.random() - 0.5) * 5,
          vy: pt.vy * (Math.random() * 0.8 + 0.4) + (Math.random() - 0.5) * 4,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 10,
        });
      }
    });

    confettiRef.current = pieces;

    // 3. Launch initial fireworks (staggered)
    setTimeout(() => launchFirework(window.innerWidth * 0.25, window.innerHeight * 0.35), 200);
    setTimeout(() => launchFirework(window.innerWidth * 0.75, window.innerHeight * 0.25), 600);
    setTimeout(() => launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.4), 1000);
  };

  // Main drawing / animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set initial size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      // 1. Draw Day Light Rays or Night Aurora
      if (!isDark) {
        // Day Light rays (soft golden bloom in center-top)
        const dayGlow = ctx.createRadialGradient(w / 2, 0, 50, w / 2, 0, h * 0.7);
        dayGlow.addColorStop(0, "rgba(255, 253, 248, 0.4)");
        dayGlow.addColorStop(0.5, "rgba(207, 232, 255, 0.15)");
        dayGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = dayGlow;
        ctx.fillRect(0, 0, w, h);
      } else {
        // Night Aurora (subtle waves of color)
        const timeNow = Date.now() * 0.0004;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        
        const auroraGlow = ctx.createLinearGradient(0, 0, w, 0);
        auroraGlow.addColorStop(0, "rgba(13, 22, 33, 0)");
        auroraGlow.addColorStop(0.3, `rgba(135, 206, 250, ${0.04 + Math.sin(timeNow) * 0.02})`);
        auroraGlow.addColorStop(0.5, `rgba(230, 200, 138, ${0.03 + Math.cos(timeNow * 1.3) * 0.015})`);
        auroraGlow.addColorStop(0.7, `rgba(176, 224, 230, ${0.04 + Math.sin(timeNow * 0.7) * 0.02})`);
        auroraGlow.addColorStop(1, "rgba(13, 22, 33, 0)");

        ctx.fillStyle = auroraGlow;
        // Aurora waving heights
        ctx.beginPath();
        ctx.moveTo(0, h * 0.4);
        for (let x = 0; x <= w; x += 40) {
          const wave = Math.sin(x * 0.003 + timeNow * 2) * 50 + Math.cos(x * 0.001 - timeNow) * 30;
          ctx.lineTo(x, h * 0.2 + wave);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 2. Stars rendering (Night only)
      if (isDark) {
        starsRef.current.forEach((star) => {
          star.alpha += star.speed;
          if (star.alpha > 1 || star.alpha < 0.1) {
            star.speed = -star.speed;
          }
          ctx.fillStyle = `rgba(255, 253, 248, ${star.alpha})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
          ctx.fill();
        });

        // Fireflies (glowing greenish-gold)
        firefliesRef.current.forEach((ff) => {
          ff.x += ff.vx;
          ff.y += ff.vy;
          
          // Floating wander
          if (ff.x < 0) ff.x = w;
          if (ff.x > w) ff.x = 0;
          if (ff.y < 0) ff.y = h;
          if (ff.y > h) ff.y = 0;

          if (Math.random() < 0.05) {
            ff.vx += (Math.random() - 0.5) * 0.15;
            ff.vy += (Math.random() - 0.5) * 0.15;
            // Cap velocities
            ff.vx = Math.max(-0.6, Math.min(ff.vx, 0.6));
            ff.vy = Math.max(-0.6, Math.min(ff.vy, 0.6));
          }

          // Twinkle breathing
          ff.alpha += (ff.targetAlpha - ff.alpha) * 0.04;
          if (Math.abs(ff.alpha - ff.targetAlpha) < 0.08) {
            ff.targetAlpha = Math.random();
          }

          const ffGlow = ctx.createRadialGradient(ff.x, ff.y, 0, ff.x, ff.y, ff.size * 4);
          ffGlow.addColorStop(0, `rgba(230, 200, 138, ${ff.alpha})`);
          ffGlow.addColorStop(0.4, `rgba(230, 200, 138, ${ff.alpha * 0.3})`);
          ffGlow.addColorStop(1, "rgba(230, 200, 138, 0)");

          ctx.fillStyle = ffGlow;
          ctx.beginPath();
          ctx.arc(ff.x, ff.y, ff.size * 4, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 3. Falling Petals / Floating Floral assets (Cherry blossoms and wind)
      petalsRef.current.forEach((petal) => {
        petal.y += petal.speedY;
        // Float side to side with smooth sine wave
        petal.angle += 0.01;
        petal.x += petal.speedX + Math.sin(petal.angle) * 0.4;
        petal.angle += petal.rotationSpeed;

        // Reset when falls below screen
        if (petal.y > h) {
          petal.y = -20;
          petal.x = Math.random() * w;
          petal.opacity = Math.random() * 0.5 + 0.4;
        }

        ctx.save();
        ctx.translate(petal.x, petal.y);
        ctx.rotate(petal.angle);
        ctx.fillStyle = petal.color;
        ctx.globalAlpha = petal.opacity;

        // Draw asymmetric petal
        ctx.beginPath();
        ctx.ellipse(0, 0, petal.size, petal.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw a tiny gold highlight dot or crease
        ctx.fillStyle = "#E6C88A";
        ctx.globalAlpha = petal.opacity * 0.4;
        ctx.beginPath();
        ctx.arc(0, 0, 1, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      // 4. Cursor spark trail particles
      cursorSparksRef.current.forEach((spark, index) => {
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.alpha -= spark.decay;

        if (spark.alpha <= 0) {
          cursorSparksRef.current.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = spark.alpha;
        ctx.fillStyle = spark.color;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Glow layer
        ctx.shadowBlur = 10;
        ctx.shadowColor = spark.color;
        ctx.arc(spark.x, spark.y, spark.size * 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 5. Confetti Rendering (only when opened)
      if (isOpened && confettiRef.current.length > 0) {
        confettiRef.current.forEach((c, index) => {
          c.x += c.vx;
          c.y += c.vy;
          c.vy += 0.28; // Gravity
          c.vx *= 0.985; // Air friction
          c.rotation += c.rotationSpeed;

          // Remove out of bounds
          if (c.y > h + 50 || c.x < -50 || c.x > w + 50) {
            confettiRef.current.splice(index, 1);
            return;
          }

          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate((c.rotation * Math.PI) / 180);
          ctx.fillStyle = c.color;
          
          // Draw metallic rectangle
          ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
          
          // Shine highlight overlay
          ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
          ctx.fillRect(-c.size / 2, -c.size / 4, c.size / 3, c.size / 2);

          ctx.restore();
        });
      }

      // 6. Fireworks Explosion Rendering
      if (isOpened && fireworksRef.current.length > 0) {
        fireworksRef.current.forEach((fw, fIndex) => {
          let aliveSparksCount = 0;
          
          fw.sparks.forEach((s) => {
            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.04; // Gentle gravity on sparks
            s.vx *= 0.975; // Friction
            s.vy *= 0.975;
            s.alpha -= s.decay;

            if (s.alpha > 0) {
              aliveSparksCount++;
              ctx.save();
              ctx.globalAlpha = s.alpha;
              ctx.fillStyle = s.color;
              
              // Draw small diamond particle
              ctx.beginPath();
              ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
              ctx.fill();

              // Bloom glow
              ctx.shadowBlur = 12;
              ctx.shadowColor = s.color;
              ctx.beginPath();
              ctx.arc(s.x, s.y, s.size * 1.5, 0, Math.PI * 2);
              ctx.fill();

              ctx.restore();
            }
          });

          // Clear fireworks with no active sparks
          if (aliveSparksCount === 0) {
            fireworksRef.current.splice(fIndex, 1);
          }
        });
      }

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animFrameId);
  }, [isDark, isOpened]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-[1]"
    />
  );
}
