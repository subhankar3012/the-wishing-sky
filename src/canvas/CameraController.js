/**
 * Virtual Camera Controller with continuous tracking capability
 */
export class CameraController {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.zoom = 1.0;

    this.targetX = 0;
    this.targetY = 0;
    this.targetZoom = 1.0;

    this.ease = 0.04;
  }

  setTarget(y, zoom = 1.0, x = 0, speed = 0.04) {
    this.targetY = y;
    this.targetZoom = zoom;
    this.targetX = x;
    this.ease = speed;
  }

  update() {
    this.x += (this.targetX - this.x) * this.ease;
    this.y += (this.targetY - this.y) * this.ease;
    this.zoom += (this.targetZoom - this.zoom) * this.ease;
  }

  apply(ctx, width, height) {
    ctx.save();
    // Center origin transformation
    ctx.translate(width / 2, height / 2);
    ctx.scale(this.zoom, this.zoom);
    ctx.translate(-width / 2 - this.x, -height / 2 + this.y);
  }

  restore(ctx) {
    ctx.restore();
  }

  // Convert world canvas coordinates to screen pixel coordinates for floating hint overlay
  worldToScreen(worldX, worldY, canvasWidth, canvasHeight) {
    const cx = canvasWidth / 2;
    const cy = canvasHeight / 2;

    // Apply scale & translation
    const screenX = (worldX - cx - this.x) * this.zoom + cx;
    const screenY = (worldY - cy + this.y) * this.zoom + cy;

    return { x: screenX, y: screenY };
  }
}
