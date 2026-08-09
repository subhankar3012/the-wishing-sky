/**
 * Physical Birthday Stationery Letter unfolding inside warm lantern light
 */
export class BirthdayLetter {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.openProgress = 0;
    this.targetOpenProgress = 0;
    this.isOpen = false;
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  open() {
    this.isOpen = true;
    this.targetOpenProgress = 1.0;
  }

  close() {
    this.isOpen = false;
    this.targetOpenProgress = 0.0;
  }

  update() {
    this.openProgress += (this.targetOpenProgress - this.openProgress) * 0.05;
  }

  draw(ctx, width, height) {
    if (this.openProgress < 0.01) return;

    ctx.save();
    // Center of screen when opened
    ctx.translate(this.x, this.y);

    const progress = this.openProgress;
    
    // Physical Card Dimensions (occupying ~60-70% mobile viewport)
    const cardW = Math.min(width * 0.72, 420) * progress;
    const cardH = Math.min(height * 0.45, 260) * progress;

    if (cardW <= 10) {
      ctx.restore();
      return;
    }

    // 1. Soft Warm Radial Glow Behind Card
    const glowGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, cardW * 0.85);
    glowGrad.addColorStop(0, 'rgba(255, 235, 175, 0.4)');
    glowGrad.addColorStop(0.6, 'rgba(243, 229, 171, 0.15)');
    glowGrad.addColorStop(1, 'rgba(243, 229, 171, 0)');

    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(0, 0, cardW * 0.85, 0, Math.PI * 2);
    ctx.fill();

    // 2. Vintage Cream Stationery Paper
    ctx.fillStyle = '#FAF4E6'; // Cream Ivory Paper
    ctx.strokeStyle = '#D4C49A'; // Gold Foil Border Line
    ctx.lineWidth = 1.5;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;

    // Rounded rectangle card
    ctx.beginPath();
    ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, 12);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Inset Decorative Gold Foil Border Line
    ctx.strokeStyle = 'rgba(184, 164, 126, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(-cardW / 2 + 10, -cardH / 2 + 10, cardW - 20, cardH - 20, 8);
    ctx.stroke();

    // 3. Handwritten Birthday Message Calligraphy for Priyanka
    if (progress > 0.8) {
      const alpha = ((progress - 0.8) / 0.2).toFixed(2);
      ctx.fillStyle = `rgba(30, 24, 16, ${alpha})`; // Deep sepia ink
      ctx.textAlign = 'center';

      // Title Line
      ctx.font = "400 clamp(1.4rem, 4vw, 2.1rem) 'Cormorant Garamond', Georgia, serif";
      ctx.fillText("Happy Birthday, Priyanka.", 0, -cardH * 0.18);

      // Decorative Sparkle Icon
      ctx.font = "12px sans-serif";
      ctx.fillStyle = `rgba(212, 175, 55, ${alpha})`;
      ctx.fillText("✦  ✧  ✦", 0, -cardH * 0.04);

      // Subtitle Line
      ctx.font = "300 clamp(0.95rem, 2.5vw, 1.25rem) 'Cormorant Garamond', Georgia, serif";
      ctx.fillStyle = `rgba(45, 36, 24, ${alpha})`;
      ctx.fillText("Whatever you wished for tonight,", 0, cardH * 0.14);
      ctx.fillText("I hope it finds its way to you.", 0, cardH * 0.28);
    }

    ctx.restore();
  }

  isTouched(worldX, worldY, cardW, cardH) {
    if (!this.isOpen || this.openProgress < 0.8) return false;
    const dx = Math.abs(worldX - this.x);
    const dy = Math.abs(worldY - this.y);
    return dx <= (cardW / 2) && dy <= (cardH / 2);
  }
}
