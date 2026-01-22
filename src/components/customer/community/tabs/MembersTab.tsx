'use client';

import { CommunityMember } from '@/types/communityProfile';
import { FilterButton, MemberCard } from '@/components/customer/community';
import { Search, Users } from 'lucide-react';

interface MembersTabProps {
  members: CommunityMember[];
  memberFilter: string;
  setMemberFilter: (filter: string) => void;
  memberSearch: string;
  setMemberSearch: (search: string) => void;
}

export default function MembersTab({
  members,
  memberFilter,
  setMemberFilter,
  memberSearch,
  setMemberSearch,
}: MembersTabProps) {
  const filteredMembers = members.filter(member => {
    // Filter by role
    if (memberFilter === 'residents' && member.role !== 'Resident') return false;
    if (memberFilter === 'hoa' && member.role !== 'HOA Board') return false;
    if (memberFilter === 'builders' && member.role !== 'Builder') return false;

    // Filter by search
    if (memberSearch) {
      const searchLower = memberSearch.toLowerCase();
      return (
        member.name.toLowerCase().includes(searchLower) ||
        member.username.toLowerCase().includes(searchLower)
      );
    }

    return true;
  });

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Search and Filter Bar */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">Members</h3>
          <p className="text-sm text-gray-500 mt-0.5">Community members and roles</p>
        </div>
        <div className="p-5">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search members..."
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-300 text-sm transition-colors"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <FilterButton
                active={memberFilter === 'all'}
                onClick={() => setMemberFilter('all')}
              >
                All
              </FilterButton>
              <FilterButton
                active={memberFilter === 'residents'}
                onClick={() => setMemberFilter('residents')}
              >
                Residents
              </FilterButton>
              <FilterButton
                active={memberFilter === 'hoa'}
                onClick={() => setMemberFilter('hoa')}
              >
                HOA
              </FilterButton>
              <FilterButton
                active={memberFilter === 'builders'}
                onClick={() => setMemberFilter('builders')}
              >
                Builders
              </FilterButton>
            </div>
          </div>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredMembers.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>

      {/* No Results */}
      {filteredMembers.length === 0 && (
        <div className="text-center py-16">
          <Users size={40} className="mx-auto text-gray-300 mb-3" />
          <h3 className="text-sm font-semibold text-gray-900 mb-1">No members found</h3>
          <p className="text-sm text-gray-500">Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  );
}
