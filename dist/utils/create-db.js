"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
async function createDatabase() {
    const client = new pg_1.Client({
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432'),
        user: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || '',
        database: 'postgres',
    });
    try {
        await client.connect();
        console.log('Connected to PostgreSQL...');
        const dbName = process.env.DB_NAME || 'recruiting_db';
        const result = await client.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [dbName]);
        if (result.rowCount === 0) {
            console.log(`Creating database "${dbName}"...`);
            await client.query(`CREATE DATABASE "${dbName}"`);
            console.log(`Database "${dbName}" created successfully!`);
        }
        else {
            console.log(`Database "${dbName}" already exists`);
        }
        await client.end();
    }
    catch (error) {
        console.error('Error creating database:', error.message);
        process.exit(1);
    }
}
createDatabase().then(() => process.exit(0));
//# sourceMappingURL=create-db.js.map