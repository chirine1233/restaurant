// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://le7eart.example', // à remplacer par le vrai domaine
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto', format: 'directory' },
  image: { responsiveStyles: false },
  vite: {
    // Le dépôt contient un autre projet Astro à la racine : on force le tsconfig de ce dossier
    // pour que le résolveur ne remonte pas jusqu'au tsconfig parent.
    // @ts-ignore option Vite 8
    tsconfig: fileURLToPath(new URL('./tsconfig.json', import.meta.url)),
  },
});
