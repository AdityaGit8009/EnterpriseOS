const { copyFile } = require('node:fs/promises');
const path = require('node:path');
const { build } = require('esbuild');

async function main() {
  const root = path.resolve(__dirname, '..');
  const output = path.join(root, 'dist-demo');
  await build({
    entryPoints: [path.join(root, 'src/timeline-demo.tsx')],
    outdir: path.join(output, 'assets'),
    bundle: true,
    minify: true,
    target: 'es2022',
    define: { 'process.env.NODE_ENV': '"production"' },
  });
  await copyFile(path.join(__dirname, 'index.html'), path.join(output, 'index.html'));
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
