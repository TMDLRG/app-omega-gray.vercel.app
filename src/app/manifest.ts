import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'The Abstractionist — Understanding Engine',
    short_name: 'Abstractionist',
    description: 'An interactive application for understanding Natural Reality — how your mind builds meaning and how to navigate the space between reaction and response.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fafaf9',
    theme_color: '#7c3aed',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
