import { useRef } from 'react';
import { PhaserGame, type IRefPhaserGame } from './PhaserGame';

// import { IRefPhaserGame, PhaserGame } from './game/PhaserGame';

function App() {
  //  References to the PhaserGame component (game and scene are exposed)
  const phaserRef = useRef<IRefPhaserGame | null>(null);

  return (
    <div id='app' className='h-screen w-full bg-[#242424] flex flex-col items-center justify-center gap-10 padding-10'>
      <h1 className='text-4xl text-white font-bold'>Phaser 3 + React</h1>
	  <PhaserGame ref={phaserRef} />
    </div>
  );
}

export default App;