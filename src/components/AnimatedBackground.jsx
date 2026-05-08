import { useRef, useEffect } from "react";

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let W, H;
    let mx = -9999, my = -9999;

    const ORBS = [
      { bx:0.18, by:0.22, rx:0.30, ry:0.18, r:340, fr:0.00019, fp:0.00014, phase:0.0, col:[130,40,255] },
      { bx:0.72, by:0.18, rx:0.22, ry:0.24, r:290, fr:0.00023, fp:0.00017, phase:1.1, col:[60,20,200]  },
      { bx:0.55, by:0.72, rx:0.28, ry:0.20, r:310, fr:0.00016, fp:0.00021, phase:2.3, col:[200,60,255] },
      { bx:0.20, by:0.68, rx:0.18, ry:0.26, r:260, fr:0.00027, fp:0.00013, phase:3.7, col:[40,180,255] },
      { bx:0.82, by:0.62, rx:0.14, ry:0.22, r:220, fr:0.00031, fp:0.00025, phase:4.9, col:[100,230,200]},
      { bx:0.48, by:0.40, rx:0.20, ry:0.16, r:200, fr:0.00035, fp:0.00018, phase:5.8, col:[255,80,200] },
      { bx:0.88, by:0.35, rx:0.10, ry:0.20, r:180, fr:0.00020, fp:0.00030, phase:1.6, col:[80,100,255] },
    ];

    const BANDS = Array.from({length: 12}, (_, i) => ({
      yBase:  (i + 0.5) / 12,
      amp:    14 + Math.random() * 18,
      freq:   0.010 + Math.random() * 0.012,
      speed:  0.00045 + Math.random() * 0.0004,
      phase:  Math.random() * Math.PI * 2,
      alpha:  0.018 + Math.random() * 0.028,
    }));

    const STARS = Array.from({length: 160}, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.4 + 0.2,
      twinkle: Math.random() * Math.PI * 2,
      tw_speed: 0.008 + Math.random() * 0.012,
    }));

    let motes = [];
    function spawnMote() {
      return {
        x: Math.random() * W, y: H + 8,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(Math.random() * 0.18 + 0.04),
        r: Math.random() * 1.8 + 0.3,
        alpha: Math.random() * 0.28 + 0.06,
        life: 0, maxLife: 400 + Math.random() * 500,
      };
    }

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    }

    function initMotes() {
      motes = Array.from({length: 55}, () => {
        const m = spawnMote();
        m.y = Math.random() * H;
        m.life = Math.random() * m.maxLife;
        return m;
      });
    }

    function onMouseMove(e) { mx = e.clientX; my = e.clientY + window.scrollY; }
    function onMouseLeave() { mx = -9999; my = -9999; }
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    function draw(ts) {
      ctx.fillStyle = "#03020e";
      ctx.fillRect(0, 0, W, H);

      // stars
      STARS.forEach(s => {
        s.twinkle += s.tw_speed;
        const a = 0.3 + Math.sin(s.twinkle) * 0.55;
        const sx = s.x * W + (mx > -100 ? (mx - W/2) * 0.006 : 0);
        const sy = s.y * H + (my > -100 ? (my - H/2) * 0.006 : 0);
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230,220,255,${Math.max(0, a)})`;
        ctx.fill();
      });

      // orbs — screen blend
      ctx.globalCompositeOperation = "screen";
      ORBS.forEach((o, i) => {
        const pull = mx > -100 ? 0.055 : 0;
        const cx = o.bx*W + Math.sin(ts*o.fr + o.phase)*o.rx*W + (mx - W/2)*pull*(0.5 - Math.abs(i%3-1)*0.3);
        const cy = o.by*H + Math.cos(ts*o.fp + o.phase)*o.ry*H + (my - H/2)*pull*(0.5 - Math.abs(i%2-0.5)*0.4);
        const breathe = 1 + Math.sin(ts*0.0005 + o.phase) * 0.18;
        const rad = o.r * breathe;
        const [r,g,b] = o.col;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0,    `rgba(${r},${g},${b},0.22)`);
        grad.addColorStop(0.35, `rgba(${r},${g},${b},0.10)`);
        grad.addColorStop(0.7,  `rgba(${r},${g},${b},0.04)`);
        grad.addColorStop(1,    `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad*1.45, rad*0.72, ts*0.00008 + o.phase*0.5, 0, Math.PI*2);
        ctx.fill();
      });

      // cursor glow
      if (mx > -100) {
        const cg = ctx.createRadialGradient(mx, my, 0, mx, my, 180);
        cg.addColorStop(0,   "rgba(190,130,255,0.14)");
        cg.addColorStop(0.5, "rgba(140,80,255,0.06)");
        cg.addColorStop(1,   "rgba(100,60,255,0)");
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(mx, my, 180, 0, Math.PI*2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // ripple bands
      BANDS.forEach((b, bi) => {
        const y0 = b.yBase * H;
        const oi = bi % ORBS.length;
        const [r,g,bl] = ORBS[oi].col;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, y0);
        for (let x = 0; x <= W; x += 4) {
          const cw = mx > -100 ? Math.exp(-Math.pow((x-mx)/220,2)) * (my - y0) * 0.045 : 0;
          const y  = y0
            + Math.sin(x*b.freq + ts*b.speed + b.phase)*b.amp
            + Math.sin(x*b.freq*1.7 - ts*b.speed*0.6 + b.phase*1.4)*b.amp*0.4
            + cw;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        ctx.fillStyle = `rgba(${r},${g},${bl},${b.alpha})`;
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, y0);
        for (let x = 0; x <= W; x += 4) {
          const cw = mx > -100 ? Math.exp(-Math.pow((x-mx)/220,2)) * (my - y0) * 0.045 : 0;
          const y  = y0
            + Math.sin(x*b.freq + ts*b.speed + b.phase)*b.amp
            + Math.sin(x*b.freq*1.7 - ts*b.speed*0.6 + b.phase*1.4)*b.amp*0.4
            + cw;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${r},${g},${bl},${b.alpha*2.5})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();
      });

      // motes
      motes.forEach((m, i) => {
        m.x += m.vx; m.y += m.vy; m.life++;
        if (m.life > m.maxLife || m.y < -10) { motes[i] = spawnMote(); return; }
        const fade = m.life < 60 ? m.life/60 : m.life > m.maxLife-60 ? (m.maxLife-m.life)/60 : 1;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(200,180,255,${m.alpha*fade})`;
        ctx.fill();
      });

      // vignette
      const vig = ctx.createRadialGradient(W/2, H*0.4, H*0.15, W/2, H*0.4, H*0.9);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,10,0.78)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      animId = requestAnimationFrame(draw);
    }

    resize();
    initMotes();
    animId = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => { resize(); initMotes(); });
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed", inset: 0,
        width: "100%", height: "100%",
        zIndex: 0, pointerEvents: "none",
      }}
    />
  );
}