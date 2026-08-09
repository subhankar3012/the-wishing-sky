/**
 * Ancient Tree Silhouette, Grassy Hill, Distant Mountains, and Moon
 */
export class TreeAndLandscape {
  constructor() {
    this.width = 0;
    this.height = 0;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
  }

  draw(ctx, cameraY = 0) {
    ctx.save();

    const hillBaseY = this.height * 0.72;

    // 1. Full Moon in Upper Sky
    const moonX = this.width * 0.78;
    const moonY = -this.height * 0.25;

    const moonGrad = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 60);
    moonGrad.addColorStop(0, '#FFFFFF');
    moonGrad.addColorStop(0.2, '#FAF0D7');
    moonGrad.addColorStop(0.6, 'rgba(250, 240, 215, 0.2)');
    moonGrad.addColorStop(1, 'rgba(250, 240, 215, 0)');

    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 60, 0, Math.PI * 2);
    ctx.fill();

    // Moon Disc
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 22, 0, Math.PI * 2);
    ctx.fill();

    // 2. Distant Mountains Silhouette
    ctx.fillStyle = '#060A18';
    ctx.beginPath();
    ctx.moveTo(0, hillBaseY + 60);
    ctx.lineTo(0, hillBaseY - 40);
    ctx.lineTo(this.width * 0.2, hillBaseY - 90);
    ctx.lineTo(this.width * 0.45, hillBaseY - 30);
    ctx.lineTo(this.width * 0.7, hillBaseY - 110);
    ctx.lineTo(this.width * 0.9, hillBaseY - 45);
    ctx.lineTo(this.width, hillBaseY - 80);
    ctx.lineTo(this.width, hillBaseY + 60);
    ctx.closePath();
    ctx.fill();

    // Atmospheric Fog Layer over Mountains
    const fogGrad = ctx.createLinearGradient(0, hillBaseY - 120, 0, hillBaseY);
    fogGrad.addColorStop(0, 'rgba(13, 18, 54, 0)');
    fogGrad.addColorStop(0.5, 'rgba(13, 18, 54, 0.35)');
    fogGrad.addColorStop(1, 'rgba(5, 8, 20, 0.8)');
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, hillBaseY - 120, this.width, 140);

    // 3. Ancient Tree & Main Hill Silhouette
    ctx.fillStyle = '#03050E'; // Deep midnight silhouette

    // Main Grassy Hill Curve
    ctx.beginPath();
    ctx.moveTo(0, this.height * 1.5);
    ctx.lineTo(0, hillBaseY);
    ctx.quadraticCurveTo(this.width * 0.35, hillBaseY - 55, this.width * 0.7, hillBaseY + 15);
    ctx.quadraticCurveTo(this.width * 0.88, hillBaseY + 40, this.width, hillBaseY + 20);
    ctx.lineTo(this.width, this.height * 1.5);
    ctx.closePath();
    ctx.fill();

    // Ancient Tree Trunk & Branches (positioned at width * 0.28)
    const treeX = this.width * 0.28;
    const treeY = hillBaseY - 35;

    ctx.beginPath();
    // Trunk
    ctx.moveTo(treeX - 16, treeY + 40);
    ctx.quadraticCurveTo(treeX - 8, treeY - 40, treeX - 4, treeY - 90);
    ctx.lineTo(treeX + 4, treeY - 90);
    ctx.quadraticCurveTo(treeX + 8, treeY - 40, treeX + 16, treeY + 40);
    ctx.fill();

    // Canopy Foliage
    ctx.beginPath();
    ctx.arc(treeX, treeY - 130, 65, 0, Math.PI * 2);
    ctx.arc(treeX - 45, treeY - 100, 50, 0, Math.PI * 2);
    ctx.arc(treeX + 45, treeY - 100, 50, 0, Math.PI * 2);
    ctx.arc(treeX - 25, treeY - 160, 42, 0, Math.PI * 2);
    ctx.arc(treeX + 25, treeY - 160, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
