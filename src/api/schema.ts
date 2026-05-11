export const initializeDatabase = async (db: any) => {

    /*
      await db.executeAsync(`
        CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name VARCHAR(50) NOT NULL,
        desc TEXT,
        kind VARCHAR(20) DEFAULT 'standalone' NOT NULL,
        status VARCHAR(20) DEFAULT 'in progress' NOT NULL,
        isImportant INTEGER DEFAULT 0,
        color VARCHAR(10),
        parentProjectId INTEGER DEFAULT NULL,
        createdAt TEXT DEFAULT (datetime('now')),
        updatedAt TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (parentProjectId) REFERENCES projects(id) ON DELETE CASCADE
        );
  `);
     */

    return db;
}