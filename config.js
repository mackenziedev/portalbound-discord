export default {
    /**
     * Bot Configuration
     * Basic settings for the Discord Bot
     */
    bot: {
        // The Token of the Bot. 
        // RECOMMENDED: Use process.env.DISCORD_TOKEN instead of hardcoding here.
        token: process.env.DISCORD_TOKEN,

        // The Client ID (App ID) of the Bot
        clientId: process.env.DISCORD_CLIENT_ID,

        // The ID of the Guild (Server) this bot is for
        guildId: process.env.DISCORD_GUILD_ID,

        // Bot Owners IDs (for restricted commands)
        owners: ['REPLACE_WITH_YOUR_ID'],

        // Presence Settings
        presence: {
            status: 'online', // online, idle, dnd, invisible
            activity: {
                name: 'Portalbound',
                type: 3 // 0: Playing, 1: Streaming, 2: Listening, 3: Watching, 4: Custom, 5: Competing
            }
        }
    },

    /**
     * Web Dashboard Configuration
     * Settings for the Express/React Dashboard
     */
    dashboard: {
        // Port to run the dashboard on
        port: process.env.PORT || 3000,

        // The base URL of the dashboard (for redirects)
        baseUrl: process.env.BASE_URL || 'http://localhost:3000',

        // Discord OAuth2 Settings
        // Ensure you add the redirect URI in Discord Developer Portal: http://<domain>/api/auth/discord/callback
        oauth2: {
            clientId: process.env.DISCORD_CLIENT_ID,
            clientSecret: process.env.DISCORD_CLIENT_SECRET,
            callbackUrl: '/api/auth/discord/callback'
        },

        // Session Secret (Random string for signing cookies)
        sessionSecret: process.env.SESSION_SECRET || 'super_secret_session_key_change_me'
    },

    /**
     * Database Configuration
     * MongoDB Connection
     */
    database: {
        // Connection String
        uri: process.env.MONGO_URI || 'mongodb://localhost:27017/portalbound'
    },

    /**
     * Game Server Configuration
     * Information about the Minecraft Server
     */
    minecraft: {
        ip: 'play.portalbound.net',
        port: 25565,
        // Optional: RCON settings if needed for remote execution
        rcon: {
            enabled: false,
            host: 'localhost',
            port: 25575,
            password: process.env.RCON_PASSWORD
        }
    },

    /**
     * Roles Configuration
     * Role IDs for permissions
     */
    roles: {
        // Roles that can access the dashboard and use staff commands
        staff: [
            'REPLACE_WITH_STAFF_ROLE_ID',
            'REPLACE_WITH_ADMIN_ROLE_ID'
        ],
        // Higher level admins
        admin: [
            'REPLACE_WITH_ADMIN_ROLE_ID'
        ],
        // Role given to verified members (if applicable)
        verified: 'REPLACE_WITH_MEMBER_ROLE_ID'
    },

    /**
     * Channels Configuration
     * Channel IDs for logs and features
     */
    channels: {
        logs: {
            moderation: 'REPLACE_WITH_MOD_LOG_ID',
            tickets: 'REPLACE_WITH_TICKET_LOG_ID',
            general: 'REPLACE_WITH_GENERAL_LOG_ID'
        },
        welcome: 'REPLACE_WITH_WELCOME_CHANNEL_ID',
        requests: {
            whitelist: 'REPLACE_WITH_WHITELIST_QUEUE_ID'
        }
    },

    /**
     * Feature Toggles
     * Enable or disable specific systems
     */
    features: {
        tickets: true,
        moderation: true,
        whitelist: true,
        welcomeMessage: true
    },

    /**
     * Ticket System Configuration
     */
    tickets: {
        // Category to create ticket channels in
        categoryId: 'REPLACE_WITH_CATEGORY_ID',

        // Support roles to tag when a ticket is opened
        supportRoles: ['REPLACE_WITH_SUPPORT_ROLE_ID'],

        // Ticket Types
        types: [
            {
                id: 'general',
                label: 'General Support',
                emoji: '❓',
                description: 'Ask questions or get help with gameplay.'
            },
            {
                id: 'report',
                label: 'Player Report',
                emoji: '🚨',
                description: 'Report a player for breaking rules.'
            },
            {
                id: 'technical',
                label: 'Technical Issue',
                emoji: '🔧',
                description: 'Bugs, connection issues, or glitches.'
            }
        ]
    },

    /**
     * Visuals & Embeds
     * Colors and assets
     */
    visuals: {
        colors: {
            primary: '#5865F2', // Blurple
            success: '#57F287', // Green
            error: '#ED4245',   // Red
            warning: '#FEE75C', // Yellow
            default: '#2F3136'  // Dark Gray
        },
        images: {
            footerIcon: 'https://i.imgur.com/REPLACE_ME.png',
            thumbnail: 'https://i.imgur.com/REPLACE_ME.png'
        }
    }
};
