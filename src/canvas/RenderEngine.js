import { CameraController } from './CameraController';
import { Lantern } from './Lantern';
import { WishingCrystal } from './WishingCrystal';
import { BirthdayLetter } from './BirthdayLetter';
import { TreeAndLandscape } from './TreeAndLandscape';
import { StarField } from './StarField';
import { CloudLayer } from './CloudLayer';
import { ParticleSystem } from './ParticleSystem';
import { MeteorSystem } from './MeteorSystem';
import { WISH_SCENE_STATES, WISH_SCENE_CONFIG } from '../story/wishSceneStates';

export class RenderEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });

    this.camera = new CameraController();
    this.lantern = new Lantern();
    this.crystal = new WishingCrystal();
    this.letter = new BirthdayLetter();
    this.landscape = new TreeAndLandscape();
    this.starField = new StarField();
    this.cloudLayer = new CloudLayer();
    this.particleSystem = new ParticleSystem();
    this.meteorSystem = new MeteorSystem();

    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.animationId = null;

    this.fps = 60;
    this.frameCount = 0;
    this.lastFpsUpdate = Date.now();
    this.lowPerformanceMode = false;

    this.currentScene = WISH_SCENE_STATES.SCENE_1_LANTERN;
    this.constellationOpacity = 0;

    this.resize = this.resize.bind(this);
    this.render = this.render.bind(this);
    this.handleCanvasClick = this.handleCanvasClick.bind(this);

    window.addEventListener('resize', this.resize);
    window.addEventListener('orientationchange', this.resize);
    document.addEventListener('fullscreenchange', this.resize);
    document.addEventListener('webkitfullscreenchange', this.resize);

    this.canvas.addEventListener('click', this.handleCanvasClick);
    this.canvas.addEventListener('touchstart', this.handleCanvasClick, { passive: true });

    this.resize();
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.ctx.scale(this.dpr, this.dpr);

    const hillBaseY = this.height * 0.65;
    this.lantern.setPosition(this.width * 0.58, hillBaseY);
    this.crystal.setPosition(this.width * 0.28, hillBaseY + 15);
    this.letter.setPosition(this.width * 0.5, this.height * 0.5);

    this.starField.resize(this.width, this.height, this.lowPerformanceMode);
    this.cloudLayer.resize(this.width, this.height);
    this.landscape.resize(this.width, this.height);
    this.particleSystem.resize(this.width, this.height);
    this.meteorSystem.resize(this.width, this.height);
  }

  setScene(sceneState, callbacks = {}) {
    this.currentScene = sceneState;
    const config = WISH_SCENE_CONFIG[sceneState] || {};

    if (config.cameraY !== undefined) {
      this.camera.setTarget(config.cameraY, config.cameraZoom || 1.0);
    }

    if (sceneState === WISH_SCENE_STATES.SCENE_1_LANTERN) {
      // Arrival lantern
    } else if (sceneState === WISH_SCENE_STATES.SCENE_2_CRYSTAL) {
      this.lantern.lightUp();
    } else if (sceneState === WISH_SCENE_STATES.WISH_MOMENT) {
      this.crystal.activateGlow();
    } else if (sceneState === WISH_SCENE_STATES.SCENE_4_FIRST_METEORS) {
      this.meteorSystem.startFirstMeteorScene(callbacks.onMeteorWhoosh);
    } else if (sceneState === WISH_SCENE_STATES.SCENE_5_METEOR_SHOWER) {
      this.meteorSystem.startMeteorShower(callbacks.onMeteorWhoosh);
    } else if (sceneState === WISH_SCENE_STATES.GOLDEN_METEOR) {
      this.meteorSystem.startSpecialMeteor(callbacks.onMeteorWhoosh);
    } else if (sceneState === WISH_SCENE_STATES.SCENE_6_WISH_STAR) {
      this.meteorSystem.startStarConnectionSequence(
        this.crystal.x,
        this.crystal.y,
        () => {
          this.crystal.triggerFlare();
          if (callbacks.onCrystalFlare) callbacks.onCrystalFlare();
        },
        () => {
          if (callbacks.onStarBirth) callbacks.onStarBirth();
        },
        () => {
          // Camera glides down to hill & lantern
          this.camera.setTarget(0, 1.1, 0, 0.03);
          this.lantern.setMiniWishStar(true);
          if (callbacks.onCompleteWishStar) callbacks.onCompleteWishStar();
        }
      );
    }
  }

  openBirthdayLetter() {
    this.lantern.openDoor();
    this.letter.open();
    this.camera.setTarget(-10, 1.6, 0, 0.05);
  }

  resetExperienceState() {
    this.crystal.glowAlpha = 0.2;
    this.crystal.targetGlowAlpha = 0.2;
    this.lantern.closeDoor();
    this.lantern.setMiniWishStar(false);
    this.letter.close();
    this.meteorSystem.wishStar.active = false;
    this.meteorSystem.clearTimers();
    this.camera.setTarget(0, 1.0, 0, 0.04);
  }

  getObjectScreenPos(objectType) {
    let worldX = this.width * 0.5;
    let worldY = this.height * 0.5;

    if (objectType === 'LANTERN') {
      worldX = this.lantern.x;
      worldY = this.lantern.y - 45;
    } else if (objectType === 'CRYSTAL') {
      worldX = this.crystal.x;
      worldY = this.crystal.y - 35;
    } else if (objectType === 'LETTER') {
      worldX = this.letter.x;
      worldY = this.letter.y;
    }

    return this.camera.worldToScreen(worldX, worldY, this.width, this.height);
  }

  handleCanvasClick(e) {
    if (!this.onObjectTouchHandler) return;

    const rect = this.canvas.getBoundingClientRect();
    const touchX = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const touchY = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;

    const cx = this.width / 2;
    const cy = this.height / 2;

    const worldX = (touchX - cx) / this.camera.zoom + cx + this.camera.x;
    const worldY = (touchY - cy) / this.camera.zoom + cy - this.camera.y;

    if (this.currentScene === WISH_SCENE_STATES.SCENE_1_LANTERN && this.lantern.isTouched(worldX, worldY)) {
      this.onObjectTouchHandler('LANTERN');
    } else if (this.currentScene === WISH_SCENE_STATES.SCENE_2_CRYSTAL && this.crystal.isTouched(worldX, worldY)) {
      this.onObjectTouchHandler('CRYSTAL');
    }
  }

  start() {
    if (!this.animationId) {
      this.animationId = requestAnimationFrame(this.render);
    }
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  render(timestamp) {
    const time = timestamp * 0.001;

    this.frameCount++;
    const now = Date.now();
    if (now - this.lastFpsUpdate >= 1000) {
      this.fps = this.frameCount;
      this.frameCount = 0;
      this.lastFpsUpdate = now;

      if (this.fps < 40 && !this.lowPerformanceMode) {
        this.lowPerformanceMode = true;
        this.starField.resize(this.width, this.height, true);
      }
    }

    if (this.currentScene === WISH_SCENE_STATES.SCENE_6_WISH_STAR && this.meteorSystem.trackingParticle.active) {
      const tp = this.meteorSystem.trackingParticle;
      if (tp.stage === 'DOWNWARD') {
        this.camera.setTarget(-80, 1.25, 0, 0.06);
      } else if (tp.stage === 'UPWARD') {
        this.camera.setTarget(450, 1.25, 0, 0.06);
      }
    }

    this.camera.update();

    const bgGrad = this.ctx.createLinearGradient(0, 0, 0, this.height);
    bgGrad.addColorStop(0, '#050814');
    bgGrad.addColorStop(0.5, '#0A0F24');
    bgGrad.addColorStop(1, '#0D1236');
    this.ctx.fillStyle = bgGrad;
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.camera.apply(this.ctx, this.width, this.height);

    this.starField.update(time);
    this.starField.draw(this.ctx, this.camera.y);

    this.cloudLayer.update();
    this.cloudLayer.draw(this.ctx, this.meteorSystem.cloudIlluminateFactor);

    this.landscape.draw(this.ctx, this.camera.y);

    this.lantern.update();
    this.lantern.draw(this.ctx);

    this.crystal.update();
    this.crystal.draw(this.ctx);

    this.meteorSystem.update();
    this.meteorSystem.draw(this.ctx);

    if ([WISH_SCENE_STATES.SCENE_6_WISH_STAR].includes(this.currentScene)) {
      this.constellationOpacity = Math.min(1.0, this.constellationOpacity + 0.015);
    } else {
      this.constellationOpacity = Math.max(0.0, this.constellationOpacity - 0.02);
    }
    this.particleSystem.drawWishConstellation(
      this.ctx,
      this.meteorSystem.wishStar.targetX,
      this.meteorSystem.wishStar.targetY,
      this.constellationOpacity
    );

    this.particleSystem.update();
    this.particleSystem.drawFireflies(this.ctx, this.camera.y);
    this.particleSystem.drawStardust(this.ctx);

    this.letter.update();
    this.letter.draw(this.ctx, this.width, this.height);

    this.camera.restore(this.ctx);

    this.animationId = requestAnimationFrame(this.render);
  }

  destroy() {
    this.stop();
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('orientationchange', this.resize);
    document.removeEventListener('fullscreenchange', this.resize);
    document.removeEventListener('webkitfullscreenchange', this.resize);

    this.canvas.removeEventListener('click', this.handleCanvasClick);
    this.canvas.removeEventListener('touchstart', this.handleCanvasClick);
  }
}
