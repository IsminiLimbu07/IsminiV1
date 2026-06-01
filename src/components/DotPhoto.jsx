import { useEffect, useRef, useState } from "react";

const COLS         = 80;
const CANVAS_SIZE  = 400;
const RETURN_FORCE = 0.06;
const DAMPING      = 0.82;
const REPEL_RADIUS = 65;
const REPEL_STR    = 12.0;
const WOBBLE_AMP   = 0.7;
const WOBBLE_SPEED = 0.016;
const CHARS        = [".", "-", "+", "=", "*", "#", "@"];

export default function DotPhoto({ src = "/photo.jpg" }) {
  const canvasRef = useRef(null);
  const frameRef  = useRef(null);
  const mouseRef  = useRef({ x: -999, y: -999, inside: false });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx  = canvas.getContext("2d");
    const W    = CANVAS_SIZE;
    const H    = CANVAS_SIZE;
    const ROWS = Math.floor(COLS * 1.1);
    const GAP_X     = W / COLS;
    const GAP_Y     = H / ROWS;
    const FONT_SIZE = Math.floor(GAP_X * 1.1);

    const rawMouse = { x: -999, y: -999 };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      rawMouse.x = (e.clientX - rect.left) * (W / rect.width);
      rawMouse.y = (e.clientY - rect.top)  * (H / rect.height);
      mouseRef.current.inside = true;
    };
    const onMouseEnter = () => { mouseRef.current.inside = true; setIsHovered(true); };
    const onMouseLeave = () => {
      rawMouse.x = -999; rawMouse.y = -999;
      mouseRef.current.inside = false;
      setIsHovered(false);
    };

    canvas.addEventListener("mousemove",  onMouseMove);
    canvas.addEventListener("mouseenter", onMouseEnter);
    canvas.addEventListener("mouseleave", onMouseLeave);

    let bgColor = getComputedStyle(document.documentElement)
      .getPropertyValue("--bg").trim() || "#0a0a0a";
    let isDark = !document.documentElement.classList.contains("light");

    const themeObserver = new MutationObserver(() => {
      bgColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--bg").trim() || "#0a0a0a";
      isDark = !document.documentElement.classList.contains("light");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const off    = document.createElement("canvas");
      off.width    = COLS;
      off.height   = ROWS;
      const offCtx = off.getContext("2d");
      offCtx.drawImage(img, 0, 0, COLS, ROWS);
      const pixels = offCtx.getImageData(0, 0, COLS, ROWS).data;

      const chars = [];
      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const idx        = (row * COLS + col) * 4;
          const brightness =
            (0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2]) / 255;
          if (brightness < 0.07) continue;

          const baseX   = col * GAP_X + GAP_X / 2;
          const baseY   = row * GAP_Y + GAP_Y / 2;
          const charIdx = Math.min(CHARS.length - 1, Math.floor(brightness * CHARS.length));

          chars.push({
            baseX, baseY,
            x: baseX, y: baseY,
            vx: 0, vy: 0,
            b:      brightness,
            char:   CHARS[charIdx],
            phase:  Math.random() * Math.PI * 2,
            phaseY: Math.random() * Math.PI * 2,
            speed:  WOBBLE_SPEED + Math.random() * 0.007,
          });
        }
      }

      let frame = 0;

      const draw = () => {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, W, H);

        ctx.font         = `${FONT_SIZE}px monospace`;
        ctx.textAlign    = "center";
        ctx.textBaseline = "middle";

        const mx = rawMouse.x;
        const my = rawMouse.y;

        for (const d of chars) {
          const wobbleX = Math.sin(frame * d.speed + d.phase)  * WOBBLE_AMP;
          const wobbleY = Math.cos(frame * d.speed + d.phaseY) * WOBBLE_AMP;

          if (mx !== -999) {
            const dx   = d.x - mx;
            const dy   = d.y - my;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < REPEL_RADIUS && dist > 0.5) {
              const t = 1 - dist / REPEL_RADIUS;
              d.vx += (dx / dist) * t * t * REPEL_STR;
              d.vy += (dy / dist) * t * t * REPEL_STR;
            }
          }

          d.vx += (d.baseX + wobbleX - d.x) * RETURN_FORCE;
          d.vy += (d.baseY + wobbleY - d.y) * RETURN_FORCE;
          d.vx *= DAMPING;
          d.vy *= DAMPING;
          d.x  += d.vx;
          d.y  += d.vy;

          const pulse = 0.9 + 0.1 * Math.sin(frame * d.speed + d.phase);

          if (isDark) {
            const alpha = Math.min(1, Math.pow(d.b, 0.7) * 1.2 * pulse);
            const w = Math.round(180 + d.b * 75);
            ctx.fillStyle = `rgba(${w},${w},${w},${alpha.toFixed(3)})`;
          } else {
            // flat high alpha — every dot is clearly visible
            const alpha = 0.85 * pulse;
            // bright photo pixel → low v → dark dot on white bg
            const v = Math.round(20 + (1 - d.b) * 180);
            ctx.fillStyle = `rgba(${v},${v},${v},${alpha.toFixed(3)})`;
          }

          ctx.fillText(d.char, d.x, d.y);
        }

        frame++;
        frameRef.current = requestAnimationFrame(draw);
      };

      draw();
    };

    img.onerror = () => {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.font      = "14px monospace";
      ctx.textAlign = "center";
      ctx.fillText("photo.jpg not found", W / 2, H / 2 - 10);
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      ctx.font      = "11px monospace";
      ctx.fillText("add it to /public/photo.jpg", W / 2, H / 2 + 14);
    };

    img.src = src;

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      canvas.removeEventListener("mousemove",  onMouseMove);
      canvas.removeEventListener("mouseenter", onMouseEnter);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      themeObserver.disconnect();
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_SIZE}
      height={CANVAS_SIZE}
      style={{
        display: "block",
        maxWidth: "100%",
        cursor: isHovered ? "crosshair" : "default",
        WebkitMaskImage:
          "radial-gradient(ellipse 78% 82% at 54% 46%, black 50%, transparent 100%)",
        maskImage:
          "radial-gradient(ellipse 78% 82% at 54% 46%, black 50%, transparent 100%)",
      }}
    />
  );
}