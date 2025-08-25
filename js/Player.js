// Player.js
import Bullet from "./Bullet.js";

export default class Player {
  constructor(x, y, width, height, speed) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.speed = speed;
    this.bullets = [];
    this.powerUpActive = false;
  }

  moveLeft() {
    if (this.x > 0) this.x -= this.speed;
  }

  moveRight(canvasWidth) {
    if (this.x + this.width < canvasWidth) this.x += this.speed;
  }

  shoot() {
    if (this.powerUpActive) {
      this.bullets.push(new Bullet(this.x, this.y));
      this.bullets.push(new Bullet(this.x + this.width - 5, this.y));
    } else {
      this.bullets.push(new Bullet(this.x + this.width / 2 - 2, this.y));
    }
  }

  draw(ctx) {
    ctx.fillStyle = "cyan";
    ctx.fillRect(this.x, this.y, this.width, this.height);
    this.bullets.forEach(b => b.draw(ctx));
  }

  update() {
    this.bullets.forEach(b => b.update());
    this.bullets = this.bullets.filter(b => b.y > 0);
  }

  activatePowerUp(duration) {
    this.powerUpActive = true;
    setTimeout(() => { this.powerUpActive = false; }, duration);
  }
}
