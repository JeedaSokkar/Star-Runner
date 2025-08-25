
import Player from "./Player.js";
import PowerUp from "./PowerUp.js";
import EnemyFactory from "./EnemyFactory.js";
import EventBus from "./EventBus.js";
import LevelLoader from "./LevelLoader.js";

export default class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

  
    this.player = new Player(canvas.width / 2 - 20, canvas.height - 40, 40, 20, 10);

   
    this.enemies = [];
    this.powerUps = [];

    this.keys = {};
    this.score = 0;
    this.highScore = parseInt(localStorage.getItem("highScore")) || 0;

    this.initControls();
  }

  initControls() {
    window.addEventListener("keydown", e => {
      this.keys[e.code] = true;
      if (this.keys['Space']) this.player.shoot();
    });
    window.addEventListener("keyup", e => this.keys[e.code] = false);
  }

checkCollisions() {
  this.player.bullets.forEach(bullet => {
    this.enemies.forEach(enemy => {
      if (enemy.alive && enemy.isColliding(bullet)) {
        enemy.alive = false;
        this.score += 10;
        EventBus.emit("enemyDestroyed", enemy);

        if (this.score > this.highScore) {
          this.highScore = this.score;
          localStorage.setItem("highScore", this.highScore);
        }
      }
    });
  });

  
  if (this.enemies.length > 0 && this.enemies.every(e => !e.alive)) {
    EventBus.emit("allEnemiesDestroyed");
  }

  this.powerUps.forEach(powerUp => {
    if (!powerUp.collected && powerUp.isColliding(this.player)) {
      powerUp.activate(this.player);
      EventBus.emit("powerUpCollected", powerUp);
    }
  });
}


  

  update() {
    if (this.keys['ArrowLeft']) this.player.moveLeft();
    if (this.keys['ArrowRight']) this.player.moveRight(this.canvas.width);

    this.player.update();
    this.enemies.forEach(e => e.update());
    this.powerUps.forEach(p => p.update());
    this.checkCollisions();
  }

  drawHUD() {
    document.getElementById("hud").textContent = `Score: ${this.score} | High Score: ${this.highScore}`;
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.player.draw(this.ctx);
    this.enemies.forEach(e => e.draw(this.ctx));
    this.powerUps.forEach(p => p.draw(this.ctx));
    this.drawHUD();
  }

  gameLoop() {
    this.update();
    this.draw();
    requestAnimationFrame(() => this.gameLoop());
  }
async loadLevel(levelNumber) {
  try {
    const levelData = await LevelLoader.loadJSON(`levels/level${levelNumber}.json`);
    this.enemies = levelData.enemies.map(e =>
      EnemyFactory.createEnemy(e.type, e.x, e.y)
    );
    this.powerUps = levelData.powerUps.map(p =>
      new PowerUp(p.x, p.y, p.width, p.height, p.type, p.duration)
    );
  } catch (error) {
    console.error("Error loading level:", error);
  }
}
  start() {

   this.gameLoop();

  
   
  }
}
