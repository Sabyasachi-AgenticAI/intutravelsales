// Bundles src/widget.js (+ livekit-client) into one self-contained file.
import { build } from 'esbuild';
import { mkdirSync } from 'node:fs';
import { readFileSync } from 'node:fs';
import { gzipSync as gz } from 'node:zlib';

mkdirSync('dist', { recursive: true });
await build({
  entryPoints: ['src/widget.js'],
  outfile: 'dist/intuservice-voice.js',
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  platform: 'browser',
  legalComments: 'none',
  banner: { js: '/* intuService Voice Widget v1.0.0 - https://intuservice.vercel.app */' },
});
const bytes = readFileSync('dist/intuservice-voice.js');
console.log(`dist/intuservice-voice.js  ${(bytes.length / 1024).toFixed(0)} KB  (${(gz(bytes).length / 1024).toFixed(0)} KB gzipped)`);
