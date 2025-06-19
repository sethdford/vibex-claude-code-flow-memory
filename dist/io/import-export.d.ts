/**
 * SPARC Memory Bank - Import/Export Functionality
 * Handles memory snapshots with various formats and encryption
 */
import { MemoryItem, MemorySnapshot, ImportExportOptions } from '../types';
export declare class ImportExportManager {
    /**
     * Export memory items to various formats
     */
    export(items: MemoryItem[], options: ImportExportOptions): Promise<Buffer | string>;
    /**
     * Import memory items from various formats
     */
    import(data: Buffer | string, options: ImportExportOptions): Promise<MemoryItem[]>;
    /**
     * Export to file
     */
    exportToFile(items: MemoryItem[], filePath: string, options: ImportExportOptions): Promise<void>;
    /**
     * Import from file
     */
    importFromFile(filePath: string, options: ImportExportOptions): Promise<MemoryItem[]>;
    /**
     * Create snapshot
     */
    createSnapshot(items: MemoryItem[], nodeId: string): MemorySnapshot;
    /**
     * Validate snapshot
     */
    validateSnapshot(snapshot: any): snapshot is MemorySnapshot;
    /**
     * Export to JSON format
     */
    private exportToJSON;
    /**
     * Export to Markdown format
     */
    private exportToMarkdown;
    /**
     * Export to CSV format
     */
    private exportToCSV;
    /**
     * Import from JSON format
     */
    private importFromJSON;
    /**
     * Import from Markdown format
     */
    private importFromMarkdown;
    /**
     * Import from CSV format
     */
    private importFromCSV;
    /**
     * Encrypt data
     */
    private encrypt;
    /**
     * Decrypt data
     */
    private decrypt;
    /**
     * Escape CSV value
     */
    private escapeCSV;
    /**
     * Parse CSV line
     */
    private parseCSVLine;
    /**
     * Parse value from string
     */
    private parseValue;
}
//# sourceMappingURL=import-export.d.ts.map