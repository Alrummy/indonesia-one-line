// Entry angle: travelers come for Bali and stay for Indonesia's everyday warmth — rendang at dawn,
// volcano sunrises, and strangers who feed you before asking your name.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const OUTPUT_FILENAME = 'entry.txt';
// Angle: tourists arrive for Bali, but the all-day rendang-and-hospitality culture is what keeps them.
const ENTRY_TEXT =
  'Indonesia: 17,000 islands where breakfast is rendang, the volcanoes wear sunrise like a crown, ' +
  'and strangers will feed you before they ask your name — come for Bali, stay because nowhere else feels this alive.';

function resolveOutputDirectory() {
  return process.env.MAKEFUN_OUTPUT_DIR || '/output';
}

function writeEntry() {
  const destinationDirectory = resolveOutputDirectory();
  fs.mkdirSync(destinationDirectory, { recursive: true });
  const destinationFile = path.join(destinationDirectory, OUTPUT_FILENAME);
  fs.writeFileSync(destinationFile, ENTRY_TEXT + '\n', { encoding: 'utf8' });
}

writeEntry();
