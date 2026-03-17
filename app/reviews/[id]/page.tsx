import { mockReviews } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import ReviewDetail from '@/components/ReviewDetail';

interface PageProps {
  params: {
    id: string;
  };
}

// Generate static pages for all review IDs
export function generateStaticParams() {
  return mockReviews.map((review) => ({
    id: review.id,
  }));
}

export default function ReviewDetailPage({ params }: PageProps) {
  const review = mockReviews.find(r => r.id === params.id);
  
  if (!review) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Hotel Bergheim</h1>
              <p className="text-sm text-gray-500">Bewertung Details</p>
            </div>
            <nav className="flex space-x-4">
              <a href="/" className="text-gray-600 hover:text-gray-900">Dashboard</a>
              <a href="/reviews" className="text-gray-600 hover:text-gray-900">Alle Bewertungen</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ReviewDetail review={review} />
      </main>
    </div>
  );
}
