import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

function isInteractiveTarget(target) {
  if (!target || typeof target.closest !== "function") return false;
  return Boolean(target.closest("a, button, input, textarea, select, label"));
}

/* ============================================================================
   1. NATURE MODE — Interactive Growing Tree Canvas
   ============================================================================ */
function NatureTreeCanvas({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = null;
    let width = 0;
    let height = 0;
    let segments = [];
    let leaves = [];
    let fallingLeaves = [];
    let growth = reducedMotion ? 1 : 0;
    let breezeTarget = 0;
    let breeze = 0;
    let time = 0;

    // Seeded pseudo-random so the tree has a pleasing, consistent silhouette
    const makeRng = (seed) => {
      let s = seed;
      return () => {
        s = (s * 1664525 + 1013904223) % 4294967296;
        return s / 4294967296;
      };
    };

    const buildTree = () => {
      segments = [];
      leaves = [];
      const rand = makeRng(42);
      const startX = width > 768 ? width * 0.84 : width * 0.82;
      const startY = height;
      const baseLen = Math.min(height * 0.22, 165);
      const maxDepth = 7;

      const growBranch = (x, y, len, angle, depth, order) => {
        if (depth > maxDepth) return;
        const endX = x + Math.cos(angle) * len;
        const endY = y + Math.sin(angle) * len;

        segments.push({
          x1: x,
          y1: y,
          x2: endX,
          y2: endY,
          depth,
          order,
          thickness: Math.max(1.1, (maxDepth - depth + 1) * 1.45),
        });

        if (depth >= 4) {
          const leafCount = depth >= 6 ? 3 : 2;
          for (let i = 0; i < leafCount; i++) {
            const colorPick = rand();
            leaves.push({
              x: endX + (rand() - 0.5) * 16,
              y: endY + (rand() - 0.5) * 16,
              size: 4 + rand() * 5,
              angle: rand() * Math.PI * 2,
              order: order + 0.08,
              color:
                colorPick > 0.88
                  ? "rgba(31, 107, 138, 0.36)" // subtle lake-blue blossom
                  : colorPick > 0.45
                  ? "rgba(45, 90, 67, 0.38)" // forest green
                  : "rgba(82, 128, 94, 0.34)", // sage green
            });
          }
        }

        const spread = 0.34 + rand() * 0.14;
        const shrink = 0.72 + rand() * 0.08;
        growBranch(
          endX,
          endY,
          len * shrink,
          angle - spread,
          depth + 1,
          order + 0.11
        );
        growBranch(
          endX,
          endY,
          len * shrink,
          angle + spread * (0.85 + rand() * 0.3),
          depth + 1,
          order + 0.11
        );
      };

      growBranch(startX, startY, baseLen, -Math.PI / 2 - 0.05, 1, 0);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTree();
    };

    const spawnBloom = (originX, originY) => {
      const count = 10;
      for (let i = 0; i < count; i++) {
        const useLeafOrigin =
          leaves.length > 0 && Math.random() > 0.35
            ? leaves[Math.floor(Math.random() * leaves.length)]
            : { x: originX, y: originY };
        fallingLeaves.push({
          x: useLeafOrigin.x,
          y: useLeafOrigin.y,
          vx: (Math.random() - 0.65) * 1.6,
          vy: 0.7 + Math.random() * 1.1,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.06,
          size: 4 + Math.random() * 4.5,
          alpha: 0.65,
          color:
            Math.random() > 0.75
              ? "rgba(31, 107, 138, 0.55)"
              : "rgba(45, 90, 67, 0.55)",
        });
      }
    };

    const onMouseMove = (e) => {
      const normX = (e.clientX / Math.max(1, width)) * 2 - 1;
      breezeTarget = normX * 0.08;
    };

    const onClick = (e) => {
      if (isInteractiveTarget(e.target)) return;
      if (reducedMotion) return;
      breezeTarget += (Math.random() - 0.5) * 0.14;
      spawnBloom(e.clientX, e.clientY);
    };

    const drawLeaf = (x, y, size, angle, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      if (document.hidden && !reducedMotion) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        time += 0.018;
        if (growth < 1) {
          growth = Math.min(1, growth + 0.012);
        }
        breeze += (breezeTarget - breeze) * 0.05;
        breezeTarget *= 0.985;
      }

      const ambientSway = reducedMotion ? 0 : Math.sin(time) * 0.014 + breeze;

      // Draw branches
      ctx.lineCap = "round";
      for (const seg of segments) {
        const localProgress = Math.max(0, Math.min(1, (growth - seg.order) * 4.5));
        if (localProgress <= 0) continue;

        const swayOffset = ambientSway * seg.depth * seg.depth * 1.1;
        const cx2 =
          seg.x1 + (seg.x2 - seg.x1) * localProgress + swayOffset * localProgress;
        const cy2 = seg.y1 + (seg.y2 - seg.y1) * localProgress;

        ctx.strokeStyle =
          seg.depth <= 3
            ? "rgba(90, 73, 58, 0.34)"
            : "rgba(75, 88, 66, 0.3)";
        ctx.lineWidth = seg.thickness;
        ctx.beginPath();
        ctx.moveTo(seg.x1 + ambientSway * (seg.depth - 1) * (seg.depth - 1) * 1.1, seg.y1);
        ctx.lineTo(cx2, cy2);
        ctx.stroke();
      }

      // Draw canopy leaves
      for (const leaf of leaves) {
        const localProgress = Math.max(0, Math.min(1, (growth - leaf.order) * 5));
        if (localProgress <= 0) continue;
        const swayX = ambientSway * 38;
        drawLeaf(
          leaf.x + swayX,
          leaf.y,
          leaf.size * localProgress,
          leaf.angle + ambientSway * 2,
          leaf.color
        );
      }

      // Draw interactive falling leaves
      for (let i = fallingLeaves.length - 1; i >= 0; i--) {
        const fl = fallingLeaves[i];
        fl.x += fl.vx + Math.sin(time * 2 + i) * 0.4 + breeze * 6;
        fl.y += fl.vy;
        fl.rot += fl.vRot;
        fl.alpha -= 0.004;

        drawLeaf(fl.x, fl.y, fl.size, fl.rot, fl.color);

        if (fl.y > height + 20 || fl.alpha <= 0) {
          fallingLeaves.splice(i, 1);
        }
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("click", onClick);

    if (reducedMotion) {
      render();
    } else {
      animId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

/* ============================================================================
   2. GALAXY MODE — Interactive Spiral Galaxy & Starfield Canvas
   ============================================================================ */
function GalaxyCanvas({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = null;
    let width = 0;
    let height = 0;
    let stars = [];
    let galaxyParticles = [];
    let shootingStars = [];
    let ripples = [];
    let pointerX = 0.5;
    let pointerY = 0.5;
    let smoothX = 0.5;
    let smoothY = 0.5;
    let nextShootAt = performance.now() + 3200;

    const initScene = () => {
      const starCount = Math.min(115, Math.floor((width * height) / 13500));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.35,
        depth: Math.random() * 0.8 + 0.2,
        baseAlpha: Math.random() * 0.55 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.005,
        tint:
          Math.random() > 0.8
            ? "#f0abfc"
            : Math.random() > 0.55
            ? "#c4b5fd"
            : "#f8fafc",
      }));

      // Spiral galaxy particles
      const arms = 3;
      const gCount = 180;
      const maxRadius = Math.min(width, height) * 0.34;
      galaxyParticles = Array.from({ length: gCount }, (_, i) => {
        const arm = i % arms;
        const dist = Math.pow(Math.random(), 0.7) * maxRadius;
        const spin = dist * 0.015;
        const baseAngle = (arm / arms) * Math.PI * 2 + spin + (Math.random() - 0.5) * 0.55;
        const colorRand = Math.random();
        return {
          dist,
          angle: baseAngle,
          r: Math.random() * 1.7 + 0.5,
          alpha: Math.max(0.12, 0.75 - (dist / maxRadius) * 0.55),
          color:
            colorRand > 0.65
              ? "#f062ab"
              : colorRand > 0.3
              ? "#a78bfa"
              : "#93c5fd",
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    };

    const onMouseMove = (e) => {
      pointerX = e.clientX / Math.max(1, width);
      pointerY = e.clientY / Math.max(1, height);
    };

    const onClick = (e) => {
      if (isInteractiveTarget(e.target) || reducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        r: 4,
        alpha: 0.65,
      });
      shootingStars.push({
        x: e.clientX - 110,
        y: e.clientY - 50,
        vx: 8.5,
        vy: 3.8,
        life: 0,
        maxLife: 34,
      });
    };

    const drawFrame = (now) => {
      if (document.hidden && !reducedMotion) {
        animId = requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        smoothX += (pointerX - smoothX) * 0.05;
        smoothY += (pointerY - smoothY) * 0.05;
      }

      const parallaxX = (smoothX - 0.5) * 28;
      const parallaxY = (smoothY - 0.5) * 20;

      // 1. Twinkling background stars
      for (const s of stars) {
        if (!reducedMotion) s.phase += s.speed;
        const alpha = s.baseAlpha + (reducedMotion ? 0 : Math.sin(s.phase) * 0.22);
        ctx.globalAlpha = Math.max(0.1, Math.min(1, alpha));
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(
          s.x - parallaxX * s.depth,
          s.y - parallaxY * s.depth,
          s.r,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // 2. Interactive Spiral Galaxy
      const gx = (width > 768 ? width * 0.78 : width * 0.7) - parallaxX * 0.6;
      const gy = height * 0.32 - parallaxY * 0.6;

      // Soft galaxy core glow
      const coreGrad = ctx.createRadialGradient(gx, gy, 2, gx, gy, 95);
      coreGrad.addColorStop(0, "rgba(240, 98, 171, 0.24)");
      coreGrad.addColorStop(0.5, "rgba(167, 139, 250, 0.1)");
      coreGrad.addColorStop(1, "rgba(15, 20, 43, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(gx, gy, 95, 0, Math.PI * 2);
      ctx.fill();

      for (const p of galaxyParticles) {
        if (!reducedMotion) {
          p.angle += 0.0012;
        }
        const px = gx + Math.cos(p.angle) * p.dist;
        const py = gy + Math.sin(p.angle) * p.dist * 0.62; // slight tilt
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Occasional automatic shooting star
      if (!reducedMotion && now > nextShootAt) {
        shootingStars.push({
          x: Math.random() * width * 0.7 + width * 0.1,
          y: Math.random() * height * 0.35,
          vx: 7.5,
          vy: 3.4,
          life: 0,
          maxLife: 38,
        });
        nextShootAt = now + 6500 + Math.random() * 6000;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        const progress = st.life / st.maxLife;
        ctx.globalAlpha = Math.max(0, Math.sin(progress * Math.PI) * 0.9);
        const grad = ctx.createLinearGradient(
          st.x,
          st.y,
          st.x - st.vx * 8,
          st.y - st.vy * 8
        );
        grad.addColorStop(0, "#f9a8d4");
        grad.addColorStop(1, "rgba(167, 139, 250, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
        ctx.stroke();

        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;
        if (st.life >= st.maxLife) shootingStars.splice(i, 1);
      }

      // 4. Click nebula ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        ctx.globalAlpha = rp.alpha;
        ctx.strokeStyle = "#f062ab";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        rp.r += 2.6;
        rp.alpha -= 0.018;
        if (rp.alpha <= 0) ripples.splice(i, 1);
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("click", onClick);

    if (reducedMotion) {
      drawFrame(performance.now());
    } else {
      animId = requestAnimationFrame(drawFrame);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

export default function ThemeBackground({ isDark }) {
  const prefersReduced = useReducedMotion();

  if (isDark) {
    return (
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-25"
          style={{
            background: "radial-gradient(circle, #6d28d9 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/3 -right-24 w-[480px] h-[480px] rounded-full blur-3xl opacity-20"
          style={{
            background: "radial-gradient(circle, #db2777 0%, transparent 70%)",
          }}
        />
        <GalaxyCanvas reducedMotion={Boolean(prefersReduced)} />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute -top-32 -right-24 w-[480px] h-[480px] rounded-full blur-3xl opacity-35"
        style={{
          background: "radial-gradient(circle, #cde0d0 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle, #cfe3ec 0%, transparent 70%)",
        }}
      />
      <NatureTreeCanvas reducedMotion={Boolean(prefersReduced)} />
    </div>
  );
}
