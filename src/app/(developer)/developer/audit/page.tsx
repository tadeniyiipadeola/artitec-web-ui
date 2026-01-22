'use client';

import { useState } from 'react';
import {
  ScrollText,
  Search,
  Filter,
  Download,
  User,
  Server,
  Database,
  FileText,
  CheckCircle2,
  XCircle,
  Edit,
  Trash2,
} from 'lucide-react';

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: 'create' | 'update' | 'delete' | 'approve' | 'reject';
  entity: 'job' | 'change' | 'builder' | 'property' | 'user';
  entityId: string;
  entityName: string;
  details: string;
  ipAddress: string;
  success: boolean;
}

export default function AuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([
    {
      id: 'LOG-1234',
      timestamp: '2024-01-18 14:32:01',
      user: 'admin@artitec.dev',
      action: 'approve',
      entity: 'change',
      entityId: 'CHG-1234',
      entityName: 'The Residence at Oakwood',
      details: 'Approved new property addition',
      ipAddress: '192.168.1.1',
      success: true,
    },
    {
      id: 'LOG-1235',
      timestamp: '2024-01-18 14:30:15',
      user: 'admin@artitec.dev',
      action: 'create',
      entity: 'job',
      entityId: 'JOB-1234',
      entityName: 'Lennar Properties - North Region',
      details: 'Created new property discovery job',
      ipAddress: '192.168.1.1',
      success: true,
    },
    {
      id: 'LOG-1236',
      timestamp: '2024-01-18 14:25:42',
      user: 'system@artitec.dev',
      action: 'update',
      entity: 'builder',
      entityId: 'BLD-1',
      entityName: 'Lennar',
      details: 'Synced builder profile data',
      ipAddress: '127.0.0.1',
      success: true,
    },
    {
      id: 'LOG-1237',
      timestamp: '2024-01-18 14:20:33',
      user: 'admin@artitec.dev',
      action: 'reject',
      entity: 'change',
      entityId: 'CHG-1235',
      entityName: 'Sunset Vista Model',
      details: 'Rejected price update - invalid source',
      ipAddress: '192.168.1.1',
      success: true,
    },
    {
      id: 'LOG-1238',
      timestamp: '2024-01-18 14:15:18',
      user: 'admin@artitec.dev',
      action: 'delete',
      entity: 'job',
      entityId: 'JOB-1232',
      entityName: 'Failed Inventory Sync',
      details: 'Deleted failed job after 3 retry attempts',
      ipAddress: '192.168.1.1',
      success: true,
    },
    {
      id: 'LOG-1239',
      timestamp: '2024-01-18 14:10:05',
      user: 'system@artitec.dev',
      action: 'create',
      entity: 'property',
      entityId: 'PROP-5678',
      entityName: 'Mountain View Estate',
      details: 'Auto-created from job JOB-1234',
      ipAddress: '127.0.0.1',
      success: false,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('All');
  const [entityFilter, setEntityFilter] = useState<string>('All');

  const getActionColor = (action: string) => {
    switch (action) {
      case 'create':
        return 'text-green-400 bg-green-500/10';
      case 'update':
        return 'text-blue-400 bg-blue-500/10';
      case 'delete':
        return 'text-red-400 bg-red-500/10';
      case 'approve':
        return 'text-green-400 bg-green-500/10';
      case 'reject':
        return 'text-yellow-400 bg-yellow-500/10';
      default:
        return 'text-zinc-400 bg-zinc-500/10';
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'create':
        return <FileText className="w-3.5 h-3.5" />;
      case 'update':
        return <Edit className="w-3.5 h-3.5" />;
      case 'delete':
        return <Trash2 className="w-3.5 h-3.5" />;
      case 'approve':
        return <CheckCircle2 className="w-3.5 h-3.5" />;
      case 'reject':
        return <XCircle className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  const getEntityIcon = (entity: string) => {
    switch (entity) {
      case 'job':
        return <Server className="w-4 h-4 text-blue-400" />;
      case 'change':
        return <FileText className="w-4 h-4 text-green-400" />;
      case 'builder':
        return <Database className="w-4 h-4 text-purple-400" />;
      case 'property':
        return <FileText className="w-4 h-4 text-orange-400" />;
      case 'user':
        return <User className="w-4 h-4 text-indigo-400" />;
      default:
        return null;
    }
  };

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = actionFilter === 'All' || log.action === actionFilter;
    const matchesEntity = entityFilter === 'All' || log.entity === entityFilter;
    return matchesSearch && matchesAction && matchesEntity;
  });

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-5 border-b border-zinc-800/60 bg-zinc-925/50 flex-shrink-0">
        <div>
          <h1 className="text-sm font-semibold text-zinc-100">Audit Logs</h1>
          <p className="text-xs text-zinc-500">Track all system activities and changes</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 text-zinc-300 border border-zinc-700/50 rounded-md hover:bg-zinc-800 transition-colors text-sm font-medium">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Filters */}
      <div className="p-4 border-b border-zinc-800/40 bg-zinc-925/30 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-brand-400/50"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-500" />
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-brand-400/50"
            >
              <option>All</option>
              <option>create</option>
              <option>update</option>
              <option>delete</option>
              <option>approve</option>
              <option>reject</option>
            </select>
            <select
              value={entityFilter}
              onChange={(e) => setEntityFilter(e.target.value)}
              className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-brand-400/50"
            >
              <option>All</option>
              <option>job</option>
              <option>change</option>
              <option>builder</option>
              <option>property</option>
              <option>user</option>
            </select>
          </div>
        </div>
      </div>

      {/* Logs List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className={`linear-panel rounded-lg p-4 ${!log.success ? 'border-red-500/30' : ''}`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="mt-0.5 flex-shrink-0">{getEntityIcon(log.entity)}</div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-zinc-100">{log.entityName}</span>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium flex items-center gap-1 ${getActionColor(log.action)}`}
                        >
                          {getActionIcon(log.action)}
                          {log.action}
                        </span>
                        {!log.success && (
                          <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-500/10 text-red-400">
                            Failed
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-zinc-400 mb-1.5">{log.details}</p>
                      <div className="flex items-center gap-3 text-xs text-zinc-600">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {log.user}
                        </span>
                        <span>{log.timestamp}</span>
                        <span>{log.ipAddress}</span>
                        <span className="text-zinc-700">•</span>
                        <span className="uppercase text-zinc-500">{log.entity}</span>
                        <span className="text-zinc-700">•</span>
                        <span className="text-zinc-600">{log.entityId}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredLogs.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <ScrollText className="w-12 h-12 text-zinc-700 mb-3" />
            <p className="text-sm font-medium text-zinc-400 mb-1">No logs found</p>
            <p className="text-xs text-zinc-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
