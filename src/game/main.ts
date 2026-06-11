import { Game as MainGame } from './scenes/Game';
import { AUTO, Game } from 'phaser';

//  Find out more information about the Game Config at:
//  https://newdocs.phaser.io/docs/3.70.0/Phaser.Types.Core.GameConfig
const config: Phaser.Types.Core.GameConfig = {
  type: AUTO,
  width: 1280,
  height: 720,
  parent: 'game-container',
  backgroundColor: '#F5F5F5',
  scale: {
    width: 1280,
    height: 720,
  },
  physics: {
    default: 'matter',
    matter: {
      debug: false,
    },
  },
  render: {
    antialiasGL: true,
    pixelArt: false,
  },
  canvasStyle: `display: block; width: 100%; height: 100%;`,
  autoFocus: true,
  audio: {
    disableWebAudio: false,
  },
  scene: [MainGame],
};

const StartGame = (parent: string) => {
  const game = new Game({ ...config, parent });

  return game;
};

export default StartGame;