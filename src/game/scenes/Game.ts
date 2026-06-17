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

			const slate400 = 0x94a3b8;
			const slate800 = 0x1e293b;
			const platform = this.add.rectangle(x, y, width, 20, slate400);
			platform.setStrokeStyle(3, slate800);
			this.matter.add.gameObject(platform, {
				isStatic: true,
				restitution: 0.5,
			});
			platform.setAngle(angle);
		});

		const ghostRadius = 18;
		const blue400 = 0x60a5fa;
		const blue800 = 0x1e40af;
		const ghostCircle = this.add.circle(0, 0, ghostRadius, blue400);
		ghostCircle.setStrokeStyle(3, blue800);
		const ghostSpoke = this.add.rectangle(0, -ghostRadius / 2, 4, ghostRadius, blue800);
		const ghost = this.add.container(0, 0, [ghostCircle, ghostSpoke]);
		ghost.setAlpha(0.4);
		ghost.setDepth(10);
		ghost.setVisible(false);

		this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
			ghost.setPosition(pointer.x, pointer.y);
			ghost.setVisible(true);
		});

		this.input.on('pointerout', () => {
			ghost.setVisible(false);
		});

		this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
			const radius = 12 + Math.random() * 12;
			const blue400 = 0x60a5fa;
			const blue800 = 0x1e40af;

			const circle = this.add.circle(0, 0, radius, blue400);
			circle.setStrokeStyle(3, blue800);
			const spoke = this.add.rectangle(0, -radius / 2, 4, radius, blue800);
			const ball = this.add.container(pointer.x, pointer.y, [circle, spoke]);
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
