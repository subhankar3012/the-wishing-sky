/**
 * Meteor Engine with Continuous Stardust → Crystal → Wish Star Birth loop
 */
export class MeteorSystem {
  constructor() {
    this.meteors = [];
    this.goldenParticles = [];
    this.width = 0;
    this.height = 0;

    // Tracking Stardust Particle for Scene 10
    this.trackingParticle = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      active: false,
      stage: 'DOWNWARD' // 'DOWNWARD' (to crystal) | 'FLARING' | 'UPWARD' (to sky)
    };

    // Wish Star state
    this.wishStar = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      size: 0,
      targetSize: 5.0,
      alpha: 0,
      pulse: 0,
      active: false
    };

    this.scene07Timers = [];
    this.showerTimer = null;
    this.specialMeteor = null;
    this.cloudIlluminateFactor = 0;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
    this.wishStar.targetX = width * 0.5;
    this.wishStar.targetY = -height * 0.2; // Sky zenith
  }

  // --- SCENE 07: 3 ANTICIPATION METEORS ---
  startFirstMeteorScene(onMeteorWhoosh) {
    this.clearTimers();

    this.scene07Timers.push(setTimeout(() => {
      this.spawnMeteor({ x: this.width * 0.8, y: -this.height * 0.3, dx: -5.5, dy: 3.8, length: 160, speed: 8, color: '#EAEFFB', width: 2.2 });
      if (onMeteorWhoosh) onMeteorWhoosh(0.6);
    }, 1200));

    this.scene07Timers.push(setTimeout(() => {
      this.spawnMeteor({ x: this.width * 0.2, y: -this.height * 0.4, dx: 6.2, dy: 4.1, length: 180, speed: 9.5, color: '#F3E5AB', width: 2.5 });
      if (onMeteorWhoosh) onMeteorWhoosh(0.8);
    }, 4500));

    this.scene07Timers.push(setTimeout(() => {
      this.spawnMeteor({ x: this.width * 0.65, y: -this.height * 0.5, dx: -4.8, dy: 4.5, length: 150, speed: 7.5, color: '#EAEFFB', width: 2.0 });
      if (onMeteorWhoosh) onMeteorWhoosh(0.7);
    }, 7200));
  }

  // --- SCENE 08: CHOREOGRAPHED METEOR SHOWER ---
  startMeteorShower(onMeteorWhoosh) {
    this.clearTimers();
    let spawnCount = 0;

    const spawnShowerBatch = () => {
      if (spawnCount > 28) return;

      const isGold = Math.random() > 0.65;
      const angleLeft = Math.random() > 0.4;

      this.spawnMeteor({
        x: angleLeft ? Math.random() * this.width * 0.5 : this.width * 0.5 + Math.random() * this.width * 0.5,
        y: -this.height * (0.2 + Math.random() * 0.5),
        dx: angleLeft ? (4 + Math.random() * 4) : (-4 - Math.random() * 4),
        dy: 3 + Math.random() * 3.5,
        length: 120 + Math.random() * 140,
        speed: 6.5 + Math.random() * 5.0,
        color: isGold ? '#F3E5AB' : '#EAEFFB',
        width: 1.5 + Math.random() * 1.5
      });

      this.cloudIlluminateFactor = 0.8;
      if (onMeteorWhoosh) onMeteorWhoosh(0.5 + Math.random() * 0.5);

      spawnCount++;
      const nextDelay = 350 + Math.random() * 650;
      this.showerTimer = setTimeout(spawnShowerBatch, nextDelay);
    };

    spawnShowerBatch();
  }

  // --- SCENE 09: SPECIAL GOLDEN METEOR ---
  startSpecialMeteor(onWhoosh) {
    this.clearTimers();
    this.specialMeteor = {
      x: this.width * 0.85,
      y: -this.height * 0.45,
      dx: -4.2,
      dy: 2.6,
      speed: 6.2,
      alpha: 1.0,
      color: '#F3E5AB',
      isBreaking: false
    };
    if (onWhoosh) onWhoosh(1.2);
  }

  // --- SCENE 10: CONTINUOUS TRACKING SHOT (STARDUST → CRYSTAL → STAR) ---
  startStarConnectionSequence(crystalX, crystalY, onCrystalFlare, onStarBirth, onStarSequenceComplete) {
    this.trackingParticle = {
      x: this.width * 0.5,
      y: -this.height * 0.15,
      targetX: crystalX,
      targetY: crystalY,
      active: true,
      stage: 'DOWNWARD'
    };

    this.onCrystalFlare = onCrystalFlare;
    this.onStarBirth = onStarBirth;
    this.onStarSequenceComplete = onStarSequenceComplete;
  }

  spawnMeteor(config) {
    this.meteors.push({
      x: config.x,
      y: config.y,
      dx: config.dx,
      dy: config.dy,
      length: config.length,
      speed: config.speed,
      color: config.color,
      width: config.width,
      alpha: 1.0,
      headX: config.x,
      headY: config.y
    });
  }

  clearTimers() {
    this.scene07Timers.forEach(t => clearTimeout(t));
    this.scene07Timers = [];
    if (this.showerTimer) clearTimeout(this.showerTimer);
  }

  update() {
    if (this.cloudIlluminateFactor > 0) this.cloudIlluminateFactor *= 0.92;

    // 1. Standard Meteors
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      const m = this.meteors[i];
      m.headX += m.dx * (m.speed / 5);
      m.headY += m.dy * (m.speed / 5);
      m.alpha -= 0.015;
      if (m.alpha <= 0) this.meteors.splice(i, 1);
    }

    // 2. Special Golden Meteor (Scene 09)
    if (this.specialMeteor) {
      const sm = this.specialMeteor;
      if (!sm.isBreaking) {
        sm.x += sm.dx * sm.speed;
        sm.y += sm.dy * sm.speed;
        sm.speed *= 0.975;
        if (sm.speed < 0.6) {
          sm.isBreaking = true;
          for (let k = 0; k < 50; k++) {
            const angle = Math.random() * Math.PI * 2;
            const spd = 0.5 + Math.random() * 2.5;
            this.goldenParticles.push({
              x: sm.x,
              y: sm.y,
              dx: Math.cos(angle) * spd,
              dy: Math.sin(angle) * spd,
              size: 1.2 + Math.random() * 2.0,
              alpha: 1.0
            });
          }
        }
      } else {
        sm.alpha -= 0.04;
        if (sm.alpha <= 0) this.specialMeteor = null;
      }
    }

    // 3. Tracking Particle for Continuous Shot (Scene 10)
    if (this.trackingParticle.active) {
      const tp = this.trackingParticle;

      if (tp.stage === 'DOWNWARD') {
        // Particle moves down to crystal
        tp.x += (tp.targetX - tp.x) * 0.05;
        tp.y += (tp.targetY - tp.y) * 0.05;

        const dist = Math.hypot(tp.targetX - tp.x, tp.targetY - tp.y);
        if (dist < 15) {
          tp.stage = 'FLARING';
          if (this.onCrystalFlare) this.onCrystalFlare();

          // After flare, launch star UPWARD
          setTimeout(() => {
            tp.stage = 'UPWARD';
            tp.targetX = this.wishStar.targetX;
            tp.targetY = this.wishStar.targetY;
            if (this.onStarBirth) this.onStarBirth();
          }, 1200);
        }
      } else if (tp.stage === 'UPWARD') {
        // Particle moves UP to sky zenith
        tp.x += (tp.targetX - tp.x) * 0.06;
        tp.y += (tp.targetY - tp.y) * 0.06;

        const dist = Math.hypot(tp.targetX - tp.x, tp.targetY - tp.y);
        if (dist < 20) {
          tp.active = false;
          this.activateWishStar();

          // 2.8s Emotional Hold Pause of fully formed Wish Star & Constellation -> trigger completion callback
          setTimeout(() => {
            if (this.onStarSequenceComplete) {
              this.onStarSequenceComplete();
            }
          }, 2800);
        }
      }
    }

    // 4. Wish Star
    if (this.wishStar.active) {
      this.wishStar.x = this.wishStar.targetX;
      this.wishStar.y = this.wishStar.targetY;
      this.wishStar.size += (this.wishStar.targetSize - this.wishStar.size) * 0.05;
      this.wishStar.alpha = Math.min(1.0, this.wishStar.alpha + 0.02);
      this.wishStar.pulse += 0.03;
    }
  }

  activateWishStar() {
    this.wishStar.active = true;
    this.wishStar.x = this.wishStar.targetX;
    this.wishStar.y = this.wishStar.targetY;
    this.wishStar.alpha = 0.1;
    this.wishStar.size = 0.5;
  }

  draw(ctx) {
    // Standard Meteors
    for (let m of this.meteors) {
      const grad = ctx.createLinearGradient(m.headX, m.headY, m.headX - m.dx * (m.length / 5), m.headY - m.dy * (m.length / 5));
      grad.addColorStop(0, `${m.color}`);
      grad.addColorStop(0.3, `rgba(243, 229, 171, ${(m.alpha * 0.6).toFixed(2)})`);
      grad.addColorStop(1, 'rgba(243, 229, 171, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = m.width;
      ctx.beginPath();
      ctx.moveTo(m.headX, m.headY);
      ctx.lineTo(m.headX - m.dx * (m.length / 5), m.headY - m.dy * (m.length / 5));
      ctx.stroke();
    }

    // Golden Meteor
    if (this.specialMeteor) {
      const sm = this.specialMeteor;
      ctx.fillStyle = `rgba(243, 229, 171, ${sm.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sm.x, sm.y, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Continuous Tracking Golden Particle (Scene 10)
    if (this.trackingParticle.active) {
      const tp = this.trackingParticle;
      const grad = ctx.createRadialGradient(tp.x, tp.y, 2, tp.x, tp.y, 14);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.4, '#F3E5AB');
      grad.addColorStop(1, 'rgba(243, 229, 171, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(tp.x, tp.y, 14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Central Wish Star
    if (this.wishStar.active && this.wishStar.alpha > 0.01) {
      const ws = this.wishStar;
      const pulseFactor = 1 + Math.sin(ws.pulse) * 0.15;
      const r = ws.size * pulseFactor;

      const auraGrad = ctx.createRadialGradient(ws.x, ws.y, r * 0.5, ws.x, ws.y, r * 7);
      auraGrad.addColorStop(0, `rgba(243, 229, 171, ${(ws.alpha * 0.7).toFixed(2)})`);
      auraGrad.addColorStop(0.4, `rgba(243, 229, 171, ${(ws.alpha * 0.25).toFixed(2)})`);
      auraGrad.addColorStop(1, 'rgba(243, 229, 171, 0)');

      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(ws.x, ws.y, r * 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ws.x, ws.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
