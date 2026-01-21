'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { communitiesService } from '@/services/api/communities.service';
import { User } from '@/types/api';

type MemberStatus = 'active' | 'pending' | 'inactive';
type MemberRole = 'member' | 'moderator' | 'admin';

interface ExtendedMember extends Omit<User, 'role'> {
  role: MemberRole;
  status?: MemberStatus;
  joined_date?: string;
  last_active?: string;
  properties_owned?: number;
}

type ViewTab = 'all' | 'pending' | 'moderators';

interface ImportedEmail {
  email: string;
  firstName?: string;
  lastName?: string;
  isValid: boolean;
}

// Helper function to convert UserRole to MemberRole
const userRoleToMemberRole = (userRole: string): MemberRole => {
  if (userRole === 'community_admin' || userRole === 'admin') return 'admin';
  return 'member';
};

export default function MembersPage() {
  const params = useParams();
  const communityId = params.id as string;

  const [activeTab, setActiveTab] = useState<ViewTab>('all');
  const [members, setMembers] = useState<ExtendedMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<Set<string>>(new Set());
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [manualEmails, setManualEmails] = useState('');
  const [importedEmails, setImportedEmails] = useState<ImportedEmail[]>([]);
  const [inviteRole, setInviteRole] = useState<MemberRole>('member');
  const [inviteMessage, setInviteMessage] = useState('');
  const [importMethod, setImportMethod] = useState<'manual' | 'file'>('manual');

  useEffect(() => {
    loadMembers();
  }, [communityId]);

  const loadMembers = async () => {
    try {
      setLoading(true);
      const data = await communitiesService.getCommunityMembers(communityId);

      // Extend members with mock data for demonstration
      const extendedMembers: ExtendedMember[] = data.map((member, idx) => ({
        ...member,
        role: userRoleToMemberRole(member.role),
        status: idx < 2 ? 'pending' : 'active',
        joined_date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        last_active: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        properties_owned: Math.floor(Math.random() * 3),
      }));

      setMembers(extendedMembers);
    } catch (error) {
      console.error('Failed to load members:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(member => {
    const matchesSearch =
      member.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.lastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTab =
      activeTab === 'all' ? member.status !== 'pending' :
      activeTab === 'pending' ? member.status === 'pending' :
      activeTab === 'moderators' ? member.role === 'admin' :
      true;

    return matchesSearch && matchesTab;
  });

  const toggleSelectMember = (memberId: string) => {
    const newSelected = new Set(selectedMembers);
    if (newSelected.has(memberId)) {
      newSelected.delete(memberId);
    } else {
      newSelected.add(memberId);
    }
    setSelectedMembers(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedMembers.size === filteredMembers.length) {
      setSelectedMembers(new Set());
    } else {
      setSelectedMembers(new Set(filteredMembers.map(m => m.id)));
    }
  };

  const approveMember = async (memberId: string) => {
    // TODO: Implement approval API call
    setMembers(prev => prev.map(m =>
      m.id === memberId ? { ...m, status: 'active' as MemberStatus } : m
    ));
  };

  const rejectMember = async (memberId: string) => {
    // TODO: Implement rejection API call
    setMembers(prev => prev.filter(m => m.id !== memberId));
  };

  const changeMemberRole = async (memberId: string, newRole: MemberRole) => {
    // TODO: Implement role change API call
    setMembers(prev => prev.map(m =>
      m.id === memberId ? { ...m, role: newRole } : m
    ));
  };

  const removeMember = async (memberId: string) => {
    // TODO: Implement remove API call
    if (confirm('Are you sure you want to remove this member?')) {
      setMembers(prev => prev.filter(m => m.id !== memberId));
    }
  };

  const pendingCount = members.filter(m => m.status === 'pending').length;
  const moderatorCount = members.filter(m => m.role === 'admin').length;

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const parseCSV = (text: string): ImportedEmail[] => {
    const lines = text.split('\n').filter(line => line.trim());
    const emails: ImportedEmail[] = [];

    lines.forEach((line, index) => {
      const parts = line.split(',').map(p => p.trim());

      // Check if first line is header
      if (index === 0 && (
        parts[0].toLowerCase() === 'email' ||
        parts[0].toLowerCase() === 'first name' ||
        parts[0].toLowerCase() === 'firstname'
      )) {
        return; // Skip header row
      }

      const email = parts[0];
      const firstName = parts[1] || undefined;
      const lastName = parts[2] || undefined;

      if (email) {
        emails.push({
          email,
          firstName,
          lastName,
          isValid: validateEmail(email),
        });
      }
    });

    return emails;
  };

  const parseExcel = async (file: File): Promise<ImportedEmail[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = async (e) => {
        try {
          const data = e.target?.result;
          if (!data) {
            reject(new Error('Failed to read file'));
            return;
          }

          // For Excel files, we'll use a simple approach
          // In production, you'd want to use a library like xlsx
          const text = new TextDecoder().decode(data as ArrayBuffer);
          const emails = parseCSV(text);
          resolve(emails);
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsArrayBuffer(file);
    });
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileExtension = file.name.split('.').pop()?.toLowerCase();

    try {
      let emails: ImportedEmail[] = [];

      if (fileExtension === 'csv') {
        const text = await file.text();
        emails = parseCSV(text);
      } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
        // For now, we'll try to parse as CSV
        // In production, install and use 'xlsx' library
        const text = await file.text();
        emails = parseCSV(text);
      } else {
        alert('Please upload a CSV or Excel file');
        return;
      }

      setImportedEmails(emails);
      setImportMethod('file');
    } catch (error) {
      console.error('Error parsing file:', error);
      alert('Failed to parse file. Please check the format and try again.');
    }
  };

  const processManualEmails = () => {
    const emailList = manualEmails
      .split(',')
      .map(e => e.trim())
      .filter(e => e);

    const emails: ImportedEmail[] = emailList.map(email => ({
      email,
      isValid: validateEmail(email),
    }));

    setImportedEmails(emails);
  };

  const removeImportedEmail = (index: number) => {
    setImportedEmails(prev => prev.filter((_, i) => i !== index));
  };

  const sendInvitations = async () => {
    const validEmails = importedEmails.filter(e => e.isValid);

    if (validEmails.length === 0) {
      alert('No valid emails to send invitations to');
      return;
    }

    // TODO: Implement API call to send invitations
    console.log('Sending invitations to:', validEmails);
    console.log('Role:', inviteRole);
    console.log('Message:', inviteMessage);

    // Reset modal
    setShowInviteModal(false);
    setManualEmails('');
    setImportedEmails([]);
    setInviteMessage('');
    setImportMethod('manual');

    alert(`Successfully sent ${validEmails.length} invitation(s)!`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Members Management</h1>
          <p className="text-sm text-gray-500 mt-1 font-light">
            Manage community members, approvals, and roles
          </p>
        </div>
        <button
          onClick={() => setShowInviteModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg transition-all shadow-sm hover:shadow-md flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Invite Members
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Members</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{members.filter(m => m.status === 'active').length}</p>
            </div>
            <div className="p-3 rounded-full bg-emerald-100">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Approval</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{pendingCount}</p>
            </div>
            <div className="p-3 rounded-full bg-amber-100">
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Moderators</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{moderatorCount}</p>
            </div>
            <div className="p-3 rounded-full bg-blue-100">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Active This Week</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {members.filter(m => {
                  const lastActive = new Date(m.last_active || '');
                  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                  return lastActive > weekAgo;
                }).length}
              </p>
            </div>
            <div className="p-3 rounded-full bg-green-100">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex items-center gap-6 px-6 pt-5">
            <button
              onClick={() => setActiveTab('all')}
              className={`pb-3 px-1 border-b-2 transition-colors ${
                activeTab === 'all'
                  ? 'border-emerald-600 text-emerald-600 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              All Members
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'pending'
                  ? 'border-emerald-600 text-emerald-600 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Pending Approval
              {pendingCount > 0 && (
                <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">
                  {pendingCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('moderators')}
              className={`pb-3 px-1 border-b-2 transition-colors ${
                activeTab === 'moderators'
                  ? 'border-emerald-600 text-emerald-600 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Moderators
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search members by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              />
            </div>

            {selectedMembers.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{selectedMembers.size} selected</span>
                <button className="px-3 py-2 text-sm border border-gray-300 hover:bg-gray-50 rounded-lg transition">
                  Bulk Actions
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Members Table */}
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-block w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm text-gray-500 mt-3">Loading members...</p>
          </div>
        ) : filteredMembers.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No members found</h3>
            <p className="text-sm text-gray-500">
              {searchQuery ? 'Try adjusting your search query' : 'No members to display'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedMembers.size === filteredMembers.length && filteredMembers.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Member
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Joined
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Last Active
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Properties
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedMembers.has(member.id)}
                        onChange={() => toggleSelectMember(member.id)}
                        className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-white">
                            {(member.firstName?.[0] || member.email[0]).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-medium text-gray-900 truncate">
                            {member.firstName && member.lastName
                              ? `${member.firstName} ${member.lastName}`
                              : member.email}
                          </span>
                          <span className="text-xs text-gray-500 truncate">{member.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={member.role}
                        onChange={(e) => changeMemberRole(member.id, e.target.value as MemberRole)}
                        className="text-sm border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                        disabled={member.status === 'pending'}
                      >
                        <option value="member">Member</option>
                        <option value="moderator">Moderator</option>
                        <option value="community_admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      {member.status === 'pending' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                          Pending
                        </span>
                      ) : member.status === 'active' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {member.joined_date ? new Date(member.joined_date).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {member.last_active ? new Date(member.last_active).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {member.properties_owned || 0}
                    </td>
                    <td className="px-6 py-4">
                      {member.status === 'pending' ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => approveMember(member.id)}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition"
                            title="Approve"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button
                            onClick={() => rejectMember(member.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition"
                            title="Reject"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-md transition"
                            title="View Details"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => removeMember(member.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition"
                            title="Remove Member"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Invite Members</h3>
                <p className="text-sm text-gray-500 mt-0.5">
                  Add members manually or import from CSV/Excel
                </p>
              </div>
              <button
                onClick={() => {
                  setShowInviteModal(false);
                  setImportedEmails([]);
                  setManualEmails('');
                  setImportMethod('manual');
                }}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Import Method Tabs */}
              <div className="flex items-center gap-4 border-b border-gray-200">
                <button
                  onClick={() => setImportMethod('manual')}
                  className={`pb-3 px-2 border-b-2 transition-colors text-sm font-medium ${
                    importMethod === 'manual'
                      ? 'border-emerald-600 text-emerald-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Manual Entry
                </button>
                <button
                  onClick={() => setImportMethod('file')}
                  className={`pb-3 px-2 border-b-2 transition-colors text-sm font-medium ${
                    importMethod === 'file'
                      ? 'border-emerald-600 text-emerald-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Import File
                </button>
              </div>

              {/* Manual Entry */}
              {importMethod === 'manual' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Addresses
                    </label>
                    <textarea
                      value={manualEmails}
                      onChange={(e) => setManualEmails(e.target.value)}
                      placeholder="Enter email addresses separated by commas..."
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Separate multiple emails with commas
                    </p>
                  </div>
                  <button
                    onClick={processManualEmails}
                    disabled={!manualEmails.trim()}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add Emails
                  </button>
                </div>
              )}

              {/* File Import */}
              {importMethod === 'file' && (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-emerald-500 transition">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <label className="cursor-pointer">
                      <span className="text-sm font-medium text-emerald-600 hover:text-emerald-700">
                        Upload a file
                      </span>
                      <span className="text-sm text-gray-500"> or drag and drop</span>
                      <input
                        type="file"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                    <p className="text-xs text-gray-500 mt-2">CSV or Excel files only</p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex gap-3">
                        <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div className="text-sm text-blue-800">
                          <p className="font-medium mb-1">File Format</p>
                          <p className="text-xs">
                            Your file should have columns: <strong>Email</strong>, <strong>First Name</strong> (optional), <strong>Last Name</strong> (optional)
                          </p>
                        </div>
                      </div>
                      <a
                        href="/member-import-template.csv"
                        download="member-import-template.csv"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-md transition whitespace-nowrap"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Template
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Preview Table */}
              {importedEmails.length > 0 && (
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        Preview ({importedEmails.length} email{importedEmails.length !== 1 ? 's' : ''})
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {importedEmails.filter(e => e.isValid).length} valid, {importedEmails.filter(e => !e.isValid).length} invalid
                      </p>
                    </div>
                    <button
                      onClick={() => setImportedEmails([])}
                      className="text-xs text-red-600 hover:text-red-700 font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Status</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Email</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Name</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-gray-600">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {importedEmails.map((item, index) => (
                          <tr key={index} className={!item.isValid ? 'bg-red-50' : 'hover:bg-gray-50'}>
                            <td className="px-4 py-3">
                              {item.isValid ? (
                                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              ) : (
                                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <span className={`text-sm ${!item.isValid ? 'text-red-700 font-medium' : 'text-gray-900'}`}>
                                {item.email}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm text-gray-600">
                                {item.firstName || item.lastName
                                  ? `${item.firstName || ''} ${item.lastName || ''}`.trim()
                                  : '-'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                onClick={() => removeImportedEmail(index)}
                                className="text-red-600 hover:text-red-700 transition"
                                title="Remove"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Settings */}
              <div className="space-y-4 pt-4 border-t border-gray-200">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Role
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as MemberRole)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="member">Member</option>
                    <option value="moderator">Moderator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Personal Message (Optional)
                  </label>
                  <textarea
                    value={inviteMessage}
                    onChange={(e) => setInviteMessage(e.target.value)}
                    placeholder="Add a personal message to the invitation..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <div className="text-sm text-gray-600">
                {importedEmails.length > 0 && (
                  <span>
                    Ready to send <strong>{importedEmails.filter(e => e.isValid).length}</strong> invitation(s)
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setShowInviteModal(false);
                    setImportedEmails([]);
                    setManualEmails('');
                    setImportMethod('manual');
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition"
                >
                  Cancel
                </button>
                <button
                  onClick={sendInvitations}
                  disabled={importedEmails.filter(e => e.isValid).length === 0}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send Invitations
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
