/**
 * SPARC Memory Bank - Memory Indexer
 * Fast indexing with vector search support
 */
import { MemoryItem, MemoryQuery, IndexConfig } from '../types';
import { EventEmitter } from 'events';
export declare class MemoryIndexer extends EventEmitter {
    private backend;
    private indexData;
    private config;
    private updateQueue;
    private updateInterval?;
    private isIndexing;
    constructor(config: IndexConfig);
    initialize(): Promise<void>;
    /**
     * Index a memory item
     */
    index(item: MemoryItem): Promise<void>;
    /**
     * Remove item from index
     */
    remove(category: string, key: string): Promise<void>;
    /**
     * Perform vector search
     */
    vectorSearch(query: MemoryQuery): Promise<MemoryItem[]>;
    /**
     * Query using indexes
     */
    query(query: MemoryQuery): Promise<Set<string>>;
    /**
     * Check if vector search is supported
     */
    supportsVectorSearch(): boolean;
    /**
     * Get index statistics
     */
    getStats(): any;
    /**
     * Close and cleanup
     */
    close(): Promise<void>;
    /**
     * Rebuild entire index
     */
    private rebuildIndex;
    /**
     * Process queued updates
     */
    private processUpdateQueue;
    /**
     * Update timestamp index
     */
    private updateTimestampIndex;
    /**
     * Calculate cosine similarity between vectors
     */
    private cosineSimilarity;
    /**
     * Union multiple sets
     */
    private unionSets;
    /**
     * Generate text embeddings (placeholder - would use real model in production)
     */
    generateEmbedding(text: string): Promise<number[]>;
}
//# sourceMappingURL=memory-indexer.d.ts.map