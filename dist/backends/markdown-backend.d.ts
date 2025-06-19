/**
 * SPARC Memory Bank - Markdown Backend
 * File-based storage using structured markdown files
 */
import { MemoryItem, MemoryQuery, MemoryBackend, BackendStats } from '../types';
export interface MarkdownBackendConfig {
    rootPath: string;
    gitIntegration?: boolean;
    compression?: boolean;
    prettyPrint?: boolean;
}
export declare class MarkdownBackend implements MemoryBackend {
    private config;
    private indexPath;
    private index;
    constructor(config: MarkdownBackendConfig);
    initialize(): Promise<void>;
    store(item: MemoryItem): Promise<void>;
    get(category: string, key: string): Promise<MemoryItem | null>;
    query(query: MemoryQuery): Promise<MemoryItem[]>;
    delete(category: string, key: string): Promise<boolean>;
    update(category: string, key: string, updates: Partial<MemoryItem>): Promise<boolean>;
    getStats(): Promise<BackendStats>;
    close(): Promise<void>;
    /**
     * Search through markdown files
     */
    search(searchTerm: string, options?: {
        categories?: string[];
        limit?: number;
    }): Promise<MemoryItem[]>;
    /**
     * Convert MemoryItem to Markdown format
     */
    private itemToMarkdown;
    /**
     * Convert Markdown content to MemoryItem
     */
    private markdownToItem;
    /**
     * Get file path for a memory item
     */
    private getFilePath;
    /**
     * Map category to directory path
     */
    private getCategoryPath;
    /**
     * Sanitize filename
     */
    private sanitizeFilename;
    /**
     * Load index from disk
     */
    private loadIndex;
    /**
     * Save index to disk
     */
    private saveIndex;
    /**
     * Rebuild index by scanning directory
     */
    private rebuildIndex;
    /**
     * Scan directory recursively
     */
    private scanDirectory;
    /**
     * Get category from file path
     */
    private getCategoryFromPath;
    /**
     * Update index entry
     */
    private updateIndex;
    /**
     * Check if entry matches query
     */
    private matchesQuery;
    /**
     * Get value for ordering
     */
    private getOrderValue;
    /**
     * Git integration helpers
     */
    private gitAdd;
    private gitRemove;
}
//# sourceMappingURL=markdown-backend.d.ts.map