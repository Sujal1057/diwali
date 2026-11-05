/**
 * Happy Diwali – 6 Full-Screen Festive Animated Sections
 * Clean, Pure, High-Performance Canvas Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  const hues = [45, 320, 280, 20, 50];
  const R = Math.random;

  // --------------------------------------------------------------------------
  // EXACT CONFIGURATIONS FOR ALL 6 SCENES
  // --------------------------------------------------------------------------
  const sceneConfigs = [
    // Section 1: Happy Diwali Family Cover (bg1.png)
    {
      id: 'c1',
      src: 'assets/bg1.png',
      diyas: [
        [310, 1462, 1],
        [473, 1382, 1],
        [588, 1332, 1],
        [710, 1468, 1],
        [865, 1495, 1.3],
        [155, 1598, 1.3],
        [780, 1100, 0.6],
        [840, 1100, 0.6],
        [910, 1100, 0.6]
      ],
      lights: [
        [370, 75],
        [430, 90],
        [488, 95],
        [550, 95],
        [615, 85],
        [672, 62],
        [737, 42],
        [800, 10],
        [430, 32]
      ],
      lanterns: [
        [725, 860, 95, 360, 792, 280, 120],
        [838, 940, 0, 250, 890, 190, 90],
        [135, 235, 665, 880, 185, 845, 90]
      ],
      water: [830, 1450],
      skySpot: () => {
        for (;;) {
          const x = 60 + R() * 820;
          const y = 520 + R() * 340;
          if (x > 170 && x < 770 && y < 760) continue;
          if (y < 570 && x > 150 && x < 800) continue;
          return [x, y];
        }
      }
    },

    // Section 2: The Festival of Lights (bg2.png)
    {
      id: 'c2',
      src: 'assets/bg2.png',
      diyas: [
        [656, 1352, 1.2],
        [800, 1334, 1.3],
        [914, 1358, 1.4],
        [752, 1406, 1.1],
        [872, 1424, 1.2],
        [878, 1268, 0.9],
        [920, 1292, 0.9],
        [890, 1460, 0.8]
      ],
      lights: [
        [450, 38],
        [512, 35],
        [590, 35],
        [672, 40],
        [745, 35],
        [830, 25],
        [915, 15],
        [602, 455],
        [656, 450],
        [710, 445],
        [760, 445],
        [810, 440]
      ],
      lanterns: [
        [115, 275, 240, 560, 195, 400, 120],
        [545, 680, 580, 740, 615, 660, 90]
      ],
      water: null,
      skySpot: () => [360 + R() * 450, 140 + R() * 180]
    },

    // Section 3: The Magic of Togetherness (bg3.png)
    {
      id: 'c3',
      src: 'assets/bg3.png',
      diyas: [
        [152, 1322, 1.4],
        [272, 1352, 1.2],
        [374, 1250, 1.3],
        [56, 884, 0.7],
        [182, 824, 0.6],
        [326, 878, 0.6],
        [392, 884, 0.6],
        [500, 872, 0.6],
        [692, 824, 0.6],
        [740, 878, 0.6],
        [776, 830, 0.6],
        [836, 902, 0.6],
        [884, 890, 0.6]
      ],
      lights: [],
      lanterns: [
        [755, 840, 320, 470, 800, 420, 85],
        [835, 920, 300, 460, 875, 410, 85]
      ],
      water: [800, 1100],
      skySpot: () => [80 + R() * 240, 140 + R() * 220]
    },

    // Section 4: A Night of a Thousand Lights (bg4.png)
    {
      id: 'c4',
      src: 'assets/bg4.png',
      diyas: [
        [542, 1376, 1.4],
        [842, 1388, 1.3],
        [464, 1334, 1.1],
        [890, 1350, 0.9],
        [590, 1364, 0.8],
        [62, 974, 1.2],
        [134, 998, 1.1],
        [326, 1004, 1.2],
        [410, 1010, 1.0],
        [236, 992, 1.0],
        [506, 998, 0.6],
        [578, 992, 0.6],
        [626, 992, 0.6],
        [686, 992, 0.6],
        [752, 986, 0.6],
        [782, 980, 0.6],
        [836, 980, 0.6]
      ],
      lights: [],
      lanterns: [
        [135, 195, 120, 200, 165, 160, 60],
        [240, 300, 70, 150, 270, 110, 60],
        [420, 470, 20, 70, 445, 45, 50]
      ],
      water: [1250, 1650],
      hasSkyLanterns: true,
      skySpot: () => [650 + R() * 260, 70 + R() * 220]
    },

    // Section 5: May your Diwali Twinkle (bg5.png)
    {
      id: 'c5',
      src: 'assets/bg5.png',
      diyas: [
        [308, 1304, 1.3],
        [716, 1220, 1.3],
        [44, 1400, 1.2],
        [920, 1400, 1.2],
        [200, 1088, 0.7],
        [248, 1088, 0.7],
        [374, 1088, 0.7],
        [428, 1088, 0.7],
        [494, 1082, 0.7],
        [710, 1076, 0.7],
        [752, 1094, 0.7]
      ],
      lights: [],
      lanterns: [
        [50, 140, 140, 250, 95, 190, 80],
        [290, 350, 50, 120, 320, 85, 60],
        [470, 530, 20, 80, 500, 50, 60]
      ],
      water: null,
      sparklerPos: [368, 1262],
      skySpot: () => [700 + R() * 220, 70 + R() * 180]
    },

    // Section 6: Kanverse Outro (bg6.png)
    {
      id: 'c6',
      src: 'assets/bg6.png',
      diyas: [
        [896, 1382, 1.5],
        [608, 1358, 1.4],
        [788, 1358, 1.3],
        [740, 1298, 1.1],
        [26, 908, 0.7],
        [842, 956, 0.7],
        [932, 932, 0.7]
      ],
      lights: [
        [776, 185],
        [812, 175],
        [850, 165],
        [890, 155],
        [930, 140],
        [970, 125]
      ],
      lanterns: [
        [790, 910, 260, 420, 850, 340, 100]
      ],
      water: null,
      hasSkyLanterns: true,
      skySpot: () => [50 + R() * 320, 90 + R() * 350]
    }
  ];

  // --------------------------------------------------------------------------
  // SCENE CONTROLLER FACTORY
  // --------------------------------------------------------------------------
  class SceneController {
    constructor(cfg) {
      this.cfg = cfg;
      this.canvas = document.getElementById(cfg.id);
      this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
      this.img = new Image();
      this.isLoaded = false;
      this.isActive = false;

      this.W = 941;
      this.H = 1672;
      this.s = 1;

      this.parts = [];
      this.rockets = [];
      this.embers = [];
      this.skyLanterns = [];
      this.nextFirework = 0;

      if (!this.canvas || !this.ctx) return;

      this.img.onload = () => {
        this.isLoaded = true;
        this.W = this.img.naturalWidth;
        this.H = this.img.naturalHeight;
        this.s = this.W / 941;
        this.canvas.width = this.W;
        this.canvas.height = this.H;

        if (this.cfg.hasSkyLanterns) {
          for (let i = 0; i < 4; i++) {
            this.skyLanterns.push({
              x: 720 + R() * 180,
              y: 200 + R() * 500,
              vy: -0.22 - R() * 0.35,
              wobble: R() * Math.PI * 2
            });
          }
        }

        this.canvas.addEventListener('pointerdown', (e) => {
          const rect = this.canvas.getBoundingClientRect();
          const bx = ((e.clientX - rect.left) / rect.width) * 941;
          const by = ((e.clientY - rect.top) / rect.height) * 1672;

          // In Section 6: If user taps the kanverse.live button directly on canvas
          if (this.cfg.id === 'c6' && bx >= 290 && bx <= 645 && by >= 670 && by <= 760) {
            window.open('https://kanverse.live', '_blank');
            return;
          }

          this.burst(bx, by);
        });

        if (this.isActive) {
          requestAnimationFrame((ms) => this.render(ms));
        }
      };

      this.img.src = cfg.src;
    }

    burst(x, y) {
      const h = hues[(R() * hues.length) | 0];
      const n = 80;
      const big = 0.8 + R() * 0.6;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        const sp = (1 + R() * 1.2) * 2.4 * big;
        this.parts.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          l: 1,
          d: 0.007 + R() * 0.007,
          h: h + R() * 30
        });
      }
    }

    glow(x, y, r, col, a) {
      if (!this.ctx) return;
      const q = this.ctx.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, `rgba(${col},${a})`);
      q.addColorStop(1, `rgba(${col},0)`);
      this.ctx.fillStyle = q;
      this.ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    }

    setActive(active) {
      if (this.isActive === active) return;
      this.isActive = active;
      if (active && this.isLoaded) {
        requestAnimationFrame((ms) => this.render(ms));
      }
    }

    render(ms) {
      if (!this.isActive || !this.isLoaded || !this.ctx) return;

      const t = ms / 1000;
      const g = this.ctx;
      const W = this.W;
      const H = this.H;
      const s = this.s;

      // 1. Draw Master Artwork
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = 'source-over';
      g.drawImage(this.img, 0, 0);

      const sh = 4;

      // 2. Water Wave Shimmer Effect
      if (this.cfg.water) {
        const [wStart, wEnd] = this.cfg.water;
        for (let y = Math.floor(wStart * s); y < wEnd * s; y += sh) {
          const yy = y / s;
          const w = Math.sin((Math.PI * (yy - wStart)) / (wEnd - wStart));
          const dx = w * 2.4 * s * Math.sin(t * 1.5 + yy / 50);
          g.drawImage(this.img, 0, y, W, sh + 1, dx, y, W, sh + 1);
        }
      }

      // 3. Lantern Pendulum Sway
      this.cfg.lanterns.forEach((L, i) => {
        const [x0, x1, y0, y1] = L;
        for (let y = y0 * s; y < y1 * s; y += sh) {
          const k = (y / s - y0) / (y1 - y0);
          const dx = 3.2 * s * k * Math.sin(t * 1.3 + i * 1.7);
          g.drawImage(this.img, x0 * s, y, (x1 - x0) * s, sh + 1, x0 * s + dx, y, (x1 - x0) * s, sh + 1);
        }
      });

      // 4. Lighter Blend Glows
      g.setTransform(s, 0, 0, s, 0, 0);
      g.globalCompositeOperation = 'lighter';

      // Lantern glowing cores
      this.cfg.lanterns.forEach((L, i) => {
        this.glow(L[4], L[5], L[6] || 100, '255,170,60', 0.14 + 0.07 * Math.sin(t * 2 + i));
      });

      // Fairy light bulbs
      this.cfg.lights.forEach((p, i) => {
        this.glow(p[0], p[1], 26, '255,230,170', 0.25 + 0.25 * Math.sin(t * 3 + i * 2));
      });

      // Flickering Diya flames
      this.cfg.diyas.forEach((d, i) => {
        const f = 0.55 + 0.25 * Math.sin(t * 9 + i * 3) + 0.15 * Math.sin(t * 15.7 + i);
        this.glow(d[0], d[1], 70 * d[2], '255,160,50', 0.38 * f);
        this.glow(d[0], d[1], 22 * d[2], '255,230,150', 0.45 * f);
      });

      // Sparkler Phuljhadi (for Section 5)
      if (this.cfg.sparklerPos) {
        const [sx, sy] = this.cfg.sparklerPos;
        this.glow(sx, sy, 38, '255,240,200', 0.85 + 0.15 * Math.sin(t * 25));
        for (let sp = 0; sp < 5; sp++) {
          const ang = R() * Math.PI * 2;
          const dist = 6 + R() * 28;
          this.glow(sx + Math.cos(ang) * dist, sy + Math.sin(ang) * dist, 5, '255,255,240', 0.9);
        }
      }

      // Sky Lanterns drifting up (for Section 4 & 6)
      if (this.cfg.hasSkyLanterns) {
        this.skyLanterns.forEach((l) => {
          l.y += l.vy;
          l.wobble += 0.02;
          const driftX = l.x + Math.sin(l.wobble) * 8;
          if (l.y < 50) l.y = 800 + R() * 200;
          this.glow(driftX, l.y, 45, '255,180,60', 0.35 + 0.1 * Math.sin(t * 2));
        });
      }

      // 5. Sky Fireworks
      if (t > this.nextFirework && this.cfg.skySpot) {
        const [x, y] = this.cfg.skySpot();
        this.rockets.push({ x, y: y + 260, ty: y });
        this.nextFirework = t + 0.8 + R() * 1.0;
      }

      // Update & Draw Rockets
      this.rockets = this.rockets.filter((r) => {
        r.y -= 9;
        g.strokeStyle = 'rgba(255,220,150,.8)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(r.x, r.y);
        g.lineTo(r.x, r.y + 16);
        g.stroke();
        if (r.y <= r.ty) {
          this.burst(r.x, r.y);
          return false;
        }
        return true;
      });

      // Update & Draw Particles
      this.parts = this.parts.filter((p) => {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.035;
        p.x += p.vx;
        p.y += p.vy;
        p.l -= p.d;
        if (p.l <= 0) return false;
        g.strokeStyle = `hsla(${p.h},100%,65%,${p.l})`;
        g.lineWidth = 2.2;
        g.beginPath();
        g.moveTo(p.x - p.vx * 1.8, p.y - p.vy * 1.8);
        g.lineTo(p.x, p.y);
        g.stroke();
        return true;
      });

      // Rising Golden Embers from Diyas
      if (R() < 0.25 && this.cfg.diyas.length > 0) {
        const d = this.cfg.diyas[(R() * this.cfg.diyas.length) | 0];
        this.embers.push({
          x: d[0] + (R() - 0.5) * 30,
          y: d[1],
          vx: (R() - 0.5) * 0.3,
          vy: -0.4 - R() * 0.8,
          l: 1
        });
      }

      // Update & Draw Embers
      this.embers = this.embers.filter((e) => {
        e.x += e.vx + Math.sin(e.y / 20) * 0.2;
        e.y += e.vy;
        e.l -= 0.008;
        if (e.l <= 0) return false;
        this.glow(e.x, e.y, 6, '255,200,90', e.l * 0.8);
        return true;
      });

      requestAnimationFrame((nextMs) => this.render(nextMs));
    }
  }

  // --------------------------------------------------------------------------
  // INITIALIZE ALL 6 SCENES
  // --------------------------------------------------------------------------
  const scenes = sceneConfigs.map((cfg) => new SceneController(cfg));

  // Section 1 is active on start
  if (scenes[0]) {
    scenes[0].setActive(true);
  }

  // --------------------------------------------------------------------------
  // INTERSECTION OBSERVER: PAUSE / RESUME SCENES ON SCROLL
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('.story-section');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const idx = parseInt(entry.target.getAttribute('data-index'), 10);
        if (scenes[idx]) {
          scenes[idx].setActive(entry.isIntersecting);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach((sec) => observer.observe(sec));
});
