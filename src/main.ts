import Phaser from "phaser";
import { GameScene } from "@scenes/GameScene";
import { MenuScene } from "@scenes/MenuScene";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  // width: 640,
  // height: 360,
  width: 800,
  height: 600,
  parent: "gameContainer",
  pixelArt: true,
  backgroundColor: "#3498db",
  physics: {
    default: "arcade",
    arcade: {
      gravity: {
        x: 0,
        y: 800,
      },
      debug: false,
    },
  },
  scene: [MenuScene, GameScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
};

const game = new Phaser.Game(config);

export default game;
