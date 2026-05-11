import { open, QuickSQLiteConnection } from 'react-native-quick-sqlite';
import DatabaseFunctions from '../libraries/orm/main';
import { initializeDatabase } from './schema';

let databaseInstance: QuickSQLiteConnection | null = null;
let dbInstances: Record<string, DatabaseFunctions> = {};
let dbInitialized = false;

export const getDatabase = async () => {
    if (databaseInstance) return databaseInstance;

    databaseInstance = open({
        name: 'bunyan.db',
    });

    await databaseInstance.executeAsync(`PRAGMA foreign_keys = ON;`);

    return databaseInstance;
};

export const initializeTableFunctions = async (tableName: string): Promise<DatabaseFunctions> => {
    if (dbInstances[tableName]) return dbInstances[tableName];
    const db = await getDatabase();

    if (!dbInitialized) {
        await initializeDatabase(db);
        dbInitialized = true;
    }

    const instance = new DatabaseFunctions(tableName, db);
    dbInstances[tableName] = instance;

    return instance;
};
