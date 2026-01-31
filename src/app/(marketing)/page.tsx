import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Artitec - Build Community Together',
  description: 'Where Home Buyers and Builders Build Community Together',
}

export default function LandingPage() {
  return (
    <div className="w-full min-h-screen">
      <iframe
        src="/landing.html"
        className="w-full border-0"
        style={{ display: 'block', height: '5000px' }}
        title="Artitec Landing Page"
      />
    </div>
  )
}
