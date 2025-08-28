import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  preload(): void {
    // Cargar assets del menú
  }

  create(): void {
    const { width, height } = this.cameras.main;

    // Título del juego
    this.add
      .text(width / 2, height / 3, 'Mi Juego Phaser', {
        fontSize: '48px',
        color: '#ffffff',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    // Botón de inicio
    const startButton = this.add
      .text(width / 2, height / 2, 'Comenzar Juego', {
        fontSize: '32px',
        color: '#ffffff',
        backgroundColor: '#e74c3c',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    startButton.on('pointerdown', () => {
      this.scene.start('GameScene');
    });

    startButton.on('pointerover', () => {
      startButton.setStyle({ backgroundColor: '#c0392b' });
    });

    startButton.on('pointerout', () => {
      startButton.setStyle({ backgroundColor: '#e74c3c' });
    });
  }
}