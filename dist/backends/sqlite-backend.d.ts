/**
 * SPARC Memory Bank - SQLite Backend
 * High-performance SQLite storage with proper indexing and FTS5
 */
import { MemoryItem, MemoryQuery, MemoryBackend, BackendStats } from '../types';
export interface SqliteBackendConfig {
    path: string;
    readonly?: boolean;
    verbose?: boolean;
    wal?: boolean;
}
export declare class SqliteBackend implements MemoryBackend {
    private db;
    private config;
    private prepared;
    constructor(config: SqliteBackendConfig);
    initialize(): Promise<void>;
    store(item: MemoryItem): Promise<void>;
    get(category: string, key: string, namespace?: string): Promise<MemoryItem | null>;
    query(query: MemoryQuery): Promise<MemoryItem[]>;
    delete(category: string, key: string, namespace?: string): Promise<boolean>;
    update(category: string, key: string, updates: Partial<MemoryItem>): Promise<boolean>;
    getStats(): Promise<BackendStats>;
    close(): Promise<void>;
    /**
     * Run full-text search
     */
    search(searchTerm: string, options?: {
        categories?: string[];
        limit?: number;
    }): Promise<MemoryItem[]>;
    /**
     * Vacuum database to reclaim space
     */
    vacuum(): Promise<void>;
    /**
     * Convert database row to MemoryItem
     */
    private rowToMemoryItem;
}
//# sourceMappingURL=sqlite-backend.d.ts.map