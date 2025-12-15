import { Client, GatewayIntentBits, Collection, REST, Routes } from 'discord.js';
import config from '../../config.js';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildPresences
    ]
});

client.commands = new Collection();

// Placeholder for command handler loading logic
// We will populate this in the next steps

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}!`);
    if (config.bot.presence) {
        client.user.setPresence(config.bot.presence);
    }
});

export default client;
