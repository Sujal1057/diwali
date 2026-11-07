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
      overlays: [
        {
          name: 'Family with Rangoli',
          src: 'assets/Family Celebrating Diwali with Diyas and Rangoli.png',
          bounds: [0, 830, 706]
        }
      ],
      diyas: [
        // Grand brass diyas in foreground
        [147, 1577, 1.4],
        [856, 1470, 1.4],
        // Left stair diyas
        [110, 1334, 1.0],
        [148, 1371, 1.0],
        // Terrace floor diyas
        [225, 1246, 1.0],
        [432, 1241, 1.0],
        [732, 1220, 1.0],
        // Terrace railing & wall diyas
        [805, 1096, 0.7],
        [830, 1065, 0.7],
        [900, 1099, 0.7],
        [248, 1092, 0.7],
        [319, 1022, 0.7],
        [116, 996, 0.7],
        // Upper railing lamps
        [862, 978, 0.7],
        [822, 982, 0.7],
        [806, 925, 0.8],
        [190, 744, 0.8],
        // Family & Rangoli diyas
        [447, 1384, 1.1],
        [325, 1433, 1.0],
        [490, 1425, 1.0],
        [544, 1414, 1.0],
        [657, 1401, 1.0],
        [695, 1433, 1.0],
        [736, 1437, 1.0],
        [478, 1514, 1.0],
        [656, 1484, 1.0],
        [849, 1514, 1.0]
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
      skySpot: () => [60 + R() * 820, 350 + R() * 450]
    },

    // Section 2: The Festival of Lights (newbg2.png)
    {
      id: 'c2',
      src: 'assets/newbg2.png',
      overlays: [
        // 1. Mom and Son (મમ્મી અને બાળક) - LOCKED
        {
          name: 'Mom & Son',
          src: 'assets/bg2momans_son_transparent.png',
          bounds: [-59, 35, 1417]
        },
        // 2. 3rd Person (ત્રીજી વ્યક્તિ) - LOCKED
        {
          name: '3rd Person',
          src: 'assets/bg2-3rdperson.png',
          bounds: [-1, 738, 1016]
        },
        // 3. Tree Canopy (ટોપ પર ઝાડની ડાળીઓ)
        {
          name: 'Tree Canopy',
          src: 'assets/bg2-tree.png',
          bounds: [0, 0, 380]
        }
      ],
      diyas: [
        // Mom & Son hand & lamp diyas
        [376, 771, 1.0],
        [333, 768, 1.0],
        [341, 803, 1.0],
        [385, 809, 1.0],
        [360, 835, 1.0],
        [374, 880, 1.0],
        [333, 891, 1.0],
        [394, 917, 1.0],
        [355, 927, 1.0],
        // 3rd Person hand & thali diyas
        [520, 1122, 1.0],
        [480, 1123, 1.0],
        [549, 1128, 1.0],
        [580, 1136, 1.0],
        [610, 1149, 1.0],
        [635, 1174, 1.0],
        // Foreground large brass diyas
        [858, 1392, 1.3],
        [908, 1402, 1.2],
        [801, 1404, 1.2],
        [755, 1455, 1.1],
        [854, 1510, 1.2],
        [912, 1493, 1.1],
        [816, 1514, 1.1],
        [152, 1338, 1.2],
        [213, 1356, 1.1],
        [282, 1358, 1.1],
        [177, 1314, 1.1],
        [252, 1328, 1.1],
        // Rangoli & terrace floor diyas
        [743, 1262, 1.0],
        [777, 1322, 1.0],
        [726, 1337, 1.0],
        [659, 1366, 1.0],
        [710, 1385, 1.0],
        [620, 1397, 1.0],
        [555, 1430, 1.0],
        [514, 1436, 1.0],
        [683, 1476, 1.0],
        [644, 1476, 1.0],
        // Wall & background diyas
        [918, 617, 0.7],
        [797, 743, 0.8],
        [940, 804, 0.8],
        [789, 805, 0.8],
        [937, 867, 0.8],
        [834, 1064, 0.8],
        [643, 1169, 0.8],
        [702, 1203, 0.8]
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

    // Section 3: The Magic of Togetherness (newbg3.png)
    {
      id: 'c3',
      src: 'assets/newbg3.png',
      overlays: [
        {
          name: 'Section 3 Characters',
          src: 'assets/newbg3person.png',
          bounds: [-74, 795, 610]
        }
      ],
      diyas: [
        // Character hands & thali diyas
        [146, 1008, 1.1],
        [127, 1022, 1.1],
        [105, 1032, 1.0],
        [151, 1037, 1.0],
        [167, 1056, 1.0],
        [509, 1010, 1.1],
        [452, 1027, 1.0],
        [500, 1027, 1.0],
        [760, 1042, 1.1],
        [781, 1057, 1.0],
        [796, 1078, 1.0],
        [778, 1090, 1.0],
        [811, 1101, 1.0],
        // Foreground floor & rangoli diyas
        [233, 1114, 1.1],
        [169, 1119, 1.1],
        [245, 1135, 1.0],
        [225, 1147, 1.0],
        [205, 1154, 1.0],
        [837, 1148, 1.0],
        [791, 1147, 1.0],
        // Background left stair & railing diyas
        [184, 1412, 1.3],
        [174, 1284, 1.1],
        [177, 1244, 1.1],
        [179, 1208, 1.0],
        [180, 1165, 1.0],
        [176, 1061, 0.9],
        [175, 1022, 0.9],
        [177, 975, 0.8],
        [177, 927, 0.8],
        [176, 877, 0.8],
        [168, 805, 0.8],
        [174, 723, 0.8],
        // Background right stair & balcony diyas
        [786, 1283, 1.1],
        [786, 1238, 1.1],
        [784, 1192, 1.0],
        [794, 1099, 1.0],
        [834, 1107, 1.0],
        [865, 1062, 0.9],
        [867, 960, 0.8],
        [867, 891, 0.8],
        [862, 845, 0.8],
        [906, 838, 0.8],
        [916, 798, 0.8],
        [865, 805, 0.8],
        [924, 752, 0.8],
        [866, 751, 0.8],
        [867, 709, 0.8],
        [872, 658, 0.8],
        [863, 612, 0.8],
        [922, 603, 0.8]
      ],
      lights: [],
      lanterns: [],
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

    // Section 5: May your Diwali Twinkle (NEWBG5.png)
    {
      id: 'c5',
      src: 'assets/NEWBG5.png',
      overlays: [
        {
          name: 'Phone Overlay (BG5PHONE)',
          src: 'assets/BG5PHONE.png',
          bounds: [-237, 1097, 579]
        }
      ],
      diyas: [
        // Foreground terrace & brass diyas
        [429, 1402, 1.3],
        [471, 1414, 1.3],
        [519, 1421, 1.3],
        [408, 1435, 1.3],
        [544, 1437, 1.2],
        [678, 1430, 1.2],
        [254, 1430, 1.2],
        [283, 1417, 1.2],
        [349, 1386, 1.1],
        [596, 1392, 1.1],
        [640, 1408, 1.1],
        [448, 1453, 1.2],
        [502, 1454, 1.2],
        [637, 1461, 1.2],
        [274, 1497, 1.2],
        [221, 1498, 1.2],
        [632, 1498, 1.2],
        [737, 1536, 1.3],
        [690, 1539, 1.3],
        [161, 1541, 1.3],
        [331, 1545, 1.3],
        [626, 1597, 1.3],
        // Mid-ground floor & steps
        [445, 1228, 1.1],
        [388, 1228, 1.1],
        [483, 1235, 1.1],
        [156, 1211, 1.1],
        [520, 1228, 1.0],
        [452, 1269, 1.0],
        [395, 1287, 1.0],
        [444, 1310, 1.0],
        [185, 1367, 1.1],
        // Terrace railings & stairs
        [811, 834, 0.9],
        [776, 855, 0.9],
        [317, 861, 0.9],
        [741, 872, 0.9],
        [289, 896, 0.9],
        [712, 898, 0.9],
        [754, 914, 0.9],
        [269, 922, 0.9],
        [725, 940, 0.9],
        [236, 971, 0.9],
        [769, 954, 0.9],
        [196, 967, 0.9],
        [740, 985, 0.9],
        [162, 979, 0.9],
        [499, 1005, 0.9],
        [212, 1008, 0.9],
        [137, 1020, 0.9],
        [479, 1042, 0.9],
        // Upper balconies & walls
        [830, 485, 0.8],
        [783, 489, 0.8],
        [753, 497, 0.8],
        [696, 554, 0.8],
        [783, 550, 0.8],
        [848, 594, 0.8],
        [715, 595, 0.8],
        [832, 652, 0.8],
        [932, 649, 0.8],
        [723, 649, 0.8],
        [677, 664, 0.8],
        [248, 692, 0.8],
        [380, 686, 0.8]
      ],
      lights: [
        [292, 43],
        [338, 57],
        [404, 38],
        [476, 80],
        [471, 107],
        [306, 128],
        [164, 172],
        [94, 241],
        [87, 277],
        [106, 306]
      ],
      lanterns: [],
      water: null,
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

      this.overlays = [];
      const overlayList = cfg.overlays || (cfg.overlaySrc ? [{ name: 'Overlay', src: cfg.overlaySrc, bounds: cfg.overlayBounds }] : []);
      overlayList.forEach((ov, idx) => {
        const item = {
          name: ov.name || `Overlay ${idx + 1}`,
          src: ov.src,
          img: new Image(),
          loaded: false,
          bounds: [...ov.bounds]
        };
        item.img.onload = () => {
          item.loaded = true;
          if (this.isActive) {
            requestAnimationFrame((ms) => this.render(ms));
          }
        };
        item.img.src = ov.src;
        this.overlays.push(item);
      });

      // Interactive on-screen visual adjuster (disabled for clean presentation)
      this.activeOverlayIdx = 0;
      this.showAdjuster = false;
      this.showOutline = false;
      this.isDraggingOverlay = false;
      this.isResizingOverlay = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.origOx = 0;
      this.origOy = 0;
      this.origHeight = 0;
      this.onOverlayUpdate = null;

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

        const getCanvasCoords = (e) => {
          const rect = this.canvas.getBoundingClientRect();
          return [
            ((e.clientX - rect.left) / rect.width) * 941,
            ((e.clientY - rect.top) / rect.height) * 1672
          ];
        };

        this.canvas.addEventListener('pointerdown', (e) => {
          const [bx, by] = getCanvasCoords(e);

          // In Section 6: If user taps the kanverse.live button directly on canvas
          if (this.cfg.id === 'c6' && bx >= 290 && bx <= 645 && by >= 670 && by <= 760) {
            window.open('https://kanverse.live', '_blank');
            return;
          }

          // Interactive On-Canvas Drag & Resize
          if (this.showAdjuster && this.overlays.length > 0 && this.showOutline) {
            const curOv = this.overlays[this.activeOverlayIdx];
            // 1. Check corner resize handle of currently active overlay
            if (curOv && curOv.loaded && curOv.bounds) {
              const aspect = curOv.img.naturalWidth / curOv.img.naturalHeight;
              const ox = curOv.bounds[0];
              const oy = curOv.bounds[1];
              const oh = curOv.bounds.length === 3 ? curOv.bounds[2] : (curOv.bounds[3] || curOv.bounds[2] / aspect);
              const ow = oh * aspect;

              // Corner resize handle check (radius 35px)
              if (Math.hypot(bx - (ox + ow), by - (oy + oh)) <= 35) {
                this.isResizingOverlay = true;
                this.dragStartX = bx;
                this.dragStartY = by;
                this.origHeight = oh;
                try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
                e.stopPropagation();
                return;
              }
            }

            // 2. Check if clicked inside active overlay or any other overlay (topmost first)
            let hitIdx = -1;
            if (curOv && curOv.loaded && curOv.bounds) {
              const aspect = curOv.img.naturalWidth / curOv.img.naturalHeight;
              const ox = curOv.bounds[0];
              const oy = curOv.bounds[1];
              const oh = curOv.bounds.length === 3 ? curOv.bounds[2] : (curOv.bounds[3] || curOv.bounds[2] / aspect);
              const ow = oh * aspect;
              if (bx >= ox && bx <= ox + ow && by >= oy && by <= oy + oh) {
                hitIdx = this.activeOverlayIdx;
              }
            }

            if (hitIdx === -1) {
              for (let i = this.overlays.length - 1; i >= 0; i--) {
                const ov = this.overlays[i];
                if (!ov.loaded || !ov.bounds) continue;
                const aspect = ov.img.naturalWidth / ov.img.naturalHeight;
                const ox = ov.bounds[0];
                const oy = ov.bounds[1];
                const oh = ov.bounds.length === 3 ? ov.bounds[2] : (ov.bounds[3] || ov.bounds[2] / aspect);
                const ow = oh * aspect;
                if (bx >= ox && bx <= ox + ow && by >= oy && by <= oy + oh) {
                  hitIdx = i;
                  break;
                }
              }
            }

            if (hitIdx !== -1) {
              this.activeOverlayIdx = hitIdx;
              const ov = this.overlays[hitIdx];
              this.isDraggingOverlay = true;
              this.dragStartX = bx;
              this.dragStartY = by;
              this.origOx = ov.bounds[0];
              this.origOy = ov.bounds[1];
              try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
              if (this.onOverlayUpdate) this.onOverlayUpdate();
              e.stopPropagation();
              return;
            }
          }

          this.burst(bx, by);
        });

        this.canvas.addEventListener('pointermove', (e) => {
          if (!this.isDraggingOverlay && !this.isResizingOverlay) return;
          const [bx, by] = getCanvasCoords(e);
          const ov = this.overlays[this.activeOverlayIdx];
          if (!ov || !ov.bounds) return;

          if (this.isDraggingOverlay) {
            ov.bounds[0] = Math.round(this.origOx + (bx - this.dragStartX));
            ov.bounds[1] = Math.round(this.origOy + (by - this.dragStartY));
            if (this.onOverlayUpdate) this.onOverlayUpdate();
          } else if (this.isResizingOverlay) {
            const dy = by - this.dragStartY;
            const newH = Math.max(80, Math.round(this.origHeight + dy));
            if (ov.bounds.length === 3) {
              ov.bounds[2] = newH;
            } else {
              ov.bounds[3] = newH;
            }
            if (this.onOverlayUpdate) this.onOverlayUpdate();
          }
        });

        const stopDrag = (e) => {
          if (this.isDraggingOverlay || this.isResizingOverlay) {
            this.isDraggingOverlay = false;
            this.isResizingOverlay = false;
            try { this.canvas.releasePointerCapture(e.pointerId); } catch (_) {}
          }
        };

        this.canvas.addEventListener('pointerup', stopDrag);
        this.canvas.addEventListener('pointercancel', stopDrag);

        this.canvas.addEventListener('wheel', (e) => {
          if (!this.showAdjuster || !this.showOutline) return;
          const [bx, by] = getCanvasCoords(e);
          const ov = this.overlays[this.activeOverlayIdx];
          if (!ov || !ov.bounds) return;
          const aspect = ov.img.naturalWidth / ov.img.naturalHeight;
          const ox = ov.bounds[0];
          const oy = ov.bounds[1];
          const oh = ov.bounds.length === 3 ? ov.bounds[2] : (ov.bounds[3] || ov.bounds[2] / aspect);
          const ow = oh * aspect;

          if (bx >= ox && bx <= ox + ow && by >= oy && by <= oy + oh) {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 15 : -15;
            const newH = Math.max(80, Math.round(oh + delta));
            if (ov.bounds.length === 3) {
              ov.bounds[2] = newH;
            } else {
              ov.bounds[3] = newH;
            }
            if (this.onOverlayUpdate) this.onOverlayUpdate();
          }
        }, { passive: false });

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
        const sp = (0.7 + R() * 0.9) * 1.6 * big;
        this.parts.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          l: 1,
          d: 0.005 + R() * 0.006,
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

      // 4. Sky Fireworks (burst in sky & behind foreground characters)
      g.setTransform(s, 0, 0, s, 0, 0);
      g.globalCompositeOperation = 'lighter';

      if (t > this.nextFirework && this.cfg.skySpot) {
        const [x, y] = this.cfg.skySpot();
        this.rockets.push({ x, y: y + 260, ty: y });
        this.nextFirework = t + 0.8 + R() * 1.0;
      }

      // Update & Draw Rockets
      this.rockets = this.rockets.filter((r) => {
        r.y -= 5.5;
        g.strokeStyle = 'rgba(255,220,150,.8)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(r.x, r.y);
        g.lineTo(r.x, r.y + 12);
        g.stroke();
        if (r.y <= r.ty) {
          this.burst(r.x, r.y);
          return false;
        }
        return true;
      });

      // Update & Draw Particles
      this.parts = this.parts.filter((p) => {
        p.vx *= 0.978;
        p.vy = p.vy * 0.978 + 0.024;
        p.x += p.vx;
        p.y += p.vy;
        p.l -= p.d;
        if (p.l <= 0) return false;
        g.strokeStyle = `hsla(${p.h},100%,65%,${p.l})`;
        g.lineWidth = 2.2;
        g.beginPath();
        g.moveTo(p.x - p.vx * 1.5, p.y - p.vy * 1.5);
        g.lineTo(p.x, p.y);
        g.stroke();
        return true;
      });

      // 5. Draw Foreground Overlays (Over fireworks, with source-over)
      this.overlays.forEach((ov) => {
        if (ov.loaded && ov.bounds) {
          g.setTransform(1, 0, 0, 1, 0, 0);
          g.globalCompositeOperation = 'source-over';
          const ox = ov.bounds[0];
          const oy = ov.bounds[1];
          const aspect = ov.img.naturalWidth / ov.img.naturalHeight;
          let ow, oh;

          // Height વધશે એટલે Width આપોઆપ aspect ratio મુજબ વધશે/ઘટશે
          if (ov.bounds.length === 3) {
            oh = ov.bounds[2];
            ow = oh * aspect;
          } else if (ov.bounds[2] === 'auto' || !ov.bounds[2]) {
            oh = ov.bounds[3];
            ow = oh * aspect;
          } else if (ov.bounds[3] === 'auto') {
            ow = ov.bounds[2];
            oh = ow / aspect;
          } else {
            // [X, Y, Width, Height] - Height મુજબ Width આપોઆપ proportional સ્કેલ થશે
            oh = ov.bounds[3];
            ow = oh * aspect;
          }

          g.drawImage(ov.img, ox * s, oy * s, ow * s, oh * s);
        }
      });

      // Visual interactive outline box & resize handle on Section 2
      if (this.showAdjuster && this.showOutline && this.overlays[this.activeOverlayIdx]) {
        const ov = this.overlays[this.activeOverlayIdx];
        if (ov.loaded && ov.bounds) {
          const aspect = ov.img.naturalWidth / ov.img.naturalHeight;
          const ox = ov.bounds[0];
          const oy = ov.bounds[1];
          const oh = ov.bounds.length === 3 ? ov.bounds[2] : (ov.bounds[3] || ov.bounds[2] / aspect);
          const ow = oh * aspect;

          g.setTransform(s, 0, 0, s, 0, 0);
          g.globalCompositeOperation = 'source-over';

          // Glowing dashed box
          g.setLineDash([8, 6]);
          g.strokeStyle = '#ffd700';
          g.lineWidth = 2.5;
          g.strokeRect(ox, oy, ow, oh);
          g.setLineDash([]);

          // Resize Handle Circle (bottom-right)
          g.fillStyle = '#ffd700';
          g.beginPath();
          g.arc(ox + ow, oy + oh, 11, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = '#ffffff';
          g.lineWidth = 2;
          g.stroke();

          // Title badge with overlay name
          const badgeText = `${ov.name || 'Overlay'} (✋ Drag • ↘ Resize)`;
          g.font = 'bold 12px sans-serif';
          const textW = g.measureText(badgeText).width;
          const badgeW = textW + 16;
          g.fillStyle = 'rgba(18, 6, 36, 0.9)';
          g.fillRect(ox, Math.max(0, oy - 26), badgeW, 22);
          g.strokeStyle = 'rgba(255, 215, 0, 0.6)';
          g.strokeRect(ox, Math.max(0, oy - 26), badgeW, 22);
          g.fillStyle = '#ffd700';
          g.fillText(badgeText, ox + 8, Math.max(16, oy - 10));
        }
      }

      // 6. Lighter Blend Glows (on top of background & characters)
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
  // UNIVERSAL INTERACTIVE ON-SCREEN POSITION ADJUSTER
  // Permanently positioned outside the phone frame on desktop/laptop
  // --------------------------------------------------------------------------
  function initUniversalAdjuster(scenes) {
    let curSecIdx = 1; // Default to Section 2 (Festival of Lights)
    let isOutlineVisible = true;
    let isProgrammaticScroll = false;

    const panel = document.createElement('div');
    panel.className = 'adjuster-panel';
    panel.innerHTML = `
      <div class="adjuster-header">
        <span>🎯 Live Position Adjuster</span>
        <button type="button" class="adjuster-btn adjuster-btn-toggle" id="btnToggleBox" style="flex:none;padding:3px 8px;font-size:11px;">👁 Box: ON</button>
      </div>

      <div class="adjuster-row">
        <label for="selSection" style="color:#ffd700;font-weight:600;">Section:</label>
        <select id="selSection" class="adjuster-select">
          <option value="0">1. Happy Diwali Cover</option>
          <option value="1" selected>2. Festival of Lights</option>
          <option value="2">3. The Magic of Togetherness</option>
          <option value="3">4. A Night of a Thousand Lights</option>
          <option value="4">5. May your Diwali Twinkle</option>
          <option value="5">6. Shubh Deepavali (Greeting)</option>
        </select>
      </div>

      <div class="adjuster-tabs" id="overlayTabs"></div>

      <div id="sliderControls">
        <div class="adjuster-row">
          <label>X (Left/Right):</label>
          <input type="range" id="slX" min="-400" max="1200" step="1">
          <span class="adjuster-val" id="valX">0</span>
        </div>
        <div class="adjuster-row">
          <label>Y (Up/Down):</label>
          <input type="range" id="slY" min="-400" max="1800" step="1">
          <span class="adjuster-val" id="valY">0</span>
        </div>
        <div class="adjuster-row">
          <label>Height (Scale):</label>
          <input type="range" id="slH" min="100" max="2200" step="1">
          <span class="adjuster-val" id="valH">0</span>
        </div>
      </div>

      <div class="adjuster-actions">
        <button type="button" class="adjuster-btn adjuster-btn-copy" id="btnCopyCode">📋 Copy Code (કોડ કૉપિ કરો)</button>
        <button type="button" class="adjuster-btn adjuster-btn-toggle" id="btnMinPanel" style="flex:0.35;">➖ Hide</button>
      </div>
      <div id="adjusterTip" style="font-size:10.5px;color:#ffdd88;line-height:1.4;margin-top:2px;">
        💡 <b>ટિપ:</b> કેરેક્ટરને પકડીને <b>Drag</b> કરો, અથવા નીચે-જમણે <b>Corner Handle</b> થી ખેંચો.
      </div>
    `;

    document.body.appendChild(panel);

    const selSection = panel.querySelector('#selSection');
    const overlayTabs = panel.querySelector('#overlayTabs');
    const sliderControls = panel.querySelector('#sliderControls');
    const slX = panel.querySelector('#slX');
    const slY = panel.querySelector('#slY');
    const slH = panel.querySelector('#slH');
    const valX = panel.querySelector('#valX');
    const valY = panel.querySelector('#valY');
    const valH = panel.querySelector('#valH');
    const btnToggleBox = panel.querySelector('#btnToggleBox');
    const btnCopyCode = panel.querySelector('#btnCopyCode');
    const btnMinPanel = panel.querySelector('#btnMinPanel');
    const tipEl = panel.querySelector('#adjusterTip');

    function syncControls() {
      const scene = scenes[curSecIdx];
      if (!scene || !scene.overlays || scene.overlays.length === 0) return;
      const ov = scene.overlays[scene.activeOverlayIdx];
      if (!ov || !ov.bounds) return;

      const aspect = (ov.img && ov.img.naturalHeight) ? (ov.img.naturalWidth / ov.img.naturalHeight) : 1;
      const x = Math.round(ov.bounds[0]);
      const y = Math.round(ov.bounds[1]);
      const h = Math.round(ov.bounds.length === 3 ? ov.bounds[2] : (ov.bounds[3] || ov.bounds[2] / aspect));

      slX.value = x;
      slY.value = y;
      slH.value = h;
      valX.textContent = x;
      valY.textContent = y;
      valH.textContent = h;

      // Update active state in tabs
      const tabs = overlayTabs.querySelectorAll('.adjuster-tab');
      tabs.forEach((t, i) => {
        t.classList.toggle('active', i === scene.activeOverlayIdx);
      });
    }

    function renderOverlayTabs() {
      overlayTabs.innerHTML = '';
      const scene = scenes[curSecIdx];
      if (!scene || !scene.overlays || scene.overlays.length === 0) {
        overlayTabs.innerHTML = '<div style="font-size:11px;color:#aaa;padding:4px 0;">(આ સેક્શનમાં કોઈ Overlays નથી)</div>';
        sliderControls.style.display = 'none';
        btnCopyCode.disabled = true;
        btnCopyCode.style.opacity = '0.4';
        return;
      }

      sliderControls.style.display = 'block';
      btnCopyCode.disabled = false;
      btnCopyCode.style.opacity = '1';

      if (scene.activeOverlayIdx >= scene.overlays.length) {
        scene.activeOverlayIdx = 0;
      }

      scene.overlays.forEach((ov, oIdx) => {
        const tabBtn = document.createElement('button');
        tabBtn.type = 'button';
        tabBtn.className = 'adjuster-tab' + (oIdx === scene.activeOverlayIdx ? ' active' : '');
        tabBtn.textContent = ov.name || `Overlay ${oIdx + 1}`;
        tabBtn.addEventListener('click', () => {
          scene.activeOverlayIdx = oIdx;
          syncControls();
        });
        overlayTabs.appendChild(tabBtn);
      });

      scene.onOverlayUpdate = syncControls;
    }

    function selectSection(idx, scroll = false) {
      curSecIdx = idx;
      selSection.value = idx;

      scenes.forEach((s, i) => {
        s.showOutline = (i === idx) && isOutlineVisible;
      });

      renderOverlayTabs();
      syncControls();

      if (scroll) {
        isProgrammaticScroll = true;
        const targetSec = document.getElementById(`section-${idx + 1}`);
        if (targetSec) {
          targetSec.scrollIntoView({ behavior: 'smooth' });
        }
        setTimeout(() => {
          isProgrammaticScroll = false;
        }, 800);
      }
    }

    // Connect slider listeners
    slX.addEventListener('input', () => {
      const scene = scenes[curSecIdx];
      if (!scene || !scene.overlays) return;
      const ov = scene.overlays[scene.activeOverlayIdx];
      if (ov && ov.bounds) {
        ov.bounds[0] = parseInt(slX.value, 10);
        valX.textContent = slX.value;
      }
    });

    slY.addEventListener('input', () => {
      const scene = scenes[curSecIdx];
      if (!scene || !scene.overlays) return;
      const ov = scene.overlays[scene.activeOverlayIdx];
      if (ov && ov.bounds) {
        ov.bounds[1] = parseInt(slY.value, 10);
        valY.textContent = slY.value;
      }
    });

    slH.addEventListener('input', () => {
      const scene = scenes[curSecIdx];
      if (!scene || !scene.overlays) return;
      const ov = scene.overlays[scene.activeOverlayIdx];
      if (ov && ov.bounds) {
        const newH = parseInt(slH.value, 10);
        if (ov.bounds.length === 3) {
          ov.bounds[2] = newH;
        } else {
          ov.bounds[3] = newH;
        }
        valH.textContent = newH;
      }
    });

    // Toggle Box Visibility
    btnToggleBox.addEventListener('click', () => {
      isOutlineVisible = !isOutlineVisible;
      scenes.forEach((s, i) => {
        s.showOutline = (i === curSecIdx) && isOutlineVisible;
      });
      btnToggleBox.textContent = isOutlineVisible ? '👁 Box: ON' : '👁 Box: OFF';
    });

    // Minimize / Expand Panel
    let isMin = false;
    btnMinPanel.addEventListener('click', () => {
      isMin = !isMin;
      const items = panel.querySelectorAll('.adjuster-row, .adjuster-tabs, #sliderControls, .adjuster-actions #btnCopyCode, #adjusterTip');
      items.forEach((el) => (el.style.display = isMin ? 'none' : ''));
      btnMinPanel.textContent = isMin ? '➕ Open' : '➖ Hide';
      panel.style.padding = isMin ? '8px 12px' : '14px 18px';
      panel.style.width = isMin ? 'auto' : '350px';
    });

    // Copy Code
    btnCopyCode.addEventListener('click', () => {
      const scene = scenes[curSecIdx];
      if (!scene || !scene.overlays || scene.overlays.length === 0) return;

      const itemsCode = scene.overlays.map((ov, i) => {
        const asp = (ov.img && ov.img.naturalHeight) ? (ov.img.naturalWidth / ov.img.naturalHeight) : 1;
        const h = Math.round(ov.bounds.length === 3 ? ov.bounds[2] : (ov.bounds[3] || ov.bounds[2] / asp));
        const label = ov.name ? `// ${i + 1}. ${ov.name}\n  ` : '';
        return `${label}{
    src: '${ov.src}',
    bounds: [${Math.round(ov.bounds[0])}, ${Math.round(ov.bounds[1])}, ${h}]
  }`;
      }).join(',\n  ');

      const code = `overlays: [\n  ${itemsCode}\n]`;

      navigator.clipboard.writeText(code).then(() => {
        const toast = document.createElement('div');
        toast.className = 'adjuster-toast';
        toast.textContent = `✅ Section ${curSecIdx + 1} Code Copied! Chat ma paste kari do!`;
        document.body.appendChild(toast);
        setTimeout(() => {
          toast.style.opacity = '0';
          setTimeout(() => toast.remove(), 300);
        }, 2200);
      });
    });

    // Section Dropdown Change
    selSection.addEventListener('change', () => {
      const targetIdx = parseInt(selSection.value, 10);
      selectSection(targetIdx, true);
    });

    // Public hook for IntersectionObserver
    window._onSectionVisible = (idx) => {
      if (isProgrammaticScroll) return;
      if (curSecIdx !== idx) {
        selectSection(idx, false);
      }
    };

    // Initialize with Section 2
    selectSection(1, false);
  }

  // Universal visual adjuster is disabled for clean presentation mode
  // (Can be re-enabled anytime by calling initUniversalAdjuster(scenes))
  // initUniversalAdjuster(scenes);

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
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          if (window._onSectionVisible) {
            window._onSectionVisible(idx);
          }
        }
      });
    },
    { threshold: [0.1, 0.5] }
  );

  sections.forEach((sec) => observer.observe(sec));

  // --------------------------------------------------------------------------
  // FESTIVE BACKGROUND AUDIO CONTROLLER
  // Autoplays immediately on arrival; automatically pauses when website is
  // minimized / tab hidden; resumes seamlessly when unminimized / focused.
  // --------------------------------------------------------------------------
  function initBackgroundMusic() {
    const audio = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicToggleBtn');
    if (!audio) return;

    let isUserPaused = false;
    let wasPlayingBeforeHide = false;
    let isAudioStarted = false;

    const updateMusicUI = (isPlaying) => {
      if (!musicBtn) return;
      if (isPlaying) {
        musicBtn.classList.add('playing');
        musicBtn.setAttribute('aria-label', 'Pause festive music');
        musicBtn.title = 'Pause Music';
      } else {
        musicBtn.classList.remove('playing');
        musicBtn.setAttribute('aria-label', 'Play festive music');
        musicBtn.title = 'Play Music';
      }
    };

    const tryPlayAudio = () => {
      if (!audio || isUserPaused) return;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            isAudioStarted = true;
            updateMusicUI(true);
          })
          .catch(() => {
            // Browser autoplay policy requires user gesture; waiting for first interaction
            updateMusicUI(false);
          });
      }
    };

    // 1. Attempt immediate autoplay when page loads
    tryPlayAudio();

    // 2. Fallback: On first user touch, click, scroll or key, start audio if autoplay was blocked
    const unlockOnInteraction = () => {
      if (!isAudioStarted && !isUserPaused) {
        tryPlayAudio();
      }
      interactionEvents.forEach((evt) => {
        window.removeEventListener(evt, unlockOnInteraction, { passive: true });
        document.removeEventListener(evt, unlockOnInteraction, { passive: true });
      });
    };

    const interactionEvents = ['touchstart', 'pointerdown', 'click', 'wheel', 'scroll', 'keydown'];
    interactionEvents.forEach((evt) => {
      window.addEventListener(evt, unlockOnInteraction, { passive: true });
      document.addEventListener(evt, unlockOnInteraction, { passive: true });
    });

    // 3. Page Visibility API & Window Blur (Minimize, tab switch, screen lock)
    // "webiste minimize kare to bandh thai jay"
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (!audio.paused) {
          wasPlayingBeforeHide = true;
          audio.pause();
          updateMusicUI(false);
        }
      } else {
        // Tab / window is visible again - resume if it was playing and user hasn't explicitly paused
        if (wasPlayingBeforeHide && !isUserPaused) {
          tryPlayAudio();
          wasPlayingBeforeHide = false;
        }
      }
    });

    // Window blur event for desktop window minimize
    window.addEventListener('blur', () => {
      if (!audio.paused) {
        wasPlayingBeforeHide = true;
        audio.pause();
        updateMusicUI(false);
      }
    });

    window.addEventListener('focus', () => {
      if (wasPlayingBeforeHide && !isUserPaused && !document.hidden) {
        tryPlayAudio();
        wasPlayingBeforeHide = false;
      }
    });

    // 4. Manual Music Toggle Button
    if (musicBtn) {
      musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (audio.paused) {
          isUserPaused = false;
          tryPlayAudio();
        } else {
          isUserPaused = true;
          audio.pause();
          updateMusicUI(false);
        }
      });
    }

    // 5. Audio element events synchronization
    audio.addEventListener('play', () => updateMusicUI(true));
    audio.addEventListener('pause', () => updateMusicUI(false));
  }

  // Initialize festive background music
  initBackgroundMusic();
});
