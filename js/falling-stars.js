(() => {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = 0;
  let running = true;

  const FLAKE_COUNT = Math.min(42, Math.max(24, Math.floor((window.innerWidth * window.innerHeight) / 36000)));

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createFlake(spawnTop) {
    const size = Math.random() * 8 + 10;
    return {
      x: Math.random() * width,
      y: spawnTop ? -40 - Math.random() * height * 0.2 : Math.random() * height,
      size,
      speed: Math.random() * 0.7 + 0.35,
      drift: (Math.random() - 0.5) * 0.4,
      spin: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 0.02,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.02 + 0.008,
      alpha: Math.random() * 0.2 + 0.7,
      lineWidth: Math.max(1.2, size * 0.12),
    };
  }

  function createFlakes() {
    flakes = Array.from({ length: FLAKE_COUNT }, () => createFlake(false));
  }

  function drawFlake(flake) {
    const r = flake.size;

    ctx.save();
    ctx.translate(flake.x, flake.y);
    ctx.rotate(flake.spin);
    ctx.globalAlpha = flake.alpha;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.fillStyle = "rgba(255, 240, 248, 0.9)";
    ctx.lineWidth = flake.lineWidth;
    ctx.lineCap = "round";
    ctx.shadowColor = "rgba(214, 100, 150, 0.55)";
    ctx.shadowBlur = flake.size * 0.55;

    // center dot
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(1.4, r * 0.12), 0, Math.PI * 2);
    ctx.fill();

    // 6 classic snowflake arms with side branches
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, r);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, r * 0.38);
      ctx.lineTo(r * 0.22, r * 0.55);
      ctx.moveTo(0, r * 0.38);
      ctx.lineTo(-r * 0.22, r * 0.55);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, r * 0.62);
      ctx.lineTo(r * 0.16, r * 0.78);
      ctx.moveTo(0, r * 0.62);
      ctx.lineTo(-r * 0.16, r * 0.78);
      ctx.stroke();
    }

    ctx.restore();
  }

  function tick() {
    if (!running) return;

    ctx.clearRect(0, 0, width, height);

    for (const flake of flakes) {
      flake.sway += flake.swaySpeed;
      flake.y += flake.speed;
      flake.x += flake.drift + Math.sin(flake.sway) * 0.35;
      flake.spin += flake.spinSpeed;

      if (flake.y - flake.size > height) {
        Object.assign(flake, createFlake(true));
      } else if (flake.x < -30) {
        flake.x = width + 20;
      } else if (flake.x > width + 30) {
        flake.x = -20;
      }

      drawFlake(flake);
    }

    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (rafId) cancelAnimationFrame(rafId);
    running = true;
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  window.addEventListener("resize", () => {
    resize();
    createFlakes();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  resize();
  createFlakes();
  start();
})();
