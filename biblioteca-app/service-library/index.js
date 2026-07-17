import 'dotenv/config';
import { initServer } from './configs/app.js';

process.on('uncaughtException', (err) => { console.error('Uncaught Exception:', err); process.exit(1); });
process.on('unhandledRejection', (err) => { console.error('Unhandled Rejection:', err); process.exit(1); });

initServer();
