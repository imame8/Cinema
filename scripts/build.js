import { cp, mkdir } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
for (const path of ['index.html', 'search.html', 'movie.html', 'page404.html', '.nojekyll', 'src', 'public']) {
  await cp(path, `dist/${path}`, { recursive: true });
}
await cp('page404.html', 'dist/404.html');
console.log('Version statique créée dans dist/ (sans clé, sans API externe).');
