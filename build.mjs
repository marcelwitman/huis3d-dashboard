import { build } from 'esbuild';
await build({ entryPoints: ['src/card.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', outfile: 'dist/huis3d-card.js', legalComments: 'eof' });
