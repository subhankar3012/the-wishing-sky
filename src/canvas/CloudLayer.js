/**
 * Atmospheric Translucent Drifting Clouds
 */
export class CloudLayer {
  constructor() {
    this.clouds = [];
    this.width = 0;
    this.height = 0;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
    this.clouds = [
      { x: width * 0.1, y: height * 0.1, scale: width * 0.45, speed: 0.15, alpha: 0.08 },
      { x: width * 0.6, y: -height * 0.1, scale: width * 0.55, speed: 0.1, alpha: 0.06 },
      { x: width * 0.3, y: height * 0.35, scale: width * 0.4, speed: 0.18, alpha: 0.07 },
      { x: width * 0.75, y: height * 0.4, scale: width * 0.5, speed: 0.12, alpha: 0.05 }
    ];
  }

  update() {
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.x += c.speed;
      if (c.x - c.scale > this.width) {
        c.x = -c.scale;
      }
    }
  }

  draw(ctx, illuminateFactor = 0) {
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      const grad = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, c.scale);
      
      const currentAlpha = c.alpha + (illuminateFactor * 0.08);
      // Soft champagne-violet moonlight cloud blend
      grad.addColorStop(0, `rgba(20, 26, 60, ${currentAlpha.toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(14, 18, 45, ${(currentAlpha * 0.6).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(5, 8, 20, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
