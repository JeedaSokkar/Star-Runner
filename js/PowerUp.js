
export default class PowerUp {
  constructor(x, y, width = 20, height = 20, type = "doubleShoot", duration = 5000) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.type = type;
    this.duration = duration;
    this.collected = false;
    this.speed = 2;
  }

  update() {
    this.y += this.speed;
  }

  draw(ctx) {
    if (this.collected) return;
    ctx.fillStyle = "gold";
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  activate(player) {
    if (this.type === "doubleShoot") {
      player.activatePowerUp(this.duration);
    }
    this.collected = true;
  }

  isColliding(player) {
    return (
      player.x < this.x + this.width &&
      player.x + player.width > this.x &&
      player.y < this.y + this.height &&
      player.y + player.height > this.y
    );
  }
}
