/**
 * SPARC Memory Bank - Namespace Manager
 * Provides session isolation and access control for memory items
 */
import { EventEmitter } from 'events';
import { MemoryBackend, MemoryNamespace } from '../types';
interface NamespaceSession {
    id: string;
    namespaceId: string;
    userId: string;
    permissions: string[];
    createdAt: number;
    expiresAt?: number;
}
interface NamespaceStats {
    totalNamespaces: number;
    activeSessions: number;
    itemsByNamespace: Map<string, number>;
}
export declare class NamespaceManager extends EventEmitter {
    private backend;
    private namespaces;
    private sessions;
    private userSessions;
    constructor(options: {
        backend: MemoryBackend;
    });
    initialize(): Promise<void>;
    /**
     * Create a new namespace
     */
    createNamespace(namespace: Partial<MemoryNamespace>): Promise<MemoryNamespace>;
    /**
     * Get namespace by ID
     */
    getNamespace(id: string): MemoryNamespace | null;
    /**
     * List all namespaces
     */
    listNamespaces(): MemoryNamespace[];
    /**
     * Update namespace
     */
    updateNamespace(id: string, updates: Partial<MemoryNamespace>): Promise<MemoryNamespace>;
    /**
     * Delete namespace
     */
    deleteNamespace(id: string): Promise<boolean>;
    /**
     * Create session for a namespace
     */
    createSession(namespaceId: string, userId: string, permissions?: string[], ttl?: number): string;
    /**
     * Validate session and check permissions
     */
    validateSession(sessionId: string, requiredPermission: 'read' | 'write' | 'delete' | 'admin'): boolean;
    /**
     * Get session info
     */
    getSession(sessionId: string): NamespaceSession | null;
    /**
     * Revoke session
     */
    revokeSession(sessionId: string): boolean;
    /**
     * Get all sessions for a user
     */
    getUserSessions(userId: string): NamespaceSession[];
    /**
     * Get namespace statistics
     */
    getStats(): NamespaceStats;
    /**
     * Clone namespace with all its items
     */
    cloneNamespace(sourceId: string, targetId: string, targetName: string): Promise<MemoryNamespace>;
    /**
     * Merge namespaces
     */
    mergeNamespaces(sourceIds: string[], targetId: string, conflictResolution?: 'skip' | 'overwrite' | 'rename'): Promise<number>;
    /**
     * Validate user permissions for namespace
     */
    private validatePermissions;
    /**
     * Load namespaces from backend
     */
    private loadNamespaces;
    /**
     * Persist namespaces to backend
     */
    private persistNamespaces;
    /**
     * Cleanup expired sessions
     */
    private cleanupExpiredSessions;
}
export {};
//# sourceMappingURL=namespace-manager.d.ts.map