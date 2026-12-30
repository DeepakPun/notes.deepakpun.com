// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    site: 'https://notes.deepakpun.com',
    integrations: [mdx(), sitemap()],
    vite: {
        resolve: {
            alias: {
                '@': new URL('./src', import.meta.url).pathname,
            },
        },
        plugins: [tailwindcss()],
    },
    fonts: [
        {
            provider: fontProviders.google(),
            name: 'Inter',
            cssVariable: '--font-inter',
            weights: ['400 800'],
        },
        {
            provider: fontProviders.google(),
            name: 'Noto Sans Devanagari',
            cssVariable: '--font-devanagari',
            weights: ['400 700'],
        },
        {
            provider: fontProviders.google(),
            name: 'JetBrains Mono',
            cssVariable: '--font-jetbrains-mono',
            weights: ['400 700'],
        },
    ],
});
