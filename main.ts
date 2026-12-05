const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The joke: tourists come for Bali, but it's the rendang-for-breakfast hospitality that makes them stay.
const text = 'Indonesia: 17,000 islands where breakfast is rendang, the volcanoes wear sunrise like a crown, and strangers will feed you before they ask your name \u2014 come for Bali, stay because nowhere else feels this alive.';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n', 'utf8');
