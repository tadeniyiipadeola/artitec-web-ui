import { FeedPost, CommunityData } from '@/types/communityProfile';
import { CommunityPostCard } from '@/components/customer/community';
import { CommunityInfoSidebar } from '@/components/customer/community';

interface FeedTabProps {
  posts: FeedPost[];
  community: CommunityData;
}

export default function FeedTab({ posts, community }: FeedTabProps) {
  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Feed Posts - Left Column with Grid Layout */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <CommunityPostCard key={post.id} post={post} />
          ))}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <CommunityInfoSidebar community={community} />
        </div>
      </div>
    </div>
  );
}
