/**
 * SPARC Memory Bank - Replication Manager
 * Handles distributed memory synchronization across nodes
 */
import { EventEmitter } from 'events';
import { MemoryItem, MemoryBackend, ReplicationConfig } from '../types';
interface ReplicationStats {
    totalReplicated: number;
    failedReplications: number;
    lastSyncTime: number;
    nodesStatus: Map<string, NodeStatus>;
    queueSize: number;
}
interface NodeStatus {
    id: string;
    url: string;
    status: 'online' | 'offline' | 'syncing';
    lastSeen: number;
    lastError?: string;
    itemsReplicated: number;
    itemsFailed: number;
}
export declare class ReplicationManager extends EventEmitter {
    private localNodeId;
    private backend;
    private config;
    private nodes;
    private nodeClients;
    private nodeStatus;
    private replicationQueue;
    private syncInterval?;
    private healthCheckInterval?;
    private stats;
    private isReplicating;
    constructor(options: {
        localNodeId: string;
        backend: MemoryBackend;
        config: ReplicationConfig;
    });
    initialize(): Promise<void>;
    /**
     * Replicate a memory item to other nodes
     */
    replicate(item: MemoryItem): Promise<void>;
    /**
     * Replicate deletion to other nodes
     */
    replicateDeletion(category: string, key: string): Promise<void>;
    /**
     * Sync with a specific node
     */
    syncWithNode(nodeId: string): Promise<void>;
    /**
     * Get replication statistics
     */
    getStats(): Promise<ReplicationStats>;
    /**
     * Close and cleanup
     */
    close(): Promise<void>;
    /**
     * Initialize HTTP client for a node
     */
    private initializeNodeClient;
    /**
     * Replicate in master-slave mode
     */
    private replicateMasterSlave;
    /**
     * Replicate in peer-to-peer mode
     */
    private replicatePeerToPeer;
    /**
     * Replicate message to specific nodes
     */
    private replicateToNodes;
    /**
     * Send message to a specific node
     */
    private sendToNode;
    /**
     * Process queued replication messages
     */
    private processSyncQueue;
    /**
     * Send batch of messages to a node
     */
    private sendBatchToNode;
    /**
     * Perform health checks on all nodes
     */
    private performHealthChecks;
    /**
     * Check health of a specific node
     */
    private checkNodeHealth;
    /**
     * Reconcile local state with remote node
     */
    private reconcileWithRemote;
    /**
     * Determine if should pull remote version
     */
    private shouldPullRemote;
    /**
     * Determine if should push local version
     */
    private shouldPushLocal;
    /**
     * Compare vector clocks (simplified)
     */
    private compareVectorClocks;
}
export {};
//# sourceMappingURL=replication-manager.d.ts.map