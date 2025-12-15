import mongoose from 'mongoose';
import config from '../../config.js';

export async function connectDatabase() {
    if (!config.database.uri) {
        throw new Error('Database URI is missing in config.');
    }

    await mongoose.connect(config.database.uri);

    mongoose.connection.on('error', (err) => {
        console.error('Mongoose connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
        console.warn('Mongoose disconnected.');
    });
}
