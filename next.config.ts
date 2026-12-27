import type { NextConfig } from 'next';

const movedPages = {
  styling: ['css/:page+', 'frontend-resources/games'],
  accessibility: ['html/accessibility'],
  performance: ['design/optimization-tools'],
  tooling: ['javascript/tools', 'git-github/:page+', 'api', 'frontend-resources/tools'],
  frameworks: ['react/:page+'],
  career: ['data-structures-and-algorithms/:page+', 'frontend-resources/challenges', 'frontend-resources/interactive-practices', 'frontend-resources/roadmaps'],
  fundamentals: [
    'html/:page+',
    'javascript/:page+',
    'typescript/:page+',
    'frontend-resources/articles',
    'frontend-resources/books',
    'frontend-resources/documentations',
    'frontend-resources/mixed',
    'frontend-resources/online-cirriculums',
    'frontend-resources/websites',
  ],
  design: ['design/:page+'],
  community: ['frontend-resources/:page+'],
};

const config: NextConfig = {
  async redirects() {
    const topicRedirects = Object.entries(movedPages).flatMap(([topic, sources]) =>
      sources.map(source => ({
        source: `/resources/${source}`,
        destination: `/resources/${topic}`,
        permanent: true,
      }))
    );

    return [{ source: '/resources', destination: '/', permanent: true }, ...topicRedirects];
  },
};

export default config;
