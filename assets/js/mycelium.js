(function () {
  "use strict";

  /* The one expressive surface on the page. It is also the only thing that
     costs anything to run, so it respects the reduce preference outright and
     stops entirely when the hero is off-screen or the tab is backgrounded. */

  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  var canvas = document.getElementById("mycelium-canvas");
  if (canvas) initMycelium(canvas);
  initReveal();

  function initMycelium(canvas) {
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var BRANCH_PROBABILITY = 0.012;
    var MAX_BRANCHES = 400;
    var GROWTH_SPEED = 0.5;
    var NODE_GLOW_DURATION = 80;
    var SPAWN_INTERVAL = 200;
    var MAX_ALPHA = 0.3;
    var FADE_IN_DISTANCE = 40;
    var PULSE_SPEED = 0.004;
    var PULSE_AMPLITUDE = 0.25;
    var SIGNAL_SPAWN_CHANCE = 0.006;
    var BG = "11,11,18";

    // One source of truth for the accent: the token, not a copy of it here.
    var PRIMARY = readPrimary();

    var W, H, dpr;
    var branches = [];
    var nodes = [];
    var frame = 0;
    var seedPoints = [];
    var globalPulse = 0;
    var running = false;
    var queued = false;

    function readPrimary() {
      var probe = getComputedStyle(document.documentElement).getPropertyValue(
        "--hyfae-primary-rgb"
      );
      var parts = (probe || "").trim().split(/[\s,]+/).map(Number);
      if (parts.length >= 3 && parts.every(isFinite)) {
        return { r: parts[0], g: parts[1], b: parts[2] };
      }
      return { r: 0, g: 212, b: 170 };
    }

    function resize() {
      dpr = window.devicePixelRatio || 1;
      W = canvas.parentElement.clientWidth;
      H = canvas.parentElement.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintBase();
    }

    function paintBase() {
      ctx.fillStyle = "rgba(" + BG + ",1)";
      ctx.fillRect(0, 0, W, H);
    }

    function randomAngle() {
      return Math.random() * Math.PI * 2;
    }

    function spawnBranch(x, y, angle, gen) {
      if (branches.length >= MAX_BRANCHES) return;
      branches.push({
        x: x,
        y: y,
        angle: angle,
        speed: GROWTH_SPEED * (0.5 + Math.random() * 0.7),
        life: 1.0,
        gen: gen || 0,
        thickness: Math.max(0.2, 1.2 - (gen || 0) * 0.18),
        curve: (Math.random() - 0.5) * 0.015,
        length: 0,
        maxLength: 60 + Math.random() * 160,
        signal: 0,
      });
    }

    function spawnNode(x, y) {
      nodes.push({ x: x, y: y, age: 0, maxAge: NODE_GLOW_DURATION });
    }

    function seedFromPoint(cx, cy) {
      var count = 2 + Math.floor(Math.random() * 3);
      for (var i = 0; i < count; i++) {
        spawnBranch(cx, cy, randomAngle(), 0);
      }
      seedPoints.push({ x: cx, y: cy });
      if (seedPoints.length > 20) seedPoints.shift();
    }

    function seedNew() {
      if (seedPoints.length > 0 && Math.random() < 0.7) {
        var pick = seedPoints[Math.floor(Math.random() * seedPoints.length)];
        var ox = pick.x + (Math.random() - 0.5) * 120;
        var oy = pick.y + (Math.random() - 0.5) * 120;
        ox = Math.max(40, Math.min(W - 40, ox));
        oy = Math.max(40, Math.min(H - 40, oy));
        seedFromPoint(ox, oy);
      } else {
        seedFromPoint(
          W * (0.15 + Math.random() * 0.7),
          H * (0.15 + Math.random() * 0.7)
        );
      }
    }

    function update() {
      globalPulse += PULSE_SPEED;
      var breathe = Math.sin(globalPulse) * PULSE_AMPLITUDE;

      for (var i = branches.length - 1; i >= 0; i--) {
        var b = branches[i];
        if (b.life <= 0) {
          branches.splice(i, 1);
          continue;
        }

        var prevX = b.x;
        var prevY = b.y;

        b.angle += b.curve + (Math.random() - 0.5) * 0.03;
        b.x += Math.cos(b.angle) * b.speed;
        b.y += Math.sin(b.angle) * b.speed;
        b.length += b.speed;
        b.life -= 0.004;

        if (b.x < -20 || b.x > W + 20 || b.y < -20 || b.y > H + 20) {
          b.life = 0;
          continue;
        }

        if (b.length > b.maxLength) {
          b.life -= 0.012;
        }

        if (b.signal > 0) {
          b.signal -= 0.02;
          if (b.signal < 0) b.signal = 0;
        }

        if (Math.random() < SIGNAL_SPAWN_CHANCE && b.life > 0.5) {
          b.signal = 1.0;
        }

        var fadeIn = Math.min(b.length / FADE_IN_DISTANCE, 1.0);
        var baseAlpha = fadeIn * Math.min(b.life, MAX_ALPHA);
        var signalBoost = b.signal * 0.8;
        var alpha = baseAlpha * (1 + breathe * 0.6 + signalBoost);
        alpha = Math.max(0, Math.min(alpha, MAX_ALPHA * 2));

        var thickness = b.thickness * (1 + b.signal * 0.6);

        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          "rgba(" + PRIMARY.r + "," + PRIMARY.g + "," + PRIMARY.b + "," + alpha + ")";
        ctx.lineWidth = thickness;
        ctx.stroke();

        if (Math.random() < BRANCH_PROBABILITY && b.gen < 4 && b.length > 25) {
          var newAngle =
            b.angle + (Math.random() > 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.7);
          spawnBranch(b.x, b.y, newAngle, b.gen + 1);
          spawnNode(b.x, b.y);
          seedPoints.push({ x: b.x, y: b.y });
          if (seedPoints.length > 20) seedPoints.shift();
        }
      }

      for (var j = nodes.length - 1; j >= 0; j--) {
        var n = nodes[j];
        n.age++;
        if (n.age > n.maxAge) {
          nodes.splice(j, 1);
          continue;
        }
        var t = n.age / n.maxAge;
        var na = (1 - t) * 0.25 * (1 + breathe * 2);
        var radius = (1.5 + t * 3) * (1 + breathe * 0.15);
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          "rgba(" + PRIMARY.r + "," + PRIMARY.g + "," + PRIMARY.b + "," + na + ")";
        ctx.fill();
      }
    }

    function fadeBackground() {
      ctx.fillStyle = "rgba(" + BG + ",0.06)";
      ctx.fillRect(0, 0, W, H);
    }

    function loop() {
      queued = false;
      if (!running) return;
      frame++;
      fadeBackground();
      update();
      if (frame % SPAWN_INTERVAL === 0 && branches.length < MAX_BRANCHES * 0.4) {
        seedNew();
      }
      request();
    }

    function request() {
      if (queued || !running) return;
      queued = true;
      requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduceQuery.matches) return;
      running = true;
      request();
    }

    function stop() {
      running = false;
    }

    function reset() {
      branches.length = 0;
      nodes.length = 0;
      seedPoints.length = 0;
      paintBase();
    }

    /* Run the simulation forward without waiting for frames. A cold canvas was
       the first thing a visitor saw: three seeds and a handful of drifting dots,
       which reads as a rendering bug rather than as growth. Running N steps up
       front puts a grown field on screen at first paint, and it is the same code
       path, so the still image under reduce and the moving one agree. */
    function grow(steps) {
      for (var i = 0; i < steps; i++) {
        update();
        // Same slow erase the loop uses, or every trail ever drawn stays lit.
        if (i % 16 === 0) fadeBackground();
      }
    }

    function seedField() {
      reset();
      seedFromPoint(W * 0.5, H * 0.5);
      seedFromPoint(W * 0.32, H * 0.62);
      seedFromPoint(W * 0.68, H * 0.38);
      seedFromPoint(W * 0.44, H * 0.28);
      seedFromPoint(W * 0.6, H * 0.7);
    }

    function drawStatic() {
      stop();
      seedField();
      grow(320);
    }

    function reconcile() {
      if (reduceQuery.matches) {
        // Growth stays stopped; the field is still there so the hero is not an
        // empty box.
        drawStatic();
        return;
      }
      start();
    }

    resize();
    seedField();
    grow(240);
    reconcile();

    window.addEventListener("resize", function () {
      resize();
      if (reduceQuery.matches) reconcile();
    });

    // No point burning a device's battery on a hero nobody is looking at.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) start();
            else stop();
          }
        },
        { threshold: 0 }
      ).observe(canvas);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else reconcile();
    });

    if (reduceQuery.addEventListener) {
      reduceQuery.addEventListener("change", reconcile);
    } else if (reduceQuery.addListener) {
      reduceQuery.addListener(reconcile);
    }
  }

  function initReveal() {
    var revealElements = document.querySelectorAll(".hyfae-reveal");
    if (!revealElements.length) return;

    // No observer support, or motion reduced: show everything, immediately.
    if (!("IntersectionObserver" in window) || reduceQuery.matches) {
      for (var i = 0; i < revealElements.length; i++) {
        revealElements[i].classList.add("hyfae-visible");
      }
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("hyfae-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    for (var j = 0; j < revealElements.length; j++) {
      observer.observe(revealElements[j]);
    }
  }
})();
