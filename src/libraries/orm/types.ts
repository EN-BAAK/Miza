export type Operation = '=' | '!=' | '<' | '<=' | '>' | '>=' | 'LIKE' | 'IN' | "IS";
export type JoinTypes = 'INNER' | 'LEFT' | 'RIGHT' | 'FULL';

export type JoinRelation = {
    localKey?: string;
    foreignKey: string;
};

export type JoinInput = {
    through: string;
    as?: string;
    type?: JoinTypes;
    columns?: ColumnSelection[];
    isMany?: boolean;
    relation: JoinRelation;
    on?: string;
};

export type ColumnSelection = {
    column: string;
    alias?: string;
};

export interface Condition {
    table?: string;
    field: string;
    operator?: Operation
    value: any;
}

export type Pagination = {
    limit?: number,
    offset?: number
}
