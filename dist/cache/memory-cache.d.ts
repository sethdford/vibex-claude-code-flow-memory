/**
 * SPARC Memory Bank - Cache Implementation
 * High-performance caching with LRU, LFU, and FIFO eviction strategies
 */
import { MemoryItem, CacheConfig } from '../types';
interface CacheStats {
    hits: number;
    misses: number;
    evictions: number;
    currentSize: number;
    maxSize: number;
    itemCount: number;
    hitRate: number;
}
export declare class MemoryCache {
    private cache;
    private accessOrder;
    private frequencyMap;
    private config;
    private stats;
    private currentSize;
    constructor(config: CacheConfig);
    /**
     * Get item from cache
     */
    get(key: string): MemoryItem | null;
    /**
     * Set item in cache
     */
    set(key: string, value: MemoryItem): void;
    /**
     * Delete item from cache
     */
    delete(key: string): boolean;
    /**
     * Clear all items from cache
     */
    clear(): void;
    /**
     * Get cache statistics
     */
    getStats(): CacheStats;
    /**
     * Get all keys in cache
     */
    keys(): string[];
    /**
     * Get cache size
     */
    size(): number;
    /**
     * Evict items based on strategy
     */
    private evict;
    /**
     * Evict least recently used item
     */
    private evictLRU;
    /**
     * Evict least frequently used item
     */
    private evictLFU;
    /**
     * Evict first in, first out
     */
    private evictFIFO;
    /**
     * Update access tracking for an entry
     */
    private updateAccess;
    /**
     * Update frequency tracking
     */
    private updateFrequency;
    /**
     * Check if entry is expired
     */
    private isExpired;
    /**
     * Clean up expired entries
     */
    private cleanupExpired;
    /**
     * Calculate size of a memory item
     */
    private calculateSize;
    /**
     * Update hit rate statistics
     */
    private updateHitRate;
    /**
     * Warm up cache with preloaded data
     */
    warmup(items: Array<{
        key: string;
        value: MemoryItem;
    }>): Promise<void>;
    /**
     * Get cache snapshot for persistence
     */
    snapshot(): Array<{
        key: string;
        value: MemoryItem;
    }>;
}
export {};
//# sourceMappingURL=memory-cache.d.ts.map