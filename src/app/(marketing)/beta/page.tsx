import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Join the Beta - Artitec',
  description: 'Be among the first to experience a new way of finding your home and community. Join our beta program.',
}

export default function BetaPage() {
  return (
    <div className="w-full min-h-screen">
      <iframe
        src="/beta.html"
        className="w-full border-0"
        style={{ display: 'block', height: '100vh', minHeight: '1200px' }}
        title="Join the Artitec Beta"
      />
    </div>
  )
}
