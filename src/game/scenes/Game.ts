import { Scene } from 'phaser';

export class Game extends Scene {
  constructor() {
    super('Game');
  }

  create() {
    this.cameras.main.setBackgroundColor('#F5F5F5');

    this.matter.world.setBounds(0, 0, this.scale.width, this.scale.height);
    Object.values(this.matter.world.walls).forEach((wall) => {
      if (wall) {
        wall.restitution = 0.8;
      }
    });

    const platforms = [
      { x: 640, y: 360, width: 400, angle: 15 },
      { x: 200, y: 180, width: 250, angle: -20 },
      { x: 1050, y: 220, width: 300, angle: 15 },
      { x: 950, y: 480, width: 280, angle: -15 },
      { x: 300, y: 500, width: 320, angle: 20 },
      { x: 650, y: 640, width: 350, angle: -10 },
    ];

    platforms.forEach(({ x, y, width, angle }) => {
      const platform = this.add.rectangle(x, y, width, 20, 0x4a4a4a);
      this.matter.add.gameObject(platform, {
        isStatic: true,
        restitution: 0.5,
      });
      platform.setAngle(angle);
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const radius = 20;
      const circle = this.add.circle(0, 0, radius, 0x0000ff);
      circle.setStrokeStyle(3, 0x00008b);
      const marker = this.add.rectangle(0, -radius / 2, 4, radius, 0x00008b);
      const ball = this.add.container(pointer.x, pointer.y, [circle, marker]);
      ball.setSize(radius * 2, radius * 2);

      this.matter.add.gameObject(ball, {
        shape: { type: 'circle', radius },
        restitution: 0.8,
        friction: 0.4,
        frictionAir: 0.001,
      });
    });
  }
}
