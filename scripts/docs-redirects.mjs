import { writeFile } from 'node:fs/promises';
import { docsRoots } from './docs-routing.mjs';
import { legacyDocsRoutes } from './legacy-docs-routes.mjs';

// HTML aliases also work on static preview servers and in offline snapshots.
// Production serves HTTP redirects before Caddy's file server or host redirects.
// Root paths without a legacy route move under /docs. Retired pages with
// fragment maps then resolve the fragment in the browser.
export function caddyDocsRedirects() {
  const legacy = Object.entries(legacyDocsRoutes).map(([from, to], index) => `
@legacyDoc${index} path /${from} /${from}/ /docs/${from} /docs/${from}/
redir @legacyDoc${index} https://www.thruput.network/docs/${to}/{http.request.uri.prefixed_query} 301
redir /markdown/pages/${from}.md https://www.thruput.network/markdown/pages/${to}.md{http.request.uri.prefixed_query} 301
`).join('');
  return `${legacy}
@docsHome path /docs /docs/
redir @docsHome https://www.thruput.network/docs/get-started/{http.request.uri.prefixed_query} 301

@rootDocsPage path_regexp ^/(${[...docsRoots].join('|')})(/|$)
redir @rootDocsPage https://www.thruput.network/docs{uri} 308
`;
}

export default function docsRedirects() {
  return {
    name: 'docs-redirects',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (!process.env.THRUPUT_DOCS_SNAPSHOT) {
          await writeFile(new URL('docs-redirects.caddy', dir), caddyDocsRedirects());
        }
      },
    },
  };
}
