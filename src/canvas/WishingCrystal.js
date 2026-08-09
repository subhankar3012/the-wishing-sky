/**
 * Physical Wishing Crystal embedded atop river stone with runic engraving "MAKE A WISH"
 */
export class WishingCrystal {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.isLit = false;
    this.pulsePhase = 0;
    this.glowAlpha = 0.2;
    this.targetGlowAlpha = 0.2;
    this.flareIntensity = 0;
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  activateGlow() {
    this.isLit = true;
    this.targetGlowAlpha = 0.9;
  }

  triggerFlare() {
    this.flareIntensity = 1.0;
  }

  update() {
    this.pulsePhase += 0.035;
    this.glowAlpha += (this.targetGlowAlpha - this.glowAlpha) * 0.06;

    if (this.flareIntensity > 0) {
      this.flareIntensity *= 0.93; // Decay flare burst
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);

    const pulse = Math.sin(this.pulsePhase) * 0.15;
    const currentAlpha = (this.glowAlpha + pulse).toFixed(2);

    // 1. River Stone Base
    ctx.fillStyle = '#1A1E2E';
    ctx.beginPath();
    ctx.ellipse(0, 18, 32, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Engraved Runic Text "MAKE A WISH" on Stone Base
    ctx.font = "300 9px 'Cormorant Garamond', Georgia, serif";
    ctx.fillStyle = `rgba(243, 229, 171, ${(this.glowAlpha * 0.85).toFixed(2)})`;
    ctx.textAlign = 'center';
    ctx.fillText("✦ MAKE A WISH ✦", 0, 22);

    // 3. Radial Glow Aura around Crystal
    if (this.glowAlpha > 0.1) {
      const r = 35 + this.glowAlpha * 35;
      const glowGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, r);
      glowGrad.addColorStop(0, `rgba(243, 229, 171, ${currentAlpha})`);
      glowGrad.addColorStop(0.5, `rgba(243, 229, 171, ${(currentAlpha * 0.4).toFixed(2)})`);
      glowGrad.addColorStop(1, 'rgba(243, 229, 171, 0)');

      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(0, -5, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Semi-transparent Quartz Crystal Prisms
    ctx.strokeStyle = '#F3E5AB';
    ctx.lineWidth = 1.5;

    // Center Main Prism
    const crystalGrad = ctx.createLinearGradient(0, -32, 0, 10);
    crystalGrad.addColorStop(0, `rgba(255, 255, 255, ${(this.glowAlpha * 0.95).toFixed(2)})`);
    crystalGrad.addColorStop(0.6, `rgba(243, 229, 171, ${(this.glowAlpha * 0.7).toFixed(2)})`);
    crystalGrad.addColorStop(1, 'rgba(80, 70, 50, 0.4)');

    ctx.fillStyle = crystalGrad;
    ctx.beginPath();
    ctx.moveTo(0, -32);  // Peak
    ctx.lineTo(12, -10);  // Right shoulder
    ctx.lineTo(8, 10);   // Right base
    ctx.lineTo(-8, 10);  // Left base
    ctx.lineTo(-12, -10); // Left shoulder
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Side Cluster Small Crystals
    ctx.fillStyle = 'rgba(243, 229, 171, 0.5)';
    ctx.beginPath();
    ctx.moveTo(10, -5);
    ctx.lineTo(20, -18);
    ctx.lineTo(22, 10);
    ctx.lineTo(10, 10);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-10, -5);
    ctx.lineTo(-18, -15);
    ctx.lineTo(-20, 10);
    ctx.lineTo(-10, 10);
    ctx.closePath();
    ctx.fill();

    // 5. Powerful Golden Flare Burst (Scene 10)
    if (this.flareIntensity > 0.02) {
      const flareR = 80 * this.flareIntensity;
      const flareGrad = ctx.createRadialGradient(0, -10, 2, 0, -10, flareR);
      flareGrad.addColorStop(0, '#FFFFFF');
      flareGrad.addColorStop(0.3, `rgba(243, 229, 171, ${this.flareIntensity.toFixed(2)})`);
      flareGrad.addColorStop(1, 'rgba(243, 229, 171, 0)');

      ctx.fillStyle = flareGrad;
      ctx.beginPath();
      ctx.arc(0, -10, flareR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  isTouched(worldX, worldY) {
    const dx = worldX - this.x;
    const dy = worldY - this.y;
    return (dx * dx + dy * dy) <= (50 * 50); // 50px tap radius
  }
}
