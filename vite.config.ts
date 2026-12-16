import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function wixChatApiDevPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'alerta-wix-chat-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res, next) => {
        if (!req.url) return next();

        const proc = (
          globalThis as unknown as {
            process?: { env: Record<string, string | undefined> };
          }
        ).process;

        if (proc?.env) {
          for (const [k, v] of Object.entries(env)) {
            if (proc.env[k] === undefined) {
              proc.env[k] = v;
            }
          }
        }

        const parsedUrl = new URL(req.url, 'http://localhost');
        const query: Record<string, string> = {};
        parsedUrl.searchParams.forEach((value, key) => {
          query[key] = value;
        });

        let rawBody = '';
        await new Promise<void>((resolve) => {
          req.on('data', (chunk: unknown) => {
            rawBody += String(chunk);
          });
          req.on('end', () => resolve());
        });

        let parsedBody: Record<string, unknown> = {};
        if (rawBody.trim()) {
          try {
            parsedBody = JSON.parse(rawBody) as Record<string, unknown>;
          } catch {
            parsedBody = {};
          }
        }

        const apiReq = Object.assign(req, {
          query,
          body: parsedBody,
        });

        const apiRes = Object.assign(res, {
          status(code: number) {
            res.statusCode = code;
            return apiRes;
          },
          json(payload: unknown) {
            if (!res.headersSent) {
              res.setHeader('Content-Type', 'application/json');
            }
            res.end(JSON.stringify(payload));
            return apiRes;
          },
        });

        try {
          const handlerUrl = new URL('./api/chat.js', import.meta.url).href;
          const mod = (await import(/* @vite-ignore */ handlerUrl)) as {
            default: (r: typeof apiReq, s: typeof apiRes) => Promise<unknown>;
          };
          await mod.default(apiReq, apiRes);
        } catch (err) {
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                error:
                  err instanceof Error ? err.message : 'Local API handler error',
              })
            );
          }
        }
      });

      server.middlewares.use('/api/tracking-config', async (req, res, next) => {
        if (!req.url) return next();

        const proc = (
          globalThis as unknown as {
            process?: { env: Record<string, string | undefined> };
          }
        ).process;

        if (proc?.env) {
          for (const [k, v] of Object.entries(env)) {
            if (proc.env[k] === undefined) {
              proc.env[k] = v;
            }
          }
        }

        const parsedUrl = new URL(req.url, 'http://localhost');
        const query: Record<string, string> = {};
        parsedUrl.searchParams.forEach((value, key) => {
          query[key] = value;
        });

        let rawBody = '';
        await new Promise<void>((resolve) => {
          req.on('data', (chunk: unknown) => {
            rawBody += String(chunk);
          });
          req.on('end', () => resolve());
        });

        let parsedBody: Record<string, unknown> = {};
        if (rawBody.trim()) {
          try {
            parsedBody = JSON.parse(rawBody) as Record<string, unknown>;
          } catch {
            parsedBody = {};
          }
        }

        const apiReq = Object.assign(req, {
          query,
          body: parsedBody,
        });

        try {
          const handlerUrl = new URL('./api/tracking-config.js', import.meta.url).href;
          const mod = (await import(/* @vite-ignore */ handlerUrl)) as {
            default: (r: typeof apiReq, s: typeof res) => Promise<unknown>;
          };
          await mod.default(apiReq, res);
        } catch (err) {
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                error:
                  err instanceof Error
                    ? err.message
                    : 'Local tracking-config handler error',
              })
            );
          }
        }
      });

      server.middlewares.use(async (req, res, next) => {
        if (!req.url) return next();
        const parsedUrl = new URL(req.url, 'http://localhost');
        const pathname = parsedUrl.pathname.toLowerCase();
        const isSitemap =
          pathname === '/api/sitemap' ||
          pathname === '/sitemap.xml' ||
          pathname.startsWith('/sitemap-');
        if (!isSitemap) return next();

        const proc = (
          globalThis as unknown as {
            process?: { env: Record<string, string | undefined> };
          }
        ).process;

        if (proc?.env) {
          for (const [k, v] of Object.entries(env)) {
            if (proc.env[k] === undefined) {
              proc.env[k] = v;
            }
          }
        }

        const query: Record<string, string> = {};
        parsedUrl.searchParams.forEach((value, key) => {
          query[key] = value;
        });

        const apiReq = Object.assign(req, { query });

        try {
          const handlerUrl = new URL('./api/sitemap.js', import.meta.url).href;
          const mod = (await import(/* @vite-ignore */ handlerUrl)) as {
            default: (r: typeof apiReq, s: typeof res) => Promise<unknown>;
          };
          await mod.default(apiReq, res);
        } catch (err) {
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/xml; charset=utf-8');
            res.end(
              `<?xml version="1.0" encoding="UTF-8"?><error>${
                err instanceof Error ? err.message : 'Sitemap dev error'
              }</error>`
            );
          }
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), wixChatApiDevPlugin(env)],
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    optimizeDeps: {
      exclude: ['maplibre-gl'],
    },
  };
});
