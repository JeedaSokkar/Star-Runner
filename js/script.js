import Game from "./Game.js";
import EventBus from "./EventBus.js";

document.addEventListener("DOMContentLoaded", async () => {
  const canvas = document.getElementById("game");
  const game = new Game(canvas);

  let currentLevel = 1;
  const totalLevels = 3;

  try {
    await game.loadLevel(currentLevel); 
    game.start(); 

    EventBus.on("allEnemiesDestroyed", async () => {
      currentLevel++;
      if (currentLevel <= totalLevels) {
        await game.loadLevel(currentLevel);
      } else {
        alert("You completed all levels!");
      }
    });

  } catch (error) {
    console.error("Failed to initialize game:", error);
  }
});

