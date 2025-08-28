import Phaser from "phaser";

export class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super({ key: "GameScene" });
  }

  preload(): void {
    // Crear un sprite simple para el jugador
    this.load.image(
      "player",
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjZTc0YzNjIi8+Cjwvc3ZnPgo="
    );
    this.load.image(
      "ground",
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjMmVjYzQwIi8+Cjwvc3ZnPgo="
    );
  }

  create(): void {
    const { width, height } = this.cameras.main;

    // Crear plataformas
    const platforms = this.physics.add.staticGroup();
    platforms
      .create(width / 2, height - 16, "ground")
      .setScale(width / 32, 1)
      .refreshBody();
    platforms
      .create(400, 450, "ground")
      .setScale(200 / 32, 1)
      .refreshBody();
    platforms
      .create(50, 350, "ground")
      .setScale(200 / 32, 1)
      .refreshBody();
    platforms
      .create(750, 350, "ground")
      .setScale(200 / 32, 1)
      .refreshBody();

    // Crear jugador
    this.player = this.physics.add.sprite(100, 450, "player");
    this.player.setBounce(0.5);
    this.player.setCollideWorldBounds(true);

    // Colisión jugador con plataformas
    this.physics.add.collider(this.player, platforms);

    // Controles
    this.cursors = this.input.keyboard!.createCursorKeys();

    // Instrucciones
    this.add
      .text(16, 16, "Usa las flechas para moverte. ESC para volver al menú.", {
        fontSize: "16px",
        color: "#ffffff",
      })
      .setScrollFactor(0);

    // Tecla ESC para volver al menú
    this.input.keyboard!.on("keydown-ESC", () => {
      this.scene.start("MenuScene");
    });
  }

  update(): void {
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-160);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(160);
    } else {
      this.player.setVelocityX(0);
    }

    if (this.cursors.up.isDown && this.player.body!.touching.down) {
      this.player.setVelocityY(-530);
    }
  }
}
