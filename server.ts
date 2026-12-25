import { app } from './server/app.ts';
import { env } from './server/config/env.ts';

if (!env.isProduction) {
  app.listen(env.port, '0.0.0.0', () => {
    console.log(`PixelMart running at http://localhost:${env.port}`);
  });
}