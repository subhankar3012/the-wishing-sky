/**
 * Physical Antique Lantern with door open animation, candle flame, paper tag, and letter reveal
 */
export class Lantern {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.width = 44;
    this.height = 70;
    this.isLit = false;
    this.flameScale = 1.0;
    this.lightRadius = 20;
    this.targetLightRadius = 20;
    this.hasMiniWishStar = false;
    this.flickerOffset = Math.random() * 100;

    // Physical Door Opening State
    this.doorAngle = 0; // 0 = closed, 1.2 rad = fully open
    this.targetDoorAngle = 0;
    this.latchOpen = false;
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  lightUp() {
    this.isLit = true;
    this.targetLightRadius = 280;
  }

  setMiniWishStar(active) {
    this.hasMiniWishStar = active;
  }

  openDoor() {
    this.latchOpen = true;
    this.targetDoorAngle = 1.2;
    this.targetLightRadius = 360; // Extra light escapes
  }

  closeDoor() {
    this.latchOpen = false;
    this.targetDoorAngle = 0;
  }

  update() {
    this.lightRadius += (this.targetLightRadius - this.lightRadius) * 0.05;
    this.flickerOffset += 0.08;
    this.flameScale = 0.9 + Math.sin(this.flickerOffset) * 0.15;
    this.doorAngle += (this.targetDoorAngle - this.doorAngle) * 0.06;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);

    const flicker = Math.sin(this.flickerOffset * 1.5) * 4;

    // 1. Radial Light Bloom
    if (this.isLit || this.lightRadius > 30) {
      const r = this.lightRadius + flicker;
      const lightGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, r);
      lightGrad.addColorStop(0, 'rgba(255, 215, 120, 0.55)');
      lightGrad.addColorStop(0.3, 'rgba(243, 229, 171, 0.3)');
      lightGrad.addColorStop(0.7, 'rgba(243, 229, 171, 0.08)');
      lightGrad.addColorStop(1, 'rgba(243, 229, 171, 0)');

      ctx.fillStyle = lightGrad;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Interior Core Light
    if (this.isLit) {
      ctx.fillStyle = '#FFAE33';
      ctx.beginPath();
      ctx.arc(0, 5, 7 * this.flameScale, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFF5CC';
      ctx.beginPath();
      ctx.arc(0, 3, 3.5 * this.flameScale, 0, Math.PI * 2);
      ctx.fill();
    }

    // Miniature Wish Star Replica inside lantern
    if (this.hasMiniWishStar) {
      const starPulse = 1 + Math.sin(Date.now() * 0.005) * 0.2;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, -5, 4 * starPulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(243, 229, 171, 0.85)';
      ctx.beginPath();
      ctx.arc(0, -5, 10 * starPulse, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Lantern Antique Brass Back & Frame
    ctx.strokeStyle = '#6A5638';
    ctx.lineWidth = 2.5;

    // Back Panel
    ctx.fillStyle = 'rgba(25, 20, 14, 0.85)';
    ctx.fillRect(-18, -25, 36, 50);

    // Top Cap & Handle
    ctx.fillStyle = '#4A3B25';
    ctx.beginPath();
    ctx.moveTo(-22, -25);
    ctx.lineTo(0, -38);
    ctx.lineTo(22, -25);
    ctx.closePath();
    ctx.fill();

    // Top Ring Handle
    ctx.strokeStyle = '#8C734B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -44, 7, 0, Math.PI * 2);
    ctx.stroke();

    // 4. Physical Door Panel (Hinged on Left side, opens outward)
    ctx.save();
    ctx.translate(-18, 0); // Pivot hinge at left edge
    ctx.rotate(-this.doorAngle); // Rotates open

    // Door Glass & Frame
    const glassGrad = ctx.createLinearGradient(0, -25, 36, 25);
    glassGrad.addColorStop(0, 'rgba(255, 240, 200, 0.3)');
    glassGrad.addColorStop(1, 'rgba(100, 80, 50, 0.15)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(0, -25, 36, 50);

    ctx.strokeStyle = '#8C734B';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, -25, 36, 50);

    // Latch/Lock Mechanism on Door Edge
    ctx.fillStyle = this.latchOpen ? '#F3E5AB' : '#554228';
    ctx.beginPath();
    ctx.arc(34, 0, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // 5. Handwritten Paper Tag "For you."
    this.drawPaperTag(ctx);

    ctx.restore();
  }

  drawPaperTag(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(200, 180, 140, 0.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(7, -44);
    ctx.lineTo(22, -20);
    ctx.stroke();

    ctx.translate(22, -20);
    ctx.rotate(0.18);

    ctx.fillStyle = '#F4EAD3';
    ctx.strokeStyle = '#B8A47E';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(34, 0);
    ctx.lineTo(34, 18);
    ctx.lineTo(0, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#8C734B';
    ctx.beginPath();
    ctx.arc(3, 9, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "italic 10px 'Cormorant Garamond', Georgia, serif";
    ctx.fillStyle = "#3A2E1E";
    ctx.fillText("For you.", 8, 13);

    ctx.restore();
  }

  isTouched(worldX, worldY) {
    const dx = worldX - this.x;
    const dy = worldY - this.y;
    return (dx * dx + dy * dy) <= (50 * 50);
  }
}
