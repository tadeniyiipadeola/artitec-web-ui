'use client';

/**
 * COMMUNITY ADMIN TEAM MANAGEMENT
 *
 * Manage community administrators:
 * - View current admins
 * - Invite new admins
 * - Remove admins
 * - View activity logs
 */

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { communitiesService, usersService } from '@/services/api';
import { User } from '@/types/api';

export default function TeamManagement() {
  const params = useParams();
  const communityId = params.communityId as string;

  const [communityAdmins, setCommunityAdmins] = useState<User[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [showInviteForm, setShowInviteForm] = useState(false);

  // Fetch community admins
  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        setLoadingAdmins(true);
        const admins = await communitiesService.getCommunityAdmins(communityId);
        setCommunityAdmins(admins);
      } catch (error) {
        console.error('Failed to fetch admins:', error);
        setCommunityAdmins([]);
      } finally {
        setLoadingAdmins(false);
      }
    };

    fetchAdmins();
  }, [communityId]);

  // Fetch all users for selection
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoadingUsers(true);
        const response = await usersService.getUsers(1, 100);
        setAllUsers(response.users);
      } catch (error) {
        console.error('Failed to fetch users:', error);
        setAllUsers([]);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = allUsers.filter((user) =>
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (user.first_name + ' ' + user.last_name).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddAdmin = async (userId: string) => {
    try {
      await communitiesService.addCommunityAdmin(communityId, userId);
      // Refresh admins list
      const admins = await communitiesService.getCommunityAdmins(communityId);
      setCommunityAdmins(admins);
    } catch (error) {
      console.error('Failed to add admin:', error);
    }
  };

  const handleRemoveAdmin = async (userId: string) => {
    try {
      await communitiesService.removeCommunityAdmin(communityId, userId);
      // Refresh admins list
      const admins = await communitiesService.getCommunityAdmins(communityId);
      setCommunityAdmins(admins);
    } catch (error) {
      console.error('Failed to remove admin:', error);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Admin Team</h1>
          <p className="text-sm text-gray-500 mt-1 font-light">
            Manage who has admin access to this community and their permissions.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="h-9 px-4 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
            Export List
          </button>
          <button
            onClick={() => setShowInviteForm(!showInviteForm)}
            className="h-9 px-4 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Admin
          </button>
        </div>
      </div>

      {/* Invite Form */}
      {showInviteForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-1 shadow-sm">
          <div className="flex flex-col md:flex-row gap-2 p-1">
            <div className="flex-1 relative">
              <div className="absolute left-3 top-3 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <input
                type="email"
                placeholder="name@company.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full h-10 pl-10 pr-4 text-sm bg-transparent border-none rounded-lg focus:ring-2 focus:ring-emerald-500/10 placeholder:text-gray-400 text-slate-900 font-light"
              />
            </div>
            <div className="w-[1px] bg-gray-100 hidden md:block"></div>
            <select className="md:w-40 h-10 px-3 text-xs bg-transparent border-none rounded-lg text-gray-600 focus:ring-0 cursor-pointer font-medium hover:bg-gray-50">
              <option>Admin</option>
              <option>Owner</option>
            </select>
            <button className="h-10 px-6 text-xs font-medium text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors">
              Send Invite
            </button>
          </div>
        </div>
      )}

      {/* Admin List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Tabs */}
        <div className="flex items-center gap-6 px-6 border-b border-gray-100">
          <button className="py-4 text-xs font-medium text-slate-900 border-b-2 border-slate-900">
            Active Admins
          </button>
          <button className="py-4 text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors relative">
            Pending Invites
            <span className="absolute -right-5 top-3.5 bg-gray-100 text-gray-600 text-[9px] px-1.5 py-0.5 rounded-full">
              0
            </span>
          </button>
        </div>

        {/* Search/Filters */}
        <div className="px-4 py-3 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-gray-400 hover:text-slate-900 hover:bg-white rounded-md transition-all border border-transparent hover:border-gray-200 hover:shadow-sm">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
            <div className="h-4 w-[1px] bg-gray-200"></div>
            <span className="text-[11px] text-gray-500 font-medium">All Roles</span>
          </div>
          <div className="text-[11px] text-gray-400">
            Showing {communityAdmins.length} admin{communityAdmins.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Admin List Content */}
        <div className="divide-y divide-gray-50">
          {loadingAdmins ? (
            <div className="p-12 text-center">
              <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-emerald-600 border-r-transparent"></div>
              <p className="text-sm text-gray-500 mt-3">Loading admins...</p>
            </div>
          ) : communityAdmins.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-900">No admins assigned yet</p>
              <p className="text-xs text-gray-500 mt-1">Add your first admin to get started</p>
            </div>
          ) : (
            communityAdmins.map((admin) => (
              <div key={admin.id} className="group flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4 min-w-[30%]">
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-xs ring-1 ring-gray-100">
                      {admin.first_name?.charAt(0) || admin.email.charAt(0).toUpperCase()}
                    </div>
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 leading-none">
                      {admin.first_name && admin.last_name ? `${admin.first_name} ${admin.last_name}` : admin.email}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-1 font-light">{admin.email}</p>
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-2 min-w-[20%]">
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-100">
                    <span className="w-1 h-1 rounded-full bg-green-500"></span>
                    Active
                  </span>
                </div>

                <div className="min-w-[20%]">
                  <div className="flex items-center gap-2 cursor-pointer group/role">
                    <span className="text-xs text-gray-600 font-medium">
                      {admin.role === 'community_admin' ? 'Administrator' : admin.role}
                    </span>
                    <svg className="w-3 h-3 text-gray-300 group-hover/role:text-gray-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity min-w-[10%]">
                  <button
                    onClick={() => handleRemoveAdmin(admin.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-white border border-transparent hover:border-gray-200 rounded-md shadow-none hover:shadow-sm transition-all"
                    title="Remove admin"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {communityAdmins.length > 0 && (
          <div className="bg-gray-50/50 p-3 border-t border-gray-100 flex items-center justify-center">
            <button className="text-[11px] text-gray-500 hover:text-slate-900 font-medium transition-colors flex items-center gap-1">
              Load more admins
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* User Selection Panel (for adding admins) */}
      {showInviteForm && (
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl border-2 border-purple-200/50 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-purple-100">
                <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-purple-900 tracking-tight">All Users</h3>
            </div>
            <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
              {loadingUsers ? '...' : filteredUsers.length} users
            </span>
          </div>

          {/* Search Bar */}
          <div className="mb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80"
              />
              <svg className="absolute left-3 top-2.5 w-3.5 h-3.5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Users List */}
          <div className="space-y-1 max-h-96 overflow-y-auto">
            {loadingUsers ? (
              <div className="text-center py-6">
                <div className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-solid border-purple-600 border-r-transparent"></div>
                <p className="text-xs text-purple-600 mt-2">Loading users...</p>
              </div>
            ) : filteredUsers.length === 0 ? (
              <p className="text-xs text-purple-600 text-center py-4">No users found</p>
            ) : (
              filteredUsers.map((user) => {
                const isAdmin = communityAdmins.some(admin => admin.id === user.id);
                return (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-white/80 transition-colors border border-transparent hover:border-purple-200"
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-[10px] flex-shrink-0">
                        {user.first_name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-purple-900 truncate">
                          {user.first_name && user.last_name ? `${user.first_name} ${user.last_name}` : user.email}
                        </p>
                        <p className="text-[10px] text-purple-600 truncate">{user.email}</p>
                      </div>
                    </div>
                    {isAdmin ? (
                      <span className="text-[10px] text-purple-600 font-medium bg-purple-100 px-2 py-0.5 rounded-full">
                        Admin
                      </span>
                    ) : (
                      <button
                        onClick={() => handleAddAdmin(user.id)}
                        className="text-xs font-medium text-purple-700 hover:text-purple-900 transition-colors flex items-center gap-1"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Bottom Spacer */}
      <div className="h-12"></div>
    </div>
  );
}
