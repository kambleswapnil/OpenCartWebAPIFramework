import mysql from 'mysql2/promise'
import { Pool, RowDataPacket } from "mysql2/promise";


export class DbHelper {

    private readonly pool: Pool;

    constructor() {

        const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

        if (!DB_HOST || !DB_PORT || !DB_USER || !DB_PASSWORD || !DB_NAME) {
            throw new Error('Database environment variables are missing');
        }

        const port = Number(DB_PORT);

        if (!Number.isInteger(port) || port < 1 || port > 65535) {
            throw new Error('Invalid database port');
        }

        this.pool = mysql.createPool({
            host: DB_HOST,
            port: port,
            user: DB_USER,
            password: DB_PASSWORD,
            database: DB_NAME,
            connectionLimit: 5,
            waitForConnections: true
        });
    }

    async query<T extends RowDataPacket = RowDataPacket>(
        sql: string,
        params: (string | number | boolean | null)[] = []
    ): Promise<T[]> {
        const [rows] = await this.pool.execute<T[]>(sql, params);
        return rows;
    }

    async close(): Promise<void> {
        await this.pool.end();
    }
}