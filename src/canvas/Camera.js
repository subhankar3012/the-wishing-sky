/**
 * Virtual Camera model for smooth cinematic panning, tilting, and zooming.
 */
export class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.zoom = 1.0;
    
    this.targetX = 0;
    this.targetY = 0;
    this.targetZoom = 1.0;
    
    this.ease = 0.035; // Cinematic smooth interpolation speed
  }

  setTarget(y, zoom = 1.0, x = 0) {
    this.targetY = y;
    this.targetZoom = zoom;
    this.targetX = x;
  }

  update() {
    this.x += (this.targetX - this.x) * this.ease;
    this.y += (this.targetY - this.y) * this.ease;
    this.zoom += (this.targetZoom - this.zoom) * this.ease;
  }

  apply(ctx, width, height) {
    ctx.save();
    // Center-origin scaling and vertical tilt translation
    ctx.translate(width / 2, height / 2);
    ctx.scale(this.zoom, this.zoom);
    ctx.translate(-width / 2 - this.x, -height / 2 + this.y);
  }

  restore(ctx) {
    ctx.restore();
  }
}
