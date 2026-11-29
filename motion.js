/* ==========================================================================
   Part-Intro Looping Motion Graphics (High-DPI Canvas, Apple Keynote Style)
   ========================================================================== */

(() => {
  'use strict';

  const IS_EN = document.documentElement.lang === 'en';
  const CAPTIONS_EN = {
    part0: [
      '01 · Classical Navigation: Build an occupancy grid via LiDAR SLAM and track an A* path to coordinate (14.2, -3.8).',
      '02 · The Limit: Humans do not speak in coordinates—classical stacks have no concept of "glass door" or "meeting room".',
      '03 · Inflection Point: Layering visual-semantic language understanding onto geometric control gives birth to VLN.'
    ],
    part1: [
      '01 · R2R (2018): Teleport across pre-built panoramic navigation graph nodes in 4 discrete hops.',
      '02 · VLN-CE (2020): Removing the graph for 0.25m / 15° low-level steps causes doorframe collisions and drift.',
      '03 · Waypoint Models (2021): Predicting collision-free candidate waypoints bridges continuous control and language policy.'
    ],
    part2: [
      '01 · Web-scale VLMs encode natural language, goal images, and continuous video streams together.',
      '02 · A unified Navigation VLA backbone conditions action chunks on arbitrary goal modalities (OmniVLA).',
      '03 · One foundation model branches out to quadrupeds (NaVILA), wheeled bases, and drones (NavFoM).'
    ],
    part3: [
      '01 · Synchronous VLM: Slow 1–2Hz inference forces the robot to freeze mid-corridor (Stop-and-Go).',
      '02 · DualVLN (System 2 + System 1): Slow VLM grounding runs asynchronously while a 20Hz controller weaves smoothly.',
      '03 · Decoupling semantics & geometry (JanusVLN) plus asynchronous control unlocks real-world speed.'
    ],
    part4: [
      '01 · Day 1 (IVLN · ReMEmbR): The robot accumulates topological place nodes and shortcut memory across episodes.',
      '02 · Day 2 (4D World Shift): Yesterday’s open shortcut door is closed today—static memory gets stuck.',
      '03 · Selective Forgetting & 4D Belief (MOON · EvoNav): Discard stale beliefs and reroute immediately.'
    ],
    part5: [
      '01 · Real camera height, lighting shifts (VLN-PE), and oncoming pedestrians destabilize sim-trained policies.',
      '02 · Inference lag and route-fork misbinding (NavBind) cause wrong turns at "second door on the left".',
      '03 · Modern evaluation moves past a single SR% to capability-oriented failure attribution.'
    ]
  };

  const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function getPalette() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark
      ? {
          bg: '#0b0b0c',
          surface: '#161618',
          card: '#1f1f22',
          grid: 'rgba(255,255,255,0.06)',
          wall: '#3a3a3f',
          ink: '#f5f5f7',
          muted: '#98989f',
          blue: '#2997ff',
          blueSoft: 'rgba(41,151,255,0.18)',
          teal: '#30d158',
          tealSoft: 'rgba(48,209,88,0.18)',
          indigo: '#7d7aff',
          indigoSoft: 'rgba(125,122,255,0.20)',
          amber: '#ff9f0a',
          amberSoft: 'rgba(255,159,10,0.20)',
          red: '#ff453a',
          redSoft: 'rgba(255,69,58,0.18)',
          border: 'rgba(255,255,255,0.12)'
        }
      : {
          bg: '#ffffff',
          surface: '#f5f5f7',
          card: '#ffffff',
          grid: 'rgba(0,0,0,0.045)',
          wall: '#c7c7cc',
          ink: '#1d1d1f',
          muted: '#6e6e73',
          blue: '#0071e3',
          blueSoft: 'rgba(0,113,227,0.12)',
          teal: '#00897b',
          tealSoft: 'rgba(0,137,123,0.12)',
          indigo: '#5856d6',
          indigoSoft: 'rgba(88,86,214,0.13)',
          amber: '#d97706',
          amberSoft: 'rgba(217,119,6,0.13)',
          red: '#ff3b30',
          redSoft: 'rgba(255,59,48,0.12)',
          border: 'rgba(0,0,0,0.09)'
        };
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function drawPill(ctx, cx, cy, text, bg, fg, border, fontSize = 12) {
    ctx.save();
    ctx.font = `600 ${fontSize}px -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`;
    const m = ctx.measureText(text);
    const pw = m.width + 22;
    const ph = fontSize + 14;
    roundRect(ctx, cx - pw / 2, cy - ph / 2, pw, ph, ph / 2);
    ctx.fillStyle = bg;
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  function drawRobot(ctx, x, y, angle, color, ringColor, r = 11) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    if (ringColor) {
      ctx.beginPath();
      ctx.arc(0, 0, r + 6, 0, Math.PI * 2);
      ctx.fillStyle = ringColor;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    // Heading arrow
    ctx.beginPath();
    ctx.moveTo(r * 0.55, 0);
    ctx.lineTo(-r * 0.25, -r * 0.42);
    ctx.lineTo(-r * 0.25, r * 0.42);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  }

  function drawGrid(ctx, W, H, step, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    for (let x = step; x < W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = step; y < H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ========================================================================
     SCENES (6 Parts · 3 Beats Each · 9.6s Loop)
     ======================================================================== */
  const SCENES = {
    /* ----------------------------------------------------------------------
       PART 0: Classical Coordinate Navigation vs Language Goal
       ---------------------------------------------------------------------- */
    part0: {
      duration: 9600,
      captions: [
        '01 · 고전 내비게이션: LiDAR로 격자 지도를 그리고 A* 경로로 좌표 (14.2, -3.8)까지 이동한다.',
        '02 · 한계: 사람은 좌표를 말하지 않는다. "유리문 왼쪽 회의실"은 기하 스택에 없는 개념이다.',
        '03 · 전환점: 기하학적 좌표 주행 위에 시각·언어 의미를 얹으며 VLN 시대가 열린다.'
      ],
      draw(ctx, W, H, p, c) {
        drawGrid(ctx, W, H, 28, c.grid);

        // Simple top-down corridor + 2 rooms
        const padX = W * 0.08;
        const padY = H * 0.14;
        const rw = W * 0.84;
        const rh = H * 0.72;

        ctx.save();
        ctx.strokeStyle = c.wall;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        // Outer walls
        ctx.strokeRect(padX, padY, rw, rh);
        // Divider wall with doorway
        const divX = padX + rw * 0.56;
        ctx.beginPath();
        ctx.moveTo(divX, padY);
        ctx.lineTo(divX, padY + rh * 0.34);
        ctx.moveTo(divX, padY + rh * 0.66);
        ctx.lineTo(divX, padY + rh);
        ctx.stroke();
        // Obstacle block
        const obsX = padX + rw * 0.28;
        const obsY = padY + rh * 0.32;
        roundRect(ctx, obsX, obsY, rw * 0.12, rh * 0.36, 8);
        ctx.fillStyle = c.surface;
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Path waypoints
        const pts = [
          { x: padX + rw * 0.10, y: padY + rh * 0.72 },
          { x: padX + rw * 0.22, y: padY + rh * 0.22 },
          { x: padX + rw * 0.46, y: padY + rh * 0.24 },
          { x: padX + rw * 0.56, y: padY + rh * 0.50 },
          { x: padX + rw * 0.78, y: padY + rh * 0.44 }
        ];
        const goal = pts[pts.length - 1];

        if (p < 0.38) {
          // Beat 1: Classical SLAM + A* + Pure Pursuit
          const t = easeInOut(clamp(p / 0.34, 0, 1));
          // Dotted A* path
          ctx.save();
          ctx.setLineDash([6, 6]);
          ctx.strokeStyle = c.blue;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.stroke();
          ctx.restore();

          // Interpolate robot along polyline
          const segF = t * (pts.length - 1);
          const idx = Math.min(pts.length - 2, Math.floor(segF));
          const loc = segF - idx;
          const rx = lerp(pts[idx].x, pts[idx + 1].x, loc);
          const ry = lerp(pts[idx].y, pts[idx + 1].y, loc);
          const ang = Math.atan2(pts[idx + 1].y - pts[idx].y, pts[idx + 1].x - pts[idx].x);

          // LiDAR fan rays
          ctx.save();
          for (let i = -5; i <= 5; i++) {
            const a = ang + i * 0.26 + Math.sin(p * 28) * 0.05;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx + Math.cos(a) * 58, ry + Math.sin(a) * 58);
            ctx.strokeStyle = c.blueSoft;
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
          ctx.restore();

          // Goal coordinate marker
          ctx.beginPath();
          ctx.arc(goal.x, goal.y, 7, 0, Math.PI * 2);
          ctx.fillStyle = c.blue;
          ctx.fill();
          drawPill(ctx, goal.x, goal.y - 26, 'Goal (14.2, -3.8)', c.blueSoft, c.blue, c.blue, 11.5);
          drawRobot(ctx, rx, ry, ang, c.blue, c.blueSoft, 11);
          drawPill(ctx, padX + 90, padY + 22, 'SLAM + A* + Pure Pursuit', c.card, c.ink, c.border, 11);
        } else if (p < 0.70) {
          // Beat 2: Human language prompt confuses classical planner
          const start = pts[0];
          drawRobot(ctx, start.x, start.y, -0.2, c.muted, c.grid, 11);
          drawPill(ctx, W * 0.45, padY + 26, '💬 "복도 끝 유리문 왼쪽 회의실로 가줘"', c.card, c.ink, c.blue, 12.5);
          const blink = Math.sin(p * 26) > 0;
          drawPill(ctx, start.x + 86, start.y - 26, 'Goal (x, y) = ???', blink ? c.redSoft : c.card, c.red, c.red, 11.5);
          // Glass door highlight
          ctx.save();
          ctx.strokeStyle = c.blue;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(divX, padY + rh * 0.34);
          ctx.lineTo(divX, padY + rh * 0.66);
          ctx.stroke();
          ctx.restore();
        } else {
          // Beat 3: Semantic understanding lights up -> VLN
          const t = easeInOut(clamp((p - 0.70) / 0.25, 0, 1));
          // Highlight room semantically
          roundRect(ctx, divX + 6, padY + 6, padX + rw - divX - 12, rh - 12, 10);
          ctx.fillStyle = c.tealSoft;
          ctx.fill();

          drawPill(ctx, divX, padY + rh * 0.50, '유리문', c.card, c.indigo, c.indigo, 11);
          drawPill(ctx, goal.x, goal.y - 28, '회의실 (Semantic Goal)', c.tealSoft, c.teal, c.teal, 11.5);

          ctx.save();
          ctx.strokeStyle = c.teal;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.stroke();
          ctx.restore();

          const segF = t * (pts.length - 1);
          const idx = Math.min(pts.length - 2, Math.floor(segF));
          const loc = segF - idx;
          const rx = lerp(pts[idx].x, pts[idx + 1].x, loc);
          const ry = lerp(pts[idx].y, pts[idx + 1].y, loc);
          const ang = Math.atan2(pts[idx + 1].y - pts[idx].y, pts[idx + 1].x - pts[idx].x);
          drawRobot(ctx, rx, ry, ang, c.teal, c.tealSoft, 11);
          drawPill(ctx, W * 0.32, padY + 24, 'Vision + Language → Navigation', c.tealSoft, c.teal, c.teal, 11.5);
        }
      }
    },

    /* ----------------------------------------------------------------------
       PART 1: Split-Screen R2R (Nav-Graph) vs VLN-CE (Continuous + Waypoint)
       ---------------------------------------------------------------------- */
    part1: {
      duration: 9600,
      captions: [
        '01 · R2R (2018): 미리 깔린 파노라마 그래프 노드를 따라 4번의 선택으로 순간이동한다.',
        '02 · VLN-CE (2020): 그래프를 없애고 0.25m·15° 저수준 제어로 내리면 문틀에서 충돌·이탈이 급증한다.',
        '03 · Waypoint Models (2021): 연속 공간에서도 후보 웨이포인트를 먼저 예측해 문턱을 넘는다.'
      ],
      draw(ctx, W, H, p, c) {
        drawGrid(ctx, W, H, 26, c.grid);
        const midX = W / 2;

        // Divider
        ctx.save();
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(midX, 14);
        ctx.lineTo(midX, H - 14);
        ctx.stroke();
        ctx.restore();

        // LEFT: R2R Discrete Graph
        drawPill(ctx, midX * 0.5, 28, 'R2R · 이산 그래프 (4 hops)', c.blueSoft, c.blue, null, 11.5);
        const nodes = [
          { x: midX * 0.16, y: H * 0.72 },
          { x: midX * 0.34, y: H * 0.44 },
          { x: midX * 0.56, y: H * 0.64 },
          { x: midX * 0.78, y: H * 0.38 }
        ];
        ctx.save();
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 2;
        ctx.beginPath();
        nodes.forEach((n, i) => (i === 0 ? ctx.moveTo(n.x, n.y) : ctx.lineTo(n.x, n.y)));
        ctx.stroke();
        nodes.forEach((n, i) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 10, 0, Math.PI * 2);
          ctx.fillStyle = c.card;
          ctx.fill();
          ctx.strokeStyle = c.blue;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = c.muted;
          ctx.font = '600 10px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`N${i + 1}`, n.x, n.y + 22);
        });
        ctx.restore();

        // Discrete teleportation hop
        const hopIdx = Math.min(nodes.length - 1, Math.floor((p * 1.4 % 1) * nodes.length));
        const curN = nodes[hopIdx];
        drawRobot(ctx, curN.x, curN.y, -0.4, c.blue, c.blueSoft, 10);

        // RIGHT: VLN-CE Continuous Space + Doorframe
        const rx0 = midX + 26;
        const rw = midX - 52;
        const doorX = rx0 + rw * 0.52;

        // Doorframe walls
        ctx.save();
        ctx.strokeStyle = c.wall;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(doorX, H * 0.22);
        ctx.lineTo(doorX, H * 0.44);
        ctx.moveTo(doorX, H * 0.66);
        ctx.lineTo(doorX, H * 0.86);
        ctx.stroke();
        ctx.restore();

        const goalR = { x: rx0 + rw * 0.84, y: H * 0.42 };
        ctx.beginPath();
        ctx.arc(goalR.x, goalR.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = c.teal;
        ctx.fill();

        if (p < 0.64) {
          drawPill(ctx, midX + midX * 0.5, 28, 'VLN-CE · 연속 공간 (0.25m / 15°)', c.redSoft, c.red, null, 11.5);
          const t = clamp((p - 0.12) / 0.45, 0, 1);
          const cx = lerp(rx0 + rw * 0.12, doorX - 10, easeInOut(t));
          const cy = H * 0.56 - Math.sin(t * Math.PI * 5) * 14 - t * 24;
          drawRobot(ctx, cx, cy, -0.25 + Math.sin(t * 18) * 0.35, c.red, c.redSoft, 10);
          if (t > 0.72) {
            drawPill(ctx, doorX, H * 0.33, '문틀 충돌!', c.redSoft, c.red, c.red, 11);
          }
        } else {
          drawPill(ctx, midX + midX * 0.5, 28, 'Waypoint Models · 후보 웨이포인트', c.indigoSoft, c.indigo, null, 11.5);
          const t = easeInOut(clamp((p - 0.66) / 0.28, 0, 1));
          const wp1 = { x: doorX, y: H * 0.55 };
          const startR = { x: rx0 + rw * 0.12, y: H * 0.70 };
          // Candidate waypoint dots
          const cands = [
            { x: doorX - 24, y: H * 0.38 },
            wp1,
            { x: doorX - 18, y: H * 0.74 }
          ];
          cands.forEach((pt, idx) => {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, idx === 1 ? 7 : 5, 0, Math.PI * 2);
            ctx.fillStyle = idx === 1 ? c.indigo : c.indigoSoft;
            ctx.fill();
          });
          // Smooth curve through doorway
          ctx.save();
          ctx.strokeStyle = c.indigo;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(startR.x, startR.y);
          ctx.quadraticCurveTo(wp1.x, wp1.y, goalR.x, goalR.y);
          ctx.stroke();
          ctx.restore();

          // Quadratic bezier point
          const u = 1 - t;
          const bx = u * u * startR.x + 2 * u * t * wp1.x + t * t * goalR.x;
          const by = u * u * startR.y + 2 * u * t * wp1.y + t * t * goalR.y;
          drawRobot(ctx, bx, by, -0.35, c.indigo, c.indigoSoft, 10);
        }
      }
    },

    /* ----------------------------------------------------------------------
       PART 2: Omni-Modal Inputs -> Navigation VLA -> Multi-Embodiment Robots
       ---------------------------------------------------------------------- */
    part2: {
      duration: 9600,
      captions: [
        '01 · 웹 규모 시각-언어 모델(VLM)이 자연어·목표 이미지·비디오 스트림을 함께 이해한다.',
        '02 · 단일 Navigation VLA 백본이 목표 모달리티를 통합해 일반화 성능을 끌어올린다 (OmniVLA).',
        '03 · 4족 보행(NaVILA), 바퀴 로봇, 드론(NavFoM)까지 서로 다른 로봇의 행동으로 연결된다.'
      ],
      draw(ctx, W, H, p, c) {
        drawGrid(ctx, W, H, 28, c.grid);
        const cx = W * 0.50;
        const cy = H * 0.50;

        const inputs = [
          { label: '자연어 지시', y: H * 0.24, col: c.blue, soft: c.blueSoft },
          { label: '목표 이미지', y: H * 0.50, col: c.indigo, soft: c.indigoSoft },
          { label: '비디오 · 포즈', y: H * 0.76, col: c.teal, soft: c.tealSoft }
        ];
        const outputs = [
          { label: '4족 로봇 · NaVILA', y: H * 0.24, col: c.teal, soft: c.tealSoft },
          { label: '바퀴 로봇 · OmniVLA', y: H * 0.50, col: c.blue, soft: c.blueSoft },
          { label: '드론 · NavFoM', y: H * 0.76, col: c.indigo, soft: c.indigoSoft }
        ];

        const leftX = W * 0.16;
        const rightX = W * 0.83;

        // Flowing bezier wires + animated data particles
        inputs.forEach((inp, i) => {
          ctx.save();
          ctx.strokeStyle = c.border;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(leftX + 54, inp.y);
          ctx.bezierCurveTo(W * 0.34, inp.y, W * 0.34, cy, cx - 64, cy);
          ctx.stroke();

          // Moving particle
          const ptT = (p * 2.2 + i * 0.33) % 1;
          const px = lerp(leftX + 54, cx - 64, ptT);
          const py = lerp(inp.y, cy, easeInOut(ptT));
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = inp.col;
          ctx.fill();
          ctx.restore();

          drawPill(ctx, leftX, inp.y, inp.label, inp.soft, inp.col, inp.col, 11.5);
        });

        outputs.forEach((out, i) => {
          const active = p > 0.48;
          ctx.save();
          ctx.strokeStyle = active ? out.col : c.border;
          ctx.lineWidth = active ? 2.2 : 1.8;
          ctx.beginPath();
          ctx.moveTo(cx + 64, cy);
          ctx.bezierCurveTo(W * 0.66, cy, W * 0.66, out.y, rightX - 68, out.y);
          ctx.stroke();

          if (active) {
            const ptT = (p * 2.4 + i * 0.28) % 1;
            const px = lerp(cx + 64, rightX - 68, ptT);
            const py = lerp(cy, out.y, easeInOut(ptT));
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = out.col;
            ctx.fill();
          }
          ctx.restore();

          drawPill(ctx, rightX, out.y, out.label, active ? out.soft : c.surface, active ? out.col : c.muted, active ? out.col : c.border, 11.5);
        });

        // Central Navigation VLA Core with breathing pulse
        const pulse = 1 + Math.sin(p * Math.PI * 6) * 0.04;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(pulse, pulse);
        roundRect(ctx, -64, -42, 128, 84, 18);
        ctx.fillStyle = c.card;
        ctx.fill();
        ctx.strokeStyle = c.blue;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.fillStyle = c.blue;
        ctx.font = '700 11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FOUNDATION', 0, -10);
        ctx.fillStyle = c.ink;
        ctx.font = '700 14px -apple-system, sans-serif';
        ctx.fillText('Navigation VLA', 0, 12);
        ctx.restore();
      }
    },

    /* ----------------------------------------------------------------------
       PART 3: Sync Stop-and-Go vs DualVLN (Ground Slow, Move Fast)
       ---------------------------------------------------------------------- */
    part3: {
      duration: 9600,
      captions: [
        '01 · 동기식 VLM: 1~2Hz 추론이 끝날 때마다 로봇이 멈춰 서며 Stop-and-Go 정체가 발생한다.',
        '02 · DualVLN (System 2 + System 1): 느린 VLM이 목표를 잡는 동안 빠른 제어기가 20Hz로 연속 주행한다.',
        '03 · 의미와 공간의 분리(JanusVLN)와 비동기 제어의 결합이 실세계 속도를 결정한다.'
      ],
      draw(ctx, W, H, p, c) {
        drawGrid(ctx, W, H, 28, c.grid);
        const startX = W * 0.10;
        const endX = W * 0.88;
        const topY = H * 0.30;
        const botY = H * 0.72;

        // Track rails
        ctx.save();
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(startX, topY);
        ctx.lineTo(endX, topY);
        ctx.moveTo(startX, botY);
        ctx.lineTo(endX, botY);
        ctx.stroke();
        ctx.restore();

        // Top Lane: Stop-and-Go (moves 0..0.15, stops 0.15..0.45, moves 0.45..0.60, stops 0.60..0.90)
        const cycle = (p * 2) % 1;
        let syncProg;
        let thinking = false;
        if (p < 0.22) {
          syncProg = (p / 0.22) * 0.22;
        } else if (p < 0.50) {
          syncProg = 0.22;
          thinking = true;
        } else if (p < 0.72) {
          syncProg = 0.22 + ((p - 0.50) / 0.22) * 0.24;
        } else {
          syncProg = 0.46;
          thinking = true;
        }
        const syncX = lerp(startX, endX, syncProg);
        drawPill(ctx, startX + 70, topY - 32, '동기식 VLM · Stop-and-Go', c.redSoft, c.red, null, 11);
        drawRobot(ctx, syncX, topY, 0, thinking ? c.red : c.muted, thinking ? c.redSoft : null, 10);
        if (thinking) {
          drawPill(ctx, syncX, topY + 28, 'VLM 추론 대기 중... (정지)', c.card, c.red, c.red, 10.5);
        }

        // Bottom Lane: DualVLN (Continuous smooth motion + periodic System 2 radar pulse)
        const asyncProg = easeInOut(clamp(p / 0.92, 0, 1));
        const asyncX = lerp(startX, endX, asyncProg);

        // Obstacle in middle of bottom lane that S1 smoothly weaves around
        const obsX = lerp(startX, endX, 0.54);
        const obsR = 14;
        ctx.beginPath();
        ctx.arc(obsX, botY, obsR, 0, Math.PI * 2);
        ctx.fillStyle = c.surface;
        ctx.fill();
        ctx.strokeStyle = c.wall;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Smooth weave offset around obstacle
        const distObs = Math.abs(asyncX - obsX);
        const weave = distObs < 58 ? -Math.cos((distObs / 58) * (Math.PI / 2)) * 28 : 0;
        const asyncY = botY + weave;

        // System 2 periodic semantic pulse (1Hz)
        const pulsePhase = (p * 3) % 1;
        ctx.save();
        ctx.beginPath();
        ctx.arc(asyncX, asyncY, 14 + pulsePhase * 42, 0, Math.PI * 2);
        ctx.strokeStyle = c.indigo;
        ctx.globalAlpha = 1 - pulsePhase;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // Trail
        ctx.save();
        ctx.strokeStyle = c.teal;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(startX, botY);
        for (let sx = startX; sx <= asyncX; sx += 6) {
          const d = Math.abs(sx - obsX);
          const wy = d < 58 ? -Math.cos((d / 58) * (Math.PI / 2)) * 28 : 0;
          ctx.lineTo(sx, botY + wy);
        }
        ctx.stroke();
        ctx.restore();

        drawPill(ctx, startX + 86, botY - 36, 'DualVLN · S2(1Hz) + S1(20Hz)', c.tealSoft, c.teal, null, 11);
        drawRobot(ctx, asyncX, asyncY, 0, c.teal, c.tealSoft, 10);
        if (cycle < 0.5) {
          drawPill(ctx, asyncX + 6, asyncY + 28, 'S2 그라운딩 갱신', c.indigoSoft, c.indigo, null, 10);
        }
      }
    },

    /* ----------------------------------------------------------------------
       PART 4: Persistent Memory & 4D Dynamic World (Closed Shortcut -> Reroute)
       ---------------------------------------------------------------------- */
    part4: {
      duration: 9600,
      captions: [
        '01 · Day 1 (IVLN · ReMEmbR): 건물을 주행하며 장소 노드와 지름길 기억을 위상 메모리에 쌓는다.',
        '02 · Day 2 (4D 환경 변화): 어제 열려 있던 지름길 문이 닫혔다. 정적 기억에 갇히면 멈춰 선다.',
        '03 · 선택적 망각 & 4D Belief (MOON · EvoNav): 낡은 기억을 버리고 우회 경로로 즉시 재탐색한다.'
      ],
      draw(ctx, W, H, p, c) {
        drawGrid(ctx, W, H, 28, c.grid);
        const start = { x: W * 0.14, y: H * 0.52 };
        const topMid = { x: W * 0.50, y: H * 0.28 };
        const botMid = { x: W * 0.50, y: H * 0.76 };
        const goal = { x: W * 0.84, y: H * 0.52 };

        // Two corridors: top (shortcut) & bottom (alternate)
        ctx.save();
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(topMid.x, topMid.y);
        ctx.lineTo(goal.x, goal.y);
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(botMid.x, botMid.y);
        ctx.lineTo(goal.x, goal.y);
        ctx.stroke();
        ctx.restore();

        // Goal badge
        ctx.beginPath();
        ctx.arc(goal.x, goal.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = c.teal;
        ctx.fill();
        drawPill(ctx, goal.x, goal.y - 24, '라운지', c.tealSoft, c.teal, null, 11);

        if (p < 0.34) {
          // Beat 1: Day 1 builds memory along top shortcut
          const t = easeInOut(clamp(p / 0.30, 0, 1));
          const rx = t < 0.5 ? lerp(start.x, topMid.x, t * 2) : lerp(topMid.x, goal.x, (t - 0.5) * 2);
          const ry = t < 0.5 ? lerp(start.y, topMid.y, t * 2) : lerp(topMid.y, goal.y, (t - 0.5) * 2);

          // Memory trail
          ctx.save();
          ctx.strokeStyle = c.amber;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(start.x, start.y);
          if (t < 0.5) {
            ctx.lineTo(rx, ry);
          } else {
            ctx.lineTo(topMid.x, topMid.y);
            ctx.lineTo(rx, ry);
          }
          ctx.stroke();
          ctx.restore();

          if (t > 0.45) {
            ctx.beginPath();
            ctx.arc(topMid.x, topMid.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = c.amber;
            ctx.fill();
            drawPill(ctx, topMid.x, topMid.y - 22, '지름길 기억 저장', c.amberSoft, c.amber, null, 10.5);
          }
          drawRobot(ctx, rx, ry, 0, c.amber, c.amberSoft, 10);
          drawPill(ctx, W * 0.18, 28, 'DAY 1 · 메모리 축적', c.amberSoft, c.amber, null, 11);
        } else if (p < 0.66) {
          // Beat 2: Day 2 barrier blocks shortcut!
          const t = easeInOut(clamp((p - 0.34) / 0.24, 0, 1));
          const rx = lerp(start.x, topMid.x - 28, t);
          const ry = lerp(start.y, topMid.y + 12, t);

          // Red closed barrier
          ctx.save();
          ctx.strokeStyle = c.red;
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(topMid.x, topMid.y - 22);
          ctx.lineTo(topMid.x, topMid.y + 22);
          ctx.stroke();
          ctx.restore();
          drawPill(ctx, topMid.x, topMid.y - 34, '문 닫힘 (4D 변화!)', c.redSoft, c.red, c.red, 11);

          drawRobot(ctx, rx, ry, -0.35, c.red, c.redSoft, 10);
          drawPill(ctx, W * 0.18, 28, 'DAY 2 · 정적 기억 충돌', c.redSoft, c.red, null, 11);
        } else {
          // Beat 3: Forget stale node -> reroute bottom path
          const t = easeInOut(clamp((p - 0.66) / 0.30, 0, 1));
          // Faded stale barrier
          ctx.save();
          ctx.globalAlpha = 0.35;
          ctx.strokeStyle = c.red;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(topMid.x, topMid.y - 18);
          ctx.lineTo(topMid.x, topMid.y + 18);
          ctx.stroke();
          ctx.restore();
          drawPill(ctx, topMid.x, topMid.y - 30, '낡은 기억 망각 (MOON)', c.surface, c.muted, c.border, 10.5);

          // New bottom path
          const rx = t < 0.5 ? lerp(start.x, botMid.x, t * 2) : lerp(botMid.x, goal.x, (t - 0.5) * 2);
          const ry = t < 0.5 ? lerp(start.y, botMid.y, t * 2) : lerp(botMid.y, goal.y, (t - 0.5) * 2);

          ctx.save();
          ctx.strokeStyle = c.teal;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(start.x, start.y);
          if (t < 0.5) {
            ctx.lineTo(rx, ry);
          } else {
            ctx.lineTo(botMid.x, botMid.y);
            ctx.lineTo(rx, ry);
          }
          ctx.stroke();
          ctx.restore();

          drawRobot(ctx, rx, ry, 0.25, c.teal, c.tealSoft, 10);
          drawPill(ctx, botMid.x, botMid.y + 26, '4D Belief 갱신 → 우회 성공', c.tealSoft, c.teal, null, 11);
          drawPill(ctx, W * 0.20, 28, 'DAY 2 · 4D 적응 주행', c.tealSoft, c.teal, null, 11);
        }
      }
    },

    /* ----------------------------------------------------------------------
       PART 5: Real-World Hallway Stress Test & Capability Failure Attribution
       ---------------------------------------------------------------------- */
    part5: {
      duration: 9600,
      captions: [
        '01 · 시뮬레이터와 다른 카메라 높이·조명(VLN-PE)과 보행자 진입이 실세계 주행을 흔든다.',
        '02 · 추론 지연과 갈림길 바인딩 오류(NavBind)가 겹치며 "두 번째 왼쪽 문"에서 방향을 잃는다.',
        '03 · 이제는 단순 성공률(%)을 넘어 어느 능력이 깨졌는지 귀인하는 진단 평가의 시대다.'
      ],
      draw(ctx, W, H, p, c) {
        drawGrid(ctx, W, H, 28, c.grid);

        // Hallway with 2 left doors (Route Fork)
        const hx1 = W * 0.08;
        const hx2 = W * 0.64;
        const hy1 = H * 0.34;
        const hy2 = H * 0.76;

        ctx.save();
        ctx.strokeStyle = c.wall;
        ctx.lineWidth = 3;
        ctx.beginPath();
        // Top hallway wall with 2 doorways
        ctx.moveTo(hx1, hy1);
        ctx.lineTo(hx1 + (hx2 - hx1) * 0.30, hy1);
        ctx.moveTo(hx1 + (hx2 - hx1) * 0.44, hy1);
        ctx.lineTo(hx1 + (hx2 - hx1) * 0.66, hy1);
        ctx.moveTo(hx1 + (hx2 - hx1) * 0.80, hy1);
        ctx.lineTo(hx2, hy1);
        // Bottom wall
        ctx.moveTo(hx1, hy2);
        ctx.lineTo(hx2, hy2);
        ctx.stroke();
        ctx.restore();

        const door1X = hx1 + (hx2 - hx1) * 0.37;
        const door2X = hx1 + (hx2 - hx1) * 0.73;
        drawPill(ctx, door1X, hy1 - 20, '첫 번째 문', c.surface, c.muted, c.border, 10.5);
        drawPill(ctx, door2X, hy1 - 20, '두 번째 문 (정답)', c.tealSoft, c.teal, c.teal, 10.5);

        // Dynamic pedestrian walking across hallway
        const pedX = lerp(hx2 - 20, hx1 + 60, (p * 1.1) % 1);
        const pedY = H * 0.63;
        ctx.beginPath();
        ctx.arc(pedX, pedY, 7, 0, Math.PI * 2);
        ctx.fillStyle = c.amber;
        ctx.fill();
        ctx.font = '600 10px -apple-system, sans-serif';
        ctx.fillStyle = c.amber;
        ctx.textAlign = 'center';
        ctx.fillText('보행자', pedX, pedY + 18);

        // Robot wobbling into wrong fork (Door 1) due to latency + misbinding
        const t = easeInOut(clamp(p / 0.68, 0, 1));
        const rx = lerp(hx1 + 26, door1X + 4, t);
        const ry = t < 0.7 ? H * 0.54 + Math.sin(t * 16) * 4 : lerp(H * 0.54, hy1 + 8, (t - 0.7) / 0.3);
        drawRobot(ctx, rx, ry, t > 0.7 ? -1.4 : 0, c.red, c.redSoft, 10);

        if (p > 0.22) {
          drawPill(ctx, hx1 + 96, H * 0.88, '지연 +1.4s · 갈림길 오판 (NavBind)', c.redSoft, c.red, null, 10.5);
        }

        // Right-side Diagnostic Attribution Card
        const dx = W * 0.68;
        const dw = W * 0.28;
        roundRect(ctx, dx, H * 0.14, dw, H * 0.72, 14);
        ctx.fillStyle = c.card;
        ctx.fill();
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.save();
        ctx.textAlign = 'left';
        ctx.font = '700 10.5px ui-monospace, monospace';
        ctx.fillStyle = c.blue;
        ctx.fillText('FAILURE ATTRIBUTION', dx + 14, H * 0.25);

        const checks = [
          { name: '시각 인식 (VLN-PE)', ok: true, show: p > 0.15 },
          { name: '갈림길 바인딩 (NavBind)', ok: false, show: p > 0.42 },
          { name: '청크 실행 동기화 (PACE)', ok: false, show: p > 0.58 },
          { name: '보행자 회피 (Sidewalk)', ok: true, show: p > 0.74 }
        ];

        checks.forEach((ch, idx) => {
          const y = H * 0.39 + idx * (H * 0.125);
          ctx.globalAlpha = ch.show ? 1 : 0.28;
          ctx.font = '600 11.5px -apple-system, "Apple SD Gothic Neo", sans-serif';
          ctx.fillStyle = c.ink;
          ctx.fillText(ch.name, dx + 14, y);
          ctx.textAlign = 'right';
          ctx.fillStyle = ch.ok ? c.teal : c.red;
          ctx.fillText(ch.ok ? 'PASS' : 'FAIL', dx + dw - 14, y);
          ctx.textAlign = 'left';
        });
        ctx.restore();
      }
    }
  };

  /* ========================================================================
     Controller: High-DPI Resize, IntersectionObserver, Play/Pause, Captions
     ======================================================================== */
  function initMotionStages() {
    const stages = Array.from(document.querySelectorAll('.motion-stage[data-motion]'));
    if (!stages.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const instances = [];

    stages.forEach(stage => {
      const key = stage.getAttribute('data-motion');
      const scene = SCENES[key];
      if (!scene) return;

      const canvas = stage.querySelector('.motion-canvas');
      const ctx = canvas.getContext('2d');
      const captionEl = stage.querySelector('.motion-caption-text');
      const dots = Array.from(stage.querySelectorAll('.motion-step-dots span'));
      const toggleBtn = stage.querySelector('[data-motion-toggle]');

      const inst = {
        stage,
        scene,
        canvas,
        ctx,
        captionEl,
        dots,
        toggleBtn,
        userPaused: prefersReduced,
        visible: false,
        elapsed: 0,
        lastTs: 0,
        lastBeat: -1,
        W: 800,
        H: 360
      };

      if (inst.userPaused) {
        stage.classList.add('paused');
        toggleBtn.textContent = IS_EN ? 'Play' : '재생';
      }

      toggleBtn.addEventListener('click', () => {
        inst.userPaused = !inst.userPaused;
        stage.classList.toggle('paused', inst.userPaused);
        toggleBtn.textContent = inst.userPaused ? (IS_EN ? 'Play' : '재생') : (IS_EN ? 'Pause' : '일시정지');
        inst.lastTs = performance.now();
        drawFrame(inst);
      });

      function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        inst.W = Math.max(320, rect.width);
        inst.H = Math.max(220, rect.height);
        canvas.width = Math.round(inst.W * dpr);
        canvas.height = Math.round(inst.H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawFrame(inst);
      }

      inst.resize = resize;
      resize();
      instances.push(inst);
    });

    function drawFrame(inst) {
      const p = (inst.elapsed % inst.scene.duration) / inst.scene.duration;
      const beat = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      if (beat !== inst.lastBeat) {
        inst.lastBeat = beat;
        const caps = IS_EN && CAPTIONS_EN[inst.stage.getAttribute('data-motion')]
          ? CAPTIONS_EN[inst.stage.getAttribute('data-motion')]
          : inst.scene.captions;
        inst.captionEl.textContent = caps[beat];
        inst.dots.forEach((d, i) => d.classList.toggle('active', i === beat));
      }
      const pal = getPalette();
      inst.ctx.clearRect(0, 0, inst.W, inst.H);
      inst.ctx.fillStyle = pal.bg;
      inst.ctx.fillRect(0, 0, inst.W, inst.H);
      inst.scene.draw(inst.ctx, inst.W, inst.H, p, pal);
    }

    // Pause off-screen canvases automatically
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const inst = instances.find(x => x.stage === entry.target);
          if (inst) {
            inst.visible = entry.isIntersecting;
            inst.lastTs = performance.now();
          }
        });
      },
      { threshold: 0.1 }
    );
    instances.forEach(inst => io.observe(inst.stage));

    // Re-draw on resize or theme switch
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => instances.forEach(i => i.resize()), 120);
    });

    const mo = new MutationObserver(() => instances.forEach(drawFrame));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Single shared rAF loop
    function tick(ts) {
      for (const inst of instances) {
        if (!inst.visible || inst.userPaused) continue;
        if (!inst.lastTs) inst.lastTs = ts;
        const dt = Math.min(60, ts - inst.lastTs);
        inst.lastTs = ts;
        inst.elapsed += dt;
        drawFrame(inst);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', initMotionStages);
})();
