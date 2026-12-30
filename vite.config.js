import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The published site lives at https://<account>.github.io/pn-composite/. For a domain of its own, set this to '/'.
const BASE = '/pn-composite/'

// GitHub Pages serves plain files, so every address gets its own copy of the page. 404.html catches the rest.
const addresses = ['404', 'about', 'team', 'projects', 'environment', 'vision', 'career',
  'about-3', 'about-us', 'our-projests', 'contact-6', 'garments', 'textile', 'spinning', 'accessories', 'logistics', 'retail']
const pages = { name: 'pages', apply: 'build', closeBundle() { addresses.forEach((a) => copyFileSync('dist/index.html', `dist/${a}.html`)) } }

export default defineConfig(({ command, isPreview }) => ({ base: command === 'build' || isPreview ? BASE : '/', plugins: [react(), pages] }))
