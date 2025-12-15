import DiscordClient from './bot/client.js';
import { connectDatabase } from './database/connect.js';
import { startServer } from './server/app.js';
import config from '../config.js';
import dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
    console.log('🚀 Starting Portalbound System...');

    // 1. Connect to Database
    try {
        await connectDatabase();
        console.log('✅ Database connected.');
    } catch (err) {
        console.error('❌ Database connection failed:', err);
        process.exit(1);
    }

    // 2. Start Discord Bot
    try {
        await DiscordClient.login(config.bot.token);
        console.log(`✅ Discord Bot logged in as ${DiscordClient.user.tag}`);
    } catch (err) {
        console.error('❌ Failed to login Discord Bot:', err);
        // We might want to continue even if bot fails, to allow dashboard access to fix things
    }

    // 3. Start Web Server
    try {
        startServer(config.dashboard.port);
        console.log(`✅ Web Dashboard running on port ${config.dashboard.port}`);
    } catch (err) {
        console.error('❌ Failed to start Web Server:', err);
    }
}

bootstrap();
