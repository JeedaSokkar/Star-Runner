import Enemy from "./Enemy.js";

class EnemyFactory {
  createEnemy(type, x, y) {
    switch(type) {
      case "fast":
        return new Enemy(x, y, 30, 20, 2, "orange");
      case "strong":
        return new Enemy(x, y, 40, 30, 1, "darkred");
      case "big":
        return new Enemy(x, y, 60, 40, 1, "purple");
      default:
        return new Enemy(x, y, 30, 20, 1, "red");
    }
  }
}

export default new EnemyFactory();

