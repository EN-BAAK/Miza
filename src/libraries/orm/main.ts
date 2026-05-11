import { booleanToNumber } from './helpers';
import { Condition, JoinInput, Pagination } from './types';
import { QuickSQLiteConnection } from 'react-native-quick-sqlite';

class DatabaseFunctions<T = any> {
    private table: string;
    private db: QuickSQLiteConnection;

    constructor(table: string, db: QuickSQLiteConnection) {
        this.table = table;
        this.db = db;
    }

    private getExecutor(trx?: QuickSQLiteConnection) {
        return trx ?? this.db;
    }

    async transaction(callback: (trx: QuickSQLiteConnection) => Promise<void>) {
        const trx = this.db;
        try {
            await trx.executeAsync('BEGIN');
            await callback(trx);
            await trx.executeAsync('COMMIT');
        } catch (err) {
            await trx.executeAsync('ROLLBACK');
            throw err;
        }
    }

    async insert({ record, isTimestamp = false, trx }: { record: Partial<T>, isTimestamp?: boolean, trx?: QuickSQLiteConnection }): Promise<T> {
        const db = this.getExecutor(trx);

        const createdAt = isTimestamp ? new Date().toISOString() : undefined;

        const valuesObj: any = { ...record };

        if (isTimestamp) {
            valuesObj.createdAt = createdAt;
            valuesObj.updatedAt = createdAt;
        }

        const fields = Object.keys(valuesObj).filter(k => k !== 'id');
        const placeholders = fields.map(() => '?').join(', ');
        const values = fields.map(k => {
            let v = valuesObj[k];
            if (typeof v === 'boolean') return booleanToNumber(v);
            if (v === undefined || v === '') return null;
            return v;
        });

        const result = await db.executeAsync(
            `INSERT INTO ${this.table} (${fields.join(',')}) VALUES (${placeholders})`,
            values
        );

        const id = result?.insertId

        if (!id) throw new Error('Failed to retrieve insertId after insertion.');

        return await this.findByPk({ id, trx }) as T;
    }

    private buildSelectClause(joins?: JoinInput[]) {
        const selections: string[] = [];

        selections.push(`${this.table}.*`);

        if (joins?.length) {
            for (const join of joins) {
                const alias = join.as ?? join.through;

                if (!join.columns?.length) {
                    selections.push(`${alias}.*`);
                } else {
                    selections.push(
                        ...join.columns.map(
                            col => `${alias}.${col.column} AS ${alias}_${col.column}`
                        )
                    );
                }
            }
        }

        return selections.join(', ');
    }

    private buildJoinClause(joins?: JoinInput[]) {
        if (!joins?.length) return '';

        return joins.map(j => {
            const table = j.as ? `${j.through} AS ${j.as}` : j.through;

            const alias = j.as ?? j.through;

            const localKey = j.relation.localKey ?? 'id';
            const foreignKey = j.relation.foreignKey;

            const onClause =
                j.on ??
                `${alias}.${foreignKey} = ${this.table}.${localKey}`;

            return `${j.type ?? 'LEFT'} JOIN ${table} ON ${onClause}`;
        }).join(' ');
    }

    private mapRows(rows: any[], joins?: JoinInput[]) {
        if (!joins?.length) return rows;

        const map = new Map<number, any>();

        for (const row of rows) {
            const mainId = row.id;

            if (!map.has(mainId)) {
                const base = { ...row };

                joins.forEach(j => {
                    const key = j.as ?? j.through;
                    base[key] = j.isMany ? [] : null;
                });

                map.set(mainId, base);
            }

            const current = map.get(mainId);

            joins.forEach(j => {
                const key = j.as ?? j.through;

                const obj: any = {};

                const prefix = `${key}_`;

                Object.keys(row).forEach(k => {
                    if (k.startsWith(prefix)) {
                        obj[k.replace(prefix, '')] = row[k];
                    }
                });

                if (!Object.keys(obj).length || obj.id == null) return;

                if (j.isMany) {
                    const exists = current[key].some((i: any) => i.id === obj.id);
                    if (!exists) current[key].push(obj);
                } else {
                    current[key] = obj;
                }
            });
        }

        return Array.from(map.values());
    }

    async findAll({ conditions = [], joins, orderBy, pagination, trx }: { conditions?: Condition[], joins?: JoinInput[], orderBy?: string, pagination?: Pagination, trx?: QuickSQLiteConnection }): Promise<T[]> {
        const db = this.getExecutor(trx);

        let query = `SELECT ${this.buildSelectClause(joins)} FROM ${this.table}`;
        query += ' ' + this.buildJoinClause(joins);

        const values: any[] = [];

        if (conditions.length) {
            const where = conditions.map(c => `${c.table ?? this.table}.${c.field} = ?`).join(' AND ');
            query += ` WHERE ${where}`;
            values.push(...conditions.map(c => c.value));
        }

        if (orderBy) query += ` ORDER BY ${orderBy}`;

        if (pagination?.limit) {
            query += ` LIMIT ?`;
            values.push(pagination.limit);

            if (pagination.offset) {
                query += ` OFFSET ?`;
                values.push(pagination.offset);
            }
        }

        const res = await db.executeAsync(query, values);

        const rows: any[] = [];
        if (res?.rows) {
            for (let i = 0; i < res.rows.length; i++) {
                rows.push(res.rows.item(i));
            }
        }

        return this.mapRows(rows, joins);
    }

    async findOne({ conditions, joins, trx }: { conditions: Condition[], joins?: JoinInput[], trx?: QuickSQLiteConnection }): Promise<T | null> {
        const db = this.getExecutor(trx);

        const where = conditions.map(c => `${c.field} = ?`).join(' AND ');
        const values = conditions.map(c => c.value);

        const res = await db.executeAsync(
            `SELECT * FROM ${this.table} WHERE ${where} LIMIT 1`,
            values
        );

        if (!res?.rows || res.rows.length === 0) return null;

        const main = res.rows.item(0);

        if (!joins?.length) return main;

        for (const join of joins) {
            const key = join.as ?? join.through;

            const localKey = join.relation.localKey ?? 'id';
            const foreignKey = join.relation.foreignKey;

            const value = main[localKey];

            if (join.isMany) {
                const res = await db.executeAsync(
                    `SELECT * FROM ${join.through} WHERE ${foreignKey} = ?`,
                    [value]
                );

                const arr: any[] = [];
                if (res?.rows) {
                    for (let i = 0; i < res.rows.length; i++) {
                        arr.push(res.rows.item(i));
                    }
                }

                main[key] = arr;

            } else {
                const res = await db.executeAsync(
                    `SELECT * FROM ${join.through} WHERE ${foreignKey} = ? LIMIT 1`,
                    [value]
                );

                main[key] =
                    (res?.rows && res.rows.length)
                        ? res.rows.item(0)
                        : null;
            }
        }

        return main;
    }

    async findByPk({ id, joins, trx }: { id: number, joins?: JoinInput[], trx?: QuickSQLiteConnection }) {
        return this.findOne({
            conditions: [{ field: 'id', value: id }],
            joins,
            trx
        });
    }

    async update({ id, updates, trx }: { id: number, updates: Partial<T>, trx?: QuickSQLiteConnection }): Promise<T> {
        const db = this.getExecutor(trx);

        const fields: string[] = [];
        const values: any[] = [];

        Object.entries(updates).forEach(([k, v]) => {
            if (typeof v === 'boolean') v = booleanToNumber(v);
            if (v === undefined || v === '') v = null;

            fields.push(`${k} = ?`);
            values.push(v);
        });

        fields.push('updatedAt = ?');
        values.push(new Date().toISOString());

        values.push(id);

        await db.executeAsync(
            `UPDATE ${this.table} SET ${fields.join(',')} WHERE id = ?`,
            values
        );

        return await this.findByPk({ id, trx }) as T;
    }

    async delete({ conditions, trx }: { conditions: Condition[], trx?: QuickSQLiteConnection }): Promise<T[]> {
        const db = this.getExecutor(trx);

        const items = await this.findAll({ conditions, trx });

        if (!items.length) return [];

        const where = conditions.map(c => `${c.field} = ?`).join(' AND ');
        const values = conditions.map(c => c.value);

        await db.executeAsync(`DELETE FROM ${this.table} WHERE ${where}`, values);

        return items;
    }
}

export default DatabaseFunctions;