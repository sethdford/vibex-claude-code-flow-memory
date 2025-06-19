/**
 * SPARC Memory Bank - Core Memory Manager
 * Implements CRDT-based conflict resolution for distributed memory synchronization
 */
import { EventEmitter } from 'events';
import { MemoryItem, MemoryQuery, ReplicationConfig, CacheConfig } from '../types';
export interface MemoryManagerConfig {
    backend: 'sqlite' | 'markdown';
    backendConfig: any;
    cacheConfig?: CacheConfig;
    replicationConfig?: ReplicationConfig;
    enableIndexing?: boolean;
    enableNamespaces?: boolean;
}
export declare class MemoryManager extends EventEmitter {
    private backend;
    private cache;
    private indexer;
    private replicationManager?;
    private namespaceManager?;
    private conflictResolution;
    private localNodeId;
    constructor(config: MemoryManagerConfig);
    /**
     * Initialize the memory manager
     */
    initialize(): Promise<void>;
    /**
     * Store a memory item with CRDT conflict resolution
     */
    store(item: Partial<MemoryItem>, namespace?: string): Promise<MemoryItem>;
    /**
     * Retrieve a memory item
     */
    get(category: string, key: string, namespace?: string): Promise<MemoryItem | null>;
    /**
     * Query memory items with advanced filtering
     */
    query(query: MemoryQuery): Promise<MemoryItem[]>;
    /**
     * Delete a memory item
     */
    delete(category: string, key: string, namespace?: string): Promise<boolean>;
    /**
     * Export memory snapshot
     */
    export(options?: {
        namespace?: string;
        categories?: string[];
        format?: 'json' | 'markdown';
    }): Promise<any>;
    /**
     * Import memory snapshot
     */
    import(snapshot: any, options?: {
        namespace?: string;
        merge?: boolean;
    }): Promise<number>;
    /**
     * Get memory statistics
     */
    getStats(): Promise<any>;
    /**
     * Cleanup and close resources
     */
    close(): Promise<void>;
    /**
     * Generate version for CRDT
     */
    private generateVersion;
    /**
     * Get version counter for an item
     */
    private getVersionCounter;
    /**
     * Get cache key for an item
     */
    private getCacheKey;
    /**
     * Export items to markdown format
     */
    private exportToMarkdown;
}
//# sourceMappingURL=memory-manager.d.ts.map