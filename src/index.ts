// The creatures first, then the card modules; each card registers itself via registerCard.
import './creatures/index';
import './cards/covers';

// eslint-disable-next-line no-console -- the version banner tells users which build Home Assistant loaded.
console.info(`BOBEROPIA-CARDS ${__VERSION__}`);

export {};
