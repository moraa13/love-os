import { join } from 'node:path';

import { startServer } from '../backend/server.mjs';

startServer({ port: 8081, staticRoot: join(process.cwd(), 'dist') });
