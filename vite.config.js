import { defineConfig, loadEnv } from 'vite';

const LOCAL_API_ROUTES = {
  '/api/interactions': () => import('./api/interactions.js'),
  '/api/contact': () => import('./api/contact.js'),
  '/api/github': () => import('./api/github.js'),
  '/api/ask': () => import('./api/ask.js'),
};

const SERVER_ENV_KEYS = [
  'MONGODB_URI',
  'MONGODB_DB',
  'EMAIL_USER',
  'EMAIL_APP_PASSWORD',
  'NOTIFY_EMAIL',
  'GEMINI_API_KEY',
  'GROQ_API_KEY',
  'OPENAI_API_KEY',
];

/**
 * Serves Vercel-style `/api/*` endpoints locally during `vite dev`
 * without exposing server environment variables to the browser bundle.
 */
function localApiRoutesPlugin() {
  return {
    name: 'local-api-routes',
    configureServer(server) {
      for (const [routePath, loadHandler] of Object.entries(LOCAL_API_ROUTES)) {
        server.middlewares.use(routePath, async (req, res, next) => {
          try {
            const { default: handler } = await loadHandler();
            const wrappedRes = Object.assign(res, {
              status(code) {
                res.statusCode = code;
                return wrappedRes;
              },
              json(payload) {
                if (!res.headersSent) {
                  res.setHeader('Content-Type', 'application/json');
                }
                res.end(JSON.stringify(payload));
                return wrappedRes;
              },
            });

            await handler(req, wrappedRes);
          } catch (err) {
            next(err);
          }
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  for (const key of SERVER_ENV_KEYS) {
    if (env[key] && !process.env[key]) {
      process.env[key] = env[key];
    }
  }

  return {
    plugins: [localApiRoutesPlugin()],
  };
});
