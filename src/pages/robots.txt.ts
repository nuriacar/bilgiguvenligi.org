import type { APIRoute } from 'astro';

const blockedBots = [
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Google-Extended',
  'CCBot',
  'PerplexityBot',
  'Meta-ExternalAgent',
  'Applebot-Extended',
  'Amazonbot',
  'Bytespider',
];

export const GET: APIRoute = ({ site }) => {
  const domain = site?.origin || 'https://bilgiguvenligi.org';
  const lines = [
    ...blockedBots.flatMap((bot) => [`User-agent: ${bot}`, 'Disallow: /', '']),
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${domain}/sitemap-index.xml`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
