import { getRequestListener } from '@hono/node-server';
import app from '../src/server.mjs';

export default getRequestListener(app.fetch);
