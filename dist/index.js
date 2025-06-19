"use strict";
/**
 * SPARC Memory Bank - Main Export
 * Complete memory management system for Claude-Flow
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportExportManager = exports.NamespaceManager = exports.ReplicationManager = exports.MemoryIndexer = exports.MemoryCache = exports.MarkdownBackend = exports.SqliteBackend = exports.MemoryManager = void 0;
var memory_manager_1 = require("./core/memory-manager");
Object.defineProperty(exports, "MemoryManager", { enumerable: true, get: function () { return memory_manager_1.MemoryManager; } });
var sqlite_backend_1 = require("./backends/sqlite-backend");
Object.defineProperty(exports, "SqliteBackend", { enumerable: true, get: function () { return sqlite_backend_1.SqliteBackend; } });
var markdown_backend_1 = require("./backends/markdown-backend");
Object.defineProperty(exports, "MarkdownBackend", { enumerable: true, get: function () { return markdown_backend_1.MarkdownBackend; } });
var memory_cache_1 = require("./cache/memory-cache");
Object.defineProperty(exports, "MemoryCache", { enumerable: true, get: function () { return memory_cache_1.MemoryCache; } });
var memory_indexer_1 = require("./indexer/memory-indexer");
Object.defineProperty(exports, "MemoryIndexer", { enumerable: true, get: function () { return memory_indexer_1.MemoryIndexer; } });
var replication_manager_1 = require("./replication/replication-manager");
Object.defineProperty(exports, "ReplicationManager", { enumerable: true, get: function () { return replication_manager_1.ReplicationManager; } });
var namespace_manager_1 = require("./namespaces/namespace-manager");
Object.defineProperty(exports, "NamespaceManager", { enumerable: true, get: function () { return namespace_manager_1.NamespaceManager; } });
var import_export_1 = require("./io/import-export");
Object.defineProperty(exports, "ImportExportManager", { enumerable: true, get: function () { return import_export_1.ImportExportManager; } });
__exportStar(require("./types"), exports);
//# sourceMappingURL=index.js.map