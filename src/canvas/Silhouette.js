/**
 * Serene Hill & Tree Silhouette Foreground
 */
export class Silhouette {
  constructor() {
    this.width = 0;
    this.height = 0;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
  }

  draw(ctx, opacity = 1.0) {
    if (opacity <= 0.01) return;

    ctx.save();
    ctx.globalAlpha = opacity;

    const basePosY = this.height * 0.88;

    // Deep midnight hill gradient
    const hillGrad = ctx.createLinearGradient(0, basePosY, 0, this.height);
    hillGrad.addColorStop(0, '#060A1A');
    hillGrad.addColorStop(1, '#02040B');

    // 1. Draw Far Gentle Hill
    ctx.fillStyle = hillGrad;
    ctx.beginPath();
    ctx.moveTo(0, this.height);
    ctx.lineTo(0, basePosY + 30);
    ctx.quadraticCurveTo(this.width * 0.35, basePosY - 35, this.width * 0.7, basePosY + 20);
    ctx.quadraticCurveTo(this.width * 0.88, basePosY + 45, this.width, basePosY + 15);
    ctx.lineTo(this.width, this.height);
    ctx.closePath();
    ctx.fill();

    // 2. Draw Near Intimate Hill
    ctx.fillStyle = '#03050E';
    ctx.beginPath();
    ctx.moveTo(0, this.height);
    ctx.lineTo(0, basePosY + 60);
    ctx.quadraticCurveTo(this.width * 0.25, basePosY + 5, this.width * 0.55, basePosY + 50);
    ctx.quadraticCurveTo(this.width * 0.8, basePosY + 85, this.width, basePosY + 40);
    ctx.lineTo(this.width, this.height);
    ctx.closePath();
    ctx.fill();

    // 3. Draw Subtle Tree Silhouette on Hill
    const treeX = this.width * 0.22;
    const treeY = basePosY + 12;

    ctx.fillStyle = '#02040A';
    // Trunk
    ctx.fillRect(treeX - 3, treeY - 25, 6, 28);
    // Tree Canopy Foliage Circles
    ctx.beginPath();
    ctx.arc(treeX, treeY - 45, 22, 0, Math.PI * 2);
    ctx.arc(treeX - 14, treeY - 35, 16, 0, Math.PI * 2);
    ctx.arc(treeX + 14, treeY - 35, 16, 0, Math.PI * 2);
    ctx.arc(treeX, treeY - 60, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
