/**
 * StarField with Adaptive Density, Twinkle Dynamics, and Milky Way Haze
 */
export class StarField {
  constructor() {
    this.stars = [];
    this.width = 0;
    this.height = 0;
    this.densityTier = 'DESKTOP';
    this.targetStarCount = 1800;
  }

  resize(width, height, lowPerformance = false) {
    this.width = width;
    this.height = height;
    
    // Determine target star count adaptively based on resolution & performance
    if (lowPerformance) {
      this.targetStarCount = Math.min(500, Math.floor(width * 0.4));
    } else if (width > 1024) {
      this.targetStarCount = Math.floor(1500 + Math.random() * 500);
    } else if (width > 768) {
      this.targetStarCount = Math.floor(900 + Math.random() * 400);
    } else {
      this.targetStarCount = Math.floor(500 + Math.random() * 300);
    }

    this.generateStars();
  }

  generateStars() {
    this.stars = [];
    const colors = [
      'rgba(243, 229, 171, ', // Champagne Gold
      'rgba(234, 239, 251, ', // Moonlight White
      'rgba(212, 197, 249, ', // Soft Violet
      'rgba(255, 255, 255, '  // Pure White
    ];

    // Generate stars across extended canvas area for vertical camera tilt
    const extendedHeight = this.height * 2.5;

    for (let i = 0; i < this.targetStarCount; i++) {
      const isImportant = i < 30; // 30 special slightly larger glowing stars
      const colorBase = colors[Math.floor(Math.random() * colors.length)];
      
      this.stars.push({
        x: Math.random() * this.width,
        y: (Math.random() * extendedHeight) - (this.height * 0.8),
        size: isImportant ? (1.5 + Math.random() * 1.8) : (0.4 + Math.random() * 1.2),
        baseAlpha: isImportant ? (0.7 + Math.random() * 0.25) : (0.2 + Math.random() * 0.6),
        alpha: 0.5,
        twinkleSpeed: 0.008 + Math.random() * 0.025,
        twinklePhase: Math.random() * Math.PI * 2,
        colorBase,
        isImportant
      });
    }
  }

  update(time) {
    for (let i = 0; i < this.stars.length; i++) {
      const star = this.stars[i];
      // Smooth sinusoidal twinkling
      const sinVal = Math.sin(time * star.twinkleSpeed + star.twinklePhase);
      star.alpha = Math.max(0.1, star.baseAlpha + sinVal * 0.25);
    }
  }

  draw(ctx, cameraY = 0) {
    // 1. Draw Deep Milky Way / Nebulae atmospheric glow
    const nebulaGrad = ctx.createRadialGradient(
      this.width * 0.5, -this.height * 0.2, 50,
      this.width * 0.5, -this.height * 0.2, this.width * 0.8
    );
    nebulaGrad.addColorStop(0, 'rgba(18, 11, 46, 0.4)');  // Deep Violet core
    nebulaGrad.addColorStop(0.5, 'rgba(13, 18, 54, 0.25)'); // Indigo
    nebulaGrad.addColorStop(1, 'rgba(5, 8, 20, 0)');

    ctx.fillStyle = nebulaGrad;
    ctx.fillRect(0, -this.height, this.width, this.height * 2.5);

    // 2. Draw Stars
    for (let i = 0; i < this.stars.length; i++) {
      const star = this.stars[i];

      // Draw star body
      ctx.fillStyle = `${star.colorBase}${star.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();

      // Soft glow for important stars
      if (star.isImportant && star.alpha > 0.6) {
        ctx.fillStyle = `rgba(243, 229, 171, ${(star.alpha * 0.2).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}
