/**
 * ParticleSystem managing Fireflies, Stardust, Sakura Petals, and Wish Constellation
 */
export class ParticleSystem {
  constructor() {
    this.fireflies = [];
    this.stardust = [];
    this.sakura = [];
    this.constellationPoints = [];
    this.width = 0;
    this.height = 0;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;

    // Fireflies near hill
    this.fireflies = Array.from({ length: Math.min(25, Math.floor(width * 0.025)) }, () => ({
      x: Math.random() * width,
      y: height * 0.7 + Math.random() * (height * 0.28),
      size: 1.2 + Math.random() * 1.5,
      alpha: Math.random(),
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.2,
      pulseSpeed: 0.02 + Math.random() * 0.03
    }));

    // Floating Stardust
    this.stardust = Array.from({ length: Math.min(60, Math.floor(width * 0.05)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 1.5 - height * 0.5,
      size: 0.8 + Math.random() * 1.2,
      alpha: 0.2 + Math.random() * 0.5,
      speedY: -0.15 - Math.random() * 0.25,
      speedX: (Math.random() - 0.5) * 0.15
    }));

    // Occasional Sakura Petals
    this.sakura = Array.from({ length: Math.min(12, Math.floor(width * 0.012)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height - height * 0.2,
      size: 3 + Math.random() * 2.5,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      speedX: 0.2 + Math.random() * 0.4,
      speedY: 0.15 + Math.random() * 0.35,
      alpha: 0.25 + Math.random() * 0.4
    }));
  }

  update() {
    // 1. Update Fireflies
    for (let f of this.fireflies) {
      f.x += f.speedX;
      f.y += f.speedY;
      f.alpha += Math.sin(Date.now() * f.pulseSpeed) * 0.015;
      f.alpha = Math.max(0.1, Math.min(0.85, f.alpha));

      if (f.x < 0) f.x = this.width;
      if (f.x > this.width) f.x = 0;
    }

    // 2. Update Stardust
    for (let s of this.stardust) {
      s.y += s.speedY;
      s.x += s.speedX;
      if (s.y < -this.height * 0.5) {
        s.y = this.height * 1.2;
        s.x = Math.random() * this.width;
      }
    }

    // 3. Update Sakura
    for (let p of this.sakura) {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotSpeed;
      if (p.x > this.width + 20 || p.y > this.height + 20) {
        p.x = -20;
        p.y = Math.random() * this.height * 0.5 - 50;
      }
    }
  }

  drawFireflies(ctx, cameraY = 0) {
    if (cameraY > 250) return; // Fade out fireflies when looking high up in the sky

    const fadeFactor = Math.max(0, 1 - cameraY / 250);

    for (let f of this.fireflies) {
      const renderAlpha = (f.alpha * fadeFactor).toFixed(2);
      if (renderAlpha <= 0) continue;

      // Inner point
      ctx.fillStyle = `rgba(243, 229, 171, ${renderAlpha})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
      ctx.fill();

      // Soft glow
      ctx.fillStyle = `rgba(243, 229, 171, ${(renderAlpha * 0.25).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawStardust(ctx) {
    for (let s of this.stardust) {
      ctx.fillStyle = `rgba(243, 229, 171, ${s.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawSakura(ctx) {
    for (let p of this.sakura) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = `rgba(253, 240, 237, ${p.alpha.toFixed(2)})`; // Soft blush pink

      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Abstract constellation geometry appearing around Wish Star
  drawWishConstellation(ctx, starX, starY, opacity = 0) {
    if (opacity <= 0.01) return;

    ctx.save();
    ctx.globalAlpha = opacity;

    // Generate constellation nodes once centered around star
    if (this.constellationPoints.length === 0) {
      const angles = [0, 0.9, 1.8, 2.7, 3.8, 4.9, 5.7];
      const dists = [70, 110, 85, 130, 95, 120, 75];
      this.constellationPoints = angles.map((a, i) => ({
        x: Math.cos(a) * dists[i],
        y: Math.sin(a) * dists[i],
        size: 1.5 + (i % 3) * 0.8
      }));
    }

    // Draw connecting gold-white geometric lines
    ctx.strokeStyle = 'rgba(243, 229, 171, 0.25)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();

    for (let i = 0; i < this.constellationPoints.length; i++) {
      const pt1 = this.constellationPoints[i];
      const pt2 = this.constellationPoints[(i + 1) % this.constellationPoints.length];

      ctx.moveTo(starX + pt1.x, starY + pt1.y);
      ctx.lineTo(starX + pt2.x, starY + pt2.y);
      
      // Connect to central star
      if (i % 2 === 0) {
        ctx.moveTo(starX, starY);
        ctx.lineTo(starX + pt1.x, starY + pt1.y);
      }
    }
    ctx.stroke();

    // Draw constellation star nodes
    ctx.fillStyle = '#F3E5AB';
    for (let pt of this.constellationPoints) {
      ctx.beginPath();
      ctx.arc(starX + pt.x, starY + pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
